#!/usr/bin/env node
/* Dựng toàn bộ phần sinh ra của kho từ mã nguồn, chỉ bằng Node 18 trở lên, không trình duyệt, không thư viện ngoài:
   - khối <script> trong index.html, theo manifest.json
   - data/catalog.json, data/patterns.json (nạp lib/ trong node:vm với DOM giả tự viết, chạy cùng các hàm dựng trang)
   - data/ids.txt: danh sách id đã công bố, chỉ thêm, không tự bớt
   - llms.txt, data/index/, data/items/, data/code/ cho agent

   node scripts/build.mjs           sinh lại tất cả
   node scripts/build.mjs --check   chỉ kiểm (CI dùng): mọi file khớp mã nguồn, id cũ còn đủ, không vượt trần dung lượng
*/
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLib, expandScripts } from './lib/vm-lib.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const has = f => fs.existsSync(path.join(ROOT, f));
const out = new Map(); // đường dẫn tương đối -> nội dung cần có
const errors = [], warns = [];

/* Trần dung lượng (byte). Vượt là lỗi: agent phải đọc được từng file trong một lần. */
const LIMIT = { llms: 4096, index: 32768, item: 65536, code: 262144 };
/* Loại có nhiều mục: chỉ mục chia theo nhóm, mỗi nhóm một file. */
const SPLIT = new Set(['fx', 'appui']);

/* Tên nhóm theo tiền tố id: tiêu đề chỉ mục + một dòng mô tả. */
const KINDS = {
  fx: ['Hiệu ứng & component', 'Canvas, WebGL và DOM; 12 nhóm mục đích × 11 phong cách.'],
  block: ['Blocks', 'Section landing/website: header, hero, giá, CTA, FAQ, footer…'],
  appui: ['Application UI', 'Primitives, AI kit, bố cục theo khung, mẫu có script, dashboard.'],
  biz: ['Bộ SME & doanh nghiệp', 'Component tự chạy cho quán, tiệm, xưởng Việt Nam (tiền VND, VietQR, chứng từ…).'],
  pattern: ['UX patterns', 'Section, component, layout, mobile; chung và theo 12 ngành.'],
  flow: ['Flows', 'Luồng nhiều màn, mỗi bước trỏ tới pattern.'],
  template: ['Page templates', 'Sơ đồ máy tính/di động, thứ tự khối, chuyển động, câu chữ Việt – Anh.'],
  motion: ['Motion', 'Chuyển màn, micro-interaction, cuộn, spring.'],
  foundation: ['Foundations', 'Quy tắc nền: chữ, màu, khoảng cách, bố cục, nội dung, art direction.'],
  guide: ['Chọn nhanh theo mục đích', 'Mỗi mục đích nên dùng hiệu ứng, chuyển động, bố cục nào.'],
  video: ['Storyboard video', 'Kịch bản mẫu theo tỉ lệ khung và mục đích.'],
  planned: ['Sắp nghiên cứu', 'Nhóm đã đặt chỗ, chưa có nội dung.'],
};

/* ---------- 1. manifest.json → khối script trong index.html ---------- */
const MAN = JSON.parse(rd('manifest.json'));
const BEGIN = '<!-- build:scripts', END = '<!-- /build:scripts -->';
const SCRIPTS = expandScripts(ROOT, MAN.scripts);
{
  for (const x of MAN.scripts) if (x.endsWith('/*.js') && !expandScripts(ROOT, [x]).length) errors.push('manifest.json: ' + x + ' không có file nào');
  const seen = new Set();
  for (const f of SCRIPTS) {
    if (seen.has(f)) errors.push('manifest.json: ' + f + ' bị lặp');
    seen.add(f);
    if (!has(f)) errors.push('manifest.json: không có file ' + f);
  }
  const libFiles = d => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap(x => x.isDirectory() ? libFiles(d + '/' + x.name) : x.name.endsWith('.js') ? [d + '/' + x.name] : []);
  for (const f of libFiles('lib')) if (!seen.has(f)) errors.push(f + ' chưa có trong manifest.json (thêm vào "scripts" đúng thứ tự nạp, hoặc thêm "thư-mục/*.js")');
  if (SCRIPTS[SCRIPTS.length - 1] !== 'lib/boot.js') errors.push('manifest.json: lib/boot.js phải nạp cuối cùng');
}
const html0 = rd('index.html');
const bi = html0.indexOf(BEGIN), ei = html0.indexOf(END);
if (bi < 0 || ei < bi) { console.error('LỖI: index.html thiếu cặp dấu ' + BEGIN + ' … ' + END); process.exit(1); }
const block = BEGIN + ' · sinh từ manifest.json bằng node scripts/build.mjs, đừng sửa tay -->\n'
  + SCRIPTS.map(f => `<script src="${f}"></script>\n`).join('')
  + `<script>bootPage(${JSON.stringify(MAN.init)})</script>\n` + END;
