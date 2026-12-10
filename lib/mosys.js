/* mosys — hệ spring cho mọi chuyển động tương tác.
   Một rAF loop duy nhất cho toàn trang; spring là cặp stiffness/damping trong CSS custom property
   (--sp-<tên>: "<k> <c>") nên chỉnh feel không cần sửa JS; 4 substeps mỗi frame (~240Hz) để spring cứng
   vẫn ổn định; dt kẹp 1/30s chống nổ khi tab ngủ; timers chạy theo sim-time nên slow-mo (MOSYS.slow(1))
   làm chậm cả spring lẫn timer cùng lúc; prefers-reduced-motion: damping thay bằng 2√k (critical) —
   chuyển động được "làm dịu", không bị tắt. Tất cả giá trị k/c lấy từ nghiên cứu đo thực nghiệm (issue #2). */
function mosysKernel(){
 const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const T={follow:[900,50],settle:[280,22],soft:[260,24],lead:[620,36],trail:[190,19],pop:[520,16],fade:[420,32],stagger:45};
 let TS=1,last=performance.now();
 const springs=[],renders=[],timers=[];
 const tune=(s,k,c)=>{s.k=k;s.c=RM?2*Math.sqrt(k):c;return s};
 const tok=n=>{const v=getComputedStyle(document.documentElement).getPropertyValue('--sp-'+n).trim();return v?v.split(/\s+/).map(Number):T[n]};
 const sp=(n,x=0)=>{const s=tune({x,v:0,t:x},...tok(n));springs.push(s);return s};
 const kill=s=>{const i=springs.indexOf(s);if(i>-1)springs.splice(i,1)};
 const onFrame=fn=>{renders.push(fn);return()=>{const i=renders.indexOf(fn);if(i>-1)renders.splice(i,1)}};
 const after=(sec,fn)=>{const t={t:sec,fn};timers.push(t);return t};
 const cancel=t=>{const i=timers.indexOf(t);if(i>-1)timers.splice(i,1)};
 // twin-edge: cạnh trước cứng, cạnh sau lười — khoảng cách giữa hai cạnh chính là độ giãn rubber
 const twin=(x=0)=>({a:sp('lead',x),b:sp('trail',x)});
 // fling: quán tính với ma sát mũ (decay/s), sau đó nên bắt bằng spring snap
 const fling=(x,v,decay=5)=>{const f=sp('settle',x);f.v=v;f.decay=decay;f.free=true;return f};
 (function loop(now){
  const dt=Math.min((now-last)/1000,1/30)*TS;last=now;
  for(let i=timers.length-1;i>=0;i--)if((timers[i].t-=dt)<=0)timers.splice(i,1)[0].fn();
  for(let sub=4;sub--;){const h=dt/4;springs.forEach(s=>{if(s.free){s.x+=s.v*h;s.v*=Math.exp(-(s.decay||5)*h);if(Math.abs(s.v)<8)s.free=false}else s.v+=(-s.k*(s.x-s.t)-s.c*s.v)*h,s.x+=s.v*h})}
  renders.forEach(fn=>fn(dt));
  requestAnimationFrame(loop)})(last);
 return{T,sp,kill,twin,fling,after,cancel,onFrame,tune,
  slow:v=>{TS=v?.25:1},get ts(){return TS}};
}
const MOSYS=mosysKernel();
window.MOSYS_SRC='const MOSYS=('+mosysKernel.toString()+')();';
/* tokens như CSS custom property — ghi đè tại :root hoặc theo taste personality:
   :root{--sp-follow:900 50;--sp-settle:280 22;--sp-soft:260 24;--sp-lead:620 36;--sp-trail:190 19;--sp-pop:520 16;--sp-fade:420 32}
   personality gợi ý: vui tươi damping×.75 · cao cấp stiffness×.7 damping×1.3 · năng lượng stiffness×1.4 damping×.8 · doanh nghiệp damping×1.4 */
{const st=document.createElement('style');st.textContent=':root{--sp-follow:900 50;--sp-settle:280 22;--sp-soft:260 24;--sp-lead:620 36;--sp-trail:190 19;--sp-pop:520 16;--sp-fade:420 32}';document.head.appendChild(st)}

