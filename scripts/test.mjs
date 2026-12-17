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
  const ctx={
    save(){},restore(){},rotate(){},moveTo(){},
    reset(){this.dots=0;this.pens=[]},beginPath(){},lineTo(){},stroke(){},fill(){},
    createLinearGradient(){return {addColorStop(){}}},
    arc(x,y,r){
      if(![x,y,r,this.globalAlpha].every(Number.isFinite))throw Error('Logo: tọa độ không hợp lệ');
      if(this.globalAlpha>0)this.dots++;
      if(r===2.7&&this.globalAlpha===1)this.pens.push([x,y]);
    }
  };
  for(const t of [.32,1.32]){
    ctx.reset();
    logoBloom.draw(ctx,t);
    for(let s=0;s<3;s++){
      const [x,y]=fxSpirograph().tip(22.55+t,s);
      if(ctx.pens[s]?.[0]!==106*x||ctx.pens[s]?.[1]!==106*y)throw Error('Sai tốc độ Spirograph');
    }
  }
  ctx.reset();
  logoBloom.draw(ctx,5.5);
  if(ctx.dots!==logoBloom.petal.length*12+4)throw Error('Chưa vẽ đủ hoa chấm');
  if(logoBloom.petal.some(p=>Math.hypot(p.x,p.y)<25))throw Error('Chấm lấn vào khoảng trống ở tâm');
  logoBloom.draw(ctx,7.8);
  if(!(ctx.globalAlpha>0&&ctx.globalAlpha<.3))throw Error('Logo chưa mờ dần');
}`, 'brand cycle');
L.run(`{
  for(const p of ALLP){
    const t=galleryTheme(p);
    if(t.paper!==p.c[0])throw Error('Nền thư viện không theo bảng màu '+p.n);
    for(const bg of [t.paper,t.panel])for(const fg of [t.text,t.muted,t.red,t.deep]){
      if(!(contrastOf(bg,fg)>=4.5))throw Error('Thiếu tương phản '+p.n+' '+bg+' '+fg);
    }
  }
  const original=document,props=new Map();
  try{
    const icon={};
    let mark;
    brandMarks.push(theme=>{mark=theme});
    document={...original,documentElement:{style:{setProperty:(k,v)=>props.set(k,v)}},
      querySelector:sel=>sel==='link[rel="icon"]'?icon:null,
      body:original.body,getElementById:id=>id==='crBox'?null:original.getElementById(id)};
    for(const name of ['Night','Newsprint']){
      const i=ALLP.findIndex(p=>p.n===name);
      applyPal(i);
      const theme=galleryTheme(ALLP[i]);
      const svg=decodeURIComponent(icon.href);
      if(mark.red!==theme.red||mark.deep!==theme.deep||!svg.includes(theme.red)||!svg.includes(theme.deep))
        throw Error('Sai màu logo '+name);
      if(props.get('--wb-paper')!==ALLP[i].c[0]||props.get('--ink')!==ALLP[i].c[1]||
         props.get('--wb-scheme')!==(name==='Night'?'dark':'light'))throw Error('Sai giao diện '+name);
    }
    applyPal(defaultPalette);
    if(mark!==null||icon.href!=='site/favicon.svg')throw Error('Chưa khôi phục logo Tết');
    for(const [k,v] of props)if(k.startsWith('--wb-')&&v)throw Error('Chưa khôi phục màu Tết '+k);
  }finally{brandMarks.pop();document=original}
}`, 'gallery palettes');
{
  const palette=L.V("PAL_VIET.find(p=>p.f==='triad')");
  const deck=palette.cards.map(([,bg,ink,acc])=>({bg,ink,acc}));
  function mount(id,dataset={}){
    const src=rd('data/code/block/'+id+'.html');
    const card={style:{setProperty(k,v){this[k]=v}},setAttribute(){}};
    const stage={children:[card],addEventListener(){}};
    const root={dataset:{...dataset},setAttribute(){},querySelector:()=>stage};
    const document={querySelector:()=>root,addEventListener(){}};
    vm.runInNewContext(src.match(/<script>([\s\S]+?)<\/script>/)[1],{
      document,window:{matchMedia:()=>({matches:true})},clearTimeout(){},setTimeout(){}
    });
    return {root,card};
  }
  const banner='banner-chong-the-quay-vong',poster='poster-cap-mau-chat-lieu';
  const a=mount(banner).root,b=mount(poster).root;
  a.bnxSet(deck);
  b.pcmSet({name:palette.n,idx:'23',cols:palette.cols});
  const copied=mount(poster,b.dataset).root;
  if(mount(banner,a.dataset).card.style['--c-bg']!==deck[0].bg||
     copied.dataset.name!==palette.n||copied.dataset.idx!=='23'||copied.dataset.cols!==JSON.stringify(palette.cols))
    throw Error('Bản sao banner hoặc poster không giữ bộ màu đã chọn');
  a.bnxSet([]);
  if('deck' in a.dataset)throw Error('Banner dùng màu CSS vẫn giữ bộ màu cố định');
}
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
  const rows=[
    ...UXP.map(item=>({item,tags:uxFacets(item,item.type),text:norm(item.name)})),
    ...UXFLOWS.map(item=>({item,tags:uxFacets(item,'flow'),text:norm(item.name)})),
    ...UXPAGES.map(item=>({item,tags:uxFacets(item,'page'),text:norm(uxSearchText(item))})),
  ];
  const filter=(keys=[],query='')=>navResults(rows,{keys:new Set(keys),query});
  const gauge=rows.find(r=>r.item.id==='tp-gauge');
  const index=searchIndex().map(searchable);
  if(!searchHits(index,norm('template chữ')).some(r=>r.n==='Trang giới thiệu bộ chữ'))
    throw Error('Kết quả khớp tiêu đề bị đẩy ra khỏi danh sách');
  for(const query of ['First-piece inspection','Ghi số đo']){
    if(!filter(['t-page'],query).visible.has(gauge)||
       !searchHits(index,norm(query)).some(r=>r.k==='Template'&&r.n===gauge.item.name))
      throw Error('Không tìm thấy mẫu theo câu chữ: '+query);
  }
  if(filter().visible.size!==UXP.length+UXFLOWS.length+UXPAGES.length)
    throw Error('Bộ lọc mặc định làm mất mẫu');
  const topic=UXP[0].cat,subset=filter(['c-'+topic]);
  if(!subset.visible.size||[...subset.visible].some(r=>r.item.cat!==topic)||subset.counts.has('t-page'))
    throw Error('Lọc theo chủ đề vẫn hiển thị nội dung khác');
  const item=UXP.find(p=>p.ind);
  const narrowed=filter(uxFacets(item,item.type),norm(item.name));
  if(![...narrowed.visible].some(r=>r.item===item)||[...narrowed.visible].some(r=>r.item.ind!==item.ind||r.item.type!==item.type))
    throw Error('Các điều kiện lọc mẫu UX không kết hợp đúng');
  const pages=filter(['t-page']);
  if(pages.visible.size!==UXPAGES.length||pages.counts.get('t-flow')!==UXFLOWS.length||
     filter(['t-page','t-flow']).visible.size!==UXPAGES.length+UXFLOWS.length)
    throw Error('Không cộng được các loại mẫu trong cùng nhóm');
  const cards=[{tags:['s-dot','p-mobile','scroll'],text:norm('Đổi hướng')},
    {tags:['s-glass','p-landing','scroll'],text:'glass'},{tags:['s-dot','p-landing'],text:'dot'}];
  const state={keys:new Set(['s-dot','s-glass','p-landing','scroll']),query:''};
  const result=navResults(cards,state);
  if(result.visible.size!==1||!result.visible.has(cards[1])||result.counts.has('s-dot')||result.counts.get('p-mobile')!==1)
    throw Error('Sai kết quả hoặc số đếm khi kết hợp phong cách, nền tảng và nhãn');
  if(!navResults(cards,{keys:[],query:'huong DOI'}).visible.has(cards[0])||
     navResults(cards,{keys:[],query:'zzzzzz'}).visible.size)
    throw Error('Sai kết quả tìm không dấu hoặc tìm chuỗi không khớp');
}`, 'UX facets');
L.run(`{
  const before=gDel;
  gDel='mobile';
  navState('guide').keys.add('overlay');
  gDel='video';
  if(navState('guide').keys.has('overlay'))throw Error('Lọc Mobile áp dụng nhầm cho Video');
  gDel='mobile';
  if(!navState('guide').keys.has('overlay'))throw Error('Mất lựa chọn khi quay lại Mobile');
  navState('guide').keys.clear();
  gDel=before;
}`, 'guide filters');
L.run(`{
  const rows=MO.map(m=>{
    const card={dataset:{},textContent:m.n,querySelectorAll:()=>[],
      querySelector:sel=>sel.includes('.ux-tg')?{textContent:m.spec}:null};
    const {tags,text}=navTag(card,'motion');
    return {tags,text:norm(text)};
  });
  const matches=navResults(rows,{keys:[],query:'450ms'}).visible;
  for(const id of ['morph','press']){
    if(!matches.has(rows[MO.findIndex(m=>m.id===id)]))throw Error('Thiếu thời lượng chuyển động '+id);
  }
}`, 'motion duration filters');
L.run(`{
  const studies=UXPAGES.filter(p=>p.design);
  if(!studies.some(p=>p.design.effect))throw Error('Thiếu mẫu có hiệu ứng thử');
  for(const p of studies){
    const d=p.design,html=pageCard(p);
    if(![p.motion,p.resp,d.placement,d.reduced,d.style.art,d.voice].every(v=>v?.trim())||
       p.s.some(([id,reason])=>!UXBY[id]||!reason?.trim()))
      throw Error('Thiếu hướng dẫn hoặc khối không tồn tại: '+p.id);
    for(const lang of ['vi','en']){
      const copy=d.copy[lang];
      if(copy.length!==2||copy.some(s=>!s.trim()||!html.includes(esc(s))))
        throw Error('Thiếu câu chữ '+lang+': '+p.id);
    }
    for(const [device,layout] of [['Máy tính',d.desktop],['Di động',d.mobile]]){
      if(!html.includes('role="img" aria-label="'+device+'. Hàng 1.'))
        throw Error('Thiếu mô tả sơ đồ '+device+': '+p.id);
      for(const row of layout.split('/')){
        const cols=[...row.matchAll(/:([0-9]+)/g)].reduce((sum,m)=>sum+Number(m[1]),0);
        if(cols!==12)throw Error('Sai lưới 12 cột: '+p.id+' '+row);
      }
    }
    if(d.effect&&!html.includes('data-copy='))throw Error('Thiếu demo: '+p.id);
    if(d.effect?.startsWith('fx:folio-')){
      const i=E.findIndex(e=>'fx:'+e.id===d.effect);
      const input={},feedback={textContent:''},result={innerText:'Kết quả'};
      const nodes={'.fl-study input':input,'.fl-feedback':feedback,'.fl-study>span':result};
      if(!html.includes('data-u="'+i+'"')||!html.includes('role="status" aria-atomic="true"></span>'))
        throw Error('Demo chưa có vùng thông báo trống: '+p.id);
      E[i].u.run({querySelector:s=>nodes[s]});
      if(feedback.textContent)throw Error('Demo tự thông báo khi lọc: '+p.id);
      input.onchange();
      if(feedback.textContent!==result.innerText)throw Error('Demo không thông báo kết quả: '+p.id);
    }
  }
}`, 'Template studies');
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
  const fits=[];
  const state=uLoop({querySelector:()=>cv,addEventListener(){}},(c,s)=>{draws++;fits.push(s.resized)});
  intersect([{isIntersecting:true}]);
  if(frame)throw Error('uLoop: canvas chưa có kích thước');
  width=120;resize();step(100);
  if(draws!==1||frame||state.t)throw Error('uLoop: thiếu khung tĩnh');
  width=200;resize();step(200);
  if(draws!==2||frame||state.w!==200)throw Error('uLoop: mất hình sau khi đổi kích thước');
  media.matches=false;change();step(300);step(320);
  if(fits.join()!=='true,true,false,false')throw Error('uLoop: không báo đúng khung cần dựng lại ảnh');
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

