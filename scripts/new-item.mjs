#!/usr/bin/env node
/* Tạo khung cho một mục Application UI mới (APPX3), và cả nhóm mới nếu chưa có. Chỉ dùng Node, không thư viện ngoài.

   node scripts/new-item.mjs <nhóm> <tên-khoá> [--prefix ab5] [--dir lib/appui/x5-nhom] [--title "Tên nhóm"] [--desc "Mô tả nhóm"] [--name "Tên mục"]

   Ví dụ, mục mới trong nhóm đã có:   node scripts/new-item.mjs forms otp
          nhóm mới:                    node scripts/new-item.mjs email digest --title "Email & thông báo đẩy" --desc "…"

   Mỗi mục là một file lib/appui/<thư-mục>/NN-<khoá>.js; 00-chung.js của thư mục giữ CSS dùng chung (b) cho các mục trong đó.
   Lệnh này:
   - tìm thư mục đang chứa nhóm (theo g:'<nhóm>'), không có thì dùng lib/appui/x5-<nhóm>/ và tạo 00-chung.js,
     thêm "lib/appui/x5-<nhóm>/*.js" vào manifest.json ngay trước lib/appx.js;
   - tạo file mục mẫu với số thứ tự tiếp theo;
   - nếu nhóm chưa có trong X3SEC (lib/appx.js): thêm section trước nhóm mùa vụ, và gỡ nhóm khỏi PLANNED (lib/found2.js).
   Xong thì viết nội dung thật, chạy node scripts/build.mjs rồi node scripts/test.mjs. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = f => path.join(ROOT, f);
const args = process.argv.slice(2), opt = {}, pos = [];
for (let i = 0; i < args.length; i++) args[i].startsWith('--') ? (opt[args[i].slice(2)] = args[++i]) : pos.push(args[i]);
const [group, key] = pos;
const die = m => { console.error('LỖI: ' + m); process.exit(1); };
if (!group || !key) die('cần <nhóm> <tên-khoá>, ví dụ: node scripts/new-item.mjs map heatzone');
if (!/^[a-z][a-z0-9]*$/.test(group)) die('tên nhóm chỉ gồm chữ thường và số, bắt đầu bằng chữ: ' + group);
if (!/^[a-z][a-z0-9]*$/.test(key)) die('tên khoá chỉ gồm chữ thường và số, bắt đầu bằng chữ: ' + key);

const APPUI = 'lib/appui';
const jsFiles = d => fs.existsSync(P(d)) ? fs.readdirSync(P(d)).filter(f => f.endsWith('.js')).sort() : [];
const found = fs.existsSync(P(APPUI)) ? fs.readdirSync(P(APPUI)).find(d => jsFiles(APPUI + '/' + d).some(f => fs.readFileSync(P(`${APPUI}/${d}/${f}`), 'utf8').includes(`{g:'${group}'`))) : null;
const dir = opt.dir || (found ? `${APPUI}/${found}` : `${APPUI}/x5-${group}`);
const prefix = opt.prefix || group.slice(0, 2) + '5';
if (!/^[a-z][a-z0-9]*$/.test(prefix)) die('tiền tố CSS chỉ gồm chữ thường và số: ' + prefix);
const shared = 'X5' + group.toUpperCase();
const jsKey = 'x5_' + key;
const q = s => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

/* 1. Nhóm: X3SEC và PLANNED */
let appx = fs.readFileSync(P('lib/appx.js'), 'utf8');
const secStart = appx.indexOf('const X3SEC=[');
if (secStart < 0) die('không thấy const X3SEC=[ trong lib/appx.js');
const secEnd = appx.indexOf('];', secStart);
const secSrc = appx.slice(secStart, secEnd);
let newGroup = false;
if (!secSrc.includes(`['${group}',`)) {
  if (!opt.title || !opt.desc) die(`nhóm "${group}" chưa có trong X3SEC; thêm --title "…" và --desc "…" để tạo nhóm mới`);
  const entry = `['${group}','${q(opt.title)}','${q(opt.desc)}'],`;
  const before = appx.indexOf("['seasonal',", secStart);
  appx = before > 0 && before < secEnd ? appx.slice(0, before) + entry + appx.slice(before) : appx.slice(0, secEnd) + ',' + entry.slice(0, -1) + appx.slice(secEnd);
  fs.writeFileSync(P('lib/appx.js'), appx);
  newGroup = true;
  const f2 = fs.readFileSync(P('lib/found2.js'), 'utf8');
  const g2 = f2.replace(new RegExp(`\\['[^'\\]]*','${group}'\\],?`), '').replace(/,\];/, '];');
  if (g2 !== f2) fs.writeFileSync(P('lib/found2.js'), g2);
}

