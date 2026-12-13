/* Application UI · Trình phát media tự viết. Không thư viện, không tệp media ngoài:
   âm thanh minh hoạ được tạo ngay trong trình duyệt (tệp WAV 8 kHz), hình là canvas vẽ theo thời gian phát.
   Bộ điều khiển chỉ dùng API chung của HTMLMediaElement, nên thay audio bằng video có src thật là chạy.
   Trạng thái phát vừa ghi vào data-st (mọi trình duyệt) vừa dùng được :playing / :paused (trình duyệt mới). */
const X4M=`.m4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.m4-ib{border:0;background:none;color:inherit;width:40px;height:40px;border-radius:10px;cursor:pointer;display:grid;place-items:center;font:700 15px/1 inherit;flex:none}.m4-ib:hover{background:rgb(255 255 255/.14)}.m4-ib[aria-pressed=true]{background:rgb(255 255 255/.22)}
.m4-ib svg{width:20px;height:20px;fill:currentColor}.m4-tm{font:600 12.5px/1 ui-monospace,monospace;font-variant-numeric:tabular-nums;white-space:nowrap}
.m4-rg{-webkit-appearance:none;appearance:none;background:transparent;height:24px;margin:0;cursor:pointer;width:100%}.m4-rg::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:var(--trk,rgb(255 255 255/.3))}.m4-rg::-moz-range-track{height:4px;border-radius:4px;background:var(--trk,rgb(255 255 255/.3))}
.m4-rg::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:currentColor;margin-top:-5px;border:0}.m4-rg::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:currentColor;border:0}
.m4-rg:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:6px}`;

