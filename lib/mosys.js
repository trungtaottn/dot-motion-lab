/* mosys — hệ spring của Dot Motion Lab.
   Spring khai báo bằng hai con số dễ cảm: thời lượng cảm nhận (giây) và độ nảy (0 = không nảy, 0.5 = nảy rõ).
   Quy đổi theo vật lý lò xo khối lượng 1: độ cứng k = (2π/d)², hệ số cản c = 4π(1-b)/d, tỉ số cản ζ = 1-b.
   Token là CSS custom property --sp-<vai trò>: "<d> <b>" nên đổi cảm giác không cần sửa JS; hai số lớn hơn 5 được hiểu là "k c" thô.
   7 vai trò: hold (đang bị ngón tay giữ) · drop (thả ra, đáp xuống) · move (mảng lớn: sheet, panel) · head/tail (hai mép của thanh giãn)
   · tap (phản hồi khi chọn) · quiet (độ mờ, màu: không bao giờ vọt quá đích).
   5 cảm giác theo phong cách của kho: dot · soft · liquid · flow · graphic (MOSYS.feel(tên) đổi và chỉnh lại mọi spring đang sống).
   Bước tích phân dùng nghiệm giải tích của dao động tắt dần nên đúng ở mọi tần số khung hình, không cần chia nhỏ bước.
   Một vòng rAF ngủ khi không còn gì chuyển động hay đang hiện trên màn hình. Hẹn giờ chạy theo thời gian mô phỏng nên thanh Tốc độ làm chậm cả hai.
   prefers-reduced-motion: mọi spring chuyển về độ nảy 0, vòng lặp trang trí đứng ở một khung tĩnh, autoplay không tự chạy; chỉ chuyển động thiết yếu được giữ.
   API: sp(vai trò,x,{temp}) · twin(x) · fling(x,v,decay) · kill(s) · onFrame(fn,{live,el,essential}) (fn trả về false để tự gỡ)
        after(giây,fn) · cancel(t) · every(giây,fn,{el,hover,essential}) · feel(tên) · css() · speed(x) · slow(on) · rm */
