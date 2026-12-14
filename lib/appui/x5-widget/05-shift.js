/* 05 ── Đếm ngược ca làm: đang ở ca nào, còn bao lâu tới giờ nghỉ hoặc hết ca, cập nhật theo phút */
(window.APPX3=window.APPX3||[]).push({g:'widget',
 n:'Đếm ngược ca làm · còn bao lâu tới giờ nghỉ, hết ca, thanh tiến độ theo ca',d:'Widget cho màn hình ở line hoặc điện thoại công nhân: tên ca hiện tại (ca 1 6:00–14:00, ca 2 14:00–22:00, ca 3 22:00–6:00, ca 3 qua nửa đêm vẫn tính đúng), mốc tiếp theo (nghỉ giữa ca, ăn ca, hết ca) và còn bao nhiêu phút, cùng thanh tiến độ của cả ca có vạch đánh dấu giờ nghỉ. Trong giờ nghỉ thì đổi màu và đếm tới lúc vào lại. Chỉ cập nhật mỗi phút, đúng đầu phút, và dừng khi khung khuất. Trình đọc màn hình chỉ được báo khi đổi pha (bắt đầu nghỉ, vào lại, đổi ca) chứ không bị đọc mỗi phút. Có thanh "Thử giờ" để xem các trường hợp mà không phải chờ.',b:X5WG,
 css:`.wg5-sh{display:grid;gap:10px}.wg5-sh .wg5-card{display:grid;gap:6px;--c:#e0662f}.wg5-sh .wg5-card.br{--c:#1f9a57;background:#f0faf4}
.wg5-sh .k{font:600 12px system-ui,sans-serif;color:#7a6a64;text-transform:uppercase;letter-spacing:.04em}.wg5-sh .big{font:800 34px/1 system-ui,sans-serif;color:var(--c)}.wg5-sh .nx{font:600 14px system-ui,sans-serif}
.wg5-sh .tl{position:relative;height:12px;border-radius:6px;background:#eee4dc;margin-top:6px}.wg5-sh .fl{position:absolute;inset:0 auto 0 0;border-radius:6px;background:var(--c);transition:width .5s}
.wg5-sh .tl b{position:absolute;top:-3px;bottom:-3px;background:#1a121033;border-radius:2px}.wg5-sh .ends{display:flex;justify-content:space-between;font:500 11.5px system-ui,sans-serif;color:#7a6a64}
.wg5-sh label{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font:600 12.5px system-ui,sans-serif}.wg5-sh input{accent-color:#1a1210}
@media (prefers-reduced-motion:reduce){.wg5-sh .fl{transition:none}}`,
 html:`<div class="px-s wg5-sh" data-js="x5_shift"><div class="wg5-card"><span class="k"></span><span class="big wg5-n"></span><span class="nx"></span><div class="tl" role="progressbar" aria-valuemin="0" aria-valuemax="100"><span class="fl"></span></div><div class="ends wg5-n"><span></span><span></span></div></div><label><input type="checkbox" class="x5sh-t"> Thử giờ <input type="range" class="x5sh-r" min="0" max="1439" step="5" value="600" disabled aria-label="Giờ thử"><output class="wg5-n">10:00</output></label><p class="wg5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  /* Mốc tính bằng phút kể từ đầu ca */
  const SH=[['Ca 1',360,[[120,15,'Nghỉ giữa ca'],[240,30,'Ăn ca'],[390,10,'Nghỉ giữa ca']]],['Ca 2',840,[[120,15,'Nghỉ giữa ca'],[240,30,'Ăn ca'],[390,10,'Nghỉ giữa ca']]],['Ca 3',1320,[[120,15,'Nghỉ giữa ca'],[240,30,'Ăn ca'],[390,10,'Nghỉ giữa ca']]]],LEN=480;
  const $=s=>r.querySelector(s),card=$('.wg5-card'),live=$('[role=status]'),tl=$('.tl'),tg=$('.x5sh-t'),rg=$('.x5sh-r'),out=$('output');
  const hm=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')},dur=m=>m<60?m+' phút':Math.floor(m/60)+' giờ '+(m%60?m%60+' phút':'');
  let last='',t=0,vis=false;
  const state=now=>{const s=SH.find(([,st])=>((now-st+1440)%1440)<LEN),[name,st,br]=s,e=(now-st+1440)%1440;
   for(const[at,len,lb]of br){if(e>=at&&e<at+len)return{name,st,br,e,on:lb,left:at+len-e,next:'Vào lại lúc '+hm(st+at+len)};if(e<at)return{name,st,br,e,left:at-e,next:lb+' lúc '+hm(st+at)}}
   return{name,st,br,e,left:LEN-e,next:'Hết ca lúc '+hm(st+LEN)}};
  const draw=()=>{const d=new Date(),now=tg.checked?+rg.value:d.getHours()*60+d.getMinutes(),s=state(now),p=Math.round(s.e/LEN*100);
   card.classList.toggle('br',!!s.on);$('.k').textContent=s.name+(s.on?' · '+s.on:' · đang làm');$('.big').textContent=dur(s.left).trim();$('.nx').textContent=s.next;
   $('.fl').style.width=p+'%';tl.setAttribute('aria-valuenow',p);tl.setAttribute('aria-valuetext',s.name+', đã qua '+p+'% ca');
   tl.querySelectorAll('b').forEach(b=>b.remove());s.br.forEach(([at,len])=>{const b=document.createElement('b');b.style.left=at/LEN*100+'%';b.style.width=len/LEN*100+'%';tl.append(b)});
   const ends=r.querySelectorAll('.ends span');ends[0].textContent=hm(s.st);ends[1].textContent=hm(s.st+LEN);out.textContent=hm(now);
   const phase=s.name+'|'+(s.on||'');if(last&&phase!==last)live.textContent=s.on?s.on+' bắt đầu. '+s.next+'.':s.name+': đang làm. '+s.next+', còn '+dur(s.left).trim()+'.';last=phase};
  const tick=()=>{clearTimeout(t);if(!vis)return;draw();t=setTimeout(tick,60000-Date.now()%60000)};
  tg.addEventListener('change',()=>{rg.disabled=!tg.checked;draw()});rg.addEventListener('input',draw);
  draw();new IntersectionObserver(es=>{vis=es[0].isIntersecting;vis?tick():clearTimeout(t)}).observe(r);r.__state=()=>state(+rg.value)}});