(window.APPX3=window.APPX3||[]).push(

/* 1 ── Trình phát video */
{g:'media',full:1,n:'Trình phát video · phím tắt, chương, phụ đề, tốc độ',d:'Đủ việc một trình phát cần: phát và dừng, tua có đánh dấu chương và vùng đã tải, xem trước thời điểm khi rê chuột, âm lượng, tốc độ, phụ đề bật tắt, toàn màn hình. Phím tắt khi focus ở trong khung: K hoặc Space phát/dừng, J và L lùi tới 10 giây, M tắt tiếng, C phụ đề, F toàn màn hình, 0 tới 9 nhảy tới 0% tới 90%. Thanh tua đọc "1 phút 5 giây trên 32 giây". Một trình phát bắt đầu thì trình phát khác trên trang tự dừng. Hình và tiếng ở đây được tạo ngay trong trình duyệt; thay bằng thẻ video có src thật là chạy.',
 b:X4M,css:`.m4-v{color:#fff;background:#120d0b;border-radius:16px;overflow:hidden;position:relative;container-type:inline-size}.m4-v:fullscreen{border-radius:0;display:grid;grid-template-rows:1fr auto auto}
.m4-v .scr{position:relative;aspect-ratio:16/9;background:#000;cursor:pointer}.m4-v:fullscreen .scr{aspect-ratio:auto}.m4-v canvas{width:100%;height:100%;display:block;object-fit:contain}
.m4-v .cc{position:absolute;left:50%;bottom:10%;translate:-50% 0;margin:0;max-width:86%;text-align:center;font:600 clamp(13px,3.2cqi,22px)/1.35 inherit;background:rgb(0 0 0/.78);padding:4px 10px;border-radius:6px;pointer-events:none}.m4-v .cc:empty{display:none}
.m4-v .big{position:absolute;inset:0;margin:auto;width:72px;height:72px;border-radius:50%;border:0;background:rgb(0 0 0/.55);color:#fff;cursor:pointer;display:grid;place-items:center;transition:opacity .2s,scale .2s}.m4-v .big svg{width:30px;height:30px;fill:#fff}
.m4-v[data-st=play] .big{opacity:0;scale:.8;pointer-events:none}.m4-v .osd{position:absolute;top:12px;right:12px;background:rgb(0 0 0/.65);border-radius:8px;padding:4px 10px;font:700 13px/1.3 inherit;opacity:0;transition:opacity .3s}.m4-v .osd.on{opacity:1;transition:none}
.m4-v .spin{position:absolute;inset:0;margin:auto;width:40px;height:40px;border-radius:50%;border:3px solid rgb(255 255 255/.25);border-top-color:#fff;animation:m4spin .8s linear infinite;display:none}.m4-v[data-st=wait] .spin{display:block}
@keyframes m4spin{to{rotate:1turn}}@media (prefers-reduced-motion:reduce){.m4-v .spin{animation-duration:2.4s}}
.m4-v .bar{display:flex;align-items:center;gap:2px;padding:6px 8px;flex-wrap:wrap}.m4-v .sk{position:relative;flex:1 1 100%;order:-1;padding:0 6px;color:#ff5a4f}
.m4-v .sk .m4-rg{--trk:linear-gradient(90deg,#ff5a4f var(--p,0%),rgb(255 255 255/.55) var(--p,0%) var(--bf,0%),rgb(255 255 255/.22) var(--bf,0%))}
.m4-v .mk{position:absolute;top:10px;width:2px;height:4px;background:#120d0b;pointer-events:none}.m4-v .tip{position:absolute;bottom:26px;translate:-50% 0;background:#fff;color:#1a1210;font:700 12px/1 inherit;padding:5px 7px;border-radius:6px;white-space:nowrap;pointer-events:none;opacity:0}.m4-v .sk:hover .tip{opacity:1}
.m4-v .vol{width:80px;color:#fff}.m4-v select{background:transparent;color:#fff;border:1px solid rgb(255 255 255/.3);border-radius:8px;font:600 12.5px/1 inherit;padding:6px 4px}.m4-v select option{color:#1a1210}.m4-v .sp{flex:1}
.m4-v .ch{list-style:none;margin:0;padding:4px 8px 10px;display:flex;gap:6px;overflow-x:auto}.m4-v .ch button{border:1px solid rgb(255 255 255/.2);background:none;color:#fff;border-radius:10px;padding:6px 10px;font:500 12.5px/1.3 inherit;cursor:pointer;text-align:left;white-space:nowrap}.m4-v .ch [aria-current=true]{background:#fff;color:#1a1210}
.m4-v .ch b{display:block;font:600 11px/1 ui-monospace,monospace;opacity:.7;margin-bottom:2px}
@container (max-width:420px){.m4-v .vol,.m4-v .ch{display:none}}
@supports selector(:playing){.m4-v:has(audio:playing,video:playing) .big{opacity:0;pointer-events:none}}`,
 html:`<div class="m4-v" data-js="x4_video" data-st="pause" tabindex="-1" role="region" aria-label="Trình phát video: Vận hành dây chuyền SMT"><div class="scr"><canvas width="640" height="360" aria-hidden="true"></canvas><audio preload="auto"></audio><p class="cc" aria-hidden="true"></p><span class="spin" aria-hidden="true"></span><button type="button" class="big" aria-label="Phát video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button><span class="osd" aria-hidden="true"></span></div>
<div class="bar"><div class="sk"><label class="m4-sr" for="x4vd-s">Tua</label><input class="m4-rg" id="x4vd-s" type="range" min="0" max="1000" step="1" value="0"><span class="tip" aria-hidden="true"></span></div>
<button type="button" class="m4-ib pp" aria-label="Phát (phím K)"></button><button type="button" class="m4-ib" data-j="-10" aria-label="Lùi 10 giây (phím J)">−10</button><button type="button" class="m4-ib" data-j="10" aria-label="Tới 10 giây (phím L)">+10</button>
<button type="button" class="m4-ib mu" aria-label="Tắt tiếng (phím M)" aria-pressed="false"></button><label class="m4-sr" for="x4vd-v">Âm lượng</label><input class="m4-rg vol" id="x4vd-v" type="range" min="0" max="100" value="70">
<span class="m4-tm" aria-hidden="true"></span><span class="sp"></span><button type="button" class="m4-ib cct" aria-pressed="true" aria-label="Phụ đề (phím C)">CC</button><label class="m4-sr" for="x4vd-r">Tốc độ</label><select id="x4vd-r"><option value=".5">0,5×</option><option value=".75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option><option value="2">2×</option></select>
<button type="button" class="m4-ib fs" aria-label="Toàn màn hình (phím F)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"/></svg></button></div>
<ol class="ch" aria-label="Chương"></ol><p class="m4-sr" role="status"></p></div>`,
 js(r){
  const DUR=32,CH=[[0,'Mở đầu'],[8,'In kem hàn'],[16,'Gắp đặt linh kiện'],[24,'Hàn và kiểm tra']],CUE=[[0.5,4,'Chào bạn, đây là dây chuyền SMT số 1.'],[4.5,7.8,'Ta đi lần lượt bốn công đoạn chính.'],[8.3,12,'Máy in phủ kem hàn qua tấm khuôn thép.'],[12.3,15.8,'Kem phải đều, không lem ra ngoài pad.'],[16.3,20,'Máy gắp đặt mỗi giờ hàng chục nghìn linh kiện.'],[20.3,23.8,'Camera kiểm tra từng linh kiện trước khi đặt.'],[24.3,28,'Lò reflow nung chảy kem rồi làm nguội.'],[28.3,31.8,'Cuối cùng máy AOI soi lỗi bằng hình ảnh.']];
  const m=r.querySelector('audio'),cv=r.querySelector('canvas'),cx=cv.getContext&&cv.getContext('2d'),sk=r.querySelector('#x4vd-s'),tip=r.querySelector('.tip'),pp=r.querySelector('.pp'),mu=r.querySelector('.mu'),vol=r.querySelector('#x4vd-v'),tm=r.querySelector('.m4-tm'),cc=r.querySelector('.cc'),cct=r.querySelector('.cct'),osd=r.querySelector('.osd'),live=r.querySelector('[role=status]');
  const ICO={p:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',s:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',v:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zm16.6.4-1.4-1.4L17 10.2 14.8 8l-1.4 1.4 2.2 2.2-2.2 2.2 1.4 1.4 2.2-2.2 2.2 2.2 1.4-1.4-2.2-2.2z"/></svg>'};
  const wav=(sec,fn)=>{const R=8000,n=R*sec,b=new ArrayBuffer(44+n),v=new DataView(b),S=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};S(0,'RIFF');v.setUint32(4,36+n,true);S(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R,true);v.setUint16(32,1,true);v.setUint16(34,8,true);S(36,'data');v.setUint32(40,n,true);
   for(let i=0;i<n;i++)v.setUint8(44+i,128+Math.max(-127,Math.min(127,Math.round(fn(i/R)*100))));try{return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}catch(_){return ''}};
  const SC=[262,294,330,392,440,523];m.src=wav(DUR,t=>{const k=Math.floor(t/.5),f=SC[(k*7+Math.floor(t/8)*2)%6],e=Math.exp(-(t%.5)*5);return .35*Math.sin(6.283*f*t)*e+.15*Math.sin(3.1415*f*t)*e});
  const dur=()=>isFinite(m.duration)&&m.duration>0?m.duration:DUR,fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},say=s=>{s=Math.round(s);const mm=Math.floor(s/60),ss=s%60;return (mm?mm+' phút ':'')+(ss||!mm?ss+' giây':'')};
  r.querySelector('.ch').innerHTML=CH.map((c,i)=>'<li><button type="button" data-c="'+i+'"><b>'+fmt(c[0])+'</b>'+c[1]+'</button></li>').join('');
  CH.slice(1).forEach(c=>sk.parentNode.insertAdjacentHTML('beforeend','<i class="mk" style="left:calc(6px + (100% - 12px) * '+(c[0]/DUR).toFixed(4)+')"></i>'));
  let osdT;const flash=s=>{osd.textContent=s;osd.classList.add('on');clearTimeout(osdT);osdT=setTimeout(()=>osd.classList.remove('on'),700)};
  const draw=()=>{if(!cx)return;const t=m.currentTime||0,ci=CH.filter(c=>c[0]<=t).length-1,W=640,H=360,hue=[12,200,140,40][ci];
   cx.fillStyle='hsl('+hue+' 35% 14%)';cx.fillRect(0,0,W,H);cx.fillStyle='hsl('+hue+' 60% 55%)';
   for(let i=0;i<12;i++){const x=((i*60+t*80*(1+ci*.3))%(W+60))-30,y=200+Math.sin(t*2+i)*20;cx.globalAlpha=.25+.06*i;cx.fillRect(x,y,40,24)}
   cx.globalAlpha=1;cx.fillStyle='#fff';cx.font='700 28px system-ui,sans-serif';cx.fillText(CH[ci][1],32,64);cx.font='500 16px system-ui,sans-serif';cx.globalAlpha=.7;cx.fillText('Chương '+(ci+1)+' / '+CH.length+' · hình minh hoạ',32,92);cx.globalAlpha=1};
  let raf=0;const loop=()=>{draw();raf=m.paused?0:requestAnimationFrame(loop)};
  const sync=()=>{const t=m.currentTime||0,d=dur(),p=t/d*100;sk.value=String(Math.round(t/d*1000));sk.style.setProperty('--p',p+'%');sk.setAttribute('aria-valuetext',say(t)+' trên '+say(d));tm.textContent=fmt(t)+' / '+fmt(d);
   let bf=0;try{for(let i=0;i<m.buffered.length;i++)bf=Math.max(bf,m.buffered.end(i))}catch(_){}sk.style.setProperty('--bf',Math.max(p,bf/d*100)+'%');
   const cue=CUE.find(c=>t>=c[0]&&t<c[1]);cc.textContent=cct.getAttribute('aria-pressed')==='true'&&cue?cue[2]:'';
   const ci=CH.filter(c=>c[0]<=t).length-1;r.querySelectorAll('.ch button').forEach((b,i)=>b.setAttribute('aria-current',String(i===ci)));if(!raf)draw()};
  const state=()=>{const pl=!m.paused&&!m.ended;r.dataset.st=pl?(m.readyState<3?'wait':'play'):'pause';pp.innerHTML=pl?ICO.s:ICO.p;pp.setAttribute('aria-label',(pl?'Dừng':'Phát')+' (phím K)');r.querySelector('.big').setAttribute('aria-label',pl?'Dừng video':'Phát video')};
  const toggle=()=>{if(m.paused||m.ended){const p=m.play();p&&p.catch&&p.catch(()=>{live.textContent='Trình duyệt chưa cho phát. Bấm nút phát thêm lần nữa.'})}else m.pause()};
  const seek=t=>{m.currentTime=Math.max(0,Math.min(dur()-.05,t));sync()};
  m.addEventListener('play',()=>{state();if(!raf)raf=requestAnimationFrame(loop)});m.addEventListener('playing',state);m.addEventListener('waiting',state);m.addEventListener('pause',()=>{state();sync()});
  m.addEventListener('ended',()=>{state();live.textContent='Đã phát hết video'});m.addEventListener('timeupdate',sync);m.addEventListener('loadedmetadata',sync);m.addEventListener('progress',sync);
  document.addEventListener('play',e=>{if(e.target!==m&&e.target instanceof HTMLMediaElement&&!m.paused)m.pause()},true);
  m.addEventListener('volumechange',()=>{const z=m.muted||m.volume===0;mu.innerHTML=z?ICO.x:ICO.v;mu.setAttribute('aria-pressed',String(z));vol.value=String(Math.round((m.muted?0:m.volume)*100));vol.setAttribute('aria-valuetext',m.muted?'Đã tắt tiếng':vol.value+'%')});
  pp.addEventListener('click',toggle);r.querySelector('.big').addEventListener('click',e=>{e.stopPropagation();toggle()});r.querySelector('canvas').addEventListener('click',toggle);
  r.querySelectorAll('[data-j]').forEach(b=>b.addEventListener('click',()=>{const j=+b.dataset.j;seek((m.currentTime||0)+j);flash((j>0?'+':'−')+Math.abs(j)+' giây')}));
  sk.addEventListener('input',()=>seek(+sk.value/1000*dur()));
  sk.addEventListener('pointermove',e=>{const b=sk.getBoundingClientRect(),f=Math.max(0,Math.min(1,(e.clientX-b.left)/(b.width||1))),t=f*dur(),c=CH.filter(x=>x[0]<=t).pop();tip.textContent=fmt(t)+' · '+c[1];tip.style.left=(6+f*(b.width||0))+'px'});
  mu.addEventListener('click',()=>{if(m.muted||m.volume===0){m.muted=false;if(!m.volume)m.volume=.5}else m.muted=true});
  vol.addEventListener('input',()=>{m.volume=+vol.value/100;m.muted=+vol.value===0});
  cct.addEventListener('click',()=>{const on=cct.getAttribute('aria-pressed')!=='true';cct.setAttribute('aria-pressed',String(on));sync();flash(on?'Bật phụ đề':'Tắt phụ đề')});
  r.querySelector('#x4vd-r').addEventListener('change',e=>{m.playbackRate=+e.target.value;flash('Tốc độ '+e.target.selectedOptions[0].textContent)});
  r.querySelector('.fs').addEventListener('click',()=>{try{document.fullscreenElement?document.exitFullscreen():r.requestFullscreen&&r.requestFullscreen().catch(()=>{})}catch(_){}});
  document.addEventListener('fullscreenchange',()=>r.querySelector('.fs').setAttribute('aria-label',(document.fullscreenElement===r?'Thoát toàn màn hình':'Toàn màn hình')+' (phím F)'));
  r.querySelector('.ch').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;seek(CH[+b.dataset.c][0]);live.textContent='Chương '+(+b.dataset.c+1)+': '+CH[+b.dataset.c][1]});
  r.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('select,input:not([type=range])'))return;const k=e.key.toLowerCase(),onBtn=e.target.matches('button');
   if(k==='k'||(k===' '&&!onBtn&&e.target.type!=='range')){e.preventDefault();toggle()}else if(k==='j'||k==='l'){e.preventDefault();r.querySelector('[data-j="'+(k==='j'?-10:10)+'"]').click()}
   else if(k==='m'){mu.click();flash(m.muted?'Tắt tiếng':'Bật tiếng')}else if(k==='c')cct.click();else if(k==='f')r.querySelector('.fs').click();else if(/^[0-9]$/.test(k)&&e.target.type!=='range'){seek(dur()*+k/10);flash(k+'0%')}});
  m.volume=.7;state();sync();draw()}
},

