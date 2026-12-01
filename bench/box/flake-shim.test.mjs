// node --test bench/box/flake-shim.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after, before, beforeEach, describe, it } from 'node:test';
import {
  ARMED_FILE,
  LOG_FILE,
  createFlakeShim,
  matchesTarget,
  mutationRootFields,
  takeFlake,
} from './flake-shim.mjs';

const ENV = 'phase-5-flake-pr11-kanban-add-card';
const listen = (server) =>
  new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));
const body = (query) => Buffer.from(JSON.stringify({ query, variables: {} }));
const create = 'mutation CreateOneOpportunity($input: OpportunityCreateInput!) { createOpportunity(data: $input) { id } }';

describe('mutationRootFields', () => {
  it('reads the root field of a mutation, with or without a name, alias or comment', () => {
    assert.deepEqual(mutationRootFields(body(create)), ['createOpportunity']);
    assert.deepEqual(mutationRootFields(body('mutation { created: createCompany(data: {}) { id } }')), [
      'createCompany',
    ]);
    assert.deepEqual(mutationRootFields(body('# mutation { createX }\nquery Q { companies { totalCount } }')), []);
    assert.deepEqual(
      mutationRootFields(Buffer.from(JSON.stringify([{ query: create }, { query: 'mutation { updateTask(id: 1) { id } }' }]))),
      ['createOpportunity', 'updateTask'],
    );
    assert.deepEqual(mutationRootFields(Buffer.from('not json')), []);
  });

  it('matches any create when the arm names none, else only the named ones', () => {
    assert.equal(matchesTarget('createOpportunity', []), true);
    assert.equal(matchesTarget('createPeople', undefined), true);
    assert.equal(matchesTarget('updateOpportunity', []), false);
    assert.equal(matchesTarget('createdAt', []), false);
    assert.equal(matchesTarget('createCompany', ['createOpportunity', 'createOpportunities']), false);
    assert.equal(matchesTarget('createOpportunities', ['createOpportunity', 'createOpportunities']), true);
  });
});

describe('the shim', () => {
  let dir;
  let envDir;
  let upstream;
  let shim;
  let shimPort;
  let upstreamPort;
  const seen = [];

  const armWith = (fields) =>
    fs.writeFileSync(path.join(envDir, ARMED_FILE), JSON.stringify({ id: 'a1', target: [], armedAt: 'now', ...fields }));
  const arm = (target = [], id = 'a1') => armWith({ id, target });
  const post = (query, headers = {}) =>
    fetch(`http://127.0.0.1:${shimPort}/graphql`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-bench-upstream': `127.0.0.1:${upstreamPort}`,
        'x-bench-env': ENV,
        ...headers,
      },
      body: JSON.stringify({ query }),
    });

  before(async () => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'flake-shim-'));
    envDir = path.join(dir, ENV);
    fs.mkdirSync(envDir);
    upstream = http.createServer((req, res) => {
      let text = '';
      req.on('data', (c) => (text += c));
      req.on('end', () => {
        seen.push({ headers: req.headers, text });
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end('{"data":{"ok":true}}');
      });
    });
    upstreamPort = await listen(upstream);
    shim = createFlakeShim({ envsDir: dir });
    shimPort = await listen(shim);
  });

  after(() => {
    shim.close();
    upstream.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  beforeEach(() => {
    seen.length = 0;
    for (const f of fs.readdirSync(envDir)) fs.rmSync(path.join(envDir, f));
  });

  it('passes everything through while nothing is armed', async () => {
    const res = await post(create);
    assert.equal(res.status, 200);
    assert.equal(seen.length, 1);
    assert.equal(seen[0].headers['x-bench-upstream'], undefined);
    assert.equal(seen[0].headers['x-bench-env'], undefined);
    assert.equal(JSON.parse(seen[0].text).query, create);
  });

  it('answers 500 to the first matching create only, and logs it', async () => {
    arm();
    assert.equal((await post('query { opportunities { totalCount } }')).status, 200);
    assert.equal((await post('mutation { updateOpportunity(id: "x", data: {}) { id } }')).status, 200);
    const failed = await post(create);
    assert.equal(failed.status, 500);
    assert.equal((await failed.json()).errors[0].extensions.code, 'INTERNAL_SERVER_ERROR');
    assert.equal((await post(create)).status, 200);
    assert.equal(seen.length, 3);
    assert.equal(fs.existsSync(path.join(envDir, ARMED_FILE)), false);
    const log = fs.readFileSync(path.join(envDir, LOG_FILE), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
    assert.deepEqual(log.map(({ event, id, field }) => ({ event, id, field })), [
      { event: 'fired', id: 'a1', field: 'createOpportunity' },
    ]);
  });

  it('keeps the arm for the named create when another object is created first', async () => {
    arm(['createOpportunity', 'createOpportunities']);
    assert.equal((await post('mutation { createCompany(data: {}) { id } }')).status, 200);
    assert.equal((await post(create)).status, 500);
    assert.equal(seen.length, 1);
  });

  it('fails exactly one of two creates sent at the same moment', async () => {
    arm();
    const statuses = (await Promise.all([post(create), post(create), post(create)])).map((r) => r.status);
    assert.deepEqual(statuses.sort(), [200, 200, 500]);
  });

  it('shows the arm and the fires through the status header, without taking the arm', async () => {
    arm([], 'b2');
    const before = await (await post('', { 'x-bench-flake-status': '1' })).json();
    assert.equal(before.flake.armed.id, 'b2');
    assert.deepEqual(before.flake.fired, []);
    await post(create);
    const afterFire = await (await post('', { 'x-bench-flake-status': '1' })).json();
    assert.equal(afterFire.flake.armed, null);
    assert.deepEqual(afterFire.flake.fired.map((f) => f.id), ['b2']);
    assert.equal(seen.length, 0);
  });

  it('refuses a request Caddy did not label', async () => {
    const res = await fetch(`http://127.0.0.1:${shimPort}/graphql`, {
      method: 'POST',
      headers: { 'x-bench-upstream': `127.0.0.1:${upstreamPort}`, 'x-bench-env': '../secrets' },
      body: '{}',
    });
    assert.equal(res.status, 400);
  });

  it('takes an arm once even when called twice directly', () => {
    arm();
    assert.equal(takeFlake(envDir, ['createTask'])?.field, 'createTask');
    assert.equal(takeFlake(envDir, ['createTask']), null);
  });

  it("fails the create and Apollo's own retry of it, then passes", async () => {
    armWith({ failures: 2, windowSeconds: 15 });
    assert.equal((await post(create)).status, 500);
    const midway = await (await post('', { 'x-bench-flake-status': '1' })).json();
    assert.equal(midway.flake.armed.used, 1);
    assert.equal((await post(create)).status, 500);
    assert.equal((await post(create)).status, 200);
    const log = fs.readFileSync(path.join(envDir, LOG_FILE), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
    assert.deepEqual(log.map((e) => e.n), [1, 2]);
  });

  it('lets a create through and spends the arm once its window is over', () => {
    armWith({ failures: 2, windowSeconds: 15 });
    const t0 = new Date('2026-12-01T10:00:00Z');
    assert.equal(takeFlake(envDir, ['createTask'], () => t0)?.n, 1);
    const late = new Date(t0.getTime() + 16_000);
    assert.equal(takeFlake(envDir, ['createTask'], () => late), null);
    assert.equal(fs.existsSync(path.join(envDir, ARMED_FILE)), false);
    assert.equal(takeFlake(envDir, ['createTask'], () => late), null);
  });
});
