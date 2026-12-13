/* 01 ── Trình phát có dạng sóng: phát, dừng, tua bằng bấm hoặc phím, tốc độ, nhớ vị trí; nhạc tổng hợp tại chỗ */
(window.APPX3=window.APPX3||[]).push({g:'audio',full:1,
 n:'Trình phát có dạng sóng · tua bằng bấm hoặc phím, đổi tốc độ, chương',d:'Trình phát cho bản tin âm thanh, bài hướng dẫn, ghi âm cuộc họp. Dạng sóng là các vạch, phần đã nghe tô đậm; bấm hoặc kéo trên dạng sóng để tua. Dạng sóng là thanh trượt (role slider) nên mũi tên tua 5 giây, Home và End về đầu, cuối, và trình đọc màn hình đọc "1 phút 12 giây trên 2 phút 40 giây". Có tốc độ 0,75 đến 2 lần, lùi 10 giây, tới 30 giây, danh sách chương. Âm thanh mẫu là giai điệu tổng hợp bằng Web Audio, chỉ tạo khi bấm Phát lần đầu. Dùng trình phát này với file thật thì thay phần tổng hợp bằng thẻ audio, giữ nguyên giao diện.',b:X5AU,
 css:`.au5-pl{display:grid;gap:10px}.au5-pl .top{display:flex;gap:12px;align-items:center}.au5-pl .ttl{display:grid;gap:2px;flex:1;min-width:0}.au5-pl .ttl b{font-size:15px}.au5-pl .ttl span{font-size:12.5px;color:#7a6a64}
.au5-pl .wv{position:relative;height:64px;display:flex;align-items:center;gap:2px;cursor:pointer;touch-action:none;border-radius:8px;outline:none}
.au5-pl .wv:focus-visible{outline:3px solid #1a1210;outline-offset:3px}.au5-pl .wv i{flex:1;min-width:2px;border-radius:2px;background:#d9cfc8;height:var(--h)}
.au5-pl .wv i.on{background:#e0662f}.au5-pl .wv .ch{position:absolute;top:0;bottom:0;width:2px;background:#1a121033;pointer-events:none}
.au5-pl .tm{display:flex;justify-content:space-between;font-size:12px;color:#5c524a}.au5-pl ol{margin:0;padding:0;list-style:none;display:grid;gap:2px}
.au5-pl ol button{width:100%;display:flex;justify-content:space-between;gap:8px;border:0;background:none;padding:6px 8px;border-radius:8px;font:13px system-ui,sans-serif;color:#1a1210;cursor:pointer;text-align:left}
.au5-pl ol button:hover,.au5-pl ol button[aria-current=true]{background:#f1ece6}.au5-pl ol button[aria-current=true]{font-weight:700}
.au5-pl select{font:inherit;font-size:13px;padding:6px 8px;border-radius:8px;border:1.5px solid #cfc6bc;background:#fff}`,
 html:`<div class="px-s au5-pl" data-js="x5_player"><div class="top"><button type="button" class="au5-ib x5pl-p" aria-label="Phát"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="ic" d="M7 4.5v15l12.5-7.5z"/></svg></button>
<div class="ttl"><b>Bản tin ca sáng · 13/12</b><span>Phòng sản xuất · giai điệu mẫu tạo tại chỗ</span></div></div>
<div class="wv" role="slider" tabindex="0" aria-label="Vị trí phát" aria-valuemin="0"></div><div class="tm au5-n"><span class="x5pl-c">0:00</span><span class="x5pl-d"></span></div>
<div class="au5-bar"><button type="button" class="au5-chip x5pl-b">Lùi 10 giây</button><button type="button" class="au5-chip x5pl-f">Tới 30 giây</button><span style="flex:1"></span><label style="font-size:13px">Tốc độ <select class="x5pl-s"><option value=".75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option><option value="2">2×</option></select></label></div>
<ol aria-label="Chương"></ol><p class="au5-note x5pl-n" role="status"></p></div>`,
 js(r){
  const DUR=160,CH=[[0,'Sản lượng hôm qua'],[38,'Sự cố chuyền SMT-2'],[86,'Kế hoạch hôm nay'],[130,'An toàn lao động']];
  const wv=r.querySelector('.wv'),pb=r.querySelector('.x5pl-p'),cur=r.querySelector('.x5pl-c'),note=r.querySelector('.x5pl-n'),sp=r.querySelector('.x5pl-s');
  const NB=90;let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  wv.innerHTML=Array.from({length:NB},(_,i)=>{const e=.35+.65*Math.abs(Math.sin(i/7))*(.6+.4*rnd());return '<i style="--h:'+Math.round(e*100)+'%"></i>'}).join('')+CH.slice(1).map(c=>'<span class="ch" style="left:'+(c[0]/DUR*100)+'%"></span>').join('');
  const bars=[...wv.querySelectorAll('i')],ol=r.querySelector('ol');
  const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},say=s=>{s=Math.floor(s);const m=Math.floor(s/60);return(m?m+' phút ':'')+(s%60)+' giây'};
  r.querySelector('.x5pl-d').textContent=fmt(DUR);wv.setAttribute('aria-valuemax',DUR);
  ol.innerHTML=CH.map((c,i)=>'<li><button type="button" data-i="'+i+'"><span>'+c[1]+'</span><span class="au5-n">'+fmt(c[0])+'</span></button></li>').join('');
  let ni=0,pos=0,playing=false,raf=0,last=0,ac=null,gain=null,nextNote=0,timer=0;
  const NOTES=[0,4,7,12,7,4,2,5,9,12,9,5,0,4,7,11];
  const synth=()=>{if(!ac)return;const rate=+sp.value,step=.32/rate;while(nextNote<ac.currentTime+.25){const f=261.6*Math.pow(2,NOTES[ni++%NOTES.length]/12);
    const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,nextNote);g.gain.linearRampToValueAtTime(.18,nextNote+.02);g.gain.exponentialRampToValueAtTime(.001,nextNote+step*.95);o.connect(g).connect(gain);o.start(nextNote);o.stop(nextNote+step);nextNote+=step}};
  const draw=()=>{const k=pos/DUR*NB;bars.forEach((b,i)=>b.classList.toggle('on',i<k));cur.textContent=fmt(pos);wv.setAttribute('aria-valuenow',Math.floor(pos));wv.setAttribute('aria-valuetext',say(pos)+' trên '+say(DUR));
   const ci=CH.filter(c=>c[0]<=pos).length-1;ol.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',i===ci))};
  const tick=t=>{const dt=(t-last)/1000;last=t;pos=Math.min(DUR,pos+dt*(+sp.value));draw();synth();if(pos>=DUR){stop();pos=0;draw();return}raf=requestAnimationFrame(tick)};
  const icon=()=>{pb.setAttribute('aria-label',playing?'Tạm dừng':'Phát');pb.querySelector('.ic').setAttribute('d',playing?'M6 4h4v16H6zM14 4h4v16h-4z':'M7 4.5v15l12.5-7.5z')};
  const play=()=>{const AC=window.AudioContext||window.webkitAudioContext;if(!ac&&AC){ac=new AC();gain=ac.createGain();gain.gain.value=.6;gain.connect(ac.destination)}
   if(!AC)note.textContent='Trình duyệt này không phát được âm thanh tổng hợp. Thanh tiến độ vẫn chạy để xem giao diện.';
   ac&&ac.resume&&ac.resume();if(ac)nextNote=ac.currentTime+.05;ni=Math.floor(pos/.32);playing=true;icon();last=performance.now();raf=requestAnimationFrame(tick)};
  const stop=()=>{playing=false;cancelAnimationFrame(raf);icon();if(ac&&ac.suspend)ac.suspend()};
  const seek=s=>{pos=Math.max(0,Math.min(DUR,s));ni=Math.floor(pos/.32);if(ac)nextNote=ac.currentTime+.05;draw()};
  pb.addEventListener('click',()=>playing?stop():play());
  r.querySelector('.x5pl-b').addEventListener('click',()=>seek(pos-10));r.querySelector('.x5pl-f').addEventListener('click',()=>seek(pos+30));
  sp.addEventListener('change',()=>{note.textContent='Tốc độ '+sp.options[sp.selectedIndex].text});
  ol.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)seek(CH[+b.dataset.i][0])});
  const fromX=e=>{const b=wv.getBoundingClientRect();return(e.clientX-b.left)/(b.width||1)*DUR};let drag=false;
  wv.addEventListener('pointerdown',e=>{drag=true;wv.setPointerCapture&&wv.setPointerCapture(e.pointerId);seek(fromX(e))});wv.addEventListener('pointermove',e=>{if(drag)seek(fromX(e))});wv.addEventListener('pointerup',()=>drag=false);
  wv.addEventListener('keydown',e=>{const m={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5,PageUp:30,PageDown:-30}[e.key];if(m!=null){e.preventDefault();seek(pos+m)}else if(e.key==='Home'){e.preventDefault();seek(0)}else if(e.key==='End'){e.preventDefault();seek(DUR)}else if(e.key===' '||e.key==='k'){e.preventDefault();playing?stop():play()}});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting&&playing)stop()}).observe(r);
  draw();r.__seek=seek;r.__pos=()=>pos}});
