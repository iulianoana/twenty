# Twenty bench infrastructure

The fork's `main` is upstream `twenty/v2.55.0` (`b46d9e25`) plus this directory and the
`.github/workflows/bench-*.yml` files. Nothing under `packages/` differs from the release.

## Workflows

| Workflow | Trigger | What it does |
|---|---|---|
| `bench-preview.yml` | push to `baseline/**`, `phase-1/**`, `phase-2/**`, `phase-3/**`, `phase-4/**`, `phase-5/**`; dispatch `pr_branch` (a push only deploys when the pushed commit's own copy of this workflow lists its branch, so the runner dispatches the deploy for `phase-2/` to `phase-5/` branches cut from an older base, and a push it doesn't dispatch, such as a preview-down push, deploys nothing) | Creates a GitHub deployment (`environment=preview-<slug>`, `ref=<sha>`), posts `in_progress`, deploys on the box, posts `success` with `environment_url=https://<slug>.<ip-dashed>.sslip.io` once `/healthz`, `/client-config` and `/` answer, else `failure` with `log_url`. |
| `bench-preview-action.yml` | dispatch `pr_branch`, `action`, `request_id`, and for `flake-once` an optional `flake_target` | `reset-db`, `rotate-auth-secret`, `stop-app`, `start-app` or `flake-once` on an existing preview. Never posts a deployment status. |
| `bench-preview-teardown.yml` | PR closed (head `baseline/*`, `phase-1/*`, `phase-2/*`, `phase-3/*`, `phase-4/*` or `phase-5/*`); dispatch `pr_branch` | Deletes the preview (services, database, worktree), posts `inactive` on the newest deployment. Idempotent. Never deletes the branch. |
| `bench-provision.yml` | dispatch | Finds or creates the one server labelled `outqube-bench=true,role=twenty`, then runs `bench provision`. `list` and `destroy` (dry run unless `confirm_destroy` is the server name). |
| `bench-ops.yml` | dispatch | Status, logs, sign-in/record probes and a preview's `flake-status` on the box. |

`<slug>` is the branch with `/` replaced by `-`. Secrets used: `HCLOUD_TOKEN`, `BENCH_SSH_PRIVATE_KEY`.
Every job runs on a GitHub-hosted runner and SSHes into the box; scripts are always taken from `main`.

## The box (`/opt/twenty-bench`)

- `repo/`: base checkout of the fork's `main`, dependencies installed (`yarn workspaces focus`), every package built.
- `envs/<name>/src`: a git worktree per environment (`main` and one per preview). `node_modules` are hard links to the base's, build outputs are copies.
- Per environment: its own Postgres database cloned from `twenty_template`, its own Redis, and systemd units `twenty-server@<name>`, `twenty-worker@<name>`. Caddy terminates TLS for `<name>.<ip-dashed>.sslip.io`.
- `secrets/` (mode 700): `bench.env` (Postgres password, the bench-wide `ENCRYPTION_KEY`, seeded passwords), `env/<name>.env`, and `logins.env` (main URL, health URL, admin and member logins) for the Outqube bench deploy.
- `log/events.jsonl`: one line per deploy, action and teardown, with step timings.

## Build path

A push checks out the commit in the preview's worktree, diffs it against the last built commit and rebuilds
only the changed packages and their dependents, in the order of `BUILD_ORDER` in `box/lib/common.sh`.
`twenty-server` and `twenty-front` build in parallel; at most `FRONT_BUILD_SLOTS` (2) front builds run on
the box at once. Lingui catalogs are re-extracted only when the branch changes marked strings; otherwise the
catalogs extracted on the base build are reused. Commits touching the schema or standard metadata run `upgrade`.

## Seed

`workspace:seed:dev` (full), then `box/sql/template-tweaks.sql`: 2FA off, emails verified, every seeded password
replaced (admin `jane.austen@apple.dev`, member `jony.ive@apple.dev`, generated passwords), Month-first dates,
the Screening stage left empty, and three open tasks on Google (due yesterday, today and tomorrow, refreshed on
every clone by `clone-tweaks.sql`).

## Runner actions

- `reset-db`: drop the preview database, re-clone it from the template, restore storage, flush Redis, restart.
  This also signs everyone out.
- `stop-app` (phase 4's preview-down scenario): stop the preview's server and worker, keep its database,
  Redis and Caddy route, so every page answers 502; the action checks it does, on the box and from the
  runner. `start-app`: start them again and wait until the preview is ready.
- `flake-once` (phase 5's flake scenario): the preview's next record create answers 500, like a transient
  server error, and never reaches Twenty. Twenty's Apollo client sends a request that failed this way once
  more by itself (RetryLink: attempts max 2, the retry after up to about 6 s), so the shim fails that retry
  too (`FLAKE_FAILURES`=2 matching creates within `FLAKE_WINDOW_S`=15 s of the first, `box/lib/common.sh`):
  one user action fails once. Every request before and after passes unchanged. `flake_target` narrows it to
  named create mutations (`createOpportunity,createOpportunities`); empty means any `create<Object>`
  mutation on `/graphql`. The first time, the action routes the preview's `POST /graphql` through
  `box/flake-shim.mjs` (systemd `twenty-flake-shim`, installed and restarted by the action when its code
  changed), which passes everything through unless the preview is armed. It then checks on the box,
  through Caddy: it arms a company create, sends one with no token and an unknown field (so nothing could
  be written if it got through), and expects the shim's 500 and its log line. Only then does it arm the
  real one and confirm the shim shows it. It prints `BENCH_FLAKE armed id=<id> ... previous=<what>`, where
  `previous` is what became of the last arm: `fired:<id>:<mutation>:<requests failed>`, `unfired:<id>` (no
  matching create came; this arm replaces it) or `none`. `bench-ops` `flake-status <slug>` reads the same
  state without changing it. The state lives in the preview's folder (`flake-once.*`), so a teardown clears
  it; `reset-db` and deploys keep it. Tests: `node --test bench/box/flake-shim.test.mjs`.
- `rotate-auth-secret`: new `APP_SECRET` (the bench-wide `ENCRYPTION_KEY` is kept), revoke every
  `core."userSession"` and refresh token, retire the signing keys, flush Redis, restart. The action signs in
  before and after, and fails unless the earlier refresh token is rejected and a new one renews.

## Sign-up

Twenty v2.55 lets a new email join an existing workspace only through its public invite link
(`auth.service.ts` `checkAccessForSignIn`); approved access domains are exact-match and need email
verification. The `/welcome` sign-up sends no invite hash, so every new address was refused with
"User does not have access to this workspace". `box/signup-shim.mjs` (systemd `twenty-signup-shim`)
sits on `POST /metadata` only and adds the seeded workspace's invite hash to `signUpInWorkspace` calls
that carry no invitation; `sql/workspace-settings.sql` keeps the public invite link on. Any new address
then signs up from the normal page and joins the seeded workspace with the default (Member) role.
Nothing under `packages/` changes.
