/* 4 ── Cắt đoạn */
(window.APPX3=window.APPX3||[]).push({g:'media',n:'Cắt đoạn âm thanh · dạng sóng, hai đầu kéo, nghe thử vòng lặp',d:'Dạng sóng vẽ từ chính mẫu âm thanh. Hai tay kéo đầu và cuối là hai thanh trượt thật, nên dùng phím mũi tên được (bước 0,1 giây, PageUp/PageDown 1 giây) và luôn cách nhau ít nhất 1 giây. Nghe thử chỉ phát đoạn đã chọn, có thể lặp. Đường dẫn chia sẻ dùng chuẩn Media Fragments (#t=bắt đầu,kết thúc) mà trình duyệt hiểu sẵn.',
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
});