const html = html0.slice(0, bi) + block + html0.slice(ei + END.length);
out.set('index.html', html);

/* ---------- 2. Nạp lib/, chạy hàm dựng trang, xuất catalog và patterns ---------- */
const L = loadLib({ html, scripts: SCRIPTS, read: rd });
const ctx = L.ctx, V = L.V;
const loadErr = L.errors;
out.set('site/logo.svg', L.run('spiroLogo()'));
out.set('site/favicon.svg', L.run('spiroLogo(true)'));
for (const n of MAN.init) {
  if (V('typeof ' + n) !== 'function') { errors.push('manifest.json init: ' + n + ' không phải hàm'); continue; }
  try { L.run(n + '()', 'init:' + n); } catch (e) { errors.push('hàm dựng ' + n + '() lỗi khi xuất dữ liệu: ' + e.message); }
}
let catJson = '{"items":[]}', patJson = '{}';
try {
  const missing = L.run('resolveRefs(buildCatalog())');
  if (missing.length) errors.push('Không tìm thấy hiệu ứng UX: ' + missing.join(', '));
  patJson = L.run('JSON.stringify(uxExport(),null,1)');
  catJson = L.run('JSON.stringify(buildCatalog())');
} catch (e) { errors.push('xuất catalog/patterns lỗi: ' + e.message); }
out.set('data/patterns.json', patJson);
out.set('data/catalog.json', catJson);
const CAT = JSON.parse(catJson);
const P = JSON.parse(patJson);
const TXT = (html.match(/--txt:([^;}]+)/) || [, '#FFF1C9'])[1].trim();

/* ---------- 3. id đã công bố: data/ids.txt chỉ thêm, không tự bớt ---------- */
{
  /* Mục "sắp nghiên cứu" (planned:) là chỗ giữ tạm, sẽ biến mất khi nhóm có nội dung, nên không khoá. */
  const now = new Set(CAT.items.map(r => r.id).filter(x => !x.startsWith('planned:')));
  const lock = has('data/ids.txt') ? rd('data/ids.txt').split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('planned:')) : [];
  const gone = lock.filter(x => !now.has(x));
  if (gone.length) errors.push(`${gone.length} id đã công bố không còn (${gone.slice(0, 5).join(', ')}${gone.length > 5 ? '…' : ''}). ` +
    'Đổi tên mục thì giữ id cũ bằng trường id, vd id:\'' + (gone[0] || '').split(':')[1] + '\'. Xoá hẳn thì xoá dòng đó trong data/ids.txt.');
  out.set('data/ids.txt', [...new Set([...lock, ...now])].sort().join('\n') + '\n');
}

/* Bộ sinh code: cùng cách các nút Copy trong lib/app.js, lib/biz-gallery.js làm, chạy trong ngữ cảnh vm. */
vm.runInContext(`var __gen = (function(TXT){
  const page=(title,body)=>'<!doctype html>\\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title.replace(/</g,'&lt;')+' · Dot Motion Lab</title></head>\\n<body style="margin:0;padding:24px">\\n'+body+'</body></html>\\n';
  const rootVars='--bg:'+PAL[0]+';--ink:'+PAL[1]+';--acc:'+PAL[2]+';--paper:#fff;--dark:#1a1210';
  const kit=()=>document.getElementById('kit').textContent;
  function fx(e){
    if(e.k==='dom')return page(e.n,domCode(e));
    if(e.k==='trans'||e.k==='btn')return page(e.n,overlayCode(e));
    const call=e.f.name+'('+e.a.map(a=>JSON.stringify(a)).join(', ')+')';
    let use='const st = run(document.querySelector("canvas"), '+call+', {pal:'+JSON.stringify(PAL)+'});';
    let body=fxCode([e]);if(e.f===fxShader)body='const GLHEAD='+JSON.stringify(GLHEAD)+';\\nconst SH={'+e.a[0]+':'+JSON.stringify(SH[e.a[0]])+'};\\n'+body;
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
  const motion=(m,css)=>page(m.n,moCode(m,':root{'+rootVars+';--txt:'+TXT+'}\\n'+css));
  return {fx,appui,block,biz,blk,motion};
})(${JSON.stringify(TXT)})`, ctx);
const G = vm.runInContext('__gen', ctx);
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
const MO = V('MO') || [];
const E = V('E') || [], APPX = V('APPX') || [], BLOCKS2 = V('BLOCKS2') || [], BIZ = V('BIZ') || [];
function codeOf(row) {
  const [pre, key] = row.id.split(':');
  try {
    if (pre === 'fx') { const e = E.find(e => (e.id || slug(e.n)) === key); return e && G.fx(e); }
    if (pre === 'appui') { const x = APPX.find(x => x.n === row.name); if (x) return G.appui(x); }
    if (pre === 'block') { const b = BLOCKS2.find(b => b.n === row.name); if (b) return G.block(b); }
    if (pre === 'appui' || pre === 'block') {
      const preview = V('staticPreviews').get(row.name);
      if (preview) return G.blk(row.name, '', preview);
    }
    if (pre === 'motion') { const m = MO.find(m => m.id === key); return m && G.motion(m, motionCss(m)); }
    if (pre === 'biz') { const x = BIZ.find(x => x.id === key); return x && G.biz(x); }
  } catch (e) { codeErr.push(row.id + ': ' + e.message); }
  return undefined;
}
const codeErr = [];

