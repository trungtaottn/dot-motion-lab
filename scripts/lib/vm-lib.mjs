/* Nạp lib/ trong node:vm với DOM giả tự viết, để xuất dữ liệu và code không cần trình duyệt.
   Chỉ dùng module có sẵn của Node 18 trở lên. */
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';

/* Đối tượng "gì cũng được": gọi, đọc, gán đều không lỗi; lặp ra rỗng. Đủ để các file lib chạy phần khai báo và hàm dựng trang. */
export function any() {
  const f = function () { return any(); };
  return new Proxy(f, {
    get(t, k) {
      if (k === Symbol.iterator) return function* () {};
      if (k === Symbol.toPrimitive) return () => '';
      if (k === 'length') return 0;
      if (k === 'then') return undefined;
      if (k === 'textContent' || k === 'innerHTML' || k === 'value' || k === 'className') return '';
      return any();
    },
    set() { return true; }, apply() { return any(); }, construct() { return any(); }, has() { return true; },
  });
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
export const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => e[0] === '#'
  ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e] ?? m));

/* Vị trí kết thúc của thẻ mở tại start (đếm thẻ lồng cùng tên). */
export function tagEnd(src, start, tag) {
  const re = new RegExp('<' + tag + '\\b|</' + tag + '>', 'g'); re.lastIndex = start; let d = 0, m;
  while ((m = re.exec(src))) { d += m[0][1] === '/' ? -1 : 1; if (d === 0) return re.lastIndex; }
  return -1;
}

/* Các .blk viết thẳng trong một section của index.html: dataset và đoạn mô tả .bh p (bỏ dòng nhãn .ntag). */
export function staticBlocks(html, sec) {
  const a = html.indexOf('<section id="' + sec + '"'); if (a < 0) return [];
  const src = html.slice(a, tagEnd(html, a, 'section')), R = [];
  for (const m of src.matchAll(/<div class="blk(?: [^"]*)?"([^>]*)>/g)) {
    const seg = src.slice(m.index, tagEnd(src, m.index, 'div')), dataset = {};
    for (const x of m[1].matchAll(/data-([\w-]+)="([^"]*)"/g)) dataset[x[1].replace(/-(\w)/g, (_, c) => c.toUpperCase())] = decode(x[2]);
    const pm = seg.match(/<div class="bh"[^>]*>[\s\S]*?<p(?![^>]*\bntag\b)[^>]*>([\s\S]*?)<\/p>/), pin = pm ? pm[1] : null;
    const p = pin === null ? null : { textContent: decode(pin.replace(/<[^>]*>/g, '')), firstChild: { textContent: decode(pin.split('<')[0]) } };
    const start = seg.search(/<div class="pv[ "]/);
    const pv = start < 0 ? null : { innerHTML: seg.slice(seg.indexOf('>', start) + 1, tagEnd(seg, start, 'div') - 6) };
    R.push({ dataset, inner: seg, querySelector: q => q === '.pv' ? pv : (q === '.bh p' || q === '.bh p:not(.ntag)' ? p : null) });
  }
  return R;
}

/* Nạp các file theo thứ tự trong ngữ cảnh mới. read(f) trả nội dung file. */
export function loadLib({ html, scripts, read }) {
  const byId = {};
  for (const m of html.matchAll(/<(\w+)[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)) byId[m[2]] = m[3];
  const el = id => {
    const o = any();
    return new Proxy(o, {
      get(t, k) { return k === 'textContent' || k === 'innerHTML' ? (byId[id] ?? '') : o[k]; },
      set(t, k, v) { if (k === 'textContent' || k === 'innerHTML') byId[id] = String(v); return true; },
    });
  };
  let ctx;
  const V = n => { try { return vm.runInContext(n, ctx); } catch { return undefined; } };
  /* Hai truy vấn buildCatalog đọc phần tĩnh của trang; trả đúng như oldMeta() đã đánh dấu trong trình duyệt. */
  const QSA = {
    '#blocks .blk[data-name], #app-ui .blk[data-name]': () => [...staticBlocks(html, 'blocks'), ...staticBlocks(html, 'app-ui')],
    '#blocks .blk[data-old]': () => {
      const OM = V('typeof OLDMETA!=="undefined"?OLDMETA:null') || {};
      return staticBlocks(html, 'blocks').filter(b => !b.dataset.kind && OM[b.dataset.name])
        .map(b => Object.assign(b, { dataset: Object.assign(b.dataset, { kind: OM[b.dataset.name][0], old: '1' }) }));
    },
    '#app-ui .blk:not([data-pxi])': () => staticBlocks(html, 'app-ui').filter(b => !('pxi' in b.dataset)),
  };
  const document = new Proxy({}, {
    get(t, k) {
      if (k === 'getElementById') return id => el(id);
      if (k === 'querySelectorAll') return q => (QSA[q] ? QSA[q]() : []);
      if (k === 'getElementsByTagName' || k === 'getElementsByClassName') return () => [];
      if (k === 'querySelector') return s => (s === '#blocks' ? any() : null); // blocks2.js gắn UIJS.tabsx/pricex trong khối cần #blocks
      if (k === 'fonts') return { ready: { then() {} }, load: () => ({ then() {} }), add() {} };
      return any();
    },
  });
  const noop = () => 0;
  ctx = {
    document, console: { log() {}, warn() {}, error() {}, info() {} },
    setTimeout: noop, clearTimeout: noop, setInterval: noop, clearInterval: noop, requestAnimationFrame: noop, cancelAnimationFrame: noop,
    matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }), addEventListener() {}, removeEventListener() {},
    navigator: any(), location: { hash: '', href: '', search: '' }, localStorage: { getItem: () => null, setItem() {} },
    getComputedStyle: () => ({ getPropertyValue: () => '' }), innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1,
    performance: { now: () => 0 }, IntersectionObserver: class { observe() {} unobserve() {} disconnect() {} },
    ResizeObserver: class { observe() {} unobserve() {} disconnect() {} }, MutationObserver: class { observe() {} disconnect() {} },
    CustomEvent: class {}, Event: class {}, HTMLElement: class {}, customElements: { define() {}, get() {} }, Image: class {},
    URL, Blob: class {}, TextEncoder, TextDecoder, structuredClone, Intl, scrollTo() {}, history: any(),
    CSS: { supports: () => true, escape: s => s }, fetch: () => Promise.reject(new Error('offline')),
  };
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  const errors = [];
  for (const s of scripts) {
    try { vm.runInContext(read(s), ctx, { filename: s }); } catch (e) { errors.push(s + ': ' + e.message); }
  }
  const run = (code, name) => vm.runInContext(code, ctx, { filename: name || 'build' });
  return { ctx, run, V, errors, byId };
}

/* Mục trong "scripts" của manifest.json: một file, hoặc "thư-mục/*.js" = mọi file .js trong thư mục đó, theo thứ tự tên. */
export function expandScripts(root, list) {
  return list.flatMap(x => {
    if (!x.endsWith('/*.js')) return [x];
    const dir = x.slice(0, -5), p = path.join(root, dir);
    return fs.existsSync(p) ? fs.readdirSync(p).filter(f => f.endsWith('.js')).sort().map(f => dir + '/' + f) : [];
  });
}