/* 2 ── Podcast có bản chép lời */
{g:'media',full:1,n:'Podcast · chép lời chạy theo, bấm câu để nghe, nghe tiếp chỗ cũ',d:'Trình nghe podcast: lùi 15 giây, tới 30 giây, đổi tốc độ một chạm. Bản chép lời đánh dấu câu đang nói và tự cuộn trong khung của nó (không kéo cả trang), nhưng nếu bạn đang tự cuộn đọc thì nó chờ 4 giây mới cuộn lại. Bấm một câu để nghe từ đó. Vị trí đang nghe được nhớ trong máy; mở lại sẽ có nút "Nghe tiếp từ 0:12". Tiếng ở đây là giai điệu tạo trong trình duyệt, lời là ví dụ.',
 b:X4M,css:`.m4-pc{display:grid;grid-template-columns:150px 1fr;gap:16px;align-items:start;container-type:inline-size}.m4-pc .art{aspect-ratio:1;border-radius:14px;background:conic-gradient(from 210deg,#ff5a4f,#ffb347,#4fb3a8,#3d6b8a,#ff5a4f);display:grid;place-items:end start;padding:10px;color:#fff;font:800 15px/1.1 inherit;text-shadow:0 1px 4px rgb(0 0 0/.4)}
.m4-pc h4{margin:0;font-size:17px}.m4-pc .ep{margin:2px 0 8px;font-size:13px;color:#6b5c56}.m4-pc .ctl{display:flex;align-items:center;gap:6px;color:#1a1210}.m4-pc .ctl .m4-ib:hover{background:#f4eeea}
.m4-pc .pp{width:52px;height:52px;border-radius:50%;background:#1a1210;color:#fff}.m4-pc .pp:hover{background:#3a2d28}.m4-pc .spd{border:1.5px solid #e2d8d2;background:#fff;border-radius:99px;padding:6px 10px;font:700 12.5px/1 inherit;cursor:pointer;min-width:52px}
.m4-pc .sk{color:#1a1210;margin-top:6px}.m4-pc .sk .m4-rg{--trk:linear-gradient(90deg,#1a1210 var(--p,0%),#e2d8d2 var(--p,0%))}.m4-pc .tms{display:flex;justify-content:space-between;color:#6b5c56}
.m4-pc .res{border:0;background:#fff3d6;color:#5c3d00;border-radius:10px;padding:8px 12px;font:600 13px/1 inherit;cursor:pointer;margin-top:8px}
.m4-pc .tx{grid-column:1/-1;max-height:200px;overflow:auto;border:1px solid #eee3dd;border-radius:12px;padding:6px;margin:0;list-style:none;scroll-behavior:smooth}.m4-pc .tx button{display:grid;grid-template-columns:40px 1fr;gap:8px;width:100%;text-align:left;border:0;background:none;padding:7px 8px;border-radius:8px;font:400 14px/1.45 inherit;color:#6b5c56;cursor:pointer}
.m4-pc .tx button:hover{background:#faf6f3}.m4-pc .tx [aria-current=true]{background:#fff3d6;color:#1a1210;font-weight:600}.m4-pc .tx small{font:600 11.5px/1.9 ui-monospace,monospace;color:#9a8a84}
@container (max-width:440px){.m4-pc{grid-template-columns:72px 1fr}.m4-pc .art{font-size:0}}@media (prefers-reduced-motion:reduce){.m4-pc .tx{scroll-behavior:auto}}`,
 html:`<div class="px-s m4-pc" data-js="x4_podcast"><div class="art" aria-hidden="true">Nhà máy thông minh</div><div><h4>Tập 12 · 5 phút về OEE</h4><p class="ep">Nhà máy thông minh · 13/12/2026</p><audio preload="auto"></audio>
<div class="ctl"><button type="button" class="m4-ib" data-j="-15" aria-label="Lùi 15 giây">−15</button><button type="button" class="m4-ib pp" aria-label="Phát"></button><button type="button" class="m4-ib" data-j="30" aria-label="Tới 30 giây">+30</button><button type="button" class="spd" aria-label="Tốc độ 1×, bấm để đổi">1×</button></div>
<div class="sk"><label class="m4-sr" for="x4pc-s">Vị trí nghe</label><input class="m4-rg" id="x4pc-s" type="range" min="0" max="1000" value="0"><div class="tms m4-tm" aria-hidden="true"><span>0:00</span><span>−0:00</span></div></div><button type="button" class="res" hidden></button></div>
<ol class="tx" aria-label="Bản chép lời"></ol><p class="m4-sr" role="status"></p></div>`,
 js(r){
  const DUR=40,TX=[[0,'Xin chào, đây là Nhà máy thông minh, tập 12.'],[4,'Hôm nay ta nói về OEE, hiệu suất thiết bị tổng thể.'],[9,'OEE bằng độ sẵn sàng nhân hiệu suất nhân chất lượng.'],[15,'Máy chạy 7 trên 8 giờ thì độ sẵn sàng là 87,5%.'],[21,'Chạy chậm hơn chuẩn làm giảm hiệu suất.'],[26,'Hàng lỗi phải làm lại làm giảm chất lượng.'],[31,'Mức 85% thường được xem là đẳng cấp thế giới.'],[36,'Hẹn gặp lại bạn ở tập sau.']],SP=[1,1.25,1.5,1.75,2,.75],KEY='x4pod-pos';
  const m=r.querySelector('audio'),sk=r.querySelector('#x4pc-s'),pp=r.querySelector('.pp'),spd=r.querySelector('.spd'),tx=r.querySelector('.tx'),res=r.querySelector('.res'),live=r.querySelector('[role=status]'),[t0,t1]=r.querySelectorAll('.tms span');
  const wav=(sec,fn)=>{const R=8000,n=R*sec,b=new ArrayBuffer(44+n),v=new DataView(b),S=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};S(0,'RIFF');v.setUint32(4,36+n,true);S(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R,true);v.setUint16(32,1,true);v.setUint16(34,8,true);S(36,'data');v.setUint32(40,n,true);
   for(let i=0;i<n;i++)v.setUint8(44+i,128+Math.max(-127,Math.min(127,Math.round(fn(i/R)*100))));try{return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}catch(_){return ''}};
  m.src=wav(DUR,t=>{const f=[220,247,277,330,370][Math.floor(t/1.2)%5];return .3*Math.sin(6.283*f*t)*(.6+.4*Math.sin(t*1.7))});
  const dur=()=>isFinite(m.duration)&&m.duration>0?m.duration:DUR,fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  tx.innerHTML=TX.map((x,i)=>'<li><button type="button" data-i="'+i+'"><small>'+fmt(x[0])+'</small><span>'+x[1]+'</span></button></li>').join('');
  let userScroll=0,cur=-1,si=0,lastSave=0;tx.addEventListener('wheel',()=>{userScroll=Date.now()},{passive:true});tx.addEventListener('touchmove',()=>{userScroll=Date.now()},{passive:true});
  const save=t=>{try{t>2&&t<dur()-2?localStorage.setItem(KEY,String(t)):localStorage.removeItem(KEY)}catch(_){}};
  const sync=()=>{const t=m.currentTime||0,d=dur();sk.value=String(Math.round(t/d*1000));sk.style.setProperty('--p',t/d*100+'%');sk.setAttribute('aria-valuetext',fmt(t)+' trên '+fmt(d));t0.textContent=fmt(t);t1.textContent='−'+fmt(d-t);
   const i=TX.filter(x=>x[0]<=t).length-1;if(i!==cur){cur=i;tx.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-current',String(j===i)));const b=tx.querySelector('[data-i="'+i+'"]');
    if(b&&Date.now()-userScroll>4000&&!tx.contains(document.activeElement)){const top=b.offsetTop-tx.offsetTop-tx.clientHeight/3;tx.scrollTop=Math.max(0,top)}}
   if(Date.now()-lastSave>3000){lastSave=Date.now();save(t)}};
  const state=()=>{const pl=!m.paused&&!m.ended;r.dataset.st=pl?'play':'pause';pp.innerHTML=pl?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';pp.setAttribute('aria-label',pl?'Dừng':'Phát')};
  const play=()=>{const p=m.play();p&&p.catch&&p.catch(()=>{live.textContent='Trình duyệt chưa cho phát. Bấm nút phát thêm lần nữa.'})};
  const seek=t=>{m.currentTime=Math.max(0,Math.min(dur()-.05,t));sync()};
  m.addEventListener('play',state);m.addEventListener('pause',()=>{state();save(m.currentTime||0)});m.addEventListener('ended',()=>{state();save(0);live.textContent='Hết tập'});m.addEventListener('timeupdate',sync);m.addEventListener('loadedmetadata',sync);
  document.addEventListener('play',e=>{if(e.target!==m&&e.target instanceof HTMLMediaElement&&!m.paused)m.pause()},true);
  pp.addEventListener('click',()=>m.paused||m.ended?play():m.pause());r.querySelectorAll('[data-j]').forEach(b=>b.addEventListener('click',()=>seek((m.currentTime||0)+ +b.dataset.j)));
  spd.addEventListener('click',()=>{si=(si+1)%SP.length;const s=SP[si];m.playbackRate=s;const l=String(s).replace('.',',')+'×';spd.textContent=l;spd.setAttribute('aria-label','Tốc độ '+l+', bấm để đổi');live.textContent='Tốc độ '+l});
  sk.addEventListener('input',()=>seek(+sk.value/1000*dur()));
  tx.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;seek(TX[+b.dataset.i][0]+.01);if(m.paused)play()});
  let saved=0;try{saved=+localStorage.getItem(KEY)||0}catch(_){}
  if(saved>2){res.hidden=false;res.textContent='Nghe tiếp từ '+fmt(saved);res.addEventListener('click',()=>{seek(saved);play();res.hidden=true;pp.focus()})}
  state();sync()}
},