/* CSS của mục motion nằm trong <style> của index.html và các hằng MOCSS*. Lấy đúng phần mục cần, cùng cách moCss() trong
   lib/motion.js làm trên trang: rule có mọi class đều xuất hiện trong html/run của mục, kèm @media bọc ngoài và @keyframes được dùng. */
function cssRules(css) {
  const L = []; let i = 0;
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  while (i < css.length) {
    const a = css.indexOf('{', i); if (a < 0) break;
    let d = 1, j = a + 1;
    for (; j < css.length && d; j++) d += css[j] === '{' ? 1 : css[j] === '}' ? -1 : 0;
    L.push([css.slice(i, a).trim(), css.slice(a + 1, j - 1).trim()]); i = j;
  }
  return L;
}
const MOSRC = cssRules([...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n')
  + ['MOCSS2', 'MOCSS3', 'MOCSS4', 'MOCSS5', 'MOCSS6'].map(n => V('typeof ' + n + "==='string'?" + n + ":''")).join('\n'));
function motionCss(m) {
  const keep = V('moClasses')(m), out = [], used = new Set(), frames = new Map();
  const walk = (rules, wrap) => { for (const [head, body] of rules) {
    if (/^@keyframes/.test(head)) { frames.set(head.split(/\s+/)[1], head + '{' + body + '}'); continue; }
    if (/^@(media|supports|container)/.test(head)) { walk(cssRules(body), head); continue; }
    if (head[0] === '@') continue;
    const sel = head.split(',').map(s => s.trim()).filter(keep).join(',');
    if (!sel) continue;
    for (const a of body.matchAll(/animation(?:-name)?:([^;}]+)/g)) a[1].split(/[\s,]+/).forEach(x => used.add(x));
    const rule = sel.replace(/\.mst\b/g, '.stage') + '{' + body + '}';
    out.push(wrap ? wrap + '{' + rule + '}' : rule);
  } };
  walk(MOSRC, '');
  return out.concat([...frames].filter(([k]) => used.has(k)).map(x => x[1])).join('\n') + '\n';
}

/* ---------- 3. Sinh file ---------- */
const rows = CAT.items;
const groups = {};
const noDetail = [], noCode = [];
const CODEKINDS = new Set(['fx', 'block', 'appui', 'biz', 'motion']);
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
  if (!SPLIT.has(k)) { out.set(`data/index/${k}.md`, head + groups[k].map(line).join('\n') + '\n'); continue; }
  /* Loại nhiều mục: chia theo nhóm để mỗi file vẫn nhỏ. Tên nhóm Application UI lấy từ tiêu đề section trên trang. */
  const TITLE = Object.assign({ primitive: 'Primitives', ai: 'AI kit', layout: 'Bố cục theo khung', script: 'Mẫu có script', icon: 'Bộ icon', dashboard: 'Dashboard dot' },
    Object.fromEntries((V('typeof X3SEC!=="undefined"?X3SEC:[]') || []).map(x => [x[0], x[1]])));
  const by = {};
  for (const r of groups[k]) (by[r.group || 'khác'] = by[r.group || 'khác'] || []).push(r);
  const list = Object.entries(by).map(([g, L]) => {
    const name = k === 'appui' && TITLE[g] ? `${TITLE[g]} (${g})` : g;
    const st = k === 'fx' ? ' · ' + [...new Set(L.map(r => r.style).filter(Boolean))].join(', ') : '';
    out.set(`data/index/${k}/${slug(g)}.md`, `# ${t} · ${name} (${L.length})\n\n${head.split('\n\n').slice(2).join('\n\n')}` + L.map(r => line(Object.assign({}, r, { group: '' }))).join('\n') + '\n');
    return `- [${name}](${k}/${slug(g)}.md): ${L.length} mục${st}`;
  });
  out.set(`data/index/${k}.md`, `# ${t} (${groups[k].length})\n\n> ${d}\n\nChọn nhóm, mở file của nhóm đó.\n\n${list.join('\n')}\n`);
}

