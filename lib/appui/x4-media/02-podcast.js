/* 2 ── Podcast có bản chép lời */
(window.APPX3=window.APPX3||[]).push({g:'media',full:1,n:'Podcast · chép lời chạy theo, bấm câu để nghe, nghe tiếp chỗ cũ',d:'Trình nghe podcast: lùi 15 giây, tới 30 giây, đổi tốc độ một chạm. Bản chép lời đánh dấu câu đang nói và tự cuộn trong khung của nó (không kéo cả trang), nhưng nếu bạn đang tự cuộn đọc thì nó chờ 4 giây mới cuộn lại. Bấm một câu để nghe từ đó. Vị trí đang nghe được nhớ trong máy; mở lại sẽ có nút "Nghe tiếp từ 0:12". Tiếng ở đây là giai điệu tạo trong trình duyệt, lời là ví dụ.',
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
});
