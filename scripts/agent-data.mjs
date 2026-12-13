#!/usr/bin/env node
/* Dữ liệu gọn cho agent: llms.txt, chỉ mục ngắn theo loại, chi tiết và code chạy độc lập cho từng mục.
   Đọc data/catalog.json + data/patterns.json và mã nguồn lib/ (nạp trong node:vm với DOM giả tự viết).
   Không cần trình duyệt, không thư viện ngoài, Node 18 trở lên.

   node scripts/agent-data.mjs           sinh lại llms.txt, data/index/, data/items/, data/code/
   node scripts/agent-data.mjs --check   chỉ kiểm: file khớp dữ liệu, không vượt trần dung lượng, id không trùng
*/
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* Trần dung lượng (byte). Vượt là lỗi: agent phải đọc được từng file trong một lần. */
const LIMIT = { llms: 4096, index: 32768, item: 65536, code: 262144 };

/* Tên nhóm theo tiền tố id: tiêu đề chỉ mục + một dòng mô tả. */
const KINDS = {
  fx: ['Hiệu ứng & component', 'Canvas, WebGL và DOM; 12 nhóm mục đích × 11 phong cách.'],
  block: ['Blocks', 'Section landing/website: header, hero, giá, CTA, FAQ, footer…'],
  appui: ['Application UI', 'Primitives, AI kit, bố cục theo khung, mẫu có script, dashboard.'],
  biz: ['Bộ SME & doanh nghiệp', 'Component tự chạy cho quán, tiệm, xưởng Việt Nam (tiền VND, VietQR, chứng từ…).'],
  pattern: ['UX patterns', 'Section, component, layout, mobile; chung và theo 12 ngành.'],
  flow: ['Flows', 'Luồng nhiều màn, mỗi bước trỏ tới pattern.'],
  template: ['Page templates', 'Bố cục cả trang, thứ tự section và lý do.'],
  motion: ['Motion', 'Chuyển màn, micro-interaction, cuộn, spring.'],
  foundation: ['Foundations', 'Quy tắc nền: chữ, màu, khoảng cách, bố cục, nội dung, art direction.'],
  guide: ['Chọn nhanh theo mục đích', 'Mỗi mục đích nên dùng hiệu ứng, chuyển động, bố cục nào.'],
  video: ['Storyboard video', 'Kịch bản mẫu theo tỉ lệ khung và mục đích.'],
  planned: ['Sắp nghiên cứu', 'Nhóm đã đặt chỗ, chưa có nội dung.'],
};

/* ---------- 1. Dữ liệu đã xuất ---------- */
const CAT = JSON.parse(rd('data/catalog.json'));
const P = JSON.parse(rd('data/patterns.json'));

