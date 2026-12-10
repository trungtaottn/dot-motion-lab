/* mosys2 — Phase 2 micro items, tất cả chạy trên kernel MOSYS (xem lib/mosys.js).
   Mỗi item là implementation mới theo anatomy đã nghiên cứu (issue #2 pass 4) — không copy code gốc. */
typeof MO!=='undefined'&&MO.push(
/* ---- odometer: cột số cuộn trên spring riêng, carry ripple 45ms, giãn theo vận tốc ---- */
{g:'Spring system',id:'odometer',n:'Odometer số cuộn',spec:'mỗi cột 1 spring · carry ripple 45ms · stretch theo vận tốc',use:'KPI, giá tiền, sản lượng thay đổi — con số "cuộn" như đồng hồ cơ.',avoid:'Số cập nhật mỗi giây (gây mệt); bảng dày đặc.',
 html:'<div class="odo" aria-label="12840"></div><div class="odob"><button data-v="+127">+127</button><button data-v="+1043">+1.043</button><button data-v="-520">−520</button></div>',
 ker:1,
 run(s){const box=s.querySelector('.odo');let val=12840,cols=[];
  const build=()=>{box.innerHTML='';cols=[];String(val).split('').forEach((ch,i)=>{const c=document.createElement('div');c.className='odc';c.innerHTML='<div class="odr">'+Array(10).fill([0,1,2,3,4,5,6,7,8,9]).flat().map(d=>'<span>'+d+'</span>').join('')+'</div>';box.appendChild(c);
   const sp=MOSYS.sp('settle',+ch+10);cols.push({sp,r:c.firstChild,d:+ch})})};
  build();
  const off=MOSYS.onFrame(()=>{cols.forEach(c=>{// strip là 0-9 lặp 10 lần: dùng x trực tiếp; khi đứng yên thì trừ bớt bội số của 10 (vô hình vì strip tuần hoàn)
   if(Math.abs(c.sp.v)<1&&c.sp.x>=20){const n=Math.floor((c.sp.x-10)/10)*10;c.sp.x-=n;c.sp.t-=n}
   const st=1+Math.min(.35,Math.abs(c.sp.v)/2400);c.r.style.transform='translateY('+(-c.sp.x*1.4)+'em) scaleY('+st+')'})});
  const set=v=>{val=Math.max(0,v);const str=String(val);
   if(str.length!==cols.length)build();
   str.padStart(cols.length,'0').split('').forEach((ch,i)=>{const c=cols[i];if(!c)return;
    MOSYS.after((cols.length-1-i)*0.045,()=>{const target=+ch;const cur=((c.sp.x%10)+10)%10;
     // cuộn tiến theo chiều kim đồng hồ số như đồng hồ cơ: luôn đi tới
     c.sp.t=c.sp.x+((target-cur+10)%10)||c.sp.x})})};
  s.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>set(val+parseInt(b.dataset.v.replace('+',''))))}},
