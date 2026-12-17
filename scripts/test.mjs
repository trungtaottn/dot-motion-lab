#!/usr/bin/env node
/* Kiểm nhanh, tự viết, chỉ dùng Node 18 trở lên (không jsdom, không trình duyệt, không thư viện ngoài).
   Chạy sau node scripts/build.mjs (đọc data/code/ do build sinh ra).

   node scripts/test.mjs

   1. Hình dạng mục Application UI: có tên, mô tả, html, css; khoá data-js khớp và không trùng; nhóm có trong X3SEC.
   2. Code chạy độc lập (data/code/**.html), đúng thứ nút Copy dán ra: chạy từng <script> trong trình duyệt giả,
      gọi thử mọi hàm xử lý sự kiện và hẹn giờ một lần. Lỗi "X is not defined" nghĩa là code chưa tự đủ: lỗi.
      Lỗi khác (do DOM giả không có thật) bỏ qua, vì phần đó cần trình duyệt thật.
   3. Quy tắc viết: không transition all, keyframes không đổi kích thước/vị trí bố cục, nút phải có chữ hoặc aria-label,
      ảnh phải có alt. */
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLib, expandScripts } from './lib/vm-lib.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const errors = [];
const t0 = Date.now();

/* ---------- 1. Hình dạng mục ---------- */
const MAN = JSON.parse(rd('manifest.json'));
const L = loadLib({ html: rd('index.html'), scripts: expandScripts(ROOT, MAN.scripts), read: rd });
for (const e of L.errors) errors.push('nạp lib: ' + e);
L.run(`{
  const active=(tops,end=false,target=-1)=>navActiveIndex(tops,220,812,end,target);
  if(active([240,700])!==0||active([-600,240,700])!==1||active([-600,520],true)!==1||
     active([-600,240,240])!==1||active([-600,240,240],false,2)!==2||
     active([-600,-200,240],false,1)!==2)throw Error('Sai nhóm khi cuộn hoặc nhảy đến tiêu đề');
  const saved={document,IntersectionObserver,mountEffect};
  let observe,focus,mounts=0;
  const fig={dataset:{}};
  const root={querySelectorAll:()=>[fig],addEventListener:(type,fn)=>{if(type==='focusin')focus=fn}};
  document={getElementById:()=>root};
  IntersectionObserver=class{constructor(fn){observe=fn} observe(){} unobserve(){}};
  mountEffect=()=>mounts++;
  buildEffects();
  observe([{target:fig,isIntersecting:false}]);
  if(mounts)throw Error('Khởi động mẫu ngoài màn hình');
  focus({target:{closest:()=>({querySelector:()=>fig})}});
  observe([{target:fig,isIntersecting:true},{target:{dataset:{}},isIntersecting:true}]);
  if(mounts!==2)throw Error('Không khởi động mỗi mẫu đúng một lần');
  Object.assign(globalThis,saved);
}`, 'gallery');

