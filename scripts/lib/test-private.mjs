import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { Script } from 'node:vm';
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
const post = (path, passcode, destination = '/') => fetch(base + path, {
  method: 'POST', redirect: 'manual', body: new URLSearchParams({ passcode, destination }),
});

try {
  const locked = await get('/');
  assert.equal(locked.status, 200);
  assert.match(locked.headers.get('x-robots-tag'), /noindex/);
  const lockedHtml = await locked.text();
  assert.match(lockedHtml, /Mở thư viện/);
  assert.match(lockedHtml, /--wb-red:/);
  assert.match(lockedHtml, /function drawBloom/);
  assert.match(lockedHtml, /<img src="data:image\/svg\+xml;base64,/);
  assert.match(lockedHtml, /href="data:image\/svg\+xml;base64,/);
  assert.match(await (await get('/gallery')).text(), /name="destination" value="\/gallery"/);
  const retry = await post('/unlock', 'bad-code', '/gallery#app-ui');
  assert.equal(retry.status, 401);
  assert.match(await retry.text(), /value="\/gallery#app-ui"/);
  const deepLink = await post('/unlock', settings.passcode, '/gallery#app-ui');
  assert.equal(deepLink.headers.get('location'), '/gallery#app-ui');
  assert.equal((await post('/unlock', settings.passcode, 'https://example.com')).headers.get('location'), '/');
  for (const path of ['/site/gallery-0.js', '/site/gallery-1.js', '/lib/core.js', '/data/catalog.json', '/library?asset=data/catalog.json',
    '/site/logo.svg', '/site/favicon.svg', '/site/workbench.css', '/site/landing.js', '/data/code/fx/halftone-wave.html']) {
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
  const landing = await page.text();
  for (const kind of ['effect', 'app-ui', 'block', 'motion']) assert.ok(landing.includes(`data-count="${kind}"`));
  for (const section of ['motion', 'app-ui', 'blocks', 'ux']) assert.ok(landing.includes(`href="/gallery#${section}"`));
  assert.match(landing, /data-demo="wave".*Halftone wave/);
  assert.match(landing, /data-demo="spring".*Spring grid/);
  for (const path of ['/gallery', '/library?asset=gallery', '/index.html']) {
    const response = await get(path, cookie);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /data-default-palette="Tết"/);
    assert.match(html, /href="landing.html"/);
    assert.doesNotMatch(html, /href="\.\/"/);
    assert.match(html, /href="#motion"/);
    assert.match(html, /id="gq"/);
    assert.doesNotMatch(html, /<script src="lib\//);
    assert.deepEqual([...html.matchAll(/<script defer src="(site\/gallery-\d.js)"/g)].map(m => m[1]),
      ['site/gallery-0.js', 'site/gallery-1.js']);
    assert.match(html, /<form id="lab-logout"/);
  }
  for (const name of ['gallery-0', 'gallery-1']) {
    const url = base + '/site/' + name + '.js';
    const js = await fetch(url, { headers: { cookie, 'accept-encoding': 'gzip' } });
    assert.equal(js.headers.get('content-encoding'), 'gzip');
    const plain = await fetch(url, { headers: { cookie, 'accept-encoding': 'identity' } });
    assert.equal(plain.headers.get('content-encoding'), null);
    assert.equal(js.status, 200);
    const source = await js.text();
    assert.equal(await plain.text(), source);
    new Script(source);
    if (name === 'gallery-1') assert.match(source, /bootPage\(\[.*\]\)$/);
  }
  for (const icon of ['site/logo.svg', 'site/favicon.svg']) {
    assert.ok(landing.includes(icon));
    const response = await get('/' + icon, cookie);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^image\/svg\+xml/);
  }
  assert.equal((await get('/site/workbench.css', cookie)).status, 200);
  assert.equal((await get('/site/landing.js', cookie)).status, 200);
  assert.equal((await get('/site/gallery.css', cookie)).status, 200);
  assert.equal((await get('/site/bloom.js', cookie)).status, 200);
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
