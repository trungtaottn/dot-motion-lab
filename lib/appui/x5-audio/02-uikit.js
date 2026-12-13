/* 02 ── Bộ âm báo cho giao diện: tổng hợp tại chỗ, có âm lượng, tắt tiếng, rung nhẹ, luôn kèm tín hiệu nhìn thấy */
(window.APPX3=window.APPX3||[]).push({g:'audio',full:1,
 n:'Bộ âm báo cho giao diện · bấm, thành công, lỗi, thông báo, quét mã',d:'Sáu âm báo ngắn tạo bằng Web Audio (dao động và bao âm), không file nào: bấm, bật tắt, thành công, lỗi, thông báo, quét mã vạch. Mỗi âm dưới 400 ms, âm lỗi thấp và hai nhịp, âm thành công đi lên, để phân biệt được cả khi không nhìn. Có âm lượng, nút tắt tiếng nhớ lựa chọn, và rung nhẹ trên điện thoại nếu máy hỗ trợ. Âm nào cũng có tín hiệu nhìn thấy đi kèm (ô loé sáng, chữ trong vùng thông báo) cho người tắt tiếng hoặc khiếm thính. Dùng cho máy quét kho, kiosk, POS; tránh âm cho mỗi cú bấm trong app văn phòng.',b:X5AU,
 css:`.au5-ui{display:grid;gap:12px}.au5-ui .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.au5-ui .snd{border:1.5px solid #e2d8d2;background:#fff;border-radius:14px;min-height:76px;padding:10px;display:grid;gap:4px;justify-items:start;text-align:left;cursor:pointer;font:13px system-ui,sans-serif;color:#1a1210;transition:background .25s,border-color .25s}
.au5-ui .snd b{font-size:14px}.au5-ui .snd small{color:#7a6a64}.au5-ui .snd:focus-visible{outline:3px solid #1a1210;outline-offset:2px}
.au5-ui .snd.flash{background:var(--c);border-color:var(--c);color:#fff;transition:none}.au5-ui .snd.flash small{color:#fff}
.au5-ui .ctl{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;font-size:13px}.au5-ui .muted .snd{opacity:.8}`,
 html:`<div class="px-s au5-ui" data-js="x5_uikit"><div class="ctl"><button type="button" class="au5-chip x5ui-m" aria-pressed="false">Tắt tiếng</button><input type="range" class="au5-rng x5ui-v" min="0" max="100" value="60" aria-label="Âm lượng"><span class="au5-n x5ui-vv">60%</span></div>
<div class="grid"></div><label class="au5-bar" style="font-size:13px"><input type="checkbox" class="x5ui-h" checked> Rung nhẹ khi máy hỗ trợ</label><p class="au5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const S={tap:['Bấm','Nhẹ, 40 ms','#5c524a',[[900,0,.04,'sine',.5]],8],toggle:['Bật tắt','Hai nốt, lên','#2f5fb3',[[600,0,.05,'triangle',.6],[900,.06,.05,'triangle',.6]],[10,20,10]],
   ok:['Thành công','Ba nốt đi lên','#1f8a4c',[[523,0,.09,'sine',.7],[659,.08,.09,'sine',.7],[784,.16,.18,'sine',.7]],[15,30,15]],
   err:['Lỗi','Hai nhịp thấp','#c62828',[[180,0,.12,'square',.35],[150,.16,.16,'square',.35]],[60,40,60]],
   notify:['Thông báo','Chuông nhẹ','#b45309',[[880,0,.35,'sine',.5],[1320,0,.25,'sine',.18]],20],scan:['Quét mã','Bíp ngắn, cao','#6d28d9',[[1900,0,.08,'square',.25]],12]};
  const grid=r.querySelector('.grid'),live=r.querySelector('[role=status]'),vol=r.querySelector('.x5ui-v'),mute=r.querySelector('.x5ui-m');
  grid.innerHTML=Object.entries(S).map(([k,v])=>'<button type="button" class="snd" data-k="'+k+'" style="--c:'+v[2]+'"><b>'+v[0]+'</b><small>'+v[1]+'</small></button>').join('');
  let ac=null,KEY='au5-muted';let muted=false;try{muted=localStorage.getItem(KEY)==='1'}catch(e){}
  const setMute=m=>{muted=m;mute.setAttribute('aria-pressed',m);mute.textContent=m?'Đang tắt tiếng':'Tắt tiếng';r.classList.toggle('muted',m);try{localStorage.setItem(KEY,m?'1':'0')}catch(e){}};
  const tone=([f,at,len,type,amp])=>{const t=ac.currentTime+.01+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp*(+vol.value/100),t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len+.02)};
  const play=k=>{const v=S[k],b=grid.querySelector('[data-k='+k+']');b.classList.remove('flash');void b.offsetWidth;b.classList.add('flash');setTimeout(()=>b.classList.remove('flash'),220);
   live.textContent=v[0];if(r.querySelector('.x5ui-h').checked&&navigator.vibrate)try{navigator.vibrate(v[4])}catch(e){}
   if(muted||+vol.value===0)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!ac)ac=new AC();ac.resume&&ac.resume();v[3].forEach(tone)};
  grid.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)play(b.dataset.k)});
  vol.addEventListener('input',()=>{r.querySelector('.x5ui-vv').textContent=vol.value+'%'});mute.addEventListener('click',()=>setMute(!muted));
  setMute(muted);r.__play=play;r.__S=S}});