L.run(`{
  const saved={document,addEventListener,requestAnimationFrame,scrollTo,history,navSync};
  const clickHandlers={}, hashHandlers={}, frames=[], scrolls=[];
  const heading={focus(opts){this.focused=opts.preventScroll}};
  const section={id:'motion',hidden:true,querySelector:()=>heading,getBoundingClientRect:()=>({top:650})};
  addEventListener=(type,fn)=>hashHandlers[type]=fn;
  document={
    addEventListener:(type,fn)=>clickHandlers[type]=fn,
    getElementById:id=>id==='motion'?section:{},
    querySelectorAll:sel=>sel==='.view'?[section]:[],
    querySelector:sel=>sel==='#view-title'?heading:{offsetHeight:120},
  };
  requestAnimationFrame=fn=>frames.push(fn);
  scrollTo=(x,y)=>scrolls.push(y);
  history={state:null,pushState(state,unused,hash){this.state=state;location.hash=hash}};
  navSync=()=>{};
  globalThis.scrollY=0;
  bindGalleryRoutes();
  const click=()=>clickHandlers.click({target:{closest:()=>({hash:'#motion'})},button:0,preventDefault(){}});
  click(); frames.shift()();
  if(section.hidden||scrolls.pop()!==0||!heading.focused)throw Error('Liên kết Motion không cuộn đến thư viện');
  click(); frames.shift()();
  if(scrolls.pop()!==0)throw Error('Liên kết Motion không cuộn lại khi đã chọn');
  const shortcutState=history.state;
  history.state=null; location.hash='#guide'; hashHandlers.hashchange();
  if(scrolls.pop()!==0)throw Error('Chuyển tab thường đổi hành vi cuộn');
  history.state=shortcutState; location.hash='#motion'; hashHandlers.popstate(); hashHandlers.hashchange();
  if(section.hidden||scrolls.length||frames.length)throw Error('Forward ghi đè vị trí cuộn đã lưu');
  history.state=null;
  location.hash=''; hashHandlers.hashchange();
  if(scrolls.pop()!==0||frames.length)throw Error('Quay lại trang đầu không cuộn về đầu');
  Object.assign(globalThis,saved);
  delete globalThis.scrollY;
}`, 'gallery routes');
L.run(`{
  const all={query:'',industry:'all',type:'all',topic:''};
  const {patterns,flows,pages}=uxMatches(all);
  if(patterns.length!==UXP.length||flows.length!==UXFLOWS.length||pages.length!==UXPAGES.length)
    throw Error('Bộ lọc mặc định làm mất mẫu');
  const topic=patterns[0].cat,subset=uxMatches({...all,topic});
  if(!subset.patterns.length||subset.patterns.some(p=>p.cat!==topic)||subset.flows.length||subset.pages.length)
    throw Error('Lọc theo chủ đề vẫn hiển thị nội dung khác');
  const item=patterns.find(p=>p.ind);
  const narrowed=uxMatches({query:item.name,industry:item.ind,type:item.type,topic:item.cat});
  if(!narrowed.patterns.includes(item)||narrowed.patterns.some(p=>p.ind!==item.ind||p.type!==item.type))
    throw Error('Các điều kiện lọc mẫu UX không kết hợp đúng');
}`, 'UX facets');
// Exercise the landing wrapper separately: the gallery engine calls frame even with a frozen clock.
{
  const reduced = { matches: true, addEventListener(type, fn) { this.change = fn; } };
  const link = { hash: '#app-ui' };
  const button = {
    dataset: { demo: 'spring' },
    addEventListener(type, fn) { this.select = fn; },
    getAttribute() { return 'false'; }, setAttribute() {},
  };
  let frame;
  const times = [];
  const canvas = {
    addEventListener() {}, getContext: () => ({ setTransform() {} }),
    getBoundingClientRect: () => ({width: 320, height: 320}),
  };
  vm.runInNewContext(rd('lib/core.js') + '\n' + rd('site/landing.js'), {
    devicePixelRatio: 1, performance: { now: () => 0 },
    requestAnimationFrame(fn) { frame = fn; },
    ResizeObserver: class { constructor(fn) { this.observe = fn; } },
    IntersectionObserver: class { observe() {} },
    document: {
      getElementById: id => id === 'sample' ? canvas : ({ addEventListener() {}, setAttribute() {} }),
      querySelectorAll: selector => selector === '[data-demo]' ? [button] : selector.startsWith('a[') ? [link] : [],
    },
    location: { protocol: 'file:' }, matchMedia: () => reduced,
    DMI: { svg() {} }, fxHalftoneWave() {}, fxDottedWaves() {},
    fxSpring: () => ({ init() {}, frame(st) { times.push(st.t); } }),
  });
  if (link.href !== 'index.html#app-ui') throw Error('Liên kết ngoại tuyến không đến đúng chuyên mục');
  button.select();
  frame(16);
  frame(32);
  if (times.length !== 1) throw Error('Spring phải vẽ đúng một khung khi giảm chuyển động');
  reduced.matches = false;
  reduced.change();
  frame(48);
  if (!(times[1] > times[0])) throw Error('Đồng hồ không chạy lại sau khi tắt giảm chuyển động');
}
const APPX = L.V('APPX') || [];
const SEC = new Set(['primitive', 'ai', 'layout', 'script', 'icon', ...(L.V('typeof X3SEC!=="undefined"?X3SEC:[]') || []).map(x => x[0])]);
const keys = {};
for (const x of APPX) {
  const who = 'Application UI "' + (x.n || '?') + '"';
  for (const f of ['n', 'd', 'html']) if (!x[f] || typeof x[f] !== 'string') errors.push(`${who}: thiếu ${f}`);
  if (x.g && !SEC.has(x.g)) errors.push(`${who}: nhóm "${x.g}" chưa có trong X3SEC (lib/appx.js)`);
  if (x.js) {
    const k = (String(x.html).match(/data-js="(\w+)"/) || [])[1];
    if (!k) errors.push(`${who}: có js nhưng html không có data-js="…"`);
    else if (keys[k]) errors.push(`${who}: khoá data-js "${k}" trùng với "${keys[k]}"`);
    else keys[k] = x.n;
  }
}

