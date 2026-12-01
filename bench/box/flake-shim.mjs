// Bench-only proxy for POST /graphql (phase 5's flake scenario; see bench/README.md "Runner actions").
// Caddy sends a preview's POST /graphql here once `bench action <env> flake-once` has armed it.
// While the preview is armed, the first record create it sees (or the first of the named create
// mutations) answers 500, like a transient server error, and never reaches Twenty. Twenty's Apollo
// client sends a request that failed this way once more by itself (RetryLink, attempts max 2, the
// retry after up to about 6 s), so an arm fails `failures` matching creates (the action sets 2) within
// `windowSeconds` of the first: one user action fails once. Everything else, and everything after
// that, passes through unchanged.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_JSON_BYTES = 2 * 1024 * 1024;
const UPSTREAM_HEADER = 'x-bench-upstream';
const ENV_HEADER = 'x-bench-env';
const STATUS_HEADER = 'x-bench-flake-status';
const ENV_NAME = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;
const UPSTREAM = /^127\.0\.0\.1:\d+$/;
const MUTATION_ROOT = /\bmutation\b[^{]*\{\s*(?:[A-Za-z_]\w*\s*:\s*)?([A-Za-z_]\w*)/;
const ANY_CREATE = /^create[A-Z]/;
const FIRED_SHOWN = 20;

export const ARMED_FILE = 'flake-once.armed';
export const TAKEN_FILE = 'flake-once.taken';
export const LOG_FILE = 'flake-once.log';

const SERVER_ERROR = JSON.stringify({
  errors: [{ message: 'Internal server error', extensions: { code: 'INTERNAL_SERVER_ERROR' } }],
});

/** The root field of every mutation in a GraphQL request body (one operation or a batch). */
export const mutationRootFields = (body) => {
  let parsed;
  try {
    parsed = JSON.parse(body.toString('utf8'));
  } catch {
    return [];
  }
  const operations = Array.isArray(parsed) ? parsed : [parsed];
  return operations.flatMap((operation) => {
    if (typeof operation?.query !== 'string') return [];
    const query = operation.query.replace(/#[^\n]*/g, '');
    const match = MUTATION_ROOT.exec(query);
    return match ? [match[1]] : [];
  });
};

/** An armed create: one of the named fields, or with no names, any `create<Object>` field. */
export const matchesTarget = (field, target) =>
  Array.isArray(target) && target.length > 0 ? target.includes(field) : ANY_CREATE.test(field);

const readArm = (envDir) => {
  try {
    const arm = JSON.parse(fs.readFileSync(path.join(envDir, ARMED_FILE), 'utf8'));
    return typeof arm?.id === 'string' ? arm : null;
  } catch {
    return null;
  }
};

const readFired = (envDir) => {
  try {
    return fs
      .readFileSync(path.join(envDir, LOG_FILE), 'utf8')
      .split('\n')
      .filter(Boolean)
      .flatMap((line) => {
        try {
          return [JSON.parse(line)];
        } catch {
          return [];
        }
      })
      .filter((entry) => entry.event === 'fired')
      .slice(-FIRED_SHOWN);
  } catch {
    return [];
  }
};

const count = (value, fallback) => (Number.isInteger(value) && value >= 0 ? value : fallback);

/** Moves the arm aside; false when it is already gone. */
const spend = (envDir) => {
  try {
    fs.renameSync(path.join(envDir, ARMED_FILE), path.join(envDir, TAKEN_FILE));
    return true;
  } catch {
    return false;
  }
};

/**
 * Fails this request when one of its mutations matches the arm, and counts it. The arm is spent
 * after its last failure, or by the first matching create after its window, which passes. The shim
 * is one process and this runs without a pause, so two requests never take the same failure.
 */
export const takeFlake = (envDir, fields, now = () => new Date()) => {
  if (fields.length === 0) return null;
  const arm = readArm(envDir);
  if (!arm) return null;
  const field = fields.find((f) => matchesTarget(f, arm.target));
  if (!field) return null;
  const at = now();
  const failures = Math.max(1, count(arm.failures, 1));
  const windowMs = count(arm.windowSeconds, 15) * 1000;
  const used = count(arm.used, 0);
  const firstAt = used > 0 ? Date.parse(arm.firstAt) : at.getTime();
  if (used > 0 && !(at.getTime() - firstAt <= windowMs)) {
    spend(envDir);
    return null;
  }
  const n = used + 1;
  if (n >= failures) {
    if (!spend(envDir)) return null;
  } else {
    const next = { ...arm, used: n, firstAt: new Date(firstAt).toISOString() };
    const tmp = path.join(envDir, `${ARMED_FILE}.${process.pid}`);
    fs.writeFileSync(tmp, JSON.stringify(next));
    fs.renameSync(tmp, path.join(envDir, ARMED_FILE));
  }
  const entry = { event: 'fired', id: arm.id, field, n, at: at.toISOString() };
  try {
    fs.appendFileSync(path.join(envDir, LOG_FILE), `${JSON.stringify(entry)}\n`);
  } catch (error) {
    console.error(`flake-shim: could not log the fire: ${error.message}`);
  }
  return entry;
};

const forward = (req, res, upstream, body) => {
  const [host, port] = upstream.split(':');
  const headers = { ...req.headers };
  delete headers[UPSTREAM_HEADER];
  delete headers[ENV_HEADER];
  delete headers[STATUS_HEADER];
  if (body) {
    headers['content-length'] = String(body.length);
    delete headers['transfer-encoding'];
  }
  const proxied = http.request(
    { host, port: Number(port), method: req.method, path: req.url, headers },
    (upstreamRes) => {
      res.writeHead(upstreamRes.statusCode ?? 502, upstreamRes.rawHeaders);
      upstreamRes.pipe(res);
    },
  );
  proxied.on('error', () => {
    if (!res.headersSent) res.writeHead(502);
    res.end();
  });
  if (body) proxied.end(body);
  else req.pipe(proxied);
};

export const createFlakeShim = ({ envsDir }) =>
  http.createServer((req, res) => {
    const upstream = req.headers[UPSTREAM_HEADER];
    const envName = req.headers[ENV_HEADER];
    if (
      typeof upstream !== 'string' ||
      !UPSTREAM.test(upstream) ||
      typeof envName !== 'string' ||
      !ENV_NAME.test(envName)
    ) {
      res.writeHead(400).end();
      return;
    }
    const envDir = path.join(envsDir, envName);
    if (req.headers[STATUS_HEADER] === '1') {
      req.resume();
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ flake: { armed: readArm(envDir), fired: readFired(envDir) } }));
      return;
    }
    const isJson = (req.headers['content-type'] ?? '').includes('application/json');
    const length = Number(req.headers['content-length'] ?? 0);
    if (!isJson || length > MAX_JSON_BYTES || !fs.existsSync(path.join(envDir, ARMED_FILE))) {
      forward(req, res, upstream);
      return;
    }
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      chunks.push(chunk);
    });
    req.on('end', () => {
      const body = Buffer.concat(chunks, size);
      const fired = size <= MAX_JSON_BYTES ? takeFlake(envDir, mutationRootFields(body)) : null;
      if (fired) {
        console.log(`flake-shim: ${envName} ${fired.field} answered 500 (arm ${fired.id})`);
        res.writeHead(500, { 'content-type': 'application/json; charset=utf-8' });
        res.end(SERVER_ERROR);
        return;
      }
      forward(req, res, upstream, body);
    });
  });

// Started by systemd through the infra symlink: Node resolves the module's real path, so compare those.
const isMain = () => {
  try {
    return fs.realpathSync(process.argv[1] ?? '') === fs.realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
};

if (isMain()) {
  const port = Number(process.env.FLAKE_SHIM_PORT ?? 3091);
  const envsDir = process.env.FLAKE_ENVS_DIR ?? '/opt/twenty-bench/envs';
  createFlakeShim({ envsDir }).listen(port, '127.0.0.1');
}
