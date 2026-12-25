/* mosys2 — micro items chạy trên kernel MOSYS (xem lib/mosys.js).
   Spring tạm cho từng ký tự/từ dùng {temp:1} và render trả về false khi xong, nên không rò bộ nhớ khi chạy lâu. */
typeof MO!=='undefined'&&MO.push(
/* ---- odometer: cột số cuộn trên spring riêng theo chiều tăng hoặc giảm, carry ripple 45ms, giãn theo vận tốc ---- */
{g:'Spring system',id:'odometer',n:'Odometer số cuộn',spec:'mỗi cột 1 spring · tăng cuộn lên, giảm cuộn xuống · carry ripple 45ms · stretch theo vận tốc',use:'KPI, giá tiền, sản lượng thay đổi — nhìn chiều cuộn là biết số vừa tăng hay giảm, kèm dòng chữ "Tăng" hoặc "Giảm".',avoid:'Số cập nhật mỗi giây (gây mệt); bảng dày đặc.',
 html:'<div class="odo" role="img" aria-label="12.840"></div><div class="odob"><button data-v="127">+127</button><button data-v="1043">+1.043</button><button data-v="-520">−520</button></div><p class="odd" role="status"></p>',
 ker:1,
 run(s){const box=s.querySelector('.odo'),say=s.querySelector('.odd');let val=12840,cols=[];
  const fmt=v=>v.toLocaleString('vi-VN');
  const build=()=>{cols.forEach(c=>MOSYS.kill(c.sp));box.innerHTML='';cols=[];String(val).split('').forEach(ch=>{const c=document.createElement('div');c.className='odc';c.innerHTML='<div class="odr">'+Array(10).fill([0,1,2,3,4,5,6,7,8,9]).flat().map(d=>'<span>'+d+'</span>').join('')+'</div>';box.appendChild(c);
   cols.push({sp:MOSYS.sp('drop',+ch+50),r:c.firstChild})})};
  build();
  MOSYS.onFrame(()=>{cols.forEach(c=>{/* dải 0-9 lặp 10 lần: lệch khỏi giữa dải thì dời đúng bội số 10 về giữa (vô hình vì dải tuần hoàn), nên cuộn chiều nào cũng không hết dải */
   if(c.sp.x<40||c.sp.x>=60){const n=Math.floor(c.sp.x/10)*10-50;c.sp.x-=n;c.sp.t-=n}
   c.r.style.transformOrigin='50% '+((c.sp.x+.5)*1.4)+'em';const st=1+Math.min(.35,Math.abs(c.sp.v)/2400);c.r.style.transform='translateY('+(-c.sp.x*1.4)+'em) scaleY('+st+')'})},{el:s});
  const set=v=>{v=Math.max(0,v);const by=v-val,up=by>=0;val=v;say.textContent=by?(up?'▲ Tăng ':'▼ Giảm ')+fmt(Math.abs(by)):'';box.setAttribute('aria-label',fmt(val));const str=String(val);
   if(str.length!==cols.length){build();cols.forEach(c=>{c.sp.x=c.sp.x+.001})}
   str.split('').forEach((ch,i)=>{const c=cols[i];
    MOSYS.after((cols.length-1-i)*0.045,()=>{const target=+ch,cur=((Math.round(c.sp.x)%10)+10)%10;
     c.sp.t=Math.round(c.sp.x)+(up?(target-cur+10)%10:-((cur-target+10)%10))})})};/* số tăng thì mọi cột cuộn lên, số giảm thì cuộn xuống */
  s.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>set(val+parseInt(b.dataset.v,10)))}},