function mosysKernel(){
 const RM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 /* [thời lượng giây, độ nảy] cho từng vai trò, theo từng cảm giác */
 const FEEL={
  dot:    {hold:[.16,0],  drop:[.40,.25],move:[.48,.14],head:[.22,.17],tail:[.46,.28],tap:[.30,.47],quiet:[.24,0]},
  soft:   {hold:[.20,0],  drop:[.50,.14],move:[.60,.05],head:[.28,.11],tail:[.56,.17],tap:[.38,.28],quiet:[.32,0]},
  liquid: {hold:[.20,.14],drop:[.52,.39],move:[.58,.25],head:[.26,.28],tail:[.62,.47],tap:[.40,.60],quiet:[.30,0]},
  flow:   {hold:[.22,0],  drop:[.62,0],  move:[.72,0],  head:[.34,0],  tail:[.70,.14],tap:[.46,.17],quiet:[.40,0]},
  graphic:{hold:[.12,0],  drop:[.28,.11],move:[.34,0],  head:[.16,0],  tail:[.30,.17],tap:[.22,.33],quiet:[.16,0]}};
 let TS=1,last=0,raf=0,cur='dot';
 const active=new Set(),renders=[],timers=[],reg=new Set(),WR=typeof WeakRef==='function';
 const PX=1e-3,PV=1e-2,TAU=2*Math.PI;
 const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
 const kc=(d,b)=>{d=Math.max(.04,d);return[(TAU/d)**2,2*TAU*(1-Math.min(.95,b))/d]};
 const tok=n=>{let a=null;try{const v=getComputedStyle(document.documentElement).getPropertyValue('--sp-'+n).trim();if(v)a=v.split(/\s+/).map(Number)}catch(e){}
  if(!(a&&a.length===2&&a.every(isFinite)))a=(FEEL[cur][n]||FEEL.dot[n]||FEEL.dot.drop);
  return a[0]>5?a:kc(a[0],a[1])};
 /* spring: x vị trí, v vận tốc, t đích. Gán bất kỳ trường nào cũng đánh thức kernel. */
 class Spring{
  constructor(x,n,temp){this._x=x;this._v=0;this._t=x;this.n=n;this.temp=!!temp;this.tune(...tok(n));if(!temp)reg.add(WR?new WeakRef(this):this)}
  tune(k,c){this.k=k;this.c=RM?2*Math.sqrt(k):c;return this}
  get x(){return this._x}set x(v){this._x=v;this._go()}
  get v(){return this._v}set v(v){this._v=v;this._go()}
  get t(){return this._t}set t(v){this._t=v;this._go()}
  get rest(){return !active.has(this)}
  _go(){if(this.dead)return;if(this._x!==this._t||this._v){active.add(this);wake()}}
 }
 /* một bước dao động tắt dần, nghiệm chính xác (không phụ thuộc kích thước bước) */
 const step=(s,dt)=>{const x0=s._x-s._t,v0=s._v,w=Math.sqrt(s.k),z=s.c/(2*w);let x,v;
  if(z<.999){const wd=w*Math.sqrt(1-z*z),e=Math.exp(-z*w*dt),co=Math.cos(wd*dt),si=Math.sin(wd*dt),B=(v0+z*w*x0)/wd;
   x=e*(x0*co+B*si);v=e*((B*wd-z*w*x0)*co-(x0*wd+z*w*B)*si)}
  else if(z<1.001){const e=Math.exp(-w*dt),B=v0+w*x0;x=e*(x0+B*dt);v=e*(B-w*(x0+B*dt))}
  else{const r=w*Math.sqrt(z*z-1),r1=-z*w+r,r2=-z*w-r,C1=(v0-r2*x0)/(r1-r2),C2=x0-C1,e1=Math.exp(r1*dt),e2=Math.exp(r2*dt);
   x=C1*e1+C2*e2;v=C1*r1*e1+C2*r2*e2}
  s._x=s._t+x;s._v=v};
 const sp=(n,x=0,o={})=>new Spring(x,n,o.temp);
 const kill=s=>{if(s){s.dead=true;active.delete(s)}};
 const tune=(s,k,c)=>s.tune(k,c);
 const feel=f=>{if(!FEEL[f])return cur;cur=f;const r=document.documentElement;if(f==='dot')delete r.dataset.feel;else r.dataset.feel=f;
  reg.forEach(w=>{const s=WR?w.deref():w;if(!s||s.dead){reg.delete(w);return}s.tune(...tok(s.n))});return cur};
 const css=(f=cur)=>':root{'+Object.entries(FEEL[f]||FEEL.dot).map(([n,a])=>'--sp-'+n+':'+a[0]+' '+a[1]).join(';')+'}';
 /* el: chỉ chạy khi phần tử đang hiện; live: vòng lặp tự chạy (giữ kernel thức); essential: vẫn chạy khi giảm chuyển động */
 const vis=new WeakMap();let io=null;
 const watch=el=>{if(!el||vis.has(el))return;vis.set(el,true);
  if(typeof IntersectionObserver==='function'){io=io||new IntersectionObserver(es=>{es.forEach(e=>vis.set(e.target,e.isIntersecting));if(es.some(e=>e.isIntersecting))wake()});io.observe(el)}};
 const shown=el=>!el||(el.isConnected&&vis.get(el)!==false&&!document.hidden);
 const onFrame=(fn,o={})=>{const r={fn,live:!!o.live&&(!RM||!!o.essential),el:o.el||null,still:!!o.live&&RM&&!o.essential};
  watch(r.el);renders.push(r);
  const rm=()=>{const i=renders.indexOf(r);if(i>-1)renders.splice(i,1)};
  if(r.live)wake();else requestAnimationFrame(()=>{if(renders.includes(r)&&fn(0)===false)rm()});/* vẽ trạng thái đầu một lần */
  return rm};
 const after=(sec,fn)=>{const t={t:sec,fn};timers.push(t);wake();return t};
 const cancel=t=>{const i=timers.indexOf(t);if(i>-1)timers.splice(i,1)};
 /* every: autoplay lặp lại theo giờ thật × tốc độ — không giữ kernel thức, tự dừng khi ẩn, khi rê chuột/focus (hover), và khi giảm chuyển động */
 const every=(sec,fn,o={})=>{if(RM&&!o.essential)return{stop(){}};let held=false,stop=false,id=0;watch(o.el);
  if(o.hover&&o.el){const on=()=>held=true,offh=()=>held=false;o.el.addEventListener('pointerenter',on);o.el.addEventListener('pointerleave',offh);o.el.addEventListener('focusin',on);o.el.addEventListener('focusout',offh)}
  const tick=()=>{if(stop)return;if(o.el&&!o.el.isConnected)return;if(!held&&shown(o.el))fn();id=setTimeout(tick,sec*1000/TS)};
  id=setTimeout(tick,sec*1000/TS);return{stop(){stop=true;clearTimeout(id)}}};
 const twin=(x=0)=>({a:sp('head',x),b:sp('tail',x)});
 const fling=(x,v,decay=5)=>{const f=sp('drop',x);f.decay=decay;f.free=true;f.v=v;return f};
 function loop(now){
  raf=0;const dt=Math.max(0,Math.min((now-last)/1000,1/30))*TS;last=now;
  for(let i=timers.length-1;i>=0;i--)if((timers[i].t-=dt)<=0)timers.splice(i,1)[0].fn();
  const moved=active.size>0;
  active.forEach(s=>{
   if(s.free){s._x+=s._v*dt;s._v*=Math.exp(-s.decay*dt);if(Math.abs(s._v)<8)s.free=false;return}
   step(s,dt);
   if(Math.abs(s._x-s._t)<PX&&Math.abs(s._v)<PV){s._x=s._t;s._v=0;active.delete(s)}});
  let keep=false;
  for(let i=renders.length-1;i>=0;i--){const r=renders[i];if(r.still)continue;
   if(r.el&&!r.el.isConnected){renders.splice(i,1);continue}
   if(!moved&&!r.live)continue;
   if(r.live&&!shown(r.el))continue;
   if(r.fn(dt)===false){renders.splice(i,1);continue}
   if(r.live)keep=true}
  if(active.size||timers.length||keep)raf=requestAnimationFrame(loop)}
 return{FEEL,sp,kill,twin,fling,after,cancel,every,onFrame,tune,feel,css,kc,rm:RM,
  get current(){return cur},
  slow:v=>{TS=v?.25:1},speed:v=>{TS=Math.max(.05,+v||1)},get ts(){return TS}};
}
const MOSYS=mosysKernel();
window.MOSYS_SRC='const MOSYS=('+mosysKernel.toString()+')();';
/* token theo cảm giác: :root là dot, :root[data-feel=…] là 4 cảm giác còn lại. Ghi đè một vai trò bằng --sp-<vai trò>:<giây> <độ nảy>. */
{const st=document.createElement('style');
 st.textContent=Object.keys(MOSYS.FEEL).map(f=>(f==='dot'?':root':':root[data-feel='+f+']')+MOSYS.css(f).slice(5)).join('\n');
 document.head.appendChild(st);
 try{const f=localStorage.getItem('dml-feel');if(f&&MOSYS.FEEL[f])MOSYS.feel(f)}catch(e){}
 const fe=document.getElementById('feel');/* bộ chọn Cảm giác spring ở đầu trang */
 if(fe){fe.value=MOSYS.current;fe.addEventListener('change',()=>{MOSYS.feel(fe.value);try{localStorage.setItem('dml-feel',fe.value)}catch(e){}})}}

