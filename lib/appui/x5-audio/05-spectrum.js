/* 05 ── Phổ âm theo nhạc: AnalyserNode trên giai điệu tổng hợp, ba kiểu vẽ, canvas tự co theo khung, dừng khi ẩn */
(window.APPX3=window.APPX3||[]).push({g:'audio',
 n:'Phổ âm theo nhạc · cột, vòng tròn, dạng sóng, vẽ bằng canvas',d:'Một đoạn nhạc ngắn tạo bằng Web Audio (trống, bass, giai điệu) đi qua AnalyserNode, phổ vẽ lên canvas theo ba kiểu: cột tần số, vòng tròn, dạng sóng. Canvas tự co theo khung và theo mật độ điểm ảnh của màn hình. Chỉ vẽ khi đang phát và khung đang hiện; giảm chuyển động thì vẽ 6 khung hình mỗi giây thay vì 60. Phần hình chỉ để trang trí, nút phát có nhãn rõ. Dùng cho trang nhạc, màn chờ có nhạc, hay minh hoạ cho bài về âm thanh.',b:X5AU,
 css:`.au5-sp{display:grid;gap:10px}.au5-sp canvas{width:100%;height:170px;display:block;border-radius:14px;background:#1a1210}.au5-sp .au5-ib{background:#e0662f}`,
 html:`<div class="px-s au5-sp" data-js="x5_spectrum"><canvas aria-hidden="true"></canvas><div class="au5-bar"><button type="button" class="au5-ib x5sp-p" aria-label="Phát nhạc mẫu"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="ic" d="M7 4.5v15l12.5-7.5z"/></svg></button>
<div role="group" aria-label="Kiểu vẽ" class="au5-bar"><button type="button" class="au5-chip" data-m="bars" aria-pressed="true">Cột</button><button type="button" class="au5-chip" data-m="ring" aria-pressed="false">Vòng tròn</button><button type="button" class="au5-chip" data-m="wave" aria-pressed="false">Dạng sóng</button></div></div><p class="au5-note x5sp-n" role="status"></p></div>`,
 js(r){
  const cv=r.querySelector('canvas'),cx=cv.getContext&&cv.getContext('2d'),pb=r.querySelector('.x5sp-p'),note=r.querySelector('.x5sp-n');
  const rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ac=null,an=null,out=null,fq=null,td=null,mode='bars',playing=false,vis=true,raf=0,last=0,nt=0,step=0,sch=0;
  const fit=()=>{const d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth||600,h=cv.clientHeight||170;cv.width=w*d;cv.height=h*d;cx&&cx.setTransform(d,0,0,d,0,0)};
  const MEL=[0,3,7,10,12,10,7,3],BASS=[0,0,-5,-2];
  const hit=(t,i)=>{const o=ac.createOscillator(),g=ac.createGain(),b=i%4;
   if(i%4===0){o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);g.gain.setValueAtTime(.8,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(out);o.start(t);o.stop(t+.22)}
   const m=ac.createOscillator(),mg=ac.createGain();m.type='square';m.frequency.value=440*Math.pow(2,MEL[i%8]/12);mg.gain.setValueAtTime(.06,t);mg.gain.exponentialRampToValueAtTime(.001,t+.18);m.connect(mg).connect(out);m.start(t);m.stop(t+.2);
   if(b===0){const s=ac.createOscillator(),sg=ac.createGain();s.type='sawtooth';s.frequency.value=55*Math.pow(2,BASS[(i/4|0)%4]/12);sg.gain.setValueAtTime(.18,t);sg.gain.exponentialRampToValueAtTime(.001,t+.75);s.connect(sg).connect(out);s.start(t);s.stop(t+.8)}};
  const sched=()=>{while(nt<ac.currentTime+.2){hit(nt,step++);nt+=.2}};
  const draw=t=>{raf=0;if(!playing||!vis||!cx)return;if(rm&&t-last<160){raf=requestAnimationFrame(draw);return}last=t;sched();
   const W=cv.clientWidth||600,H=cv.clientHeight||170;cx.clearRect(0,0,W,H);an.getByteFrequencyData(fq);an.getByteTimeDomainData(td);
   if(mode==='bars'){const n=48,bw=W/n;for(let i=0;i<n;i++){const v=fq[Math.floor(Math.pow(i/n,1.6)*fq.length*.7)]/255,h=v*H*.9;cx.fillStyle='hsl('+(20+i*2)+' 80% '+(45+v*20)+'%)';cx.fillRect(i*bw+1,H-h,bw-2,h)}}
   else if(mode==='ring'){const n=64,R=Math.min(W,H)*.26;cx.save();cx.translate(W/2,H/2);for(let i=0;i<n;i++){const v=fq[Math.floor(i/n*fq.length*.6)]/255;cx.rotate(Math.PI*2/n);cx.fillStyle='hsl('+(20+v*40)+' 85% 55%)';cx.fillRect(R,-2,4+v*R*.9,4)}cx.restore()}
   else{cx.strokeStyle='#e0662f';cx.lineWidth=2;cx.beginPath();for(let i=0;i<td.length;i+=4){const x=i/td.length*W,y=td[i]/255*H;i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}
   raf=requestAnimationFrame(draw)};
  const set=p=>{playing=p;pb.setAttribute('aria-label',p?'Dừng nhạc':'Phát nhạc mẫu');pb.querySelector('.ic').setAttribute('d',p?'M6 4h4v16H6zM14 4h4v16h-4z':'M7 4.5v15l12.5-7.5z')};
  pb.addEventListener('click',()=>{const AC=window.AudioContext||window.webkitAudioContext;if(!AC){note.textContent='Trình duyệt này không phát được âm tổng hợp.';return}
   if(!ac){ac=new AC();an=ac.createAnalyser();an.fftSize=1024;an.smoothingTimeConstant=.8;out=ac.createGain();out.gain.value=.5;out.connect(an);an.connect(ac.destination);fq=new Uint8Array(an.frequencyBinCount);td=new Uint8Array(an.fftSize)}
   if(playing){set(false);ac.suspend&&ac.suspend();return}ac.resume&&ac.resume();nt=ac.currentTime+.05;fit();set(true);if(!raf)raf=requestAnimationFrame(draw)});
  r.querySelector('[role=group]').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;mode=b.dataset.m;r.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(!vis&&playing){set(false);ac&&ac.suspend&&ac.suspend()}}).observe(r);
  if(window.ResizeObserver)new ResizeObserver(fit).observe(cv);r.__mode=()=>mode}});