/* ---- weight-wave: sóng độ đậm chạy qua dòng chữ theo con trỏ (variable font) ---- */
{g:'Spring system',id:'weightwave',n:'Sóng weight variable font',spec:'gaussian lens · mỗi ký tự 1 spring · tự quét khi idle',use:'Headline hero, chữ kỹ thuật — con trỏ "vuốt" độ đậm chạy qua chữ.',avoid:'Thân bài dài; font không có trục wght (cần variable font, ví dụ Archivo 100–900).',
 html:'<div class="ww"><span class="wwh">Rê chuột qua dòng chữ</span><p aria-label="Chuyển động có trọng lượng">Chuyển động có trọng lượng</p></div>',
 ker:1,
 run(s){const box=s.querySelector('.ww'),p=box.querySelector('p');const txt=p.textContent;
  p.innerHTML=[...txt].map(c=>'<b aria-hidden="true">'+(c===' '?'&nbsp;':c)+'</b>').join('');
  const els=[...p.children],springs=els.map(()=>MOSYS.sp('hold',400));let mid=[],idle=0,px=null;
  const measure=()=>{mid=els.map(el=>el.offsetLeft+el.offsetWidth/2)};/* đo một lần, đo lại khi đổi kích thước — không đọc layout mỗi frame */
  requestAnimationFrame(measure);typeof ResizeObserver==='function'&&new ResizeObserver(measure).observe(p);
  const aim=cx=>springs.forEach((sp,i)=>{const d=((mid[i]||0)-cx)/90;sp.t=400+500*Math.exp(-d*d)});
  MOSYS.onFrame(()=>{els.forEach((el,i)=>{el.style.fontVariationSettings='"wght" '+Math.round(springs[i].x)})},{el:s});
  MOSYS.onFrame(dt=>{if(px!==null)return;idle+=dt;aim(((idle*.14)%1.4-.2)*p.offsetWidth)},{live:true,el:s});
  box.onpointermove=e=>{px=e.clientX-p.getBoundingClientRect().left;aim(px)};
  box.onpointerleave=()=>{px=null;aim(-999)}}},
/* ---- word-roll: từ cuối cuộn thay nhau, khung giãn theo width mới ---- */
{g:'Spring system',id:'wordroll',n:'Word roll tiêu đề',spec:'roll từng ký tự · width-fit spring · tự xoay 2.4s, dừng khi rê chuột',use:'Headline "We build ___" xoay vòng từ khoá.',avoid:'Nội dung SEO chính; tốc độ xoay nhanh.',
 html:'<p class="wro" aria-label="Thiết kế nhanh, đẹp, sống, thật cho người Việt"><span aria-hidden="true">Thiết kế <span class="wrw"><span class="wrc"></span></span> cho người Việt</span></p>',
 ker:1,
 run(s){const words=['nhanh','đẹp','sống','thật'];let wi=0;const c=s.querySelector('.wrc');
  const wx=MOSYS.sp('drop',60);
  MOSYS.onFrame(()=>{c.parentElement.style.width=wx.x+'px'},{el:s});
  const letter=(el,from,to,delay)=>{const y=MOSYS.sp(to?'drop':'tap',from,{temp:1});MOSYS.after(delay,()=>{y.t=to});
   MOSYS.onFrame(()=>{el.style.transform='translateY('+(y.x*1.4)+'em)';el.style.opacity=1-Math.min(1,Math.abs(y.x))*.7;if(y.rest&&y.x===to){MOSYS.kill(y);return false}},{el:s})};
  const show=(w,first)=>{c.innerHTML=[...w].map(ch=>'<i>'+ch+'</i>').join('');
   [...c.children].forEach((el,i)=>letter(el,first?0:-1.4,0,i*0.035));wx.t=c.scrollWidth+4};
  show(words[0],1);requestAnimationFrame(()=>{wx.x=wx.t=c.scrollWidth+4});
  const cycle=()=>{wi=(wi+1)%words.length;const els=[...c.children];
   els.forEach((el,i)=>letter(el,0,1.4,i*0.03));
   MOSYS.after(els.length*0.03+0.2,()=>show(words[wi]))};
  MOSYS.every(2.4,cycle,{el:s,hover:true})}},