/* ---- items dùng kernel — group 'Spring system' ---- */
typeof MO!=='undefined'&&MO.push(
{g:'Spring system',id:'copybtn',n:'Copy button có cảm xúc',spec:'spring pop 520/16 · width-fit · roll 2 dòng',use:'Nút copy, lưu, xác nhận nhanh — feedback vui nhưng không phá bố cục.',avoid:'Hành động phá huỷ; form dài cần xác nhận chính thức.',
 html:'<button class="spc"><span class="spw"><b>Copy</b><b>Copied ✓</b></span></button>',
 ker:1,
 run(s){const b=s.querySelector('.spc'),w=s.querySelector('.spw'),bs=w.children;
  const wx=MOSYS.sp('settle',0),roll=MOSYS.sp('settle',0);
  const wp=i=>bs[i].offsetWidth+40;
  const off=MOSYS.onFrame(()=>{b.style.width=wx.x+'px';w.style.transform='translateY('+(-roll.x*bs[0].offsetHeight)+'px)'});
  b.onclick=()=>{wx.t=wp(1);roll.t=1;
   MOSYS.after(1.9,()=>{roll.t=0;wx.t=wp(0)})};
  wx.x=wx.t=wp(0)}},
{g:'Spring system',id:'tabrubber',n:'Tab indicator giãn rubber',spec:'twin-edge: lead 620/36 · trail 190/19',use:'Segmented control, tab bar — indicator giãn như cao su khi di chuyển xa.',avoid:'Tab không liên quan vị trí (dùng fade through).',
 html:'<div class="spt"><i></i><button>Ngày</button><button>Tuần</button><button>Tháng</button><button>Năm</button></div>',
 ker:1,
 run(s){const ind=s.querySelector('.spt i'),bs=[...s.querySelectorAll('.spt button')];
  const L=MOSYS.twin(0),R=MOSYS.twin(0);
  const off=MOSYS.onFrame(()=>{const l=Math.min(L.a.x,L.b.x),r=Math.max(R.a.x,R.b.x);ind.style.transform='translateX('+l+'px)';ind.style.width=Math.max(8,r-l)+'px'});
  const go=b=>{L.a.t=L.b.t=b.offsetLeft;R.a.t=R.b.t=b.offsetLeft+b.offsetWidth;bs.forEach(x=>x.setAttribute('aria-pressed',x===b))};
  bs.forEach(b=>b.onclick=()=>go(b));
  setTimeout(()=>{go(bs[0]);L.a.x=L.b.x=bs[0].offsetLeft;R.a.x=R.b.x=bs[0].offsetLeft+bs[0].offsetWidth},60)}},
{g:'Spring system',id:'swspring',n:'Switch squash thật',spec:'follow 900/50 khi kéo · pop 520/16 khi thả',use:'Bật/tắt — thumb giãn theo vận tốc, bật nảy khi tới nơi.',avoid:'Thay đổi cần xác nhận thêm.',
 html:'<button class="spsw" role="switch" aria-checked="false"><i></i></button>',
 ker:1,
 run(s){const b=s.querySelector('.spsw'),th=b.querySelector('i');
  const x=MOSYS.sp('pop',0);
  const off=MOSYS.onFrame(()=>{const stretch=1+Math.min(.5,Math.abs(x.v)/900);th.style.transform='translateX('+x.x+'px) scaleX('+stretch+')'});
  b.onclick=()=>{const on=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',on);x.t=on?24:0;x.v=on?120:-120}}});
const MOCSS3='.spc.spc{overflow:hidden;border:0;border-radius:10px;background:var(--ink);color:var(--bg);min-height:44px;padding:0 16px;font:600 15px Archivo;cursor:pointer}.spc.spc .spw{display:flex;flex-direction:column;height:1.4em;overflow:hidden}.spc.spc .spw b{font-weight:600;white-space:nowrap;line-height:1.4em}.spc.spc .spw b:last-child{color:#7ddb9a}.spt.spt{position:relative;display:inline-flex;gap:2px;background:color-mix(in srgb,var(--txt) 8%,transparent);border-radius:10px;padding:3px}.spt.spt i{position:absolute;top:3px;bottom:3px;left:0;width:40px;border-radius:8px;background:var(--ink);pointer-events:none}.spt.spt button{position:relative;z-index:1;border:0;background:transparent;color:var(--txt);min-height:36px;padding:0 14px;font:600 14px Archivo;cursor:pointer;border-radius:8px}.spt.spt button[aria-pressed=true]{color:var(--bg)}.spsw.spsw{width:52px;height:30px;border-radius:99px;border:0;background:color-mix(in srgb,var(--txt) 22%,transparent);cursor:pointer;padding:3px;transition:background .2s}.spsw.spsw[aria-checked=true]{background:#2e7d4f}.spsw.spsw i{display:block;width:24px;height:24px;border-radius:99px;background:#fff;transform-origin:left center}';
{const st=document.createElement('style');st.textContent=MOCSS3;document.head.appendChild(st)}