const counts = order.map(k => `- [${(KINDS[k] || [k])[0]}](data/index/${k}.md): ${groups[k].length} mục. ${(KINDS[k] || ['', ''])[1]}`).join('\n');
out.set('llms.txt', `# Dot Motion Lab

> Thư viện UI/UX để agent tra cứu khi làm app, website, landing page và video motion: ${rows.length} mục, toàn bộ HTML, CSS, JS thuần, không dependency.

Cách đọc, từ nhẹ tới nặng:
1. Đọc file này, rồi mở chỉ mục của loại cần dùng (mỗi mục một dòng, có id).
2. Mở chi tiết một mục: \`data/items/<tiền tố id>/<phần sau dấu :>.json\` (ví dụ \`fx:dot-morph\` → \`data/items/fx/dot-morph.json\`).
3. Lấy code chạy độc lập: đường dẫn trong trường \`code\` của file chi tiết (hiệu ứng, block, application UI, bộ SME, motion).
4. Trước khi dựng: làm theo \`docs/AGENT.md\` (foundations, ngân sách chuyển động, checklist trước khi giao).
Không nạp cả \`data/catalog.json\` và \`data/patterns.json\` cùng lúc: hai file đó là bản đầy đủ, quá lớn cho một lần đọc.

## Chỉ mục theo loại

${counts}

## Hướng dẫn

- [Hướng dẫn cho agent](docs/AGENT.md): quy trình chọn, dựng và tự kiểm tra
- [Bảng kiểm chi tiết giao diện](docs/CHECKLIST-UI.md): soát trước khi giao
- [Cách đóng góp](docs/CONTRIBUTING.md): thêm mục mới và xuất lại dữ liệu

## Bản đầy đủ

- [catalog.json](data/catalog.json): mọi mục, một dòng JSON mỗi mục
- [patterns.json](data/patterns.json): toàn bộ chi tiết trong một file
`);

/* ---------- 4. Kiểm ---------- */
const ids = rows.map(r => r.id);
const published = new Set(ids);
for (const p of P.patterns) for (const ref of p.refs) {
  if (!published.has(ref) || ref === 'pattern:' + p.id) errors.push(`pattern:${p.id}: liên kết sai ${ref}`);
}
for (const g of P.guide) for (const pick of g.pick) {
  if (!V('findFx')(pick).length) errors.push(`guide:${g.id}: không tìm thấy hiệu ứng ${pick}`);
}
if (noDetail.length) errors.push('Thiếu chi tiết: ' + noDetail.join(', '));
if (noCode.length) errors.push('Thiếu code: ' + noCode.join(', '));
const dup = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
if (dup.length) errors.push('id trùng: ' + dup.join(', '));
const badId = ids.filter(x => !/^[a-z0-9]+:[a-z0-9-]+$/.test(x));
if (badId.length) errors.push('id không hợp lệ cho tên file: ' + badId.join(', '));
if (loadErr.length) errors.push('nạp lib lỗi: ' + loadErr.join(' | '));
if (codeErr.length) errors.push('sinh code lỗi: ' + codeErr.join(' | '));
for (const f of ['lib/catalog.json', 'lib/patterns.json']) if (fs.existsSync(path.join(ROOT, f))) errors.push(f + ' là bản trùng của data/, hãy xoá');
const limitOf = f => f === 'llms.txt' ? LIMIT.llms : f.startsWith('data/index/') ? LIMIT.index : f.startsWith('data/items/') ? LIMIT.item : f.startsWith('data/code/') ? LIMIT.code : 0;
for (const [f, s] of out) {
  const n = Buffer.byteLength(s), lim = limitOf(f);
  if (!lim) continue;
  if (n > lim) errors.push(`${f}: ${n} byte, vượt trần ${lim}`);
  else if (f.startsWith('data/index/') && n > lim * 0.85) warns.push(`${f}: ${n} byte, gần trần ${lim}; nên chia theo nhóm (thêm loại này vào SPLIT)`);
}
/* Mọi thẻ <script> trong file code phải đúng cú pháp JS. */
for (const [f, s] of out) if (f.startsWith('data/code/'))
  for (const m of s.matchAll(/<script(?![^>]*application\/json)[^>]*>([\s\S]*?)<\/script>/g))
    try { new vm.Script(m[1]); } catch (e) { errors.push(`${f}: script sai cú pháp (${e.message})`); }