/* 3 ── Danh sách nhạc */
{g:'media',n:'Danh sách phát · trộn bài, lặp, đổi thứ tự bằng phím',d:'Bốn bài nhạc ngắn tạo ngay trong trình duyệt. Bài đang phát có cột sóng nhảy (đứng yên khi dừng hoặc khi máy bật giảm chuyển động). Trộn bài, lặp cả danh sách hoặc một bài, hết bài tự chuyển. Đổi thứ tự bằng nút lên xuống, focus đi theo bài vừa chuyển và có thông báo vị trí mới. Bấm đúp vào dòng hoặc nút phát ở đầu dòng để phát bài đó.',
 b:X4M,css:`.m4-pl{color:#1a1210}.m4-pl .now{display:flex;gap:10px;align-items:center;padding:10px;border-radius:14px;background:#1a1210;color:#fff;margin-bottom:8px}.m4-pl .now b{display:block;font-size:14px}.m4-pl .now small{opacity:.7;font-size:12px}
.m4-pl .eq{display:flex;gap:2px;align-items:flex-end;height:18px;width:18px;flex:none}.m4-pl .eq i{flex:1;background:#ff5a4f;height:100%;transform:scaleY(.3);transform-origin:50% 100%;border-radius:1px;animation:m4eq .9s ease-in-out infinite alternate;animation-play-state:paused}.m4-pl .eq i:nth-child(2){animation-delay:-.3s}.m4-pl .eq i:nth-child(3){animation-delay:-.6s}
.m4-pl[data-st=play] .eq i{animation-play-state:running}@supports selector(:playing){.m4-pl:has(audio:playing) .eq i{animation-play-state:running}}@keyframes m4eq{to{transform:scaleY(1)}}@media (prefers-reduced-motion:reduce){.m4-pl .eq i{animation:none;transform:scaleY(.6)}}
.m4-pl .pg{height:3px;border-radius:3px;background:rgb(255 255 255/.25);margin-top:6px;overflow:hidden}.m4-pl .pg i{display:block;height:100%;background:#ff5a4f;transform-origin:0 50%;transform:scaleX(var(--p,0))}
.m4-pl .tb{display:flex;gap:2px;margin-left:auto}.m4-pl ol{list-style:none;margin:0;padding:0}.m4-pl li{display:grid;grid-template-columns:36px 1fr auto auto;gap:6px;align-items:center;padding:4px 6px;border-radius:10px}.m4-pl li:hover{background:#faf6f3}
.m4-pl li[aria-current=true]{background:#fff3d6}.m4-pl li .m4-ib{width:32px;height:32px;color:#1a1210}.m4-pl li .m4-ib:hover{background:#f4eeea}.m4-pl li .m4-ib[disabled]{opacity:.3;cursor:default}.m4-pl li b{font-size:14px;display:block}.m4-pl li small{color:#7a6a64;font-size:12px}
.m4-pl .tm{font:600 12px/1 ui-monospace,monospace;color:#7a6a64;margin-right:4px}`,
 html:`<div class="px-s m4-pl" data-js="x4_playlist" data-st="pause"><audio preload="none"></audio><div class="now"><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span><div style="flex:1;min-width:0"><b class="t">Chưa phát</b><small class="a">Chọn một bài</small><div class="pg" aria-hidden="true"><i></i></div></div>
<div class="tb"><button type="button" class="m4-ib" data-a="prev" aria-label="Bài trước"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zm3 7 10-7v14z"/></svg></button><button type="button" class="m4-ib pp" data-a="pp" aria-label="Phát"></button><button type="button" class="m4-ib" data-a="next" aria-label="Bài sau"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM5 5l10 7-10 7z"/></svg></button>
<button type="button" class="m4-ib" data-a="sh" aria-pressed="false" aria-label="Trộn bài">⤮</button><button type="button" class="m4-ib" data-a="rp" aria-label="Lặp: tắt">↻</button></div></div><ol aria-label="Danh sách phát"></ol><p class="m4-sr" role="status"></p></div>`,
 js(r){
  const TR=[{n:'Bình minh xưởng',a:'Dot Lab',s:[262,294,330,392,440],b:.42},{n:'Băng chuyền',a:'Dot Lab',s:[330,370,415,494,554],b:.3},{n:'Ca đêm',a:'Dot Lab',s:[196,220,262,294,330],b:.6},{n:'Đèn xanh',a:'Dot Lab',s:[392,440,494,587,659],b:.25}],LEN=12;
  const m=r.querySelector('audio'),ol=r.querySelector('ol'),live=r.querySelector('[role=status]'),pp=r.querySelector('.pp'),rpb=r.querySelector('[data-a=rp]'),shb=r.querySelector('[data-a=sh]'),url={};
  const wav=(sec,fn)=>{const R=8000,n=R*sec,b=new ArrayBuffer(44+n),v=new DataView(b),S=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};S(0,'RIFF');v.setUint32(4,36+n,true);S(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R,true);v.setUint16(32,1,true);v.setUint16(34,8,true);S(36,'data');v.setUint32(40,n,true);
   for(let i=0;i<n;i++)v.setUint8(44+i,128+Math.max(-127,Math.min(127,Math.round(fn(i/R)*100))));try{return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}catch(_){return ''}};
  const src=t=>url[t.n]||(url[t.n]=wav(LEN,x=>{const k=Math.floor(x/t.b),f=t.s[(k*3+(k>>2))%5],e=Math.exp(-(x%t.b)*6);return .35*Math.sin(6.283*f*x)*e+.12*Math.sin(3.1415*f*x)}));
  let order=TR.slice(),cur=-1,rep=0,shuf=false;const fmt=s=>'0:'+String(Math.round(s)).padStart(2,'0');
  const draw=(focusSel)=>{ol.innerHTML=order.map((t,i)=>'<li'+(i===cur?' aria-current="true"':'')+' data-i="'+i+'"><button type="button" class="m4-ib" data-p="'+i+'" aria-label="'+(i===cur&&!m.paused?'Dừng ':'Phát ')+t.n+'">'+(i===cur&&!m.paused?'❚❚':'▶')+'</button><span><b>'+t.n+'</b><small>'+t.a+'</small></span><span class="tm">'+fmt(LEN)+'</span><span><button type="button" class="m4-ib" data-u="'+i+'" aria-label="Chuyển '+t.n+' lên"'+(i?'':' disabled')+'>↑</button><button type="button" class="m4-ib" data-d="'+i+'" aria-label="Chuyển '+t.n+' xuống"'+(i<order.length-1?'':' disabled')+'>↓</button></span></li>').join('');
   if(focusSel){const b=ol.querySelector(focusSel);b&&(b.disabled?(b.parentNode.querySelector('button:not([disabled])')||b):b).focus()}};
  const state=()=>{const pl=!m.paused&&!m.ended;r.dataset.st=pl?'play':'pause';pp.innerHTML=pl?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';pp.setAttribute('aria-label',pl?'Dừng':'Phát');
   const t=order[cur];r.querySelector('.now .t').textContent=t?t.n:'Chưa phát';r.querySelector('.now .a').textContent=t?t.a+' · bài '+(cur+1)+'/'+order.length:'Chọn một bài';const f=document.activeElement,sel=f&&ol.contains(f)?['p','u','d'].map(k=>f.dataset[k]!=null?'[data-'+k+'="'+f.dataset[k]+'"]':'').find(Boolean):null;draw(sel)};
  const go=(i,announce)=>{cur=(i+order.length)%order.length;m.src=src(order[cur]);const p=m.play();p&&p.catch&&p.catch(()=>{});state();if(announce)live.textContent='Đang phát '+order[cur].n};
  const next=(auto)=>{if(auto&&rep===2){m.currentTime=0;m.play();return}if(shuf&&order.length>1){let j;do j=Math.floor(Math.random()*order.length);while(j===cur);go(j,true);return}
   if(auto&&cur===order.length-1&&rep===0){m.pause();state();live.textContent='Hết danh sách';return}go(cur+1,true)};
  m.addEventListener('play',state);m.addEventListener('pause',state);m.addEventListener('ended',()=>next(true));m.addEventListener('timeupdate',()=>r.querySelector('.pg i').style.setProperty('--p',((m.currentTime||0)/(isFinite(m.duration)&&m.duration||LEN)).toFixed(3)));
  document.addEventListener('play',e=>{if(e.target!==m&&e.target instanceof HTMLMediaElement&&!m.paused)m.pause()},true);
  r.querySelector('.tb').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
   if(a==='pp'){if(cur<0)go(0,true);else if(m.paused){const p=m.play();p&&p.catch&&p.catch(()=>{})}else m.pause()}
   if(a==='next')next(false);if(a==='prev'){if((m.currentTime||0)>3){m.currentTime=0}else go(cur-1,true)}
   if(a==='sh'){shuf=!shuf;b.setAttribute('aria-pressed',String(shuf));live.textContent=shuf?'Bật trộn bài':'Tắt trộn bài'}
   if(a==='rp'){rep=(rep+1)%3;const l=['tắt','cả danh sách','một bài'][rep];b.setAttribute('aria-label','Lặp: '+l);b.textContent=rep===2?'↻¹':'↻';b.setAttribute('aria-pressed',String(rep>0));live.textContent='Lặp '+l}});
  ol.addEventListener('click',e=>{const p=e.target.closest('[data-p]'),u=e.target.closest('[data-u]'),d=e.target.closest('[data-d]');
   if(p){const i=+p.dataset.p;if(i===cur&&!m.paused)m.pause();else if(i===cur){const q=m.play();q&&q.catch&&q.catch(()=>{})}else go(i,true)}
   if(u||d){const i=+(u||d).dataset[u?'u':'d'],j=i+(u?-1:1),t=order[i];[order[i],order[j]]=[order[j],order[i]];if(cur===i)cur=j;else if(cur===j)cur=i;draw('[data-'+(u?'u':'d')+'="'+j+'"]');live.textContent=t.n+' giờ ở vị trí '+(j+1)+' trên '+order.length;state()}});
  ol.addEventListener('dblclick',e=>{const li=e.target.closest('li');if(li&&!e.target.closest('button'))go(+li.dataset.i,true)});
  state()}
},