L.run(`{
  const saved={matchMedia,ResizeObserver,IntersectionObserver,requestAnimationFrame,cancelAnimationFrame};
  let resize,intersect,change,frame=null,width=0,draws=0;
  const media={matches:true,addEventListener(t,fn){change=fn},removeEventListener(){change=null}};
  matchMedia=()=>media;
  ResizeObserver=class{observe(){} constructor(fn){resize=fn}};
  IntersectionObserver=class{observe(){} constructor(fn){intersect=fn}};
  requestAnimationFrame=fn=>{if(frame)throw Error('uLoop: hai vòng vẽ');frame=fn;return 1};
  cancelAnimationFrame=()=>frame=null;
  const step=now=>{const fn=frame;frame=null;fn(now)};
  const cv={isConnected:true,classList:{add(){}},getBoundingClientRect:()=>({width,height:90}),getContext:()=>({setTransform(){}})};
  const state=uLoop({querySelector:()=>cv,addEventListener(){}},()=>draws++);
  intersect([{isIntersecting:true}]);
  if(frame)throw Error('uLoop: canvas chưa có kích thước');
  width=120;resize();step(100);
  if(draws!==1||frame||state.t)throw Error('uLoop: thiếu khung tĩnh');
  width=200;resize();step(200);
  if(draws!==2||frame||state.w!==200)throw Error('uLoop: mất hình sau khi đổi kích thước');
  media.matches=false;change();step(300);step(320);
  if(!frame||state.t!==.02)throw Error('uLoop: không chạy lại khi đổi tùy chọn');
  intersect([{isIntersecting:false}]);resize();
  if(frame||change)throw Error('uLoop: vẫn chạy ngoài màn hình');
  intersect([{isIntersecting:true}]);step(400);
  media.matches=true;change();step(420);
  if(frame||state.t!==.02)throw Error('uLoop: không dừng khi bật giảm chuyển động');
  intersect([{isIntersecting:false}]);
  media.matches=false;
  const controls={select:{value:'work'},button:{},output:{}};
  const orb={querySelector:key=>controls[key]};
  let firstX;
  cv.getContext=()=>({setTransform(){},clearRect(){firstX=null},beginPath(){},arc(x){firstX??=x},fill(){}});
  UIC.find(x=>x.id==='libraries-thinking-orbs').run({querySelector:key=>key==='canvas'?cv:orb,addEventListener(){}});
  intersect([{isIntersecting:true}]);step(500);
  media.matches=true;change();step(520);
  const original=firstX;
  controls.select.value='search';controls.select.onchange();
  if(frame)step(540);
  if(original===firstX||frame||!controls.button.hidden)throw Error('Quả cầu không đổi hoạt động khi giảm chuyển động');
  media.matches=false;change();step(560);
  if(!frame||controls.button.hidden)throw Error('Quả cầu không chạy lại khi tắt giảm chuyển động');
  intersect([{isIntersecting:false}]);
  Object.assign(globalThis,saved);
}`, 'uLoop');

