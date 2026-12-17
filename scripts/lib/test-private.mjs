import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildPrivate } from '../build-private.mjs';

const output = pathToFileURL(await mkdtemp(join(tmpdir(), 'dot-motion-test-')) + sep);
await buildPrivate(output);
assert.deepEqual(await readdir(new URL('static/', output)), ['robots.txt']);
assert.match(await readFile(new URL('static/robots.txt', output), 'utf8'), /Disallow: \//);
const { default: gateway } = await import(new URL('functions/library.func/serve.cjs', output));

const settings = { passcode: 'private-test-code' };
let handler = gateway.makeGateway(settings);
const server = createServer((req, res) => handler(req, res));
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const base = `http://127.0.0.1:${server.address().port}`;
const get = (path, cookie) => fetch(base + path, { headers: cookie ? { cookie } : {} });
const post = (path, passcode) => fetch(base + path, {
  method: 'POST', redirect: 'manual', body: new URLSearchParams({ passcode }),
});

try {
  const locked = await get('/');
  assert.equal(locked.status, 200);
  assert.match(locked.headers.get('x-robots-tag'), /noindex/);
  assert.match(await locked.text(), /Mở thư viện/);
  for (const path of ['/lib/core.js', '/data/catalog.json', '/library?asset=data/catalog.json']) {
    assert.equal((await get(path)).status, 401);
  }
  assert.equal((await post('/unlock', 'bad-code')).status, 401);
  const unlocked = await post('/library?asset=unlock', settings.passcode);
  assert.equal(unlocked.status, 303);
  assert.equal(unlocked.headers.get('location'), '/');
  const setCookie = unlocked.headers.get('set-cookie');
  assert.match(setCookie, /HttpOnly; SameSite=Strict; Max-Age=21600; Secure/);
  const cookie = setCookie.split(';')[0];
  const page = await get('/', cookie);
  assert.equal(page.status, 200);
  assert.match(page.headers.get('cache-control'), /private, no-store/);
  assert.match(await page.text(), /Thử chuyển động/);
  assert.equal((await get('/data/catalog.json', cookie)).status, 200);
  assert.equal((await get('/lib/core.js', cookie)).status, 200);
  assert.equal((await get('/data/catalog.json', cookie + 'a')).status, 401);
  assert.equal((await get('/library?asset=lib%2F..%2Fserve.cjs', cookie)).status, 404);
  const relocked = await post('/lock', '');
  assert.equal(relocked.status, 303);
  assert.match(relocked.headers.get('set-cookie'), /Max-Age=0/);

  handler = gateway.makeGateway({ passcode: 'rotated-test-code' });
  assert.equal((await get('/data/catalog.json', cookie)).status, 401);
  handler = gateway.makeGateway({});
  assert.equal((await get('/')).status, 503);
  assert.equal((await get('/data/catalog.json', cookie)).status, 503);
} finally {
  server.close();
  await once(server, 'close');
  await rm(output, { recursive: true, force: true });
}
console.log('OK: cổng riêng tư · đăng nhập, tài nguyên có khóa, cookie, khóa lại, đổi mã và cấu hình thiếu');