const indexed = [...out.keys()].filter(f => f.startsWith('data/index/')).reduce((a, f) => a + (out.get(f).match(/^- [a-z0-9]+:/gm) || []).length, 0);
if (indexed !== rows.length) errors.push(`chỉ mục có ${indexed} dòng, catalog có ${rows.length} mục`);

/* Hai mục viết cùng một selector bắt đầu bằng lớp (.ab, .ab .ok) nhưng khác nội dung: dán cả hai vào một trang sẽ đè nhau.
   Viết y hệt nhau (khối CSS dùng chung) thì không tính. */
function cssHeads(css) {
  css = String(css || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
  for (let i = 0; i < 5; i++) css = css.replace(/@(media|supports|container|layer)[^{]*\{((?:[^{}]*\{[^{}]*\})*[^{}]*)\}/g, '$2');
  const R = new Map();
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) for (const sel of m[1].split(',')) {
    const k = sel.trim().replace(/\s+/g, ' ');
    if (/^\.-?[a-zA-Z_]/.test(k)) R.set(k, (R.get(k) || '') + m[2].trim() + ';');
  }
  return R;
}
{
  const own = {};
  const add = (id, css) => { for (const [c, body] of cssHeads(css)) (own[c] = own[c] || []).push([id, body]); };
  E.forEach(e => e.u && add('fx:' + (e.id || slug(e.n)), e.u.css));
  APPX.forEach(x => add('appui:' + (x.id || slug(x.n)), x.css));
  BLOCKS2.forEach(b => add('block:' + (b.id || slug(b.n)), b.css));
  BIZ.forEach(x => add('biz:' + x.id, x.css));
  for (const [c, L] of Object.entries(own)) if (new Set(L.map(x => x[1])).size > 1)
    errors.push(`selector ${c} được ${L.length} mục định nghĩa khác nhau (${L.slice(0, 3).map(x => x[0]).join(', ')}): đặt tiền tố riêng cho mỗi nhóm`);
}

const DIRS = ['data/index', 'data/items', 'data/code'];
const walk = d => { const p = path.join(ROOT, d); if (!fs.existsSync(p)) return []; return fs.readdirSync(p, { withFileTypes: true }).flatMap(x => x.isDirectory() ? walk(d + '/' + x.name) : [d + '/' + x.name]); };

if (CHECK) {
  const disk = new Set([...DIRS.flatMap(walk), ...(fs.existsSync(path.join(ROOT, 'llms.txt')) ? ['llms.txt'] : [])]);
  const stale = [], extra = [];
  for (const [f, s] of out) if (!has(f) || rd(f) !== s) stale.push(f);
  for (const f of disk) if (!out.has(f)) extra.push(f);
  if (stale.length) errors.push(`${stale.length} file chưa khớp mã nguồn (vd ${stale.slice(0, 3).join(', ')}): chạy node scripts/build.mjs rồi commit`);
  if (extra.length) errors.push(`${extra.length} file thừa (vd ${extra.slice(0, 3).join(', ')}): chạy node scripts/build.mjs rồi commit`);
} else {
  for (const d of DIRS) fs.rmSync(path.join(ROOT, d), { recursive: true, force: true });
  for (const [f, s] of out) { const p = path.join(ROOT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); }
}

const size = f => Buffer.byteLength(out.get(f));
const idx = [...out.keys()].filter(f => f.startsWith('data/index/'));
console.log(`${rows.length} mục · llms.txt ${size('llms.txt')} B · chỉ mục ${idx.length} file, lớn nhất ${Math.max(...idx.map(size))} B · ` +
  `code ${[...out.keys()].filter(f => f.startsWith('data/code/')).length} file · chưa có chi tiết ${noDetail.length} · chưa có code ${noCode.length}`);
if (noCode.length) console.log('chưa có code (chỉ có trong index.html): ' + noCode.join(', '));
if (warns.length) console.log('Lưu ý:\n- ' + warns.join('\n- '));
if (errors.length) { console.error('LỖI:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(CHECK ? 'OK: index.html, dữ liệu và file cho agent khớp mã nguồn, id cũ còn đủ, trong trần dung lượng' : 'Đã ghi.');
