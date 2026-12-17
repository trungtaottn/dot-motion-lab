const { createHash, createHmac, timingSafeEqual } = require('node:crypto');
const { readFile } = require('node:fs/promises');
const { extname, join } = require('node:path');

const TTL = 6 * 60 * 60;
const MIME = {
  '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml', '.js': 'text/javascript',
  '.json': 'application/json', '.txt': 'text/plain', '.md': 'text/plain',
};
const hash = value => createHash('sha256').update(value).digest();
const now = () => Math.floor(Date.now() / 1000);
const sign = (key, expiry) => createHmac('sha256', key).update('dot-motion/session/' + expiry).digest('hex');

function sessionIsValid(cookie, key) {
  const match = /(?:^|;\s*)dot_motion_session=(\d{1,12})\.([a-f0-9]{64})(?:;|$)/.exec(cookie || '');
  return !!match && Number(match[1]) > now() &&
    timingSafeEqual(Buffer.from(match[2], 'hex'), Buffer.from(sign(key, match[1]), 'hex'));
}

async function readForm(req) {
  if (!/^application\/x-www-form-urlencoded(?:;|$)/i.test(req.headers['content-type'] || '')) return null;
  const chunks = [];
  let size = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > 2048) return null;
    chunks.push(chunk);
  }
  return new URLSearchParams(Buffer.concat(chunks).toString());
}

function assetName(url) {
  const path = url.pathname === '/library' && url.searchParams.has('asset')
    ? '/' + url.searchParams.get('asset')
    : decodeURIComponent(url.pathname);
  if (path === '/') return 'landing.html';
  if (path === '/gallery' || path === '/library') return 'index.html';
  return path.slice(1);
}

function isLibraryAsset(asset) {
  return /^(?:landing\.html|index\.html|llms\.txt|(?:lib|data|docs|site)\/(?:[\w-]+\/)*[\w.-]+)$/.test(asset) &&
    Object.hasOwn(MIME, extname(asset));
}

function makeGateway({ passcode, secure = true }) {
  const key = passcode ? hash(passcode) : null;
  const cookie = (value, maxAge) =>
    `dot_motion_session=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure ? '; Secure' : ''}`;
  return async (req, res) => {
    const send = (status, body, type = 'text/plain') => {
      res.writeHead(status, { 'Content-Type': type + '; charset=utf-8' });
      res.end(req.method === 'HEAD' ? undefined : body);
    };
    const redirect = (destination = '/') => { res.writeHead(303, { Location: destination }); res.end(); };
    const gate = async (status, destination, message = '') => {
      const [html, styles] = await Promise.all([
        readFile(join(__dirname, 'gate.html'), 'utf8'),
        readFile(join(__dirname, 'site/workbench.css'), 'utf8'),
      ]);
      send(status, html.replace('/* workbench */', () => styles)
        .replace('value="/"', 'value="' + destination + '"')
        .replace('<!-- access-error -->', message), 'text/html');
    };

    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    try {
      let asset;
      try { asset = assetName(new URL(req.url, 'http://localhost')); }
      catch { return send(400, 'Yêu cầu không hợp lệ.'); }
      if (asset === 'robots.txt') return send(200, 'User-agent: *\nDisallow: /\n');
      if (!key) return send(503, 'Thư viện chưa được cấu hình. Vui lòng liên hệ người quản trị.');

      if (req.method === 'POST' && (asset === 'unlock' || asset === 'lock')) {
        if (req.headers['sec-fetch-site'] === 'cross-site') return send(403, 'Yêu cầu không hợp lệ.');
        if (asset === 'lock') {
          res.setHeader('Set-Cookie', cookie('', 0));
          return redirect();
        }
        const form = await readForm(req);
        const target = form?.get('destination');
        const destination = /^\/gallery(?:#[a-z-]{1,32})?$/.test(target) ? target : '/';
        const entered = form?.get('passcode') ?? null;
        if (entered === null || !timingSafeEqual(hash(entered), key)) {
          return await gate(401, destination, '<p class="error" role="alert">Mã truy cập không đúng. Vui lòng thử lại.</p>');
        }
        const expiry = now() + TTL;
        res.setHeader('Set-Cookie', cookie(expiry + '.' + sign(key, expiry), TTL));
        return redirect(destination);
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(405, 'Phương thức không được hỗ trợ.');
      const hasSession = sessionIsValid(req.headers.cookie, key);
      if (asset === 'index.html' && !hasSession) return await gate(200, '/gallery');
      if (asset === 'landing.html' && !hasSession) return await gate(200, '/');
      if (!isLibraryAsset(asset)) return send(404, 'Không tìm thấy.');
      if (!hasSession) return send(401, 'Cần mã truy cập để xem nội dung này.');

      if (/^site\/gallery-[01]\.js$/.test(asset)) {
        res.setHeader('Vary', 'Accept-Encoding');
        const encodings = (req.headers['accept-encoding'] || '').split(',');
        if (encodings.some(encoding => encoding.trim().toLowerCase() === 'gzip')) {
          const compressed = await readFile(join(__dirname, asset + '.gz'));
          res.setHeader('Content-Encoding', 'gzip');
          return send(200, compressed, MIME['.js']);
        }
      }
      let body = await readFile(join(__dirname, asset));
      if (asset === 'index.html' || asset === 'landing.html') {
        body = body.toString().replace('hidden id="lab-logout"', 'id="lab-logout"');
      }
      return send(200, body, MIME[extname(asset)]);
    } catch (err) {
      if (err.code === 'ENOENT' || err.code === 'EISDIR') return send(404, 'Không tìm thấy.');
      return send(500, 'Không thể mở thư viện. Vui lòng thử lại.');
    }
  };
}

module.exports = makeGateway({ passcode: process.env.DOT_MOTION_PASSCODE, secure: true });
module.exports.makeGateway = makeGateway;