/* ---- weight-wave: sóng độ đậm chạy qua dòng chữ theo con trỏ (variable font) ---- */
{g:'Spring system',id:'weightwave',n:'Sóng weight variable font',spec:'gaussian lens · mỗi ký tự 1 spring · tự quét khi idle',use:'Headline hero, chữ kỹ thuật — con trỏ "vuốt" độ đậm chạy qua chữ.',avoid:'Thân bài dài; font không phải variable.',
 html:'<div class="ww"><span style="font-size:13px;opacity:.6;display:block;margin-bottom:6px">Rê chuột qua dòng chữ</span><p>Chuyển động có trọng lượng</p></div>',
 ker:1,
 run(s){if(!document.getElementById('wwf')){const l=document.createElement('link');l.id='wwf';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Archivo:wght@100..900&display=swap';document.head.appendChild(l)}
  const p=s.querySelector('.ww p');const txt=p.textContent;p.innerHTML=[...txt].map(c=>'<b>'+(c===' '?'&nbsp;':c)+'</b>').join('');
  const els=[...p.children];const springs=els.map(()=>MOSYS.sp('follow',400));
  let px=-999,idle=0;
  const off=MOSYS.onFrame(dt=>{idle+=dt;
   const cx=px<-500?((idle*.14)%1.4-.2)*p.offsetWidth:px;
   els.forEach((el,i)=>{const r=el.offsetLeft+el.offsetWidth/2;const d=(r-cx)/90;const w=400+500*Math.exp(-d*d);springs[i].t=w;el.style.fontVariationSettings='"wght" '+Math.round(springs[i].x)})});
  s.querySelector('.ww').onpointermove=e=>{const r=p.getBoundingClientRect();px=e.clientX-r.left};
  s.querySelector('.ww').onpointerleave=()=>{px=-999}}},
/* ---- word-roll: từ cuối cuộn thay nhau, khung giãn theo width mới ---- */
{g:'Spring system',id:'wordroll',n:'Word roll tiêu đề',spec:'roll từng ký tự · width-fit spring · tự xoay 2.4s',use:'Headline "We build ___" xoay vòng từ khoá.',avoid:'Nội dung SEO chính; tốc độ xoay nhanh.',
 html:'<p class="wro">Thiết kế <span class="wrw"><span class="wrc"></span></span> cho người Việt</p>',
 ker:1,
 run(s){const words=['nhanh','đẹp','sống','thật'];let wi=0;const c=s.querySelector('.wrc');
  const wx=MOSYS.sp('settle',60),letters=[];
  const off=MOSYS.onFrame(()=>{c.parentElement.style.width=wx.x+'px'});
  const show=(w,first)=>{c.innerHTML=[...w].map(ch=>'<i>'+ch+'</i>').join('');const els=[...c.children];
   els.forEach((el,i)=>{const y=MOSYS.sp('pop',first?0:-1.4);letters.push(y);MOSYS.after(i*0.035,()=>{y.t=0});
    const u=MOSYS.onFrame(()=>{el.style.transform='translateY('+(y.x*1.4)+'em)';el.style.opacity=1-Math.abs(y.x)*.7;if(y.x===0&&y.t===0)u()})});
   const wcur=c.scrollWidth;wx.t=c.scrollWidth+4};
  show(words[0],1);
  const cycle=()=>{wi=(wi+1)%words.length;const els=[...c.children];
   els.forEach((el,i)=>{const y=MOSYS.sp('settle',0);MOSYS.after(i*0.03,()=>{y.t=1.4});
    const u=MOSYS.onFrame(()=>{el.style.transform='translateY('+(y.x*1.4)+'em)';el.style.opacity=1-Math.abs(y.x)*.7;if(y.x>=1.35)u()})});
   MOSYS.after(els.length*0.03+0.2,()=>show(words[wi]))};
  setInterval(cycle,2400)}},
/* ---- streaming-reply: AI trả lời từng từ, mỗi từ rise+sharpen trên spring riêng ---- */
{g:'Spring system',id:'streamreply',n:'AI streaming reply',spec:'thinking pill → từng từ spring rise+unblur · bubble tự lớn',use:'Chat AI, trợ lý — câu trả lời "mọc" ra từng từ sống.',avoid:'Báo cáo tĩnh; nội dung load một lần.',
 html:'<div class="sr"><div class="srq">OEE ca 2 thế nào?</div><div class="sra"><span class="srt">Thinking<i>.</i><i>.</i><i>.</i></span><div class="srw"></div></div><button class="sragain">Chạy lại</button></div>',
 ker:1,
 run(s){const pill=s.querySelector('.srt'),wbox=s.querySelector('.srw'),ans='Ca 2 đạt 81,6% — cao hơn 4 điểm so với tuần trước nhờ giảm dừng máy ở dây chuyền 3.'.split(' ');
  const pw=MOSYS.sp('soft',60),ph=MOSYS.sp('soft',24);
  const off=MOSYS.onFrame(()=>{pill.parentElement.style.width=pw.x+'px';pill.parentElement.style.minHeight=ph.x+'px'});
  const go=()=>{wbox.innerHTML='';pill.style.display='';pw.x=60;pw.t=60;ph.x=24;ph.t=24;
   MOSYS.after(1.1,()=>{pw.t=230;ph.t=88;pill.style.opacity=0;
    ans.forEach((w,i)=>{MOSYS.after(i*0.09,()=>{const el=document.createElement('b');el.textContent=w;wbox.appendChild(el);
     const y=MOSYS.sp('pop',10),bl=MOSYS.sp('fade',1);
     const u=MOSYS.onFrame(()=>{el.style.transform='translateY('+y.x+'px)';el.style.filter='blur('+(bl.x*4)+'px)';el.style.opacity=1-bl.x*.8;if(bl.x<.01&&y.x<.1)u()});
     y.t=0;bl.t=0})})})};
  s.querySelector('.sragain').onclick=go;go()}},
/* ---- springy-input: input gương — ký tự nảy khi gõ, caret giãn theo tốc độ ---- */
{g:'Spring system',id:'springyinput',n:'Input ký tự nảy',spec:'mirror layer · char pop-in · caret stretch theo vận tốc',use:'Form đăng ký, ô tìm kiếm — cảm giác gõ "sống".',avoid:'Mọi input trong app form dày đặc (quá ồn).',
 html:'<div class="si"><input class="sin" placeholder="email@congty.vn" aria-label="Email"><div class="sim" aria-hidden="true"></div></div>',
 ker:1,
 run(s){const inp=s.querySelector('.sin'),mir=s.querySelector('.sim');
  const cx=MOSYS.sp('lead',0),chars=[];
  const off=MOSYS.onFrame(()=>{const st=1+Math.min(.6,Math.abs(cx.v)/500);mir.style.setProperty('--cx',cx.x+'px');mir.style.setProperty('--cs',st)});
  inp.addEventListener('input',()=>{mir.innerHTML=[...inp.value].map(c=>'<b>'+(c===' '?'&nbsp;':c)+'</b>').join('');
   const els=[...mir.children];const last=els[els.length-1];
   if(last){const y=MOSYS.sp('pop',1);const u=MOSYS.onFrame(()=>{last.style.transform='translateY('+(-y.x*10)+'px) scale('+(2-y.x)+')';last.style.opacity=1-y.x;if(y.x<.01)u()});y.t=0}
   requestAnimationFrame(()=>{cx.t=(mir.scrollWidth||0)+2})});
  inp.addEventListener('keydown',e=>{if(e.key==='Backspace'){const els=[...mir.children];const last=els[els.length-1];
   if(last){const y=MOSYS.sp('fade',0);const u=MOSYS.onFrame(()=>{last.style.transform='translateY('+(y.x*8)+'px)';last.style.opacity=1-y.x;if(y.x>=1)u()});y.t=1}}})}}
);
const MOCSS4='.odo.odo{display:flex;font:800 44px/1.4 Archivo;height:1.4em;overflow:hidden;color:var(--ink)}.odc.odc{width:.62em;height:1.4em;overflow:hidden}.odr.odr{display:flex;flex-direction:column;will-change:transform}.odr.odr span{height:1.4em;display:grid;place-items:center}.odob.odob{display:flex;gap:8px;margin-top:14px}.odob.odob button{border:1.5px solid var(--ink);background:transparent;color:var(--ink);border-radius:8px;min-height:36px;padding:0 12px;font:600 13px Archivo;cursor:pointer}.ww.ww p{margin:0;font:400 34px/1.3 Archivo;color:var(--ink);white-space:nowrap;cursor:default}.ww.ww b{font-weight:inherit;font-variation-settings:"wght" 400}.wro.wro{font:400 26px/1.4 Archivo;color:var(--ink);margin:0}.wrw.wrw{display:inline-block;overflow:hidden;vertical-align:bottom;height:1.4em}.wrc.wrc{display:inline-flex;overflow:hidden;height:1.4em}.wrc.wrc i{font-style:normal;font-weight:800;color:var(--acc);display:inline-block;will-change:transform}.sr.sr{display:grid;gap:10px;justify-items:start}.srq.srq{background:var(--ink);color:var(--bg);border-radius:12px 12px 12px 3px;padding:8px 14px;font:500 14px Archivo}.sra.sra{background:color-mix(in srgb,var(--ink) 12%,#fff);border-radius:12px 12px 3px 12px;padding:10px 14px;overflow:hidden;transition:width 0s}.srt.srt{font:600 12px Archivo;opacity:.55;display:block;transition:opacity .3s}.srt.srt i{animation:srdot 1.2s infinite;font-style:normal}.srt.srt i:nth-child(2){animation-delay:.2s}.srt.srt i:nth-child(3){animation-delay:.4s}@keyframes srdot{50%{opacity:.2}}.srw.srw{font:500 14px/1.55 Archivo;color:var(--ink);max-width:230px}.srw.srw b{font-weight:500;display:inline-block;margin-right:.3em;will-change:transform}.sragain.sragain{border:1px solid currentColor;background:transparent;color:inherit;border-radius:8px;min-height:32px;padding:0 10px;font:600 12px Archivo;cursor:pointer;opacity:.7}.si.si{position:relative;font:500 16px Archivo}.sin.sin{width:100%;min-height:46px;padding:0 14px;border:2px solid var(--ink);border-radius:10px;background:transparent;color:transparent;caret-color:var(--ink);font:inherit}.sin.sin::placeholder{color:rgba(26,18,16,.4)}.sim.sim{position:absolute;inset:0;padding:0 14px;display:flex;align-items:center;pointer-events:none;font:inherit;color:var(--ink)}.sim.sim b{font-weight:500;display:inline-block;will-change:transform}';
{const st=document.createElement('style');st.textContent=MOCSS4;document.head.appendChild(st)}
