/* mosys — hệ spring cho mọi chuyển động tương tác (Dot Motion Lab).
   Spring là cặp stiffness/damping khai báo trong CSS custom property (--sp-<tên>: "<k> <c>") nên chỉnh feel không cần sửa JS.
   Một vòng rAF chung, NGỦ khi mọi spring đã đứng yên và không còn timer/vòng lặp nào đang hiện trên màn hình
   (không tốn pin khi trang đứng yên). Gán .t / .x / .v cho spring là tự đánh thức vòng lặp.
   4 bước tích phân mỗi frame cho spring cứng vẫn ổn định; dt kẹp 1/30s khi tab ngủ dậy.
   Timer chạy theo sim-time nên MOSYS.slow(1) làm chậm cả spring lẫn timer.
   prefers-reduced-motion: spring bị dập tắt tới hạn (không nảy), vòng lặp trang trí đứng yên ở một khung tĩnh,
   autoplay không tự chạy; chỉ chuyển động thiết yếu (loader) được giữ.
   API: sp(tên,x,{temp}) · twin(x) · fling(x,v,decay) · kill(s) · onFrame(fn,{live,el,essential}) (fn trả về false để tự gỡ)
        after(giây,fn) · cancel(t) · every(giây,fn,{el,hover,essential}) · slow(on) · rm */
function mosysKernel(){
 const RM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 const T={follow:[900,50],settle:[280,22],soft:[260,24],lead:[620,36],trail:[190,19],pop:[520,16],fade:[420,32]};
 let TS=1,last=0,raf=0;
 const active=new Set(),renders=[],timers=[];
 const PX=1e-3,PV=1e-2;
 const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
 const tok=n=>{const v=getComputedStyle(document.documentElement).getPropertyValue('--sp-'+n).trim();const a=v?v.split(/\s+/).map(Number):T[n];return a&&a.length===2&&a.every(isFinite)?a:T.settle};
 /* spring: x vị trí, v vận tốc, t đích. Gán bất kỳ trường nào cũng đánh thức kernel. */
 class Spring{
  constructor(x,k,c,temp){this._x=x;this._v=0;this._t=x;this.temp=!!temp;this.tune(k,c)}
  tune(k,c){this.k=k;this.c=RM?2*Math.sqrt(k):c;return this}
  get x(){return this._x}set x(v){this._x=v;this._go()}
  get v(){return this._v}set v(v){this._v=v;this._go()}
  get t(){return this._t}set t(v){this._t=v;this._go()}
  get rest(){return !active.has(this)}
  _go(){if(this.dead)return;if(this._x!==this._t||this._v){active.add(this);wake()}}
 }
 const sp=(n,x=0,o={})=>new Spring(x,...tok(n),o.temp);
 const kill=s=>{if(s){s.dead=true;active.delete(s)}};
 const tune=(s,k,c)=>s.tune(k,c);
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
 const twin=(x=0)=>({a:sp('lead',x),b:sp('trail',x)});
 const fling=(x,v,decay=5)=>{const f=sp('settle',x);f.decay=decay;f.free=true;f.v=v;return f};
 function loop(now){
  raf=0;const dt=Math.max(0,Math.min((now-last)/1000,1/30))*TS;last=now;
  for(let i=timers.length-1;i>=0;i--)if((timers[i].t-=dt)<=0)timers.splice(i,1)[0].fn();
  const h=dt/4,moved=active.size>0;
  for(let sub=0;sub<4;sub++)active.forEach(s=>{
   if(s.free){s._x+=s._v*h;s._v*=Math.exp(-s.decay*h);if(Math.abs(s._v)<8)s.free=false;return}
   s._v+=(-s.k*(s._x-s._t)-s.c*s._v)*h;s._x+=s._v*h});
  active.forEach(s=>{if(!s.free&&Math.abs(s._x-s._t)<PX&&Math.abs(s._v)<PV){s._x=s._t;s._v=0;active.delete(s)}});
  let keep=false;
  for(let i=renders.length-1;i>=0;i--){const r=renders[i];if(r.still)continue;
   if(r.el&&!r.el.isConnected){renders.splice(i,1);continue}
   if(!moved&&!r.live)continue;
   if(r.live&&!shown(r.el))continue;
   if(r.fn(dt)===false){renders.splice(i,1);continue}
   if(r.live)keep=true}
  if(active.size||timers.length||keep)raf=requestAnimationFrame(loop)}
 return{T,sp,kill,twin,fling,after,cancel,every,onFrame,tune,rm:RM,
  slow:v=>{TS=v?.25:1},speed:v=>{TS=Math.max(.05,+v||1)},get ts(){return TS}};
}
const MOSYS=mosysKernel();
window.MOSYS_SRC='const MOSYS=('+mosysKernel.toString()+')();';
/* tokens như CSS custom property — ghi đè tại :root hoặc theo taste personality:
   :root{--sp-follow:900 50;--sp-settle:280 22;--sp-soft:260 24;--sp-lead:620 36;--sp-trail:190 19;--sp-pop:520 16;--sp-fade:420 32}
   personality gợi ý: vui tươi damping×.75 · cao cấp stiffness×.7 damping×1.3 · năng lượng stiffness×1.4 damping×.8 · doanh nghiệp damping×1.4 */
{const st=document.createElement('style');st.textContent=':root{--sp-follow:900 50;--sp-settle:280 22;--sp-soft:260 24;--sp-lead:620 36;--sp-trail:190 19;--sp-pop:520 16;--sp-fade:420 32}';document.head.appendChild(st)}

