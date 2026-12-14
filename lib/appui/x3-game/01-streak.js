/* 1 ── Chuỗi ngày có ngày nghỉ */
(window.APPX3=window.APPX3||[]).push({g:'game',n:'Chuỗi ngày có ngày nghỉ · không doạ mất chuỗi',d:'Hai tuần gần nhất, mỗi ngày một chấm. Lỡ một ngày thì có thể dùng ngày nghỉ để giữ chuỗi, kỷ lục cũ không bao giờ bị xoá, mốc 7 ngày có ăn mừng nhỏ. Chấm nào cũng có nhãn đọc được, ngày nghỉ và ngày lỡ khác nhau cả hình lẫn màu. Câu chữ khen phần đã làm, không trách phần chưa làm.',
 b:X3GM,css:`.g4-sk{max-width:470px}.g4-sk-n{display:flex;gap:16px;align-items:center;margin-bottom:12px}.g4-sk-n big{font:900 46px/1 Archivo,system-ui,sans-serif;font-variant-numeric:tabular-nums}.g4-sk-n span{font-size:13px;color:#7a6a64;line-height:1.4}.g4-sk-n.pop big{animation:g4skp .5s}@keyframes g4skp{40%{scale:1.25}}
.g4-sk ol{list-style:none;margin:0 0 6px;padding:0;display:grid;grid-template-columns:repeat(7,1fr);gap:6px}.g4-sk li{display:grid;justify-items:center;gap:3px;font-size:11px;color:#7a6a64}.g4-sk li i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:13px;border:2px solid #e2d8d2;background:#fff;color:#1a1210}
.g4-sk li[data-s=d] i{background:#C81E16;border-color:#C81E16;color:#fff}.g4-sk li[data-s=f] i{background:#dbeaf5;border-color:#7fa9c8;border-style:dashed}.g4-sk li[data-s=t] i{border-style:dashed;border-color:#1a1210}.g4-sk li[data-s=d].new i{animation:g4skn .5s}@keyframes g4skn{40%{scale:1.3}}
.g4-sk-m{height:8px;border-radius:99px;background:#f1e9e4;overflow:hidden;margin:10px 0 4px}.g4-sk-m b{display:block;height:100%;background:#1a1210;transform-origin:0 50%;scale:var(--m,0) 1;transition:scale .5s}.g4-sk-tip{font-size:12.5px;color:#7a6a64;margin:0 0 10px}
.g4-sk-q{display:flex;gap:10px;align-items:center;background:#f3f8fc;border:1.5px solid #c7dbea;border-radius:12px;padding:10px 12px;margin-bottom:10px;font-size:13.5px}.g4-sk-q[hidden]{display:none}.g4-sk-q p{margin:0;flex:1}
.g4-sk-c{position:relative}.g4-sk-c.yay::after{content:'';position:absolute;inset:-20px;pointer-events:none;background:radial-gradient(circle,#C81E16 2px,transparent 3px) 10% 30%/34px 30px,radial-gradient(circle,#f2c14e 2px,transparent 3px) 60% 10%/28px 34px;animation:g4sky 1.1s ease-out forwards}@keyframes g4sky{from{opacity:1;translate:0 10px}to{opacity:0;translate:0 -24px}}`,
 html:`<div class="px-s g4-sk" data-js="x3_streak"><div class="g4-sk-c"><div class="g4-sk-n"><big>0</big><span></span></div></div><div class="g4-sk-q"><p></p><button type="button" class="px-b" data-a="freeze">Dùng ngày nghỉ</button></div><ol aria-label="14 ngày gần nhất"></ol><div class="g4-sk-m" aria-hidden="true"><b></b></div><p class="g4-sk-tip"></p><div class="g4-row"><button type="button" class="px-b" data-a="today">Ghi nhận hôm nay</button><span class="px-m" data-f></span></div><p class="g4-sr" aria-live="polite"></p></div>`,
 js(r){
  const ol=r.querySelector('ol'),big=r.querySelector('big'),sub=r.querySelector('.g4-sk-n span'),q=r.querySelector('.g4-sk-q'),tip=r.querySelector('.g4-sk-tip'),bar=r.querySelector('.g4-sk-m'),btn=r.querySelector('[data-a=today]'),fz=r.querySelector('[data-f]'),live=r.querySelector('[aria-live]');
  const WD=['CN','T2','T3','T4','T5','T6','T7'],WN=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],LB={d:'đã ghi nhận',f:'dùng ngày nghỉ',m:'nghỉ',t:'hôm nay, chưa ghi'},MS=[7,14,30,50,100,365];
  const S='dddddmddddddm'.split('').concat('t');let free=1,best=0;
  const days=S.map((_,i)=>{const d=new Date();d.setDate(d.getDate()-13+i);return d});
  const back=f=>{let n=0;for(let i=f;i>=0;i--){if(S[i]==='d')n++;else if(S[i]!=='f')break}return n},chain=()=>back(S[13]==='d'?13:12);
  const runs=()=>{let b=0,n=0;S.forEach(s=>{if(s==='d'){n++;b=Math.max(b,n)}else if(s!=='f')n=0});return b};
  const draw=()=>{const n=chain(),nx=MS.find(m=>m>n)||n+1,pv=[0,...MS].filter(m=>m<=n).pop();best=Math.max(best,runs());
   big.textContent=n;sub.innerHTML='ngày liên tiếp<br>Kỷ lục: '+best+' ngày';
   ol.innerHTML=S.map((s,i)=>'<li data-s="'+s+'" aria-label="'+WN[days[i].getDay()]+' '+days[i].getDate()+'/'+(days[i].getMonth()+1)+': '+LB[s]+'"><i aria-hidden="true">'+(s==='d'?'✓':s==='f'?'❄':'')+'</i><span aria-hidden="true">'+(i===13?'Nay':WD[days[i].getDay()])+'</span></li>').join('');
   bar.style.setProperty('--m',((n-pv)/(nx-pv)).toFixed(3));tip.textContent=n>=7&&MS.includes(n)?'Đạt mốc '+n+' ngày. Mốc tiếp theo: '+nx+' ngày.':'Còn '+(nx-n)+' ngày nữa tới mốc '+nx+' ngày.';
   const lost=S[12]==='m';q.hidden=!(lost&&free>0);q.querySelector('p').textContent='Hôm qua bạn nghỉ. Dùng 1 ngày nghỉ để nối lại chuỗi '+back(11)+' ngày trước đó nhé?';
   fz.textContent='Ngày nghỉ còn: '+free+'/2';btn.disabled=S[13]==='d';btn.textContent=S[13]==='d'?'Hôm nay xong rồi ✓':'Ghi nhận hôm nay';
   return n};
  const cheer=n=>{const c=r.querySelector('.g4-sk-c'),k=r.querySelector('.g4-sk-n');k.classList.remove('pop');c.classList.remove('yay');void c.offsetWidth;k.classList.add('pop');if(MS.includes(n))c.classList.add('yay')};
  r.querySelector('[data-a=freeze]').addEventListener('click',()=>{S[12]='f';free--;const n=draw();live.textContent='Đã dùng 1 ngày nghỉ. Chuỗi được giữ: '+n+' ngày.';btn.focus()});
  btn.addEventListener('click',()=>{S[13]='d';const n=draw();ol.lastElementChild.classList.add('new');cheer(n);live.textContent=MS.includes(n)?'Tuyệt, chạm mốc '+n+' ngày liên tiếp!':(n===1?'Đã ghi nhận hôm nay. Ngày đầu của chuỗi mới, kỷ lục '+best+' ngày vẫn được giữ.':'Đã ghi nhận. Chuỗi '+n+' ngày.')});
  draw()}
});