/* 4 ── Cắt đoạn */
{g:'media',n:'Cắt đoạn âm thanh · dạng sóng, hai đầu kéo, nghe thử vòng lặp',d:'Dạng sóng vẽ từ chính mẫu âm thanh. Hai tay kéo đầu và cuối là hai thanh trượt thật, nên dùng phím mũi tên được (bước 0,1 giây, PageUp/PageDown 1 giây) và luôn cách nhau ít nhất 1 giây. Nghe thử chỉ phát đoạn đã chọn, có thể lặp. Đường dẫn chia sẻ dùng chuẩn Media Fragments (#t=bắt đầu,kết thúc) mà trình duyệt hiểu sẵn.',
 b:X4M,css:`.m4-cl .wv{position:relative;height:84px;border-radius:12px;background:#faf6f3;color:#1a1210;margin:6px 0 4px}.m4-cl svg{position:absolute;inset:0;width:100%;height:100%}.m4-cl svg rect{fill:#c9bcb5}.m4-cl svg rect.in{fill:#1a1210}
.m4-cl .sel{position:absolute;top:0;bottom:0;left:var(--a);right:calc(100% - var(--b));background:rgb(255 90 79/.14);border-inline:2px solid #ff5a4f;pointer-events:none}.m4-cl .ph{position:absolute;top:0;bottom:0;width:2px;background:#ff5a4f;left:var(--h,0%);pointer-events:none;display:none}.m4-cl[data-st=play] .ph{display:block}
.m4-cl .wv .m4-rg{position:absolute;inset:auto 0 -10px;pointer-events:none;color:#ff5a4f}.m4-cl .wv .m4-rg::-webkit-slider-thumb{pointer-events:auto;width:16px;height:22px;border-radius:5px;cursor:ew-resize;margin-top:-9px}.m4-cl .wv .m4-rg::-moz-range-thumb{pointer-events:auto;width:16px;height:22px;border-radius:5px;cursor:ew-resize}
.m4-cl .wv .m4-rg{--trk:transparent}.m4-cl .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:18px}.m4-cl output{font:600 13px/1.4 ui-monospace,monospace;font-variant-numeric:tabular-nums}`,
 html:`<div class="px-s m4-cl" data-js="x4_clip" data-st="pause"><div class="r4-hd" style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h4 style="margin:0;font-size:17px">Cắt đoạn ghi âm</h4><output aria-live="polite"></output></div><audio preload="auto"></audio>
<div class="wv"><svg viewBox="0 0 120 84" preserveAspectRatio="none" aria-hidden="true"></svg><span class="sel" aria-hidden="true"></span><span class="ph" aria-hidden="true"></span><label class="m4-sr" for="x4cl-a">Điểm bắt đầu</label><input class="m4-rg" id="x4cl-a" type="range" min="0" step=".1"><label class="m4-sr" for="x4cl-b">Điểm kết thúc</label><input class="m4-rg" id="x4cl-b" type="range" min="0" step=".1"></div>
<div class="row"><button type="button" class="px-b x4cl-go">Nghe thử đoạn</button><label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" class="x4cl-lp" style="accent-color:#1a1210;width:17px;height:17px;margin:0">Lặp</label><button type="button" class="px-g x4cl-sh">Chép đường dẫn đoạn</button><button type="button" class="px-g x4cl-rs">Chọn cả bài</button></div><p class="m4-sr" role="status"></p></div>`,
 js(r){
  const DUR=16,R=8000,G=1;const fn=t=>{const k=Math.floor(t/.4),f=[262,330,392,523][k%4],e=Math.exp(-(t%.4)*4)*(t>6&&t<8?.2:1)*(.5+.5*Math.sin(t*.7));return .5*Math.sin(6.283*f*t)*e};
  const m=r.querySelector('audio'),a=r.querySelector('#x4cl-a'),b=r.querySelector('#x4cl-b'),out=r.querySelector('output'),go=r.querySelector('.x4cl-go'),lp=r.querySelector('.x4cl-lp'),live=r.querySelector('[role=status]'),wv=r.querySelector('.wv');
  const n=R*DUR,buf=new ArrayBuffer(44+n),v=new DataView(buf),S=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};S(0,'RIFF');v.setUint32(4,36+n,true);S(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R,true);v.setUint16(32,1,true);v.setUint16(34,8,true);S(36,'data');v.setUint32(40,n,true);
  const pk=new Array(120).fill(0);for(let i=0;i<n;i++){const s=Math.max(-127,Math.min(127,Math.round(fn(i/R)*100)));v.setUint8(44+i,128+s);const k=Math.floor(i/n*120);if(Math.abs(s)>pk[k])pk[k]=Math.abs(s)}
  try{m.src=URL.createObjectURL(new Blob([buf],{type:'audio/wav'}))}catch(_){}
  r.querySelector('svg').innerHTML=pk.map((p,i)=>{const h=Math.max(2,p/127*76);return '<rect x="'+(i+.15)+'" y="'+((84-h)/2).toFixed(1)+'" width=".7" height="'+h.toFixed(1)+'"/>'}).join('');
  [a,b].forEach(x=>x.max=String(DUR));a.value='3';b.value='9';
  const f1=s=>{const t=Math.round(s*10)/10,mm=Math.floor(t/60);return mm+':'+String(Math.floor(t%60)).padStart(2,'0')+','+Math.round((t%1)*10)},sv=s=>(Math.round(s*10)/10).toString().replace('.',',')+' giây';
  const draw=()=>{const A=+a.value,B=+b.value;wv.style.setProperty('--a',A/DUR*100+'%');wv.style.setProperty('--b',B/DUR*100+'%');out.textContent=f1(A)+' – '+f1(B)+' ('+sv(B-A)+')';
   a.setAttribute('aria-valuetext',sv(A));b.setAttribute('aria-valuetext',sv(B));r.querySelectorAll('svg rect').forEach((x,i)=>x.classList.toggle('in',(i+.5)/120*DUR>=A&&(i+.5)/120*DUR<=B))};
  const clamp=w=>{let A=+a.value,B=+b.value;if(B-A<G){if(w===a){A=Math.min(A,DUR-G);B=A+G}else{B=Math.max(B,G);A=B-G}}a.value=String(A);b.value=String(B);draw()};
  a.addEventListener('input',()=>clamp(a));b.addEventListener('input',()=>clamp(b));
  const st=()=>{const pl=!m.paused;r.dataset.st=pl?'play':'pause';go.textContent=pl?'Dừng':'Nghe thử đoạn'};
  m.addEventListener('play',st);m.addEventListener('pause',st);
  m.addEventListener('timeupdate',()=>{const t=m.currentTime||0;wv.style.setProperty('--h',t/DUR*100+'%');if(!m.paused&&t>=+b.value){if(lp.checked)m.currentTime=+a.value;else{m.pause();m.currentTime=+a.value}}});
  document.addEventListener('play',e=>{if(e.target!==m&&e.target instanceof HTMLMediaElement&&!m.paused)m.pause()},true);
  go.addEventListener('click',()=>{if(!m.paused){m.pause();return}m.currentTime=+a.value;const p=m.play();p&&p.catch&&p.catch(()=>{live.textContent='Trình duyệt chưa cho phát. Bấm thêm lần nữa.'})});
  r.querySelector('.x4cl-rs').addEventListener('click',()=>{a.value='0';b.value=String(DUR);draw();live.textContent='Đã chọn cả bài, '+sv(DUR)});
  r.querySelector('.x4cl-sh').addEventListener('click',()=>{const u='ghi-am.wav#t='+(+a.value).toFixed(1)+','+(+b.value).toFixed(1);r.__url=u;const ok=()=>{live.textContent='Đã chép đường dẫn đoạn '+out.textContent};try{navigator.clipboard.writeText(u).then(ok,ok)}catch(_){ok()}});
  draw()}
}
);