/* ---- items dùng kernel — group 'Spring system' ---- */
typeof MO!=='undefined'&&MO.push(
{g:'Spring system',id:'copybtn',n:'Copy button có cảm xúc',spec:'spring drop · bề rộng tự khớp chữ · roll 2 dòng',use:'Nút copy, lưu, xác nhận nhanh — feedback vui nhưng không phá bố cục.',avoid:'Hành động phá huỷ; form dài cần xác nhận chính thức.',
 html:'<button class="spc" aria-label="Copy"><span class="spw" aria-hidden="true"><b>Copy</b><b>Đã copy ✓</b></span></button>',
 ker:1,
 run(s){const b=s.querySelector('.spc'),w=s.querySelector('.spw'),bs=w.children;
  const wx=MOSYS.sp('drop',0),roll=MOSYS.sp('drop',0);let back=null;
  const wp=i=>bs[i].offsetWidth+40;
  MOSYS.onFrame(()=>{b.style.width=wx.x+'px';w.style.transform='translateY('+(-roll.x*bs[0].offsetHeight)+'px)'},{el:s});
  b.onclick=()=>{wx.t=wp(1);roll.t=1;b.setAttribute('aria-label','Đã copy');MOSYS.cancel(back);
   back=MOSYS.after(1.9,()=>{roll.t=0;wx.t=wp(0);b.setAttribute('aria-label','Copy')})};
  requestAnimationFrame(()=>{wx.x=wx.t=wp(0)})}},
{g:'Spring system',id:'tabrubber',n:'Tab indicator giãn rubber',spec:'hai mép head + tail · tail chậm hơn tạo độ giãn',use:'Segmented control, tab bar — indicator giãn như cao su khi di chuyển xa.',avoid:'Tab không liên quan vị trí (dùng fade through).',
 html:'<div class="spt" role="group" aria-label="Khoảng thời gian"><i></i><button aria-pressed="true">Ngày</button><button aria-pressed="false">Tuần</button><button aria-pressed="false">Tháng</button><button aria-pressed="false">Năm</button></div>',
 ker:1,
 run(s){const ind=s.querySelector('.spt i'),bs=[...s.querySelectorAll('.spt button')];
  const L=MOSYS.twin(0),R=MOSYS.twin(0);
  MOSYS.onFrame(()=>{const l=Math.min(L.a.x,L.b.x),r=Math.max(R.a.x,R.b.x);ind.style.transform='translateX('+l+'px)';ind.style.width=Math.max(8,r-l)+'px'},{el:s});
  const go=(b,now)=>{const l=b.offsetLeft,r=l+b.offsetWidth;L.a.t=L.b.t=l;R.a.t=R.b.t=r;if(now){L.a.x=L.b.x=l;R.a.x=R.b.x=r}bs.forEach(x=>x.setAttribute('aria-pressed',x===b))};
  bs.forEach(b=>b.onclick=()=>go(b));
  requestAnimationFrame(()=>go(bs[0],1))}},
{g:'Spring system',id:'swspring',n:'Switch squash thật',spec:'spring tap · thumb giãn theo vận tốc',use:'Bật/tắt — thumb giãn theo vận tốc, bật nảy khi tới nơi.',avoid:'Thay đổi cần xác nhận thêm.',
 html:'<button class="spsw" role="switch" aria-checked="false" aria-label="Nhận thông báo"><i></i></button>',
 ker:1,
 run(s){const b=s.querySelector('.spsw'),th=b.querySelector('i');
  const x=MOSYS.sp('tap',0);
  MOSYS.onFrame(()=>{const stretch=1+Math.min(.5,Math.abs(x.v)/900);th.style.transform='translateX('+x.x+'px) scaleX('+stretch+')'},{el:s});
  b.onclick=()=>{const on=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',on);x.t=on?22:0;x.v=on?120:-120}}});
const MOCSS3='.spc.spc{overflow:hidden;border:0;border-radius:10px;background:var(--ink);color:var(--bg);min-height:44px;padding:0 16px;font:600 15px Archivo,sans-serif;cursor:pointer}.spc.spc .spw{display:flex;flex-direction:column;height:1.4em;overflow:hidden}.spc.spc .spw b{font-weight:600;white-space:nowrap;line-height:1.4em}.spc.spc .spw b:last-child{color:var(--acc)}.spt.spt{position:relative;display:inline-flex;gap:2px;background:color-mix(in srgb,var(--txt) 8%,transparent);border-radius:10px;padding:3px}.spt.spt i{position:absolute;top:3px;bottom:3px;left:0;width:40px;border-radius:8px;background:var(--ink);pointer-events:none}.spt.spt button{position:relative;z-index:1;border:0;background:transparent;color:var(--txt);min-height:36px;padding:0 14px;font:600 14px Archivo,sans-serif;cursor:pointer;border-radius:8px}.spt.spt button[aria-pressed=true]{color:var(--bg)}.spsw.spsw{width:52px;height:30px;min-width:44px;border-radius:99px;border:0;background:color-mix(in srgb,var(--txt) 22%,transparent);cursor:pointer;padding:3px;transition:background .2s}.spsw.spsw[aria-checked=true]{background:var(--ink)}.spsw.spsw i{display:block;width:24px;height:24px;border-radius:99px;background:var(--paper,#fff);box-shadow:0 1px 3px rgba(0,0,0,.25);transform-origin:left center}';
{const st=document.createElement('style');st.textContent=MOCSS3;document.head.appendChild(st)}
