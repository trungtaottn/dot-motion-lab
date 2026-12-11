/* mosys4 — Phase 3: looping image showcases. Loop liền mạch, ảnh là tile placeholder — agent thay ảnh thật.
   Constant motion dùng time-driven (chuyển động đều thì linear, không spring).
   Mọi vòng lặp chỉ chạy khi stage đang hiện trên màn hình, dừng khi rê chuột/focus, và đứng yên ở khung tĩnh khi người dùng bật giảm chuyển động (WCAG 2.2.2). */
typeof MO!=='undefined'&&MO.push(
{g:'Image showcase',id:'orbitring',n:'Vòng orbit ảnh đứng thẳng',spec:'8-12 ảnh · quay đều · constraint: ảnh luôn thẳng đứng',use:'Gallery logo, ảnh team, bộ sưu tập — vòng xoay vô hạn quanh chủ đề.',avoid:'Cần đọc chữ trên ảnh; ít hơn 5 ảnh.',
 html:'<div class="sho"><div class="oring"></div><b>Bộ sưu tập 2025</b></div>',
 ker:1,
 run(s){const ring=s.querySelector('.oring'),N=8,R=100;
  const tiles=[];for(let i=0;i<N;i++){const t=document.createElement('i');t.style.setProperty('--h',i*45);t.textContent=i+1;ring.appendChild(t);tiles.push(t)}
  let a0=0,pause=false;
  ring.addEventListener('pointerenter',()=>pause=true);ring.addEventListener('pointerleave',()=>pause=false);
  ring.setAttribute('aria-hidden','true');
  MOSYS.onFrame(dt=>{if(!pause)a0+=dt*.22;
   tiles.forEach((t,i)=>{const a=a0+i/N*Math.PI*2;
    const x=Math.cos(a)*R,y=Math.sin(a)*R*.32,z=Math.sin(a);
    t.style.transform='translate('+(x+100)+'px,'+(y+52)+'px) scale('+(0.6+0.4*(z+1)/2)+')';
    t.style.zIndex=Math.round(z*10)+10;t.style.opacity=.45+.55*(z+1)/2})},{live:true,el:s})}},
{g:'Image showcase',id:'coverflow',n:'Cover flow',spec:'perspective · snap từng ảnh · kéo/click qua ảnh',use:'Album, sản phẩm nổi bật, lookbook — một ảnh trung tâm lớn.',avoid:'Lưới nhiều ảnh cần so sánh.',
 html:'<div class="sho cf" role="group" aria-label="Cover flow, dùng phím mũi tên"><div class="cfw"></div><div class="cfn"><button aria-label="Ảnh trước">‹</button><button aria-label="Ảnh sau">›</button></div></div>',
 ker:1,
 run(s){const w=s.querySelector('.cfw'),N=7;let cur=0;
  const tiles=[];for(let i=0;i<N;i++){const t=document.createElement('i');t.style.setProperty('--h',i*50);t.tabIndex=-1;t.setAttribute('role','button');t.setAttribute('aria-label','Ảnh '+(i+1));w.appendChild(t);tiles.push({el:t,x:MOSYS.sp('settle',0),r:MOSYS.sp('settle',0),z:MOSYS.sp('fade',0)})}
  const layout=()=>{tiles.forEach((t,i)=>{const d=i-cur;
   t.x.t=d*92;t.r.t=Math.max(-1,Math.min(1,-d))*38;t.z.t=1-Math.min(1,Math.abs(d)*.28);
   t.el.style.zIndex=20-Math.abs(d)*2;t.el.setAttribute('aria-current',d===0)})};
  layout();tiles.forEach(t=>{t.x.x=t.x.t;t.z.x=t.z.t;t.r.x=t.r.t});
  MOSYS.onFrame(()=>{tiles.forEach(t=>{
   t.el.style.transform='translateX(calc(-50% + '+(t.x.x+170)+'px)) translateZ(0) rotateY('+t.r.x+'deg) scale('+t.z.x+')';
   t.el.style.opacity=Math.abs(t.x.x)>230?0:1})},{el:s});
  s.querySelector('.cf').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){cur=Math.max(0,cur-1);layout()}else if(e.key==='ArrowRight'){cur=Math.min(N-1,cur+1);layout()}});
  const [pv,nx]=s.querySelectorAll('.cfn button');
  pv.onclick=()=>{cur=Math.max(0,cur-1);layout()};
  nx.onclick=()=>{cur=Math.min(N-1,cur+1);layout()};
  tiles.forEach((t,i)=>t.el.onclick=()=>{cur=i;layout()})}},
{g:'Image showcase',id:'tickerrows',n:'Ticker 2 hàng ngược chiều',spec:'marquee liền mạch · hover chậm lại · tốc độ khác nhau',use:'Logo đối tác, ảnh hoạt động, sản phẩm — dải chạy vô hạn không cần tương tác.',avoid:'Ảnh cần xem kỹ; nội dung chữ chính.',
 html:'<div class="sho tk" aria-hidden="true"><div class="tkr tk1"></div><div class="tkr tk2"></div></div>',
 ker:1,
 run(s){const mk=(row,n,h0)=>{for(let k=0;k<2;k++)for(let i=0;i<n;i++){const t=document.createElement('i');t.style.setProperty('--h',(h0+i*37+k*180)%360);row.appendChild(t)}};
  const r1=s.querySelector('.tk1'),r2=s.querySelector('.tk2');mk(r1,6,10);mk(r2,6,130);
  let x1=0,x2=0,sp1=38,sp2=30,v1=sp1,v2=sp2;
  const w=6*98;
  s.querySelector('.tk').addEventListener('pointerenter',()=>{v1=sp1*.2;v2=sp2*.2});
  s.querySelector('.tk').addEventListener('pointerleave',()=>{v1=sp1;v2=sp2});
  MOSYS.onFrame(dt=>{x1=(x1+v1*dt)%w;x2=(x2+v2*dt)%w;
   r1.style.transform='translateX('+(-x1)+'px)';r2.style.transform='translateX('+(x2-w)+'px)'},{live:true,el:s})}},
{g:'Image showcase',id:'deckpeel',n:'Deck peel xoay vòng',spec:'spring settle · lá trên tuốt ra sau · xếp lại dưới',use:'Chồng ảnh/tin — xem tuần tự, tự xoay hoặc bấm.',avoid:'Cần so sánh nhiều ảnh cùng lúc.',
 html:'<div class="sho dp" role="button" tabindex="0" aria-label="Xem ảnh tiếp theo"><div class="dpw"></div><small>Bấm để xem ảnh tiếp</small></div>',
 ker:1,
 run(s){const w=s.querySelector('.dpw'),N=5;
  const tiles=[];for(let i=0;i<N;i++){const t=document.createElement('i');t.style.setProperty('--h',i*62);t.textContent=i+1;w.appendChild(t);
   tiles.push({el:t,y:MOSYS.sp('settle',0),r:MOSYS.sp('settle',0),x:MOSYS.sp('soft',0),sc:MOSYS.sp('settle',1)})}
  let order=tiles.slice();
  const layout=(instant)=>{order.forEach((t,pos)=>{
   t.y.t=-pos*7;t.r.t=(pos%2?-1:1)*pos*1.6;t.sc.t=1-pos*.045;t.x.t=0;
   if(instant){t.y.x=t.y.t;t.r.x=t.r.t;t.sc.x=t.sc.t;t.x.x=0}
   t.el.style.zIndex=30-pos})};
  layout(true);
  MOSYS.onFrame(()=>{tiles.forEach(t=>{
   t.el.style.transform='translate('+(t.x.x+90)+'px,'+(t.y.x+46)+'px) rotate('+t.r.x+'deg) scale('+t.sc.x+')'})},{el:s});
  const peel=()=>{const top=order.shift();order.push(top);
   top.x.t=170;top.y.t=30;
   MOSYS.after(0.35,()=>{layout();top.x.x=170;
    MOSYS.after(0.05,()=>{top.x.t=0})})};
  const dp=s.querySelector('.dp');dp.onclick=peel;dp.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();peel()}};
  MOSYS.every(2.6,peel,{el:s,hover:true})}},
{g:'Image showcase',id:'spotlight',n:'Spotlight zoom tuần tự',spec:'mỗi 2.2s một ảnh lớn lên bằng spring · bố cục giữ nguyên',use:'Grid ảnh/đội ngũ/sản phẩm — dẫn mắt tuần tự không cần người dùng làm gì.',avoid:'Nội dung cần đọc kỹ từng ảnh.',
 html:'<div class="sho spl" aria-hidden="true"></div>',
 ker:1,
 run(s){const box=s.querySelector('.spl'),N=6;
  const tiles=[];for(let i=0;i<N;i++){const t=document.createElement('i');t.style.setProperty('--h',i*55);box.appendChild(t);tiles.push({el:t,sc:MOSYS.sp('pop',1),z:MOSYS.sp('fade',0)})}
  let cur=-1;
  MOSYS.onFrame(()=>{tiles.forEach(t=>{t.el.style.transform='scale('+t.sc.x+')';t.el.style.zIndex=t.sc.x>1.02?20:1;t.el.style.filter='brightness('+(2-t.sc.x)+')'})},{el:s});
  const go=()=>{cur=(cur+1)%N;
   tiles.forEach((t,i)=>{t.sc.t=i===cur?1.24:1})};
  go();MOSYS.every(2.2,go,{el:s,hover:true})}},
{g:'Image showcase',id:'bentoshuffle',n:'Bento shuffle',spec:'FLIP + spring soft · tile đổi chỗ mượt · layout không cắt',use:'Bento grid sống: sản phẩm, tính năng, số liệu — layout tự xáo nhẹ giữ chú ý.',avoid:'Dashboard cần vị trí cố định để thao tác.',
 html:'<div class="sho bn" aria-hidden="true"></div>',
 ker:1,
 run(s){const box=s.querySelector('.bn');
  const spans=[[2,2],[1,1],[1,1],[2,1],[1,1],[1,1]];
  const tiles=spans.map((sz,i)=>{const t=document.createElement('i');t.style.setProperty('--h',i*48);t.style.gridColumn='span '+sz[0];t.style.gridRow='span '+sz[1];box.appendChild(t);
   return{el:t,x:MOSYS.sp('soft',0),y:MOSYS.sp('soft',0)}});
  MOSYS.onFrame(()=>{tiles.forEach(t=>{t.el.style.transform='translate('+t.x.x+'px,'+t.y.x+'px)'})},{el:s});
  const shuffle=()=>{
   // FLIP: đo vị trí cũ, xáo DOM, đo vị trí mới, đặt transform ngược rồi spring về 0
   const before=tiles.map(t=>({l:t.el.offsetLeft,tp:t.el.offsetTop}));
   const first=box.querySelector('i');box.appendChild(first);
   tiles.push(tiles.shift());
   tiles.forEach((t,i)=>{
    t.x.x=t.x.t=0;t.y.x=t.y.t=0;
    const dx=before[i].l-t.el.offsetLeft,dy=before[i].tp-t.el.offsetTop;
    if(dx||dy){t.x.x=dx;t.y.x=dy;t.x.t=0;t.y.t=0}})};
  MOSYS.every(2.8,shuffle,{el:s,hover:true})}},
{g:'Image showcase',id:'isocascade',n:'Isometric cascade',spec:'lưới iso nghiêng · ảnh trồi lên so le theo cột · loop',use:'Hero sản phẩm, gallery kiến trúc — khối lưới 3D nhẹ không cần WebGL.',avoid:'Trang cần đọc nhiều; mobile hẹp (tắt nghiêng).',
 html:'<div class="sho iso" aria-hidden="true"><div class="isog"></div></div>',
 ker:1,
 run(s){const g=s.querySelector('.isog'),C=4,R=3;
  const tiles=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++){const t=document.createElement('i');t.style.setProperty('--h',(r*C+c)*32);g.appendChild(t);
   tiles.push({el:t,c,r})}
  let t0=0;
  MOSYS.onFrame(dt=>{t0+=dt;
   tiles.forEach(t=>{const wave=Math.sin(t0*1.6-(t.c+t.r)*.55);
    t.el.style.transform='translateY('+(wave*9)+'px)'})},{live:true,el:s})}},
{g:'Image showcase',id:'depthscroll',n:'Depth layers tự trôi',spec:'3 lớp parallax tỉ lệ khác nhau · loop vô hạn · transform only',use:'Hero kể chuyện có chiều sâu — nền, trung cảnh, tiền cảnh trôi khác tốc độ.',avoid:'Nội dung chữ chính (khi người dùng bật giảm chuyển động, các lớp tự đứng yên).',
 html:'<div class="sho dsc"><div class="dz z1" aria-hidden="true"></div><div class="dz z2" aria-hidden="true"></div><div class="dz z3" aria-hidden="true"></div><b>Câu chuyện thương hiệu</b></div>',
 ker:1,
 run(s){const layers=[...s.querySelectorAll('.dz')];
  layers.forEach((l,li)=>{for(let i=0;i<4;i++){const t=document.createElement('i');t.style.setProperty('--h',li*90+i*30);t.style.left=(i*120+li*40)+'px';l.appendChild(t)}});
  let x=0;const spd=[14,26,44],W=520;
  MOSYS.onFrame(dt=>{x+=dt;
   layers.forEach((l,li)=>{l.style.transform='translateX('+(-(x*spd[li])%W)+'px)'})},{live:true,el:s})}}
);
const MOCSS6='.sho.sho{position:relative;width:100%;height:200px;overflow:hidden;border-radius:10px;background:color-mix(in srgb,var(--ink) 10%,#fff);display:grid;place-items:center;color:var(--ink)}.sho.sho>b{position:relative;z-index:5;font:800 17px Archivo,sans-serif;color:var(--ink);text-shadow:0 1px 0 #fff8}.sho.sho i{display:block;width:52px;height:52px;border-radius:8px;background:linear-gradient(135deg,hsl(var(--h,0) 62% 58%),hsl(var(--h,0) 55% 40%));color:#fff9;font:800 15px Archivo,sans-serif;display:grid;place-items:center;will-change:transform;box-shadow:0 2px 8px #0002}.oring.oring{position:absolute;inset:0}.oring.oring i{position:absolute;top:0;left:0}.cfw.cfw{position:absolute;inset:0;perspective:600px}.cfw.cfw i{position:absolute;top:56px;left:0;width:76px;height:96px;cursor:pointer}.cfn.cfn{position:absolute;bottom:8px;right:10px;display:flex;gap:6px;z-index:30}.cfn.cfn button{min-height:40px;min-width:40px;padding:0;border-radius:8px;font-size:18px}.cf.cf:focus-within{outline:3px solid color-mix(in srgb,var(--ink) 40%,transparent);outline-offset:2px}.dp.dp:focus-visible{outline:3px solid color-mix(in srgb,var(--ink) 40%,transparent);outline-offset:2px}.tk.tk{display:grid;gap:10px;place-content:center}.tkr.tkr{display:flex;gap:10px;width:max-content;will-change:transform}.tkr.tkr i{flex:none;width:88px;height:52px}.dpw.dpw{position:absolute;inset:0}.dpw.dpw i{position:absolute;top:0;left:0;width:64px;height:84px;cursor:pointer}.dp.dp small{position:absolute;bottom:6px;opacity:.55;z-index:40}.spl.spl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px;place-items:stretch}.spl.spl i{width:auto;height:56px;border-radius:8px}.bn.bn{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:52px;gap:8px;padding:12px}.bn.bn i{width:auto;height:auto;min-height:44px;border-radius:8px;transition:none}.iso.iso{perspective:800px}.isog.isog{display:grid;grid-template-columns:repeat(4,52px);gap:8px;transform:rotateX(32deg) rotateZ(-18deg)}.isog.isog i{width:52px;height:52px}.dsc.dsc{overflow:hidden}.dz.dz{position:absolute;top:0;left:0;height:100%;width:200%;display:flex;gap:14px;align-items:center;will-change:transform}.dz.dz i{flex:none;border-radius:8px}.z1.z1 i{width:70px;height:70px;opacity:.35}.z2.z2 i{width:56px;height:56px;opacity:.55}.z3.z3 i{width:42px;height:42px;opacity:.85}.dsc.dsc>b{z-index:5;text-shadow:0 1px 4px #fff}';
{const st=document.createElement('style');st.textContent=MOCSS6;document.head.appendChild(st)}