L.run(`{
  const st={cv:{style:{}},pal:['#111111','#aaaaaa','#ffffff'],gl:null};
  const backgrounds=new Set();
  for(const name of Object.keys(SH)){
    const fx=fxShader(name);
    st.cv.style.backgroundImage='';
    fx.init(st);fx.frame(st);
    if(!st.cv.style.backgroundImage)throw Error(name+': mất hình khi thiếu WebGL');
    backgrounds.add(st.cv.style.backgroundImage);
  }
  if(backgrounds.size!==Object.keys(SH).length)throw Error('Nền dự phòng trùng nhau');
  let swaps=0;
  const tr=fxTransition('diag');
  Object.assign(st,{ctx:{clearRect(){}},w:300,h:200,t:1200,ptr:{x:0,y:0},reduced:true,onSwap:()=>swaps++});
  tr.init(st);tr.frame(st);tr.click(st);tr.frame(st);tr.click(st);
  if(swaps!==2)throw Error('Chuyển trang bị kẹt khi giảm chuyển động');

  const saved=makeScene;
  makeScene=(w,h,i)=>i;
  let scene;
  st.ctx={drawImage:i=>scene=i,fillRect(){},beginPath(){},arc(){},fill(){}};
  const gallery=fxDotGallery();
  st.reduced=false;gallery.init(st);gallery.click(st);
  for(const t of [1800,1900,2000]){st.t=t;gallery.frame(st)}
  if(scene!==1)throw Error('Dot gallery bỏ qua mốc chuyển ảnh khi khung hình chậm');
  st.reduced=true;gallery.frame(st);gallery.click(st);gallery.frame(st);
  if(scene!==2)throw Error('Dot gallery không đổi ảnh khi giảm chuyển động');
  makeScene=saved;
}`, 'effect previews');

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