/* ---- items dùng kernel — group 'Spring system' ---- */
typeof MO!=='undefined'&&MO.push(
{g:'Spring system',id:'copybtn',n:'Copy button có cảm xúc',spec:'spring settle · width-fit · roll 2 dòng',use:'Nút copy, lưu, xác nhận nhanh — feedback vui nhưng không phá bố cục.',avoid:'Hành động phá huỷ; form dài cần xác nhận chính thức.',
 html:'<button class="spc" aria-label="Copy"><span class="spw" aria-hidden="true"><b>Copy</b><b>Đã copy ✓</b></span></button>',
 ker:1,
 run(s){const b=s.querySelector('.spc'),w=s.querySelector('.spw'),bs=w.children;
  const wx=MOSYS.sp('settle',0),roll=MOSYS.sp('settle',0);let back=null;
  const wp=i=>bs[i].offsetWidth+40;
  MOSYS.onFrame(()=>{b.style.width=wx.x+'px';w.style.transform='translateY('+(-roll.x*bs[0].offsetHeight)+'px)'},{el:s});
  b.onclick=()=>{wx.t=wp(1);roll.t=1;b.setAttribute('aria-label','Đã copy');MOSYS.cancel(back);
   back=MOSYS.after(1.9,()=>{roll.t=0;wx.t=wp(0);b.setAttribute('aria-label','Copy')})};
  requestAnimationFrame(()=>{wx.x=wx.t=wp(0)})}},
{g:'Spring system',id:'tabrubber',n:'Tab indicator giãn rubber',spec:'twin-edge: lead 620/36 · trail 190/19',use:'Segmented control, tab bar — indicator giãn như cao su khi di chuyển xa.',avoid:'Tab không liên quan vị trí (dùng fade through).',
 html:'<div class="spt" role="group" aria-label="Khoảng thời gian"><i></i><button aria-pressed="true">Ngày</button><button aria-pressed="false">Tuần</button><button aria-pressed="false">Tháng</button><button aria-pressed="false">Năm</button></div>',
 ker:1,
 run(s){const ind=s.querySelector('.spt i'),bs=[...s.querySelectorAll('.spt button')];
  const L=MOSYS.twin(0),R=MOSYS.twin(0);
  MOSYS.onFrame(()=>{const l=Math.min(L.a.x,L.b.x),r=Math.max(R.a.x,R.b.x);ind.style.transform='translateX('+l+'px)';ind.style.width=Math.max(8,r-l)+'px'},{el:s});
  const go=(b,now)=>{const l=b.offsetLeft,r=l+b.offsetWidth;L.a.t=L.b.t=l;R.a.t=R.b.t=r;if(now){L.a.x=L.b.x=l;R.a.x=R.b.x=r}bs.forEach(x=>x.setAttribute('aria-pressed',x===b))};
  bs.forEach(b=>b.onclick=()=>go(b));
  requestAnimationFrame(()=>go(bs[0],1))}},
{g:'Spring system',id:'swspring',n:'Switch squash thật',spec:'pop 520/16 · thumb giãn theo vận tốc',use:'Bật/tắt — thumb giãn theo vận tốc, bật nảy khi tới nơi.',avoid:'Thay đổi cần xác nhận thêm.',
 html:'<button class="spsw" role="switch" aria-checked="false" aria-label="Nhận thông báo"><i></i></button>',
 ker:1,
 run(s){const b=s.querySelector('.spsw'),th=b.querySelector('i');
  const x=MOSYS.sp('pop',0);
  MOSYS.onFrame(()=>{const stretch=1+Math.min(.5,Math.abs(x.v)/900);th.style.transform='translateX('+x.x+'px) scaleX('+stretch+')'},{el:s});
  b.onclick=()=>{const on=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',on);x.t=on?22:0;x.v=on?120:-120}}});
const MOCSS3='.spc.spc{overflow:hidden;border:0;border-radius:10px;background:var(--ink);color:var(--bg);min-height:44px;padding:0 16px;font:600 15px Archivo,sans-serif;cursor:pointer}.spc.spc .spw{display:flex;flex-direction:column;height:1.4em;overflow:hidden}.spc.spc .spw b{font-weight:600;white-space:nowrap;line-height:1.4em}.spc.spc .spw b:last-child{color:var(--acc)}.spt.spt{position:relative;display:inline-flex;gap:2px;background:color-mix(in srgb,var(--txt) 8%,transparent);border-radius:10px;padding:3px}.spt.spt i{position:absolute;top:3px;bottom:3px;left:0;width:40px;border-radius:8px;background:var(--ink);pointer-events:none}.spt.spt button{position:relative;z-index:1;border:0;background:transparent;color:var(--txt);min-height:36px;padding:0 14px;font:600 14px Archivo,sans-serif;cursor:pointer;border-radius:8px}.spt.spt button[aria-pressed=true]{color:var(--bg)}.spsw.spsw{width:52px;height:30px;min-width:44px;border-radius:99px;border:0;background:color-mix(in srgb,var(--txt) 22%,transparent);cursor:pointer;padding:3px;transition:background .2s}.spsw.spsw[aria-checked=true]{background:var(--ink)}.spsw.spsw i{display:block;width:24px;height:24px;border-radius:99px;background:var(--paper,#fff);box-shadow:0 1px 3px rgba(0,0,0,.25);transform-origin:left center}';
{const st=document.createElement('style');st.textContent=MOCSS3;document.head.appendChild(st)}
