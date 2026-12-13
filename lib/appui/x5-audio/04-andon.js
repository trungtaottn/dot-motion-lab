/* 04 ── Chuông cảnh báo andon theo mức độ: mẫu âm khác nhau, lặp tới khi xác nhận, to dần, tạm im 5 phút, đèn nháy đi kèm */
(window.APPX3=window.APPX3||[]).push({g:'audio',full:1,
 n:'Chuông cảnh báo andon · ba mức âm, lặp tới khi xác nhận, tạm im có hẹn giờ',d:'Bảng andon cho trạm làm việc: ba mức (thông tin, cần hỗ trợ, dừng chuyền) có ba mẫu âm khác hẳn nhau (một tiếng, hai tiếng, còi lên xuống) để nghe là biết mức. Cảnh báo lặp tới khi có người bấm Xác nhận, mỗi vòng to hơn một chút tới mức trần. "Tạm im 5 phút" chỉ tắt tiếng, đèn vẫn nháy và hết giờ thì kêu lại. Đèn nháy dưới 3 lần mỗi giây để an toàn cho người nhạy ánh sáng, giảm chuyển động thì đèn sáng đứng. Âm chỉ phát sau khi người dùng đã bấm "Cho phép âm thanh" một lần, vì trình duyệt chặn âm tự phát. Dùng cho màn hình chuyền, kiosk trưởng ca.',b:X5AU,
 css:`.au5-an{display:grid;gap:12px}.au5-an .en{display:flex;gap:8px;align-items:center;background:#fdf3dc;border-radius:12px;padding:8px 10px;font-size:13px}
.au5-an .trig{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}@container (max-width:460px){.au5-an .trig{grid-template-columns:1fr}}
.au5-an .trig button{border:0;border-radius:12px;min-height:56px;font:700 14px system-ui,sans-serif;color:#fff;cursor:pointer;display:grid;gap:2px;place-items:center}.au5-an .trig small{font-weight:400;font-size:11.5px;opacity:.9}
.au5-an .trig button:focus-visible{outline:3px solid #1a1210;outline-offset:2px}.au5-an .l1{background:#2f5fb3}.au5-an .l2{background:#b7791f}.au5-an .l3{background:#c62828}
.au5-an .card{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;border-radius:14px;padding:12px;border:2px solid var(--c);background:#fff}
.au5-an .lamp{width:46px;height:46px;border-radius:50%;background:var(--c);box-shadow:0 0 0 0 var(--c)}.au5-an .card.live .lamp{animation:au5lamp var(--sp,1s) steps(1) infinite}
@keyframes au5lamp{50%{background:#e9e4de;box-shadow:0 0 18px 4px var(--c)}}.au5-an .card h5{margin:0;font-size:15px}.au5-an .card p{margin:2px 0 0;font-size:12.5px;color:#5c524a}
.au5-an .acts{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap}.au5-an .empty{font-size:13px;color:#7a6a64;text-align:center;padding:16px;border:1.5px dashed #e2d8d2;border-radius:12px}
@media (prefers-reduced-motion:reduce){.au5-an .card.live .lamp{animation:none;box-shadow:0 0 0 4px var(--c)}}`,
 html:`<div class="px-s au5-an" data-js="x5_andon" style="container-type:inline-size"><div class="en"><span style="flex:1" class="x5an-e">Âm thanh đang tắt. Trình duyệt chỉ cho phát âm sau khi bạn bấm.</span><button type="button" class="px-g x5an-on">Cho phép âm thanh</button></div>
<div class="trig" role="group" aria-label="Thử gọi andon"><button type="button" class="l1" data-l="1">Thông tin<small>1 tiếng, mỗi 6 giây</small></button><button type="button" class="l2" data-l="2">Cần hỗ trợ<small>2 tiếng, mỗi 3 giây</small></button><button type="button" class="l3" data-l="3">Dừng chuyền<small>còi lên xuống liên tục</small></button></div>
<div class="list"><p class="empty">Chưa có cảnh báo nào.</p></div><p class="au5-sr" role="alert"></p></div>`,
 js(r){
  const LV={1:['Thông tin','#2f5fb3',6000,'1.6s'],2:['Cần hỗ trợ','#b7791f',3000,'1s'],3:['Dừng chuyền','#c62828',1600,'.7s']};
  const list=r.querySelector('.list'),alert=r.querySelector('[role=alert]');let ac=null,master=null,on=false,A=[],seq=0;
  const enable=()=>{const AC=window.AudioContext||window.webkitAudioContext;if(!AC){r.querySelector('.x5an-e').textContent='Trình duyệt này không phát được âm tổng hợp. Đèn và chữ vẫn báo đầy đủ.';return}ac=ac||new AC();ac.resume&&ac.resume();master=master||ac.createGain();master.gain.value=1;master.connect(ac.destination);on=true;
   r.querySelector('.en').hidden=true};
  const beep=(f,t,len,g)=>{const o=ac.createOscillator(),v=ac.createGain();o.type='square';o.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.01);v.gain.setValueAtTime(g,t+len-.03);v.gain.linearRampToValueAtTime(0,t+len);o.connect(v).connect(master);o.start(t);o.stop(t+len)};
  const sound=a=>{if(!on||!ac||a.mute>Date.now())return;const t=ac.currentTime+.02,g=Math.min(.32,.12+a.round*.04);a.round++;
   if(a.l===1)beep(880,t,.18,g);else if(a.l===2){beep(740,t,.15,g);beep(740,t+.25,.15,g)}
   else{const o=ac.createOscillator(),v=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(600,t);o.frequency.linearRampToValueAtTime(1100,t+.7);o.frequency.linearRampToValueAtTime(600,t+1.4);v.gain.setValueAtTime(g*.7,t);v.gain.setValueAtTime(g*.7,t+1.35);v.gain.linearRampToValueAtTime(0,t+1.45);o.connect(v).connect(master);o.start(t);o.stop(t+1.5)}};
  const fmt=t=>new Intl.DateTimeFormat('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(t);
  const draw=()=>{if(!A.length){list.innerHTML='<p class="empty">Chưa có cảnh báo nào.</p>';return}
   list.innerHTML=A.slice().sort((a,b)=>b.l-a.l||a.at-b.at).map(a=>{const m=a.mute>Date.now();return '<div class="card live" data-id="'+a.id+'" style="--c:'+LV[a.l][1]+';--sp:'+LV[a.l][3]+'"><span class="lamp" aria-hidden="true"></span><div><h5>'+LV[a.l][0]+' · '+a.where+'</h5><p>Gọi lúc '+fmt(a.at)+(m?' · đang tạm im đến '+fmt(a.mute):'')+'</p></div>'
    +'<div class="acts"><button type="button" class="px-b" data-a="ack">Xác nhận, đang tới</button><button type="button" class="px-g" data-a="mute"'+(m?' disabled':'')+'>Tạm im 5 phút</button></div></div>'}).join('')};
  const WH=['SMT-1 · Gắp 2','SMT-2 · AOI','SMT-3 · Lò hàn','Đóng gói · Bàn 4'];
  r.querySelector('.trig').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;const l=+b.dataset.l,a={id:++seq,l,at:Date.now(),where:WH[seq%WH.length],round:0,mute:0};
   sound(a);a.iv=setInterval(()=>{sound(a);if(a.mute&&a.mute<=Date.now()){a.mute=0;draw()}},LV[l][2]);A.push(a);draw();alert.textContent=LV[l][0]+' tại '+a.where+(on?'':'. Âm thanh đang tắt.')});
  list.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=+b.closest('.card').dataset.id,a=A.find(x=>x.id===id);if(!a)return;
   if(b.dataset.a==='ack'){clearInterval(a.iv);A=A.filter(x=>x!==a);alert.textContent='Đã xác nhận '+LV[a.l][0]+' tại '+a.where+'.';draw();(list.querySelector('[data-a=ack]')||r.querySelector('[data-l="'+a.l+'"]')).focus()}
   else{a.mute=Date.now()+300000;draw();const q=list.querySelector('[data-id="'+id+'"] [data-a=ack]');q&&q.focus()}});
  r.querySelector('.x5an-on').addEventListener('click',enable);
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(master&&ac)master.gain.value=es[0].isIntersecting?1:0}).observe(r);
  r.__A=()=>A}});
