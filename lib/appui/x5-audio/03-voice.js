/* 03 ── Tin nhắn thoại: giữ để ghi, trượt để huỷ, khoá để ghi rảnh tay, nghe lại có tốc độ; micro thật chỉ khi bấm, bị từ chối thì dùng bản giả lập */
(window.APPX3=window.APPX3||[]).push({g:'audio',full:1,
 n:'Tin nhắn thoại · giữ để ghi, trượt trái để huỷ, khoá để rảnh tay',d:'Nút micro: nhấn giữ để ghi, thả là gửi, trượt sang trái để huỷ, trượt lên để khoá (ghi rảnh tay). Bàn phím: Space hoặc Enter bắt đầu, bấm lại để dừng, Esc để huỷ. Khi ghi, mức âm vẽ thành vạch theo thời gian thật từ micro (AnalyserNode). Micro chỉ xin quyền khi người dùng bấm; bị từ chối hoặc máy không có micro thì chuyển sang mức âm giả lập và nói rõ. Tin đã gửi có dạng sóng, nút nghe lại, tốc độ 1×, 1,5×, 2×. Không ghi gì khi khung bị ẩn. Dùng cho chat nội bộ xưởng, báo sự cố nhanh bằng giọng.',b:X5AU,
 css:`.au5-vc{display:grid;gap:10px}.au5-vc .th{display:grid;gap:8px;min-height:120px;align-content:end;background:#f6f2ed;border-radius:14px;padding:10px}
.au5-vc .msg{justify-self:end;display:flex;gap:8px;align-items:center;background:#1a1210;color:#fff;border-radius:16px 16px 4px 16px;padding:6px 10px 6px 6px;max-width:100%}
.au5-vc .msg .au5-ib{width:34px;height:34px;background:#fff;color:#1a1210}.au5-vc .msg .w{display:flex;gap:2px;align-items:center;height:26px}.au5-vc .msg .w i{width:3px;border-radius:2px;background:#ffffff66;height:var(--h)}.au5-vc .msg .w i.on{background:#fff}
.au5-vc .msg .sp{border:0;background:#ffffff26;color:#fff;border-radius:999px;font:700 11.5px system-ui,sans-serif;min-height:26px;padding:0 8px;cursor:pointer}.au5-vc .msg small{font-size:11.5px;opacity:.8}
.au5-vc .bar{display:flex;gap:10px;align-items:center;min-height:56px;border:1.5px solid #e2d8d2;border-radius:28px;padding:6px 6px 6px 14px;background:#fff;position:relative}
.au5-vc .lv{flex:1;display:flex;gap:2px;align-items:center;height:32px;overflow:hidden}.au5-vc .lv i{width:3px;flex:none;border-radius:2px;background:#e0662f;height:var(--h)}
.au5-vc .hint{flex:1;font-size:13px;color:#7a6a64}.au5-vc .t{font-size:13px;color:#c62828;font-weight:700}.au5-vc .t::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#c62828;margin-right:6px;animation:au5bl 1s steps(2) infinite}
@keyframes au5bl{50%{opacity:0}}.au5-vc .mic{width:44px;height:44px;border-radius:50%;border:0;background:#e0662f;color:#fff;display:grid;place-items:center;cursor:pointer;touch-action:none;transition:transform .15s}
.au5-vc .mic:focus-visible{outline:3px solid #1a1210;outline-offset:2px}.au5-vc .rec .mic{transform:scale(1.25)}.au5-vc .cancel .bar{border-color:#c62828}.au5-vc .lock .mic{background:#1a1210}
@media (prefers-reduced-motion:reduce){.au5-vc .t::before{animation:none}}`,
 html:`<div class="px-s au5-vc" data-js="x5_voice"><div class="th" aria-label="Tin nhắn" role="log"></div>
<div class="bar"><span class="hint">Giữ micro để nói, trượt trái để huỷ, trượt lên để khoá</span><span class="t au5-n" hidden>0:00</span><span class="lv" aria-hidden="true" hidden></span>
<button type="button" class="mic" aria-label="Ghi tin nhắn thoại"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button></div>
<p class="au5-note x5vc-n" role="status" aria-live="polite"></p></div>`,
 js(r){
  const mic=r.querySelector('.mic'),hint=r.querySelector('.hint'),tEl=r.querySelector('.t'),lv=r.querySelector('.lv'),th=r.querySelector('.th'),note=r.querySelector('.x5vc-n');
  let st='idle',t0=0,raf=0,levels=[],stream=null,an=null,ac=null,buf=null,fake=false,sx=0,sy=0;
  const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
  const mode=c=>{r.classList.remove('rec','cancel','lock');c&&c.split(' ').forEach(x=>r.classList.add(x))};
  const level=()=>{if(an&&buf){an.getByteTimeDomainData(buf);let s=0;for(let i=0;i<buf.length;i++){const v=(buf[i]-128)/128;s+=v*v}return Math.min(1,Math.sqrt(s/buf.length)*4)}
   const t=(performance.now()-t0)/1000;return .2+.6*Math.abs(Math.sin(t*5.3)*Math.sin(t*1.7))};
  const loop=()=>{const v=level();levels.push(v);lv.insertAdjacentHTML('beforeend','<i style="--h:'+Math.max(10,Math.round(v*100))+'%"></i>');if(lv.children.length>60)lv.firstChild.remove();
   tEl.textContent=fmt((performance.now()-t0)/1000);if((performance.now()-t0)>60000)return finish(true);raf=requestAnimationFrame(loop)};
  const cleanup=()=>{cancelAnimationFrame(raf);if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}an=null;hint.hidden=false;tEl.hidden=true;lv.hidden=true;lv.innerHTML='';mode('');st='idle';mic.setAttribute('aria-label','Ghi tin nhắn thoại')};
  const begin=async()=>{if(st!=='idle')return;st='starting';levels=[];fake=false;
   try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('no');stream=await navigator.mediaDevices.getUserMedia({audio:true});const AC=window.AudioContext||window.webkitAudioContext;ac=ac||new AC();ac.resume&&ac.resume();
    an=ac.createAnalyser();an.fftSize=512;buf=new Uint8Array(an.fftSize);ac.createMediaStreamSource(stream).connect(an);note.textContent='Đang ghi từ micro.'}
   catch(e){fake=true;an=null;note.textContent=e&&e.name==='NotAllowedError'?'Bạn chưa cho phép micro, nên đang dùng mức âm giả lập để xem giao diện.':'Không mở được micro, đang dùng mức âm giả lập.'}
   if(st!=='starting'){cleanup();return}st='rec';t0=performance.now();hint.hidden=true;tEl.hidden=false;lv.hidden=false;mode('rec');mic.setAttribute('aria-label','Dừng và gửi');raf=requestAnimationFrame(loop)};
  const finish=send=>{if(st!=='rec'){if(st==='starting')st='idle';return}const dur=(performance.now()-t0)/1000,L=levels.slice();cleanup();
   if(!send||dur<.6){note.textContent=send?'Tin quá ngắn, chưa gửi.':'Đã huỷ tin nhắn thoại.';return}add(L,dur);note.textContent='Đã gửi tin nhắn thoại '+fmt(dur)+(fake?' (giả lập)':'')+'.'};
  const add=(L,dur)=>{const N=28,w=Array.from({length:N},(_,i)=>{const a=L.slice(Math.floor(i*L.length/N),Math.floor((i+1)*L.length/N));return a.length?Math.max(...a):.1});
   const m=document.createElement('div');m.className='msg';m.innerHTML='<button type="button" class="au5-ib" aria-label="Nghe tin nhắn '+fmt(dur)+'"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg></button><span class="w" aria-hidden="true">'+w.map(v=>'<i style="--h:'+Math.max(12,Math.round(v*100))+'%"></i>').join('')+'</span><small class="au5-n">'+fmt(dur)+'</small><button type="button" class="sp" aria-label="Tốc độ nghe, đang 1 lần">1×</button>';
   th.appendChild(m);let rate=1,p=0,pr=0;const bars=[...m.querySelectorAll('.w i')],pb=m.querySelector('.au5-ib');
   m.querySelector('.sp').addEventListener('click',e=>{rate=rate===1?1.5:rate===1.5?2:1;e.currentTarget.textContent=String(rate).replace('.',',')+'×';e.currentTarget.setAttribute('aria-label','Tốc độ nghe, đang '+String(rate).replace('.',',')+' lần')});
   pb.addEventListener('click',()=>{if(pr){cancelAnimationFrame(pr);pr=0;pb.setAttribute('aria-label','Nghe tin nhắn '+fmt(dur));return}pb.setAttribute('aria-label','Tạm dừng');let l=performance.now();
    const go=t=>{p+=(t-l)/1000*rate;l=t;bars.forEach((b,i)=>b.classList.toggle('on',i<p/dur*bars.length));if(p>=dur){p=0;pr=0;bars.forEach(b=>b.classList.remove('on'));pb.setAttribute('aria-label','Nghe tin nhắn '+fmt(dur));return}pr=requestAnimationFrame(go)};pr=requestAnimationFrame(go)})};
  mic.addEventListener('pointerdown',e=>{if(e.button)return;if(st==='rec'&&r.classList.contains('lock')){finish(true);return}sx=e.clientX;sy=e.clientY;mic.setPointerCapture&&mic.setPointerCapture(e.pointerId);begin()});
  mic.addEventListener('pointermove',e=>{if(st!=='rec'||r.classList.contains('lock'))return;const dx=e.clientX-sx,dy=e.clientY-sy;if(dy<-50){mode('rec lock');mic.setAttribute('aria-label','Dừng và gửi');note.textContent='Đã khoá, bấm micro để gửi.'}else mode(dx<-60?'rec cancel':'rec')});
  mic.addEventListener('pointerup',e=>{if(r.classList.contains('lock'))return;finish(!r.classList.contains('cancel'));e.preventDefault()});
  mic.addEventListener('click',e=>{if(e.detail)return;st==='idle'?(begin(),mode('rec lock')):finish(true)});
  r.addEventListener('keydown',e=>{if(e.key==='Escape'&&st==='rec'){e.preventDefault();finish(false);mic.focus()}});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting&&st==='rec')finish(false)}).observe(r);
  add(Array.from({length:40},(_,i)=>.3+.5*Math.abs(Math.sin(i/3))),7.4);r.__begin=begin;r.__finish=finish;r.__st=()=>st}});