// Kiểm tra tương tác trong bản sao độc lập, không dùng biến của thư viện.
{
  const studies=L.V("E.filter(e=>e.u?.html.includes('ms-lab ')).map(e=>({id:e.id,input:metaOf(e).input}))");
  const gallery=L.run('uicCss()');
  if(gallery.split('.ms-lab{').length!==2)throw Error('CSS chung của mẫu chất liệu phải xuất đúng một lần');
  for(const e of studies){
    const src=rd('data/code/fx/'+e.id+'.html');
    if(!src.includes('.ms-lab{')||!src.includes('prefers-reduced-motion')||!gallery.includes('.ms-'+e.id+'{'))
      throw Error(e.id+': thiếu CSS khi chép hoặc xem trong thư viện');
    const element=()=>({
      setAttribute(k,v){this[k]=String(v)},getAttribute(k){return this[k]},
      style:{setProperty(k,v){this[k]=v}},classList:{toggle(k,on){this[k]=on}}
    });
    const fields={}, paths=Array.from({length:29},element);
    const stage={querySelector:s=>fields[s]??=element(),querySelectorAll:()=>paths};
    const input=stage.querySelector('input'),button=stage.querySelector('button');
    const range=src.match(/type="range" min="(-?\d+)" max="(\d+)" value="(\d+)" data-unit="([^"]+)"/);
    if(!e.input.includes(range?'phím mũi tên':'Enter'))
      throw Error(e.id+': thiếu thông tin điều khiển bằng phím');
    if(range)Object.assign(input,{value:range[3],dataset:{unit:range[4]}});
    stage.querySelector('[role=status]').dataset={on:'bật',off:'tắt'};
    vm.runInNewContext(src.match(/<script>([\s\S]+?)<\/script>/)[1],{document:{querySelector:()=>stage}});
    if(range){
      for(const v of [range[1],range[2]]){
        input.value=v;
        input.oninput();
        if(fields['.ms-value'].textContent!==v+range[4]||!input['aria-valuetext'].startsWith(v+range[4]))
          throw Error(e.id+': lệch số hiển thị và giá trị hỗ trợ đọc màn hình');
        if(e.id==='liquid-bridge'&&Boolean(fields.path.d)!==(v==='0'))
          throw Error('Cầu giọt không nối / tách ở hai đầu');
      }
    }else{
      for(const pressed of [true,false]){
        button.onclick();
        if(button['aria-pressed']!==String(pressed)||fields['.ms-art'].classList['ms-on']!==pressed)
          throw Error(e.id+': nút và hình không cùng trạng thái');
      }
    }
  }
}

/* ---------- 2. Code chạy độc lập trong trình duyệt giả ---------- */
/* Tên có sẵn trong trình duyệt. Code dùng tên ngoài danh sách này mà không tự khai báo là chưa tự đủ. */
const BROWSER = `IntersectionObserver ResizeObserver MutationObserver PerformanceObserver requestAnimationFrame cancelAnimationFrame
setTimeout clearTimeout setInterval clearInterval queueMicrotask matchMedia navigator localStorage sessionStorage getComputedStyle CSS
performance crypto URL URLSearchParams Blob File FileReader FormData fetch Response Headers Request AbortController alert confirm prompt
Audio AudioContext webkitAudioContext OffscreenCanvas Image ImageData Path2D DOMParser DOMMatrix Event CustomEvent KeyboardEvent
PointerEvent MouseEvent EventTarget HTMLElement Element Node NodeFilter Text Comment DocumentFragment Range Selection getSelection
SVGElement HTMLCanvasElement CanvasRenderingContext2D HTMLInputElement HTMLDialogElement HTMLButtonElement HTMLSelectElement
HTMLMediaElement HTMLVideoElement HTMLAudioElement Option customElements history location screen scrollTo scrollBy innerWidth innerHeight
devicePixelRatio visualViewport structuredClone TextEncoder TextDecoder atob btoa Notification speechSynthesis SpeechSynthesisUtterance
BroadcastChannel Worker WebGLRenderingContext print open close Intl addEventListener removeEventListener dispatchEvent top parent frames
self name origin isSecureContext caches indexedDB reportError ViewTransition CSSStyleSheet FontFace EyeDropper showOpenFilePicker ClipboardItem`.split(/\s+/);
let H = [];
/* Đối tượng giả ghi lại mọi hàm được truyền vào (addEventListener, onclick = …, new IntersectionObserver(cb) …) để gọi thử sau. */
function fake() {
  const grab = a => { for (const x of a) if (typeof x === 'function') H.push(x); return fake(); };
  const f = function (...a) { return grab(a); };
  return new Proxy(f, {
    get(t, k) {
      if (k === Symbol.iterator) return function* () {};
      if (k === Symbol.toPrimitive) return () => '';
      if (k === 'length') return 0;
      if (k === 'then') return undefined;
      if (k === 'textContent' || k === 'innerHTML' || k === 'value' || k === 'className') return '';
      return fake();
    },
    set(t, k, v) { if (typeof v === 'function' && /^on/.test(String(k))) H.push(v); return true; },
    apply(t, th, a) { return grab(a); }, construct(t, a) { return grab(a); }, has() { return true; },
  });
}
const notDefined = e => e && (e.name === 'ReferenceError' || /is not defined/.test(e.message || ''));
const walk = d => { const p = path.join(ROOT, d); return fs.existsSync(p) ? fs.readdirSync(p, { withFileTypes: true }).flatMap(x => x.isDirectory() ? walk(d + '/' + x.name) : [d + '/' + x.name]) : []; };
const files = walk('data/code').filter(f => f.endsWith('.html'));
if (!files.length) errors.push('data/code/ trống: chạy node scripts/build.mjs trước');
let scripts = 0, handlers = 0;
for (const f of files) {
  const s = rd(f);
  for (const m of s.matchAll(/<script(?![^>]*application\/json)[^>]*>([\s\S]*?)<\/script>/g)) {
    scripts++; H = [];
    const ctx = {};
    for (const k of BROWSER) ctx[k] = fake();
    ctx.document = fake(); ctx.window = ctx; ctx.globalThis = ctx;
    ctx.setTimeout = ctx.setInterval = ctx.requestAnimationFrame = ctx.queueMicrotask = cb => { if (typeof cb === 'function') H.push(cb); return 1; };
    vm.createContext(ctx);
    try { vm.runInContext(m[1], ctx, { timeout: 2000, filename: f }); }
    catch (e) { if (notDefined(e)) { errors.push(`${f}: ${e.message} (code chưa tự đủ)`); continue; } }
    const seen = new Set();
    for (let i = 0; i < H.length && i < 300; i++) {
      const h = H[i]; if (seen.has(h)) continue; seen.add(h);
      ctx.__h = h; ctx.__e = fake(); handlers++;
      try { vm.runInContext('__h(__e)', ctx, { timeout: 500 }); }
      catch (e) { if (notDefined(e)) { errors.push(`${f}: ${e.message} trong hàm xử lý sự kiện (code chưa tự đủ)`); break; } }
    }
  }
}

