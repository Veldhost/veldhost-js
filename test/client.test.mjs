import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Veldhost, VeldhostError, VeldhostTimeoutError } from '../dist/index.js';

/** A client whose fetch answers from a list, recording every request. */
function client(answers, options = {}) {
  const calls = [];
  const fetch = async (url, init) => {
    calls.push({ url: String(url), ...init, body: init.body && JSON.parse(init.body) });
    const next = answers.shift();
    if (next === undefined) throw new Error(`unexpected request ${init.method} ${url}`);
    if (next instanceof Error) throw next;
    const [status, body, headers = {}] = next;
    const text = typeof body === 'string';
    return new Response(text ? body : JSON.stringify(body), {
      status,
      headers: { 'Content-Type': text ? 'text/plain' : 'application/json', ...headers },
    });
  };
  return { veldhost: new Veldhost({ token: 'mpc_test', fetch, ...options }), calls };
}
const failure = (type, message = 'No') => ({ error: { type, message, request_id: 'req-1' } });

test('builds the URL, query and auth header', async () => {
  const { veldhost, calls } = client([[200, { deploys: [], meta: {} }]]);
  await veldhost.get('/sites/{slug}/deploys', { path: { slug: 'a/b' }, query: { limit: 5 } });
  assert.equal(calls[0].url, 'https://manage.veldhost.eu/api/v1/sites/a%2Fb/deploys?limit=5');
  assert.equal(calls[0].headers.Authorization, 'Bearer mpc_test');
  assert.equal(calls[0].headers['Idempotency-Key'], undefined);
});

test('rejects a missing token or path parameter before any request', async () => {
  assert.throws(() => new Veldhost({ token: '' }), TypeError);
  const { veldhost, calls } = client([]);
  await assert.rejects(veldhost.get('/sites/{slug}/health', { path: { slug: '' } }), TypeError);
  assert.equal(calls.length, 0);
});

test('returns text endpoints as a string', async () => {
  const { veldhost } = client([[200, '$ORIGIN example.com.']]);
  assert.equal(await veldhost.get('/dns/{zone}/export', { path: { zone: 'example.com' } }), '$ORIGIN example.com.');
});

test('paginate follows the cursor and keeps the query', async () => {
  const { veldhost, calls } = client([
    [200, { sites: [{ slug: 'a' }], meta: { has_more: true, next_cursor: 'c2' } }],
    [200, { sites: [{ slug: 'b' }], meta: { has_more: false, next_cursor: null } }],
  ]);
  const slugs = [];
  for await (const site of veldhost.paginate('/sites', { query: { limit: 1 } })) slugs.push(site.slug);
  assert.deepEqual(slugs, ['a', 'b']);
  assert.match(calls[1].url, /limit=1&cursor=c2$/);
});

test('an API error carries type, details and request id', async () => {
  const { veldhost } = client([[422, { error: { ...failure('validation_error').error, details: { ref: ['Bad ref'] } } }]]);
  await assert.rejects(veldhost.post('/sites/{slug}/deploy', { path: { slug: 'shop' } }), (error) => {
    assert.ok(error instanceof VeldhostError);
    assert.deepEqual([error.status, error.type, error.requestId, error.details], [422, 'validation_error', 'req-1', { ref: ['Bad ref'] }]);
    return true;
  });
});

test('a non-JSON error is still a VeldhostError', async () => {
  const { veldhost } = client([[500, '<html>']]);
  await assert.rejects(veldhost.get('/sites'), { name: 'VeldhostError', status: 500, type: 'unknown', message: 'HTTP 500' });
});

test('an idempotent write is retried with the same key', async () => {
  const { veldhost, calls } = client([new TypeError('network'), [503, failure('unavailable')], [202, { status: 'backup_queued' }]]);
  assert.equal((await veldhost.post('/sites/{slug}/backups', { path: { slug: 'shop' } })).status, 'backup_queued');
  const keys = calls.map((call) => call.headers['Idempotency-Key']);
  assert.equal(keys.length, 3);
  assert.ok(keys[0]);
  assert.equal(new Set(keys).size, 1);
});

test('a write without idempotency is never repeated after a failure that may have landed', async () => {
  for (const answer of [new TypeError('network'), [503, failure('unavailable')]]) {
    const { veldhost, calls } = client([answer]);
    await assert.rejects(veldhost.post('/data/warehouse/databases', { body: { name: 'x' } }));
    assert.equal(calls.length, 1);
  }
});

test('a rate limit waits for Retry-After, then gives up after maxRetries', async () => {
  const limited = () => [429, failure('rate_limited'), { 'Retry-After': '1' }];
  const { veldhost, calls } = client([limited(), limited()], { maxRetries: 1 });
  const started = Date.now();
  await assert.rejects(veldhost.get('/sites'), { type: 'rate_limited' });
  assert.ok(Date.now() - started >= 990);
  assert.equal(calls.length, 2);
});

const deploy = (id, status) => ({ id, status });
const list = (...deploys) => [200, { deploys, meta: { has_more: false, next_cursor: null } }];

test('deployAndWait returns its own deploy, not an older or a newer one', async () => {
  const { veldhost, calls } = client([
    list(deploy(7, 'success')),
    [202, { status: 'deploy_queued' }],
    list(deploy(7, 'success')),
    list(deploy(8, 'running'), deploy(7, 'success')),
    list(deploy(9, 'running'), deploy(8, 'failed'), deploy(7, 'success')),
  ]);
  assert.deepEqual(await veldhost.deployAndWait('shop', { ref: 'main', intervalMs: 1 }), deploy(8, 'failed'));
  assert.deepEqual(calls[1].body, { ref: 'main' });
});

test('deployAndWait joins a deploy that is already running', async () => {
  const { veldhost } = client([list(deploy(8, 'running')), [202, { status: 'already_queued' }], list(deploy(8, 'success'))]);
  assert.equal((await veldhost.deployAndWait('shop', { intervalMs: 1 })).id, 8);
});

test('deployAndWait refuses to report another ref as ours', async () => {
  const { veldhost } = client([list(), [202, { status: 'already_queued' }]]);
  await assert.rejects(veldhost.deployAndWait('shop', { ref: 'v2' }), /v2 was not deployed/);
});

test('a wait times out and can be aborted', async () => {
  const running = () => [200, { run: { id: 1, status: 'running' } }];
  await assert.rejects(client([running()]).veldhost.waitForRun(1, { timeoutMs: 1, intervalMs: 5 }), VeldhostTimeoutError);
  await assert.rejects(client([running()]).veldhost.waitForRun(1, { signal: AbortSignal.timeout(20) }), { name: 'TimeoutError' });
});

test('query polls a slow run and rejects a failed one', async () => {
  const slow = client([[202, { run: { id: 4, status: 'running' } }], [200, { run: { id: 4, status: 'succeeded', rows: [[1]] } }]]);
  assert.deepEqual((await slow.veldhost.query(12, 'SELECT 1', { intervalMs: 1 })).rows, [[1]]);
  assert.deepEqual(slow.calls[0].body, { database_id: 12, sql: 'SELECT 1' });
  const failed = client([[200, { run: { id: 5, status: 'failed', error: 'no such table' } }]]);
  await assert.rejects(failed.veldhost.query(12, 'SELECT x'), /no such table/);
});