/* ---- streaming-reply: AI trả lời từng từ, mỗi từ rise+sharpen trên spring riêng ---- */
{g:'Spring system',id:'streamreply',n:'AI streaming reply',spec:'thinking pill → từng từ spring rise+unblur · bubble tự lớn',use:'Chat AI, trợ lý — câu trả lời "mọc" ra từng từ sống.',avoid:'Báo cáo tĩnh; nội dung load một lần.',
 html:'<div class="sr"><div class="srq">OEE ca 2 thế nào?</div><div class="sra"><span class="srt">Đang nghĩ<i>.</i><i>.</i><i>.</i></span><div class="srw" aria-live="polite"></div></div><button class="sragain">Chạy lại</button></div>',
 ker:1,
 run(s){const pill=s.querySelector('.srt'),wbox=s.querySelector('.srw'),ans='Ca 2 đạt 81,6% — cao hơn 4 điểm so với tuần trước nhờ giảm dừng máy ở dây chuyền 3.'.split(' ');
  const pw=MOSYS.sp('move',60),ph=MOSYS.sp('move',24);let run=0;
  MOSYS.onFrame(()=>{pill.parentElement.style.width=pw.x+'px';pill.parentElement.style.minHeight=ph.x+'px'},{el:s});
  const go=()=>{const me=++run;wbox.innerHTML='';pill.style.opacity='';pw.x=pw.t=60;ph.x=ph.t=24;
   MOSYS.after(1.1,()=>{if(me!==run)return;pw.t=230;ph.t=88;pill.style.opacity=0;
    ans.forEach((w,i)=>{MOSYS.after(i*0.09,()=>{if(me!==run)return;const el=document.createElement('b');el.textContent=w+' ';wbox.appendChild(el);
     const y=MOSYS.sp('tap',10,{temp:1}),bl=MOSYS.sp('quiet',1,{temp:1});
     MOSYS.onFrame(()=>{el.style.transform='translateY('+y.x+'px)';el.style.filter=bl.x>.01?'blur('+(bl.x*4)+'px)':'';el.style.opacity=1-bl.x*.8;
      if(y.rest&&bl.rest){MOSYS.kill(y);MOSYS.kill(bl);return false}},{el:s});
     y.t=0;bl.t=0})})})};
  s.querySelector('.sragain').onclick=go;go()}},