/* ---------- 3. Quy tắc viết ---------- */
const LAYOUT = /[{;]\s*(width|height|top|left|right|bottom|inset|margin[\w-]*|padding[\w-]*)\s*:/;
for (const f of files) {
  const s = rd(f);
  const css = [...s.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');
  if (/transition\s*:\s*all\b/.test(css)) errors.push(`${f}: transition: all (liệt kê thuộc tính cần chuyển)`);
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)[^{}]*\}/g))
    if (LAYOUT.test(m[2])) errors.push(`${f}: @keyframes ${m[1]} đổi kích thước/vị trí bố cục (dùng transform, opacity)`);
  const html = s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  if (f.includes('code/fx/')) {
    const names = new Set([...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(m => m[1]));
    for (const m of css.matchAll(/\banimation(?:-name)?\s*:\s*([a-zA-Z_][\w-]*)/g))
      if (m[1] !== 'none' && !names.has(m[1])) errors.push(`${f}: thiếu @keyframes ${m[1]}`);
    const classes = new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/)));
    for (const cls of ['u-ph', 'u-scr', 'u-lb', 'u-st', 'u-again', 'fl-pg', 'fl-ov']) {
      if (classes.has(cls) && !css.includes('.'+cls+'{')) errors.push(`${f}: thiếu CSS dùng chung .${cls}`);
    }
  }
  for (const m of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
    if (/aria-label(ledby)?=|title=|\bhidden\b/.test(m[1]) || /<selectedcontent|aria-label=/.test(m[2])) continue;
    if (!m[2].replace(/<[^>]*>/g, '').trim()) errors.push(`${f}: nút không có chữ, cần aria-label (${m[0].slice(0, 80)})`);
  }
  for (const m of html.matchAll(/<img\b([^>]*)>/g)) if (!/\balt=/.test(m[1])) errors.push(`${f}: ảnh thiếu alt`);
}

console.log(`${APPX.length} mục Application UI · ${files.length} file code, ${scripts} script, gọi thử ${handlers} hàm xử lý · ${((Date.now() - t0) / 1000).toFixed(1)} giây`);
if (errors.length) { console.error('LỖI:\n- ' + errors.slice(0, 60).join('\n- ') + (errors.length > 60 ? `\n… và ${errors.length - 60} lỗi khác` : '')); process.exit(1); }
console.log('OK: mục đúng hình dạng, code chạy độc lập tự đủ, đúng quy tắc viết');
await import('./lib/test-private.mjs');