/* ---------- 2. Nạp lib/ trong vm để lấy code chạy độc lập ---------- */
const html = rd('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
const byId = {};
for (const m of html.matchAll(/<(\w+)[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)) byId[m[2]] = m[3];

/* Đối tượng "gì cũng được": gọi, đọc, gán đều không lỗi; lặp ra rỗng. Đủ để các file lib chạy phần khai báo. */
function any() {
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
function el(id) { const o = any(); return new Proxy(o, { get(t, k) { return k === 'textContent' || k === 'innerHTML' ? (byId[id] ?? '') : o[k]; } }); }
const document = new Proxy({}, {
  get(t, k) {
    if (k === 'getElementById') return id => el(id);
    if (k === 'querySelectorAll' || k === 'getElementsByTagName' || k === 'getElementsByClassName') return () => [];
    if (k === 'querySelector') return s => (s === '#blocks' ? any() : null); // blocks2.js gắn UIJS.tabsx/pricex trong khối cần #blocks
    if (k === 'fonts') return { ready: { then() {} }, load: () => ({ then() {} }), add() {} };
    return any();
  },
});
const noop = () => 0;
const ctx = {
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
const loadErr = [];
for (const s of scripts) {
  try { vm.runInContext(rd(s), ctx, { filename: s }); } catch (e) { loadErr.push(s + ': ' + e.message); }
}
const TXT = (html.match(/--txt:([^;}]+)/) || [, '#FFF1C9'])[1].trim();

/* Bộ sinh code: cùng cách các nút Copy trong lib/app.js, lib/biz-gallery.js làm, chạy trong ngữ cảnh vm. */
vm.runInContext(`var __gen = (function(TXT){
  const page=(title,body)=>'<!doctype html>\\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title.replace(/</g,'&lt;')+' · Dot Motion Lab</title></head>\\n<body style="margin:0;padding:24px">\\n'+body+'</body></html>\\n';
  const rootVars='--bg:'+PAL[0]+';--ink:'+PAL[1]+';--acc:'+PAL[2]+';--paper:#fff;--dark:#1a1210';
  const kit=()=>document.getElementById('kit').textContent;
  function fx(e){
    if(e.k==='dom'){const rs=e.u.run?String(e.u.run):'',hp=/uLoop|uCol|uRng/.test(rs)&&typeof uLoop==='function';
      return page(e.n,'<!-- '+e.n+' — Dot Motion Lab · '+e.s+' -->\\n<style>:root{'+rootVars+'}\\n'+(hp?U3CSS+'\\n':'')+(e.u.css||'')+'</style>\\n<div class="stage" style="position:relative;height:360px;display:grid;place-items:center">'+e.u.html+'</div>\\n'+(e.u.run?'<script>\\n'+(hp?[uCol,uLoop,uRng].map(String).join('\\n')+'\\n':'')+'('+e.u.run.toString().replace(/^run/,'function')+')(document.querySelector(".stage"));\\n<\\/script>\\n':''))}
    const call=e.f.name+'('+e.a.map(a=>JSON.stringify(a)).join(', ')+')';
    let use='const st = run(document.querySelector("canvas"), '+call+', {pal:'+JSON.stringify(PAL)+'});';
    let body=String(e.f);if(e.f===fxShader)body='const GLHEAD='+JSON.stringify(GLHEAD)+';\\nconst SH={'+e.a[0]+':'+JSON.stringify(SH[e.a[0]])+'};\\n'+body;
    if(e.k==='trans')use+='\\n// đặt canvas đè lên trang, đổi nội dung ở giữa hiệu ứng:\\nst.onSwap = () => { /* swap page */ };';
    return page(e.n,'<!-- '+e.n+' — Dot Motion Lab, canvas 2D, không thư viện. pal = [nền, mực, accent] -->\\n<canvas style="width:100%;height:400px;display:block"></canvas>\\n<script>\\n'+HELP+'\\n\\n'+body+'\\n\\n'+use+'\\n<\\/script>\\n')}
  function blk(name,css,inner){
    const fxs=[...new Set([...inner.matchAll(/data-fx="(\\w+)"/g)].map(m=>m[1]))].map(n=>({f:window[n]})).filter(x=>typeof x.f==='function');
    const js=[...new Set([...inner.matchAll(/data-js="(\\w+)"/g)].map(m=>m[1]))];
    let code='<!-- '+name+' — Dot Motion Lab -->\\n<style>:root{'+rootVars.replace('--paper','--txt:'+TXT+';--paper')+'}'+kit()+'</style>\\n'+css+inner.trim()+'\\n\\n<script>\\n';
    if(fxs.length)code+=HELP+'\\n\\n'+fxCode(fxs)+'\\nconst PAL='+JSON.stringify(PAL)+';\\ndocument.querySelectorAll("canvas[data-fx]").forEach(cv=>run(cv,window[cv.dataset.fx](...JSON.parse(cv.dataset.a||"[]")),{pal:PAL}));\\n';
    /* UIJS dùng cú pháp method rút gọn: tabs(root){…}. Bọc thẳng trong ngoặc là sai cú pháp, phải thêm "function". */
    const fnSrc=f=>{const t=String(f);return /^(function\\b|async\\b|class\\b|\\(|[\\w$]+\\s*=>)/.test(t)?t:'function '+t};
    js.forEach(k=>{if(UIJS[k])code+='('+fnSrc(UIJS[k])+')(document.querySelector(\\'[data-js="'+k+'"]\\'));\\n'});
    return page(name,code+'<\\/script>\\n')}
  function appui(x){const k=(x.html.match(/data-js="(\\w+)"/)||[])[1];if(k&&!UIJS[k])UIJS[k]=(0,eval)('('+String(x.js).replace(/^js/,'function')+')');
    return blk(x.n,'<style>'+PXBASE+(x.b||'')+x.css+'</style>\\n',x.html)}
  function block(b){return blk(b.n,'<style>'+b.css+'</style>\\n',b.html)}
  function biz(x){const g=x.g,ta=(typeof BZTASTE!=='undefined'&&BZTASTE[g])||'work';
    const data=JSON.parse(JSON.stringify(Object.assign({},x.sample,x.states?{state:x.states[0]}:{})));
    return page(x.n,bzCode(x,data,ta,'light'))}
  return {fx,appui,block,biz,blk};
})(${JSON.stringify(TXT)})`, ctx);
const G = vm.runInContext('__gen', ctx);
const V = n => { try { return vm.runInContext(n, ctx); } catch { return undefined; } };
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const byName = (L, n) => (L || []).find(x => x.name === n);
const byKey = (L, k, v) => (L || []).find(x => x[k] === v);
function detailOf(row) {
  const [pre, key] = row.id.split(':');
  switch (pre) {
    case 'fx': return byName(P.effects, row.name);
    case 'block': return byName(P.blocks && P.blocks.items, row.name);
    case 'appui': return byName(P.appUI, row.name);
    case 'biz': return byKey(P.biz && P.biz.items, 'id', row.id);
    case 'pattern': return byKey(P.patterns, 'id', key);
    case 'flow': return byKey(P.flows, 'id', key);
    case 'template': return byKey(P.pages, 'id', key);
    case 'motion': return byKey(P.motion, 'id', key);
    case 'foundation': return byKey(P.foundations, 'id', key);
    case 'guide': return byKey(P.guide, 'id', key);
    case 'video': return byKey(P.video && P.video.storyboards, 'id', key);
    default: return undefined;
  }
}
const E = V('E') || [], APPX = V('APPX') || [], BLOCKS2 = V('BLOCKS2') || [], BIZ = V('BIZ') || [];
function codeOf(row) {
  const [pre, key] = row.id.split(':');
  try {
    if (pre === 'fx') { const e = E.find(e => slug(e.n) === key); return e && G.fx(e); }
    if (pre === 'appui') { const x = APPX.find(x => x.n === row.name); if (x) return G.appui(x); }
    if (pre === 'block') { const b = BLOCKS2.find(b => b.n === row.name); if (b) return G.block(b); }
    if ((pre === 'appui' || pre === 'block') && STATIC[key]) return G.blk(STATIC[key].name, '', STATIC[key].inner);
    if (pre === 'biz') { const x = BIZ.find(x => x.id === key); return x && G.biz(x); }
  } catch (e) { codeErr.push(row.id + ': ' + e.message); }
  return undefined;
}
const codeErr = [];

/* Block và application UI viết thẳng trong index.html (bộ dot đầu tiên, dashboard): lấy phần .pv theo cặp thẻ div. */
function divEnd(src, start) {
  const re = /<div\b|<\/div>/g; re.lastIndex = start; let depth = 0, m;
  while ((m = re.exec(src))) { depth += m[0] === '</div>' ? -1 : 1; if (depth === 0) return re.lastIndex; }
  return -1;
}
const STATIC = {};
for (const m of html.matchAll(/<div class="blk[^"]*" data-name="([^"]+)">/g)) {
  const end = divEnd(html, m.index); if (end < 0) continue;
  const seg = html.slice(m.index, end), pv = seg.search(/<div class="pv[ "]/); if (pv < 0) continue;
  const pvEnd = divEnd(seg, pv), open = seg.indexOf('>', pv) + 1;
  STATIC[slug(m[1])] = { name: m[1], inner: seg.slice(open, pvEnd - 6).replace(/<canvas\b[^>]*>/g, t => t.replace(/\s(width|height)="[^"]*"/g, '')) };
}

/* ---------- 3. Sinh file ---------- */
const out = new Map(); // đường dẫn tương đối -> nội dung
const rows = CAT.items;
const groups = {};
const noDetail = [], noCode = [];
const CODEKINDS = new Set(['fx', 'block', 'appui', 'biz']);
for (const row of rows) {
  const [pre, key] = row.id.split(':');
  (groups[pre] = groups[pre] || []).push(row);
  const det = detailOf(row);
  const code = CODEKINDS.has(pre) ? codeOf(row) : undefined;
  if (det === undefined && pre !== 'planned') noDetail.push(row.id);
  if (CODEKINDS.has(pre) && !code) noCode.push(row.id);
  const codePath = code ? `data/code/${pre}/${key}.html` : null;
  const item = Object.assign({}, row, { code: codePath, detail: det === undefined ? null : det });
  if (!det && pre !== 'planned') item.note = 'Chi tiết dạng dữ liệu chưa có; xem code trong trường code hoặc trên trang thư viện.';
  out.set(`data/items/${pre}/${key}.json`, JSON.stringify(item) + '\n');
  if (code) out.set(codePath, code);
}

/* Một dòng cho mỗi mục: id | tên | nhóm/phong cách | mục đích | ghi chú ngắn. Đủ để chọn, chi tiết mở theo id. */
const cut = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s; };
function line(r) {
  const tags = [r.group, r.style, r.type, r.industry && r.industry !== 'general' ? r.industry : '', (r.purposes || []).join(','), r.cost ? 'cost ' + r.cost : '', r.for ? [].concat(r.for).join(',') : '', r.ratio]
    .filter(Boolean).join(' · ');
  return `- ${r.id} | ${r.name}${tags ? ' | ' + tags : ''}${r.use || r.desc ? ' | ' + cut(r.use || r.desc, 70) : ''}`;
}
const order = Object.keys(KINDS).filter(k => groups[k]).concat(Object.keys(groups).filter(k => !KINDS[k]));
for (const k of order) {
  const [t, d] = KINDS[k] || [k, ''];
  const hasCode = CODEKINDS.has(k);
  const head = `# ${t} (${groups[k].length})\n\n> ${d}\n\nMỗi dòng: id | tên | nhãn | dùng khi. Chi tiết: \`data/items/${k}/<phần sau dấu :>.json\`${hasCode ? `. Code chạy độc lập: \`data/code/${k}/<phần sau dấu :>.html\` (trường \`code\` trong file chi tiết, null nếu chưa có)` : ''}.\n\n`;
  if (k !== 'fx') { out.set(`data/index/${k}.md`, head + groups[k].map(line).join('\n') + '\n'); continue; }
  /* Hiệu ứng nhiều nhất: chia theo nhóm mục đích để mỗi file vẫn nhỏ. */
  const by = {};
  for (const r of groups[k]) (by[r.group || 'khác'] = by[r.group || 'khác'] || []).push(r);
  const list = Object.entries(by).map(([g, L]) => {
    const st = [...new Set(L.map(r => r.style).filter(Boolean))].join(', ');
    out.set(`data/index/fx/${slug(g)}.md`, `# ${t} · ${g} (${L.length})\n\n${head.split('\n\n').slice(2).join('\n\n')}` + L.map(r => line(Object.assign({}, r, { group: '' }))).join('\n') + '\n');
    return `- [${g}](fx/${slug(g)}.md): ${L.length} mục · ${st}`;
  });
  out.set(`data/index/${k}.md`, `# ${t} (${groups[k].length})\n\n> ${d}\n\nChọn nhóm mục đích, mở file của nhóm đó.\n\n${list.join('\n')}\n`);
}

const counts = order.map(k => `- [${(KINDS[k] || [k])[0]}](data/index/${k}.md): ${groups[k].length} mục. ${(KINDS[k] || ['', ''])[1]}`).join('\n');
out.set('llms.txt', `# Dot Motion Lab

> Thư viện UI/UX để agent tra cứu khi làm app, website, landing page và video motion: ${rows.length} mục, toàn bộ HTML, CSS, JS thuần, không dependency.

Cách đọc, từ nhẹ tới nặng:
1. Đọc file này, rồi mở chỉ mục của loại cần dùng (mỗi mục một dòng, có id).
2. Mở chi tiết một mục: \`data/items/<tiền tố id>/<phần sau dấu :>.json\` (ví dụ \`fx:dot-morph\` → \`data/items/fx/dot-morph.json\`).
3. Lấy code chạy độc lập: đường dẫn trong trường \`code\` của file chi tiết (hiệu ứng, block, application UI, bộ SME).
4. Trước khi dựng: làm theo \`docs/AGENT.md\` (foundations, ngân sách chuyển động, checklist trước khi giao).
Không nạp cả \`data/catalog.json\` và \`data/patterns.json\` cùng lúc: hai file đó là bản đầy đủ, quá lớn cho một lần đọc.

## Chỉ mục theo loại

${counts}

## Hướng dẫn

- [Hướng dẫn cho agent](docs/AGENT.md): quy trình chọn, dựng và tự kiểm tra
- [Cách đóng góp](docs/CONTRIBUTING.md): thêm mục mới và xuất lại dữ liệu

## Bản đầy đủ

- [catalog.json](data/catalog.json): mọi mục, một dòng JSON mỗi mục
- [patterns.json](data/patterns.json): toàn bộ chi tiết trong một file
`);

/* ---------- 4. Kiểm ---------- */
const errors = [];
const ids = rows.map(r => r.id);
const dup = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
if (dup.length) errors.push('id trùng: ' + dup.join(', '));
const badId = ids.filter(x => !/^[a-z0-9]+:[a-z0-9-]+$/.test(x));
if (badId.length) errors.push('id không hợp lệ cho tên file: ' + badId.join(', '));
if (loadErr.length) errors.push('nạp lib lỗi: ' + loadErr.join(' | '));
if (codeErr.length) errors.push('sinh code lỗi: ' + codeErr.join(' | '));
for (const f of ['lib/catalog.json', 'lib/patterns.json']) if (fs.existsSync(path.join(ROOT, f))) errors.push(f + ' là bản trùng của data/, hãy xoá');
for (const [f, s] of out) {
  const n = Buffer.byteLength(s), lim = f === 'llms.txt' ? LIMIT.llms : f.startsWith('data/index/') ? LIMIT.index : f.startsWith('data/items/') ? LIMIT.item : LIMIT.code;
  if (n > lim) errors.push(`${f}: ${n} byte, vượt trần ${lim}`);
}
/* Mọi thẻ <script> trong file code phải đúng cú pháp JS. */
for (const [f, s] of out) if (f.startsWith('data/code/'))
  for (const m of s.matchAll(/<script(?![^>]*application\/json)[^>]*>([\s\S]*?)<\/script>/g))
    try { new vm.Script(m[1]); } catch (e) { errors.push(`${f}: script sai cú pháp (${e.message})`); }
const indexed = [...out.keys()].filter(f => f.startsWith('data/index/')).reduce((a, f) => a + (out.get(f).match(/^- [a-z0-9]+:/gm) || []).length, 0);
if (indexed !== rows.length) errors.push(`chỉ mục có ${indexed} dòng, catalog có ${rows.length} mục`);

const DIRS = ['data/index', 'data/items', 'data/code'];
const walk = d => { const p = path.join(ROOT, d); if (!fs.existsSync(p)) return []; return fs.readdirSync(p, { withFileTypes: true }).flatMap(x => x.isDirectory() ? walk(d + '/' + x.name) : [d + '/' + x.name]); };

if (CHECK) {
  const disk = new Set([...DIRS.flatMap(walk), ...(fs.existsSync(path.join(ROOT, 'llms.txt')) ? ['llms.txt'] : [])]);
  const stale = [], extra = [];
  for (const [f, s] of out) if (!disk.has(f) || rd(f) !== s) stale.push(f);
  for (const f of disk) if (!out.has(f)) extra.push(f);
  if (stale.length) errors.push(`${stale.length} file cũ hoặc thiếu (vd ${stale.slice(0, 3).join(', ')}): chạy node scripts/agent-data.mjs`);
  if (extra.length) errors.push(`${extra.length} file thừa (vd ${extra.slice(0, 3).join(', ')}): chạy node scripts/agent-data.mjs`);
} else {
  for (const d of DIRS) fs.rmSync(path.join(ROOT, d), { recursive: true, force: true });
  for (const [f, s] of out) { const p = path.join(ROOT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); }
}

const size = f => Buffer.byteLength(out.get(f));
const idx = [...out.keys()].filter(f => f.startsWith('data/index/'));
console.log(`${rows.length} mục · llms.txt ${size('llms.txt')} B · chỉ mục ${idx.length} file, lớn nhất ${Math.max(...idx.map(size))} B · ` +
  `code ${[...out.keys()].filter(f => f.startsWith('data/code/')).length} file · chưa có chi tiết ${noDetail.length} · chưa có code ${noCode.length}`);
if (noCode.length) console.log('chưa có code (chỉ có trong index.html): ' + noCode.join(', '));
if (errors.length) { console.error('LỖI:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(CHECK ? 'OK: dữ liệu agent khớp và trong trần dung lượng' : 'Đã ghi.');
