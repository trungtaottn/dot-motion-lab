/* mosys3 — Phase 2 micro items phần 2 (kernel MOSYS, xem lib/mosys.js) */
typeof MO!=='undefined'&&MO.push(
/* ---- roll-links: chữ trong link cuộn lên khi hover, từng ký tự stagger ---- */
{g:'Spring system',id:'rolllinks',n:'Link chữ cuộn khi hover',spec:'per-letter stagger 20ms · roll trong mask',use:'Nav, footer link, danh sách bài viết — hover có "nhịp".',avoid:'Link nhỏ trong đoạn văn.',
 html:'<nav class="rl"><a href="#">Sản phẩm</a><a href="#">Câu chuyện</a><a href="#">Liên hệ</a></nav>',
 ker:1,
 run(s){s.querySelectorAll('.rl a').forEach(a=>{const t=a.textContent;a.innerHTML='<span class="rlm">'+[...t].map(c=>'<i>'+(c===' '?'&nbsp;':c)+'</i>').join('')+'</span><span class="rlm rl2" aria-hidden="true">'+[...t].map(c=>'<i>'+(c===' '?'&nbsp;':c)+'</i>').join('')+'</span>';
  const rows=[...a.querySelectorAll('.rlm')];const ys=rows.map(r=>[...r.children].map(()=>MOSYS.sp('settle',0)));
  const off=MOSYS.onFrame(()=>{rows.forEach((r,ri)=>{[...r.children].forEach((el,ci)=>{el.style.transform='translateY('+(-ys[ri][ci].x*100)+'%)'})})});
  a.addEventListener('pointerenter',()=>rows.forEach((r,ri)=>[...r.children].forEach((el,ci)=>MOSYS.after(ci*0.02,()=>{ys[ri][ci].t=1}))));
  a.addEventListener('pointerleave',()=>rows.forEach((r,ri)=>[...r.children].forEach((el,ci)=>MOSYS.after(ci*0.02,()=>{ys[ri][ci].t=0}))))})}},
/* ---- read-along: pill đọc từng từ, twin-edge giãn, đóng/mở khi xuống dòng ---- */
{g:'Spring system',id:'readalong',n:'Read-along pill đọc từ',spec:'twin-edge 620/36 · 190/19 · đóng-mở khi xuống dòng',use:'Karaoke, đọc theo, hướng dẫn từng bước — mắt người đọc được dẫn.',avoid:'Văn bản dài tự đọc; không có audio/pace thật.',
 html:'<div class="ra"><i></i><p>Hôm nay dây chuyền ba đạt sản lượng cao nhất tuần nhờ giảm thời gian dừng máy</p></div><button class="u-again">Đọc lại</button>',
 ker:1,
 run(s){const box=s.querySelector('.ra'),p=box.querySelector('p'),pill=box.querySelector('i');
  const words=p.textContent.split(' ');p.innerHTML=words.map(w=>'<b>'+w+'</b>').join(' ');
  const els=[...p.querySelectorAll('b')];
  const L=MOSYS.twin(0),R=MOSYS.twin(0),O=MOSYS.sp('fade',0),T=MOSYS.sp('soft',0);
  const off=MOSYS.onFrame(()=>{const l=Math.min(L.a.x,L.b.x),r=Math.max(R.a.x,R.b.x);
   pill.style.transform='translate('+l+'px,'+T.x+'px)';pill.style.width=Math.max(4,r-l)+'px';pill.style.opacity=O.x});
  const go=()=>{O.t=1;els.forEach((el,i)=>{MOSYS.after(i*0.42+0.4,()=>{
   const line=el.offsetTop;const prev=els[i-1];
   if(prev&&el.offsetTop!==prev.offsetTop){L.a.x=L.b.x=R.a.x=R.b.x=el.offsetLeft-4;T.x=T.x}
   L.a.t=L.b.t=el.offsetLeft-4;R.a.t=R.b.t=el.offsetLeft+el.offsetWidth+4;T.t=line+2;
   els.forEach(x=>x.classList.remove('on'));el.classList.add('on')})});
   MOSYS.after(els.length*0.42+0.8,()=>{O.t=0})};
  s.querySelector('.u-again').onclick=go;
  requestAnimationFrame(()=>{T.x=T.t=els[0].offsetTop+2;go()})}},
/* ---- jelly-slider: thumb theo spring, giãn theo tốc độ, rubber quá đầu ---- */
{g:'Spring system',id:'jellyslider',n:'Slider thạch',spec:'follow 900/50 · stretch theo v · rubber band ngoài biên',use:'Chọn giá trị vui: volume, giá, công suất — kéo có cảm giác vật liệu.',avoid:'Input chính xác tuyệt đối; form doanh nghiệp nghiêm túc.',
 html:'<div class="js"><div class="jst"><i></i><b>50</b></div></div>',
 ker:1,
 run(s){const track=s.querySelector('.jst'),th=track.querySelector('i'),num=track.querySelector('b');
  const x=MOSYS.sp('follow',120);let drag=false;
  const off=MOSYS.onFrame(()=>{const st=1+Math.min(.45,Math.abs(x.v)/1400);const sq=1-Math.min(.3,Math.abs(x.v)/2200);
   th.style.transform='translateX('+x.x+'px) scale('+st+','+sq+')';
   const W=track.clientWidth-24;num.textContent=Math.round(Math.max(0,Math.min(1,(x.x)/W))*100);
   num.style.transform='translateX('+(x.x-8)+'px) translateY(-34px)'});
  const set=cx=>{const r=track.getBoundingClientRect();const W=track.clientWidth-24;let v=cx-r.left-12;
   if(v<0)v=v*.35;if(v>W)v=W+(v-W)*.35; // rubber band ngoài biên
   x.t=v;if(!drag)x.t=Math.max(0,Math.min(W,v))};
  track.onpointerdown=e=>{drag=true;track.setPointerCapture(e.pointerId);set(e.clientX)};
  track.onpointermove=e=>{if(drag)set(e.clientX)};
  track.onpointerup=()=>{drag=false;const W=track.clientWidth-24;x.t=Math.max(0,Math.min(W,x.t))};
  x.x=x.t=120}},
/* ---- loading-arc: vòng cung nạp co giãn bằng spring thay vì keyframe cứng ---- */
{g:'Spring system',id:'loadingarc',n:'Loading arc sống',spec:'độ dài cung điều khiển bằng spring · không keyframe',use:'Chờ tải ngắn, trong nút, trong card.',avoid:'Chờ > 3s không có thông tin (dùng skeleton + step).',
 html:'<svg class="la" viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="none" stroke-width="5" stroke-linecap="round"/></svg>',
 ker:1,
 run(s){const c=s.querySelector('.la circle');const L=MOSYS.sp('soft',20);let rot=0,dir=1;
  const C=2*Math.PI*18;
  const off=MOSYS.onFrame(dt=>{rot=(rot+dt*220)%360;
   if(L.x>90&&dir>0){dir=-1;L.t=14}else if(L.x<16&&dir<0){dir=1;L.t=95}
   const len=L.x/100*C;
   c.setAttribute('stroke-dasharray',len+' '+(C-len));
   c.setAttribute('transform','rotate('+rot+' 24 24)');
   c.style.stroke='var(--acc)'});
  L.t=95}},
/* ---- ghost-accept: gợi ý AI mờ, accept → từng từ đặc dần trái sang phải ---- */
{g:'Spring system',id:'ghostaccept',n:'Ghost text accept',spec:'ghost mờ · accept: từng từ unblur trái→phải 30ms/word',use:'Autocomplete AI trong editor, soạn email — chấp nhận gợi ý thấy "chữ thật hoá".',avoid:'Gợi ý sai nhiều; form nhập tay thường.',
 html:'<div class="ga"><p class="gag">Báo cáo ca 2: sản lượng đạt <span class="gg"></span></p><small>Nhấn <u>Tab</u> hoặc bấm để chấp nhận gợi ý</small></div>',
 ker:1,
 run(s){const ghost='12.480 sản phẩm, vượt kế hoạch 6%, lỗi giảm còn 0,8%.'.split(' ');
  const g=s.querySelector('.gg');let done=false;
  const go=()=>{if(done)return;done=true;
   g.innerHTML=ghost.map(w=>'<b>'+w+'</b>').join(' ');
   const els=[...g.children];
   els.forEach((el,i)=>{const bl=MOSYS.sp('fade',1);MOSYS.after(i*0.03,()=>{bl.t=0});
    const u=MOSYS.onFrame(()=>{el.style.filter='blur('+(bl.x*5)+'px)';el.style.opacity=1-bl.x*.65;el.style.fontWeight=bl.x<.5?'600':'400';if(bl.x<.01)u()})})};
  s.querySelector('.ga').addEventListener('click',go);
  g.innerHTML='<i style="opacity:.45;font-style:normal">12.480 sản phẩm, vượt kế hoạch 6%… (gợi ý)</i>';
  }},
/* ---- thinking-pulse: ba chấm "đang nghĩ" theo nhịp spring, không keyframe ---- */
{g:'Spring system',id:'thinkpulse',n:'Thinking pulse',spec:'3 chấm nhịp spring lệch pha · calm khi reduced-motion',use:'AI đang xử lý, đang tải cá nhân hoá — nhịp "thở" thay vì spinner quay.',avoid:'Chờ tải dữ liệu thường (dùng skeleton).',
 html:'<div class="tp"><i></i><i></i><i></i><span>Đang phân tích số liệu ca…</span></div>',
 ker:1,
 run(s){const dots=[...s.querySelectorAll('.tp i')];let t0=0;
  const ys=dots.map(()=>MOSYS.sp('pop',0));
  const off=MOSYS.onFrame(dt=>{t0+=dt;
   dots.forEach((d,i)=>{ys[i].t=Math.max(0,Math.sin(t0*2.6-i*.9))*6;d.style.transform='translateY('+(-ys[i].x)+'px)';d.style.opacity=.35+ys[i].x/10})})}},
/* ---- shred-delete: xoá — item xé thành dải rơi với xoay nhẹ ---- */
{g:'Spring system',id:'shreddelete',n:'Xoá xé dải',spec:'6 dải · rơi gravity + xoay lệch pha · undo sau 2.5s',use:'Xoá thẻ, email, ảnh trong UI vui — destructive nhưng reversible (có undo).',avoid:'Xoá dữ liệu nghiêm trọng không undo được; doanh nghiệp nghiêm túc.',
 html:'<div class="sd"><div class="sdc"><b>Phiếu xuất #1042</b><span>320 sản phẩm · ca 2</span></div><button class="sdd">Xoá</button></div>',
 ker:1,
 run(s){const card=s.querySelector('.sdc'),btn=s.querySelector('.sdd');
  btn.onclick=()=>{btn.disabled=true;const r=card.getBoundingClientRect(),pr=card.parentElement.getBoundingClientRect();
   const N=6;for(let i=0;i<N;i++){const strip=card.cloneNode(true);strip.className='sds';
    strip.style.cssText='position:absolute;left:'+(r.left-pr.left)+'px;top:'+(r.top-pr.top)+'px;width:'+r.width+'px;height:'+r.height+'px;margin:0;clip-path:inset('+(i/N*100)+'% 0 '+((N-1-i)/N*100)+'% 0)';
    card.parentElement.appendChild(strip);
    let yy=0,vy=(Math.random()-.5)*70,rr=0,vr=(Math.random()-.5)*90,oo=0,el=0;
    const u=MOSYS.onFrame(dt=>{el+=dt;vy+=640*dt;yy+=vy*dt;rr+=vr*dt;
     if(el>i*0.03+0.1)oo=Math.min(1,oo+dt*1.1);
     strip.style.transform='translateY('+yy+'px) rotate('+(rr/30)+'deg)';strip.style.opacity=1-oo;
     if(oo>=.99)u()})}
   card.style.opacity=0;
   MOSYS.after(2.5,()=>{s.querySelectorAll('.sds').forEach(x=>x.remove());card.style.opacity='';btn.disabled=false})}}}
);
const MOCSS5='.rl.rl{display:flex;gap:22px}.rl.rl a{position:relative;text-decoration:none;color:var(--ink);font:700 20px Archivo;overflow:hidden;display:inline-block;height:1.35em}.rlm.rlm{display:flex}.rlm.rlm i{font-style:normal;display:inline-block;will-change:transform;transition:none}.rl2.rl2{position:absolute;top:100%;left:0;color:var(--acc)}.ra.ra{position:relative;padding:8px}.ra.ra i{position:absolute;left:0;top:0;height:1.55em;border-radius:6px;background:var(--acc);opacity:0;z-index:0;pointer-events:none}.ra.ra p{position:relative;z-index:1;font:500 19px/1.55 Archivo;color:var(--ink);margin:0;max-width:290px}.ra.ra b{font-weight:500;padding:0 1px;border-radius:4px}.ra.ra b.on{color:#fff;transition:color .15s}.js.js{padding:34px 6px 8px;width:100%}.jst.jst{position:relative;height:8px;border-radius:99px;background:color-mix(in srgb,var(--ink) 16%,#fff);cursor:pointer;touch-action:none}.jst.jst i{position:absolute;top:-8px;left:0;width:24px;height:24px;border-radius:50%;background:var(--acc);transform-origin:center;pointer-events:none;will-change:transform}.jst.jst b{position:absolute;top:0;left:12px;font:800 13px Archivo;color:var(--acc);pointer-events:none}.la.la{width:48px;height:48px}.ga.ga{cursor:pointer}.gag.gag{font:500 16px/1.6 Archivo;color:var(--ink);margin:0 0 8px}.gg.gg b{font-weight:400;display:inline-block;margin-right:.28em}.tp.tp{display:flex;align-items:center;gap:5px;font:500 14px Archivo;color:var(--ink)}.tp.tp i{width:7px;height:7px;border-radius:50%;background:var(--acc);display:inline-block;will-change:transform}.tp.tp span{margin-left:6px;opacity:.65}.sd.sd{position:relative;width:100%;display:grid;justify-items:center;gap:10px}.sdc.sdc{background:#fff;border:1.5px solid color-mix(in srgb,var(--ink) 16%,#fff);border-radius:10px;padding:14px 16px;width:230px;color:var(--ink)}.sdc.sdc b{display:block;font:700 15px Archivo}.sdc.sdc span{font:500 12px Archivo;opacity:.6}.sds.sds{color:var(--ink);background:#fff;border-radius:10px;padding:14px 16px;width:230px;pointer-events:none;border:1.5px solid transparent}.sds.sds b{display:block;font:700 15px Archivo}.sds.sds span{font:500 12px Archivo;opacity:.6}';
{const st=document.createElement('style');st.textContent=MOCSS5;document.head.appendChild(st)}