/* ---- springy-input: lớp gương — ký tự mới nảy lên khi gõ ---- */
{g:'Spring system',id:'springyinput',n:'Input ký tự nảy',spec:'mirror layer · char pop-in · đồng bộ cuộn ngang với input',use:'Form đăng ký, ô tìm kiếm — cảm giác gõ "sống".',avoid:'Mọi input trong app form dày đặc (quá ồn); ô mật khẩu.',
 html:'<div class="si"><input class="sin" placeholder="email@congty.vn" aria-label="Email" autocomplete="email"><div class="sim" aria-hidden="true"><span></span></div></div>',
 ker:1,
 run(s){const inp=s.querySelector('.sin'),mir=s.querySelector('.sim span');let prev='';
  const esc=c=>c===' '?'&nbsp;':c.replace(/[&<>]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[m]));
  const sync=()=>{mir.style.transform='translateX('+(-inp.scrollLeft)+'px)'};
  inp.addEventListener('input',()=>{const v=inp.value,grew=v.length>prev.length&&v.startsWith(prev);
   mir.innerHTML=[...v].map(c=>'<b>'+esc(c)+'</b>').join('');
   const last=mir.lastElementChild;
   if(grew&&last){const y=MOSYS.sp('tap',1,{temp:1});
    MOSYS.onFrame(()=>{last.style.transform='translateY('+(-y.x*10)+'px) scale('+(1+y.x)+')';last.style.opacity=1-y.x;if(y.rest){MOSYS.kill(y);return false}},{el:s});y.t=0}
   prev=v;requestAnimationFrame(sync)});
  inp.addEventListener('scroll',sync);inp.addEventListener('keyup',sync)}}
);
const MOCSS4='.odo.odo{display:flex;font:800 44px/1.4 Archivo,sans-serif;height:1.4em;overflow:hidden;color:var(--ink);font-variant-numeric:tabular-nums}.odc.odc{width:.62em;height:1.4em;overflow:hidden}.odr.odr{display:flex;flex-direction:column}.odr.odr span{height:1.4em;display:grid;place-items:center}.odd.odd{margin:10px 0 0;min-height:1.4em;font:600 14px/1.4 Archivo,sans-serif;color:var(--dark);font-variant-numeric:tabular-nums}.odob.odob{display:flex;gap:8px;margin-top:14px}.odob.odob button{border:1.5px solid var(--ink);background:transparent;color:var(--ink);border-radius:8px;min-height:40px;padding:0 12px;font:600 13px Archivo,sans-serif;cursor:pointer;font-variant-numeric:tabular-nums}.ww.ww .wwh{font-size:13px;opacity:.6;display:block;margin-bottom:6px}.ww.ww p{margin:0;font:400 34px/1.3 Archivo,system-ui,sans-serif;color:var(--ink);white-space:nowrap;cursor:default}.ww.ww b{font-weight:inherit;font-variation-settings:"wght" 400}.wro.wro{font:400 26px/1.4 Archivo,sans-serif;color:var(--ink);margin:0}.wrw.wrw{display:inline-block;overflow:hidden;vertical-align:bottom;height:1.4em}.wrc.wrc{display:inline-flex;overflow:hidden;height:1.4em}.wrc.wrc i{font-style:normal;font-weight:800;color:var(--acc);display:inline-block}.sr.sr{display:grid;gap:10px;justify-items:start}.srq.srq{background:var(--ink);color:var(--bg);border-radius:12px 12px 12px 3px;padding:8px 14px;font:500 14px Archivo,sans-serif}.sra.sra{background:color-mix(in srgb,var(--ink) 12%,var(--paper,#fff));border-radius:12px 12px 3px 12px;padding:10px 14px;overflow:hidden}.srt.srt{font:600 12px Archivo,sans-serif;opacity:.55;display:block;transition:opacity .3s}.srt.srt i{animation:srdot 1.2s infinite;font-style:normal}.srt.srt i:nth-child(2){animation-delay:.2s}.srt.srt i:nth-child(3){animation-delay:.4s}@keyframes srdot{50%{opacity:.2}}@media(prefers-reduced-motion:reduce){.srt.srt i{animation:none}}.srw.srw{font:500 14px/1.55 Archivo,sans-serif;color:var(--ink);max-width:230px}.srw.srw b{font-weight:500;display:inline-block;white-space:pre}.sragain.sragain{border:1px solid currentColor;background:transparent;color:inherit;border-radius:8px;min-height:40px;padding:0 12px;font:600 12px Archivo,sans-serif;cursor:pointer;opacity:.75}.si.si{position:relative;font:500 16px Archivo,sans-serif}.sin.sin{width:100%;min-height:46px;padding:0 14px;border:2px solid var(--ink);border-radius:10px;background:transparent;color:transparent;caret-color:var(--ink);font:inherit}.sin.sin::placeholder{color:color-mix(in srgb,var(--ink) 45%,transparent)}.sin.sin:focus-visible{outline:3px solid color-mix(in srgb,var(--ink) 35%,transparent);outline-offset:2px}.sim.sim{position:absolute;inset:2px 16px;display:flex;align-items:center;pointer-events:none;font:inherit;color:var(--ink);overflow:hidden;white-space:pre}.sim.sim span{display:inline-flex}.sim.sim b{font-weight:500;display:inline-block}';
{const st=document.createElement('style');st.textContent=MOCSS4;document.head.appendChild(st)}
