/* mosys3 — micro items phần 2 (kernel MOSYS, xem lib/mosys.js). Mỗi item dùng được bằng bàn phím và chạm. */
typeof MO!=='undefined'&&MO.push(
/* ---- roll-links: chữ trong link cuộn lên khi hover hoặc focus, từng ký tự stagger ---- */
{g:'Spring system',id:'rolllinks',n:'Link chữ cuộn khi hover',spec:'per-letter stagger 20ms · roll trong mask · cả hover lẫn focus bàn phím',use:'Nav, footer link, danh sách bài viết — hover có "nhịp".',avoid:'Link nhỏ trong đoạn văn.',
 html:'<nav class="rl" aria-label="Liên kết mẫu"><a href="#">Sản phẩm</a><a href="#">Câu chuyện</a><a href="#">Liên hệ</a></nav>',
 ker:1,
 run(s){s.querySelectorAll('.rl a').forEach(a=>{const t=a.textContent,row=[...t].map(c=>'<i>'+(c===' '?'&nbsp;':c)+'</i>').join('');
  a.setAttribute('aria-label',t);a.onclick=e=>e.preventDefault();
  a.innerHTML='<span class="rlm" aria-hidden="true">'+row+'</span><span class="rlm rl2" aria-hidden="true">'+row+'</span>';
  const rows=[...a.querySelectorAll('.rlm')].map(r=>[...r.children]);const ys=rows[0].map(()=>MOSYS.sp('settle',0));
  MOSYS.onFrame(()=>{rows.forEach(r=>r.forEach((el,ci)=>{el.style.transform='translateY('+(-ys[ci].x*100)+'%)'}))},{el:s});
  const to=v=>ys.forEach((y,ci)=>MOSYS.after(ci*0.02,()=>{y.t=v}));
  a.addEventListener('pointerenter',()=>to(1));a.addEventListener('pointerleave',()=>to(0));
  a.addEventListener('focus',()=>to(1));a.addEventListener('blur',()=>to(0))})}},
/* ---- read-along: pill đọc từng từ, twin-edge giãn, nhảy dòng không trượt chéo ---- */
{g:'Spring system',id:'readalong',n:'Read-along pill đọc từ',spec:'twin-edge 620/36 · 190/19 · nhảy thẳng khi xuống dòng',use:'Karaoke, đọc theo, hướng dẫn từng bước — mắt người đọc được dẫn.',avoid:'Văn bản dài tự đọc; không có audio/pace thật.',
 html:'<div class="ra"><i></i><p>Hôm nay dây chuyền ba đạt sản lượng cao nhất tuần nhờ giảm thời gian dừng máy</p></div><button class="u-again">Đọc lại</button>',
 ker:1,
 run(s){const box=s.querySelector('.ra'),p=box.querySelector('p'),pill=box.querySelector('i');
  const words=p.textContent.split(' ');p.innerHTML=words.map(w=>'<b>'+w+'</b>').join(' ');
  const els=[...p.querySelectorAll('b')];let run=0;
  const L=MOSYS.twin(0),R=MOSYS.twin(0),O=MOSYS.sp('fade',0),T=MOSYS.sp('soft',0);
  MOSYS.onFrame(()=>{const l=Math.min(L.a.x,L.b.x),r=Math.max(R.a.x,R.b.x);
   pill.style.transform='translate('+l+'px,'+T.x+'px)';pill.style.width=Math.max(4,r-l)+'px';pill.style.opacity=O.x},{el:s});
  const go=()=>{const me=++run;O.t=1;els.forEach((el,i)=>{MOSYS.after(i*0.42+0.4,()=>{if(me!==run)return;
   const l=el.offsetLeft-4,r=el.offsetLeft+el.offsetWidth+4,y=el.offsetTop+8,prev=els[i-1];
   if(!prev||el.offsetTop!==prev.offsetTop){L.a.x=L.b.x=l;R.a.x=R.b.x=l;T.x=y}/* xuống dòng: mở pill tại chỗ mới, không trượt chéo */
   L.a.t=L.b.t=l;R.a.t=R.b.t=r;T.t=y;
   els.forEach(x=>x.classList.remove('on'));el.classList.add('on')})});
   MOSYS.after(els.length*0.42+0.8,()=>{if(me===run){O.t=0;els.forEach(x=>x.classList.remove('on'))}})};
  s.querySelector('.u-again').onclick=go;
  requestAnimationFrame(go)}},
/* ---- jelly-slider: thumb theo spring, giãn theo tốc độ, rubber quá đầu; role=slider, dùng được bằng phím mũi tên ---- */
{g:'Spring system',id:'jellyslider',n:'Slider thạch',spec:'follow 900/50 · stretch theo v · rubber band ngoài biên · phím ←→ Home End',use:'Chọn giá trị vui: volume, giá, công suất — kéo có cảm giác vật liệu.',avoid:'Input chính xác tuyệt đối; form doanh nghiệp nghiêm túc.',
 html:'<div class="js"><div class="jst" role="slider" tabindex="0" aria-label="Âm lượng" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><i></i><b>50</b></div></div>',
 ker:1,
 run(s){const track=s.querySelector('.jst'),th=track.querySelector('i'),num=track.querySelector('b');
  const x=MOSYS.sp('follow',0);let drag=false,shown=-1;
  const W=()=>Math.max(1,track.clientWidth-24),val=()=>Math.round(Math.max(0,Math.min(1,x.t/W()))*100);
  MOSYS.onFrame(()=>{const st=1+Math.min(.45,Math.abs(x.v)/1400),sq=1-Math.min(.3,Math.abs(x.v)/2200);
   th.style.transform='translateX('+x.x+'px) scale('+st+','+sq+')';
   const v=Math.round(Math.max(0,Math.min(1,x.x/W()))*100);if(v!==shown){shown=v;num.textContent=v}
   num.style.transform='translateX('+(x.x-8)+'px) translateY(-34px)'},{el:s});
  const commit=()=>track.setAttribute('aria-valuenow',val());
  const set=cx=>{const r=track.getBoundingClientRect(),w=W();let v=cx-r.left-12;
   if(v<0)v*=.35;if(v>w)v=w+(v-w)*.35;x.t=drag?v:Math.max(0,Math.min(w,v));commit()};
  const release=()=>{if(!drag)return;drag=false;x.t=Math.max(0,Math.min(W(),x.t));commit()};
  track.onpointerdown=e=>{drag=true;track.setPointerCapture(e.pointerId);set(e.clientX)};
  track.onpointermove=e=>{if(drag)set(e.clientX)};
  track.onpointerup=release;track.onpointercancel=release;
  track.onkeydown=e=>{const step={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];let v=val();
   if(step)v+=step;else if(e.key==='Home')v=0;else if(e.key==='End')v=100;else return;
   e.preventDefault();v=Math.max(0,Math.min(100,v));x.t=v/100*W();track.setAttribute('aria-valuenow',v)};
  requestAnimationFrame(()=>{x.x=x.t=W()/2})}},
/* ---- loading-arc: vòng cung nạp co giãn bằng spring thay vì keyframe cứng ---- */
{g:'Spring system',id:'loadingarc',n:'Loading arc sống',spec:'độ dài cung điều khiển bằng spring · không keyframe · vẫn quay khi giảm chuyển động (thiết yếu)',use:'Chờ tải ngắn, trong nút, trong card.',avoid:'Chờ > 3s không có thông tin (dùng skeleton + step).',
 html:'<svg class="la" viewBox="0 0 48 48" role="img" aria-label="Đang tải"><circle cx="24" cy="24" r="18" fill="none" stroke-width="5" stroke-linecap="round"/></svg>',
 ker:1,
 run(s){const c=s.querySelector('.la circle'),C=2*Math.PI*18;const L=MOSYS.sp('soft',20);let rot=0,dir=1;
  MOSYS.onFrame(dt=>{rot=(rot+dt*(MOSYS.rm?90:220))%360;
   if(L.x>90&&dir>0){dir=-1;L.t=14}else if(L.x<16&&dir<0){dir=1;L.t=95}
   const len=L.x/100*C;c.setAttribute('stroke-dasharray',len+' '+(C-len));c.setAttribute('transform','rotate('+rot+' 24 24)')},{live:true,essential:true,el:s});
  L.t=95}},
/* ---- ghost-accept: gợi ý AI mờ, Tab/Enter hoặc bấm → từng từ đặc dần trái sang phải ---- */
{g:'Spring system',id:'ghostaccept',n:'Ghost text accept',spec:'ghost mờ · Tab/Enter hoặc bấm để nhận · từng từ unblur 30ms/từ',use:'Autocomplete AI trong editor, soạn email — chấp nhận gợi ý thấy "chữ thật hoá".',avoid:'Gợi ý sai nhiều; form nhập tay thường.',
 html:'<div class="ga" tabindex="0" role="group" aria-label="Gợi ý: 12.480 sản phẩm, vượt kế hoạch 6%. Nhấn Tab hoặc Enter để chấp nhận"><p class="gag">Báo cáo ca 2: sản lượng đạt <span class="gg"></span></p><small>Nhấn <kbd>Tab</kbd> hoặc bấm để chấp nhận gợi ý</small><button class="u-again" hidden>Làm lại</button></div>',
 ker:1,
 run(s){const ghost='12.480 sản phẩm, vượt kế hoạch 6%, lỗi giảm còn 0,8%.'.split(' ');
  const box=s.querySelector('.ga'),g=s.querySelector('.gg'),again=s.querySelector('.u-again');let done=false;
  const reset=()=>{done=false;again.hidden=true;g.innerHTML='<i class="ggh">12.480 sản phẩm, vượt kế hoạch 6%… (gợi ý)</i>'};
  const go=()=>{if(done)return;done=true;
   g.innerHTML=ghost.map(w=>'<b>'+w+'</b>').join(' ');
   [...g.children].forEach((el,i)=>{const bl=MOSYS.sp('fade',1,{temp:1});MOSYS.after(i*0.03,()=>{bl.t=0});
    MOSYS.onFrame(()=>{el.style.filter=bl.x>.01?'blur('+(bl.x*5)+'px)':'';el.style.opacity=1-bl.x*.65;if(bl.rest&&bl.x===0){MOSYS.kill(bl);return false}},{el:s})});
   again.hidden=false};
  box.addEventListener('click',e=>{if(e.target===again)return;go()});
  box.addEventListener('keydown',e=>{if(!done&&(e.key==='Tab'||e.key==='Enter')&&!e.shiftKey&&e.target===box){e.preventDefault();go()}});
  again.onclick=e=>{e.stopPropagation();reset();box.focus()};
  reset()}},
/* ---- thinking-pulse: ba chấm "đang nghĩ" theo nhịp spring; đứng yên khi giảm chuyển động ---- */
{g:'Spring system',id:'thinkpulse',n:'Thinking pulse',spec:'3 chấm nhịp spring lệch pha · khung tĩnh khi giảm chuyển động',use:'AI đang xử lý, đang tải cá nhân hoá — nhịp "thở" thay vì spinner quay.',avoid:'Chờ tải dữ liệu thường (dùng skeleton).',
 html:'<div class="tp" role="status"><i></i><i></i><i></i><span>Đang phân tích số liệu ca…</span></div>',
 ker:1,
 run(s){const dots=[...s.querySelectorAll('.tp i')];let t0=0;
  const ys=dots.map(()=>MOSYS.sp('pop',0));
  MOSYS.onFrame(()=>{dots.forEach((d,i)=>{d.style.transform='translateY('+(-ys[i].x)+'px)';d.style.opacity=.35+ys[i].x/10})},{el:s});
  MOSYS.onFrame(dt=>{t0+=dt;ys.forEach((y,i)=>{y.t=Math.max(0,Math.sin(t0*2.6-i*.9))*6})},{live:true,el:s})}},
/* ---- shred-delete: xoá — thẻ xé thành dải rơi, tự hoàn tác sau 2.5s; giảm chuyển động thì chỉ mờ đi ---- */
{g:'Spring system',id:'shreddelete',n:'Xoá xé dải',spec:'6 dải · rơi gravity + xoay lệch pha · hoàn tác sau 2.5s',use:'Xoá thẻ, email, ảnh trong UI vui — xoá được hoàn tác.',avoid:'Xoá dữ liệu nghiêm trọng không hoàn tác được; doanh nghiệp nghiêm túc.',
 html:'<div class="sd"><div class="sdc"><b>Phiếu xuất #1042</b><span>320 sản phẩm · ca 2</span></div><button class="sdd">Xoá</button><span class="sdm" role="status"></span></div>',
 ker:1,
 run(s){const card=s.querySelector('.sdc'),btn=s.querySelector('.sdd'),msg=s.querySelector('.sdm');
  btn.onclick=()=>{btn.disabled=true;msg.textContent='Đã xoá phiếu #1042, sẽ hoàn tác sau 2,5 giây';
   if(!MOSYS.rm){const r=card.getBoundingClientRect(),pr=card.parentElement.getBoundingClientRect(),N=6;
    for(let i=0;i<N;i++){const strip=card.cloneNode(true);strip.className='sds';strip.setAttribute('aria-hidden','true');
     strip.style.cssText='position:absolute;left:'+(r.left-pr.left)+'px;top:'+(r.top-pr.top)+'px;width:'+r.width+'px;height:'+r.height+'px;margin:0;clip-path:inset('+(i/N*100)+'% 0 '+((N-1-i)/N*100)+'% 0)';
     card.parentElement.appendChild(strip);
     let yy=0,vy=(Math.random()-.5)*70,rr=0,vr=(Math.random()-.5)*90,oo=0,el=0;
     MOSYS.onFrame(dt=>{el+=dt;vy+=640*dt;yy+=vy*dt;rr+=vr*dt;
      if(el>i*0.03+0.1)oo=Math.min(1,oo+dt*1.1);
      strip.style.transform='translateY('+yy+'px) rotate('+(rr/30)+'deg)';strip.style.opacity=1-oo;
      if(oo>=.99){strip.remove();return false}},{live:true,essential:true})}}
   card.style.opacity=0;
   MOSYS.after(2.5,()=>{s.querySelectorAll('.sds').forEach(x=>x.remove());card.style.opacity='';btn.disabled=false;msg.textContent='Đã hoàn tác';btn.focus()})}}}
);
const MOCSS5='.rl.rl{display:flex;gap:22px;flex-wrap:wrap}.rl.rl a{position:relative;text-decoration:none;color:var(--ink);font:700 20px Archivo,sans-serif;overflow:hidden;display:inline-block;height:1.35em;border-radius:4px}.rl.rl a:focus-visible{outline:3px solid color-mix(in srgb,var(--ink) 40%,transparent);outline-offset:3px}.rlm.rlm{display:flex}.rlm.rlm i{font-style:normal;display:inline-block}.rl2.rl2{position:absolute;top:100%;left:0;color:var(--acc)}.ra.ra{position:relative;padding:8px}.ra.ra i{position:absolute;left:0;top:0;height:1.55em;border-radius:6px;background:var(--acc);opacity:0;z-index:0;pointer-events:none}.ra.ra p{position:relative;z-index:1;font:500 19px/1.55 Archivo,sans-serif;color:var(--ink);margin:0;max-width:290px}.ra.ra b{font-weight:500;padding:0 1px;border-radius:4px}.ra.ra b.on{color:var(--dark,#1a1210);transition:color .15s}.js.js{padding:34px 6px 8px;width:100%}.jst.jst{position:relative;height:8px;border-radius:99px;background:color-mix(in srgb,var(--ink) 16%,var(--paper,#fff));cursor:pointer;touch-action:none;outline:none}.jst.jst::before{content:"";position:absolute;inset:-18px 0}.jst.jst:focus-visible{box-shadow:0 0 0 3px color-mix(in srgb,var(--ink) 40%,transparent)}.jst.jst i{position:absolute;top:-8px;left:0;width:24px;height:24px;border-radius:50%;background:var(--acc);transform-origin:center;pointer-events:none;will-change:transform}.jst.jst b{position:absolute;top:0;left:12px;font:800 13px Archivo,sans-serif;color:var(--acc);pointer-events:none;font-variant-numeric:tabular-nums}.la.la{width:48px;height:48px}.la.la circle{stroke:var(--acc)}.ga.ga{cursor:pointer;border-radius:8px;padding:4px}.ga.ga:focus-visible{outline:3px solid color-mix(in srgb,var(--ink) 40%,transparent);outline-offset:2px}.ga.ga kbd{font:inherit;font-weight:700;border:1px solid currentColor;border-radius:4px;padding:0 4px}.ga.ga .u-again{margin-top:8px}.gag.gag{font:500 16px/1.6 Archivo,sans-serif;color:var(--ink);margin:0 0 8px}.gg.gg b{font-weight:400;display:inline-block;margin-right:.28em}.gg.gg .ggh{opacity:.45;font-style:normal}.tp.tp{display:flex;align-items:center;gap:5px;font:500 14px Archivo,sans-serif;color:var(--ink)}.tp.tp i{width:7px;height:7px;border-radius:50%;background:var(--acc);display:inline-block}.tp.tp span{margin-left:6px;opacity:.65}.sd.sd{position:relative;width:100%;display:grid;justify-items:center;gap:10px}.sdm.sdm{font:500 12px Archivo,sans-serif;opacity:.7;min-height:1.2em}.sdd.sdd{min-height:40px}.sdc.sdc{background:var(--paper,#fff);border:1.5px solid color-mix(in srgb,var(--ink) 16%,var(--paper,#fff));border-radius:10px;padding:14px 16px;width:230px;color:var(--ink)}.sdc.sdc b{display:block;font:700 15px Archivo,sans-serif}.sdc.sdc span{font:500 12px Archivo,sans-serif;opacity:.6}.sds.sds{color:var(--ink);background:var(--paper,#fff);border-radius:10px;padding:14px 16px;width:230px;pointer-events:none;border:1.5px solid transparent}.sds.sds b{display:block;font:700 15px Archivo,sans-serif}.sds.sds span{font:500 12px Archivo,sans-serif;opacity:.6}';
{const st=document.createElement('style');st.textContent=MOCSS5;document.head.appendChild(st)}