/* 2. Thư mục của nhóm, 00-chung.js và manifest */
if (!fs.existsSync(P(dir + '/00-chung.js'))) {
  fs.mkdirSync(P(dir), { recursive: true });
  const title = opt.title || group;
  fs.writeFileSync(P(dir + '/00-chung.js'), `/* Application UI · ${title}. Tự viết, không thư viện ngoài.
   Mỗi mục một file trong thư mục này: js tự đủ (nút Copy dán nguyên hàm ra trang trống), tiền tố CSS ${prefix}-, hẹn giờ chỉ chạy khi khung hiện ra. */
const ${shared}=\`.${prefix}-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\`;
`);
}
{
  const man = JSON.parse(fs.readFileSync(P('manifest.json'), 'utf8')), entry = dir + '/*.js';
  if (!man.scripts.includes(entry)) {
    const at = man.scripts.indexOf('lib/appx.js');
    man.scripts.splice(at < 0 ? man.scripts.length - 1 : at, 0, entry);
    const s = '{\n  "_": ' + JSON.stringify(man._) + ',\n  "scripts": [\n' + man.scripts.map(x => '    ' + JSON.stringify(x)).join(',\n') +
      '\n  ],\n  "init": [\n' + man.init.map(x => '    ' + JSON.stringify(x)).join(',\n') + '\n  ]\n}\n';
    fs.writeFileSync(P('manifest.json'), s);
  }
}

/* 3. File mục mẫu */
const all = jsFiles(dir);
if (all.some(f => fs.readFileSync(P(dir + '/' + f), 'utf8').includes(`data-js="${jsKey}"`))) die(`khoá ${jsKey} đã có trong ${dir}`);
const chung = fs.readFileSync(P(dir + '/00-chung.js'), 'utf8');
const sharedName = (chung.match(/^const (X\d[A-Z0-9_]*)=/m) || [])[1] || shared;
const num = String(Math.max(0, ...all.map(f => parseInt(f, 10) || 0)) + 1).padStart(2, '0');
const file = `${dir}/${num}-${key}.js`;
const cls = `${prefix}-${key}`;
fs.writeFileSync(P(file), `/* ${num} ── ${opt.name || key} */
(window.APPX3=window.APPX3||[]).push({g:'${group}',
 n:'${q(opt.name || 'Tên ngắn · ' + key)}',d:'Làm gì, khi nào dùng, khi nào tránh.',b:${sharedName},
 css:\`.${cls}{display:grid;gap:10px}.${cls} button{min-height:44px}\`,
 html:'<div class="px-s ${cls}" data-js="${jsKey}"><p class="${cls}-st" role="status">Sẵn sàng.</p><button class="px-b">Thử</button></div>',
 js(r){const st=r.querySelector('.${cls}-st'),b=r.querySelector('button');let n=0;
  b.onclick=()=>{n++;st.textContent='Đã bấm '+n+' lần.'};
  /* Hẹn giờ, nếu có: chỉ chạy khi khung hiện ra. */
  const io=new IntersectionObserver(es=>{const on=es[0].isIntersecting;r.classList.toggle('on',on)});io.observe(r);
  r.__count=()=>n}});
`);

console.log(`Đã tạo ${file}${newGroup ? `, thêm nhóm mới "${group}" vào X3SEC và gỡ khỏi PLANNED` : ''}.`);
console.log('Tiếp theo: viết nội dung thật, rồi chạy node scripts/build.mjs && node scripts/test.mjs');
