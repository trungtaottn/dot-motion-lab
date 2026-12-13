/* 3 ── Tìm giờ họp nhiều múi giờ */
(window.APPX3=window.APPX3||[]).push({g:'calendar',n:'Tìm giờ họp · nhiều người, nhiều múi giờ',d:'Ba người ở TP.HCM, Tokyo và Berlin. Mỗi hàng là giờ làm việc của từng người quy về giờ của bạn, khoảng bận gạch chéo. Máy tự tìm các khung mọi người đều rảnh trong giờ làm, mỗi gợi ý ghi giờ địa phương của từng người. Đổi ngày thì tính lại múi giờ, kể cả lúc Berlin đổi giờ mùa hè. Đổi thời lượng 30 hoặc 60 phút thì gợi ý đổi theo.',
 b:X4C,css:`.c4-ft-ax,.c4-ft-row{display:grid;grid-template-columns:92px 1fr;gap:8px;align-items:center}.c4-ft-ax div{position:relative;height:16px}.c4-ft-ax span{position:absolute;translate:-50% 0;font-size:10.5px;color:#7a6a64;font-variant-numeric:tabular-nums}
.c4-ft-row{margin:6px 0}.c4-ft-row>b{font-size:13px;line-height:1.2}.c4-ft-row>b small{display:block;font-weight:500;color:#7a6a64;font-size:11.5px}.c4-ft-tr{position:relative;height:26px;border-radius:7px;background:#f4eeea;overflow:hidden}
.c4-ft-tr i{position:absolute;top:0;bottom:0;background:#d9ebdf}.c4-ft-tr s{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(135deg,#c9b8ae 0 3px,#efe6e1 3px 7px);text-decoration:none}
.c4-ft-tr u{position:absolute;top:0;bottom:0;border:2px solid #C81E16;border-radius:5px;text-decoration:none}
.c4-ft ol{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}.c4-ft ol button{width:100%;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;border:1.5px solid #e2d8d2;background:#fff;border-radius:10px;padding:9px 12px;cursor:pointer;font:inherit;color:#1a1210;text-align:left}
.c4-ft ol button[aria-pressed=true]{border-color:#1a1210;box-shadow:inset 0 0 0 1px #1a1210}.c4-ft ol small{color:#6b5c56;font-size:12.5px}`,
 html:`<div class="px-s c4-ft" data-js="x4_findtime"><div class="c4-hd"><h4>Tìm giờ họp chung</h4><div class="f4-row" style="display:flex;gap:8px;align-items:center"><label class="c4-sr" for="x4ft-d">Ngày</label><input class="px-in" type="date" id="x4ft-d" style="width:auto"><div class="c4-tabs" role="group" aria-label="Thời lượng"><button type="button" data-l="30" aria-pressed="true">30 phút</button><button type="button" data-l="60" aria-pressed="false">60 phút</button></div></div></div>
<div class="c4-ft-ax" aria-hidden="true"><span></span><div></div></div><div class="c4-ft-rows"></div><p class="px-m c4-ft-n" style="margin:10px 0 0;font-size:13px" aria-live="polite"></p><ol></ol></div>`,
 js(r){
  const ME='Asia/Ho_Chi_Minh',P=[{n:'Bạn',c:'TP.HCM',tz:ME,busy:[[9,10.5],[13,14]]},{n:'Kenji',c:'Tokyo',tz:'Asia/Tokyo',busy:[[10,11],[16,17]]},{n:'Lena',c:'Berlin',tz:'Europe/Berlin',busy:[[9,9.5]]}];
  const offMin=(tz,d)=>{try{const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(d).reduce((o,x)=>(o[x.type]=x.value,o),{});
   return (Date.UTC(+p.year,p.month-1,+p.day,+p.hour%24,+p.minute)-d.getTime())/60000}catch(_){return {'Asia/Tokyo':540,'Europe/Berlin':60}[tz]||420}};
  const di=r.querySelector('#x4ft-d'),rows=r.querySelector('.c4-ft-rows'),ol=r.querySelector('ol');let len=30,pick=-1;
  const today=new Date();di.value=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
  const A=6,Z=24,pct=h=>((h-A)/(Z-A)*100).toFixed(2)+'%',hm=h=>{h=((h%24)+24)%24;return String(Math.floor(h)).padStart(2,'0')+':'+String(Math.round(h%1*60)).padStart(2,'0')};
  r.querySelector('.c4-ft-ax div').innerHTML=[6,9,12,15,18,21].map(h=>'<span style="left:'+pct(h)+'">'+h+'h</span>').join('');
  const calc=()=>{const [y,m,d]=di.value.split('-').map(Number),noon=new Date(Date.UTC(y,(m||1)-1,d||1,5)),me=offMin(ME,noon);
   P.forEach(p=>{p.sh=(me-offMin(p.tz,noon))/60;p.work=[9+p.sh,18+p.sh];p.b=p.busy.map(([a,b])=>[a+p.sh,b+p.sh])});
   const S=[];for(let h=A;h+len/60<=Z;h+=.5){const e=h+len/60;if(P.every(p=>h>=p.work[0]&&e<=p.work[1]&&!p.b.some(([a,b])=>h<b&&e>a)))S.push(h)}return S};
  const draw=()=>{const S=calc();pick=Math.min(pick,S.length-1);
   rows.innerHTML=P.map(p=>'<div class="c4-ft-row"><b>'+p.n+'<small>'+p.c+' · '+(p.sh===0?'giờ của bạn':(p.sh<0?'+':'−')+Math.abs(p.sh)+' giờ')+'</small></b><div class="c4-ft-tr" role="img" aria-label="'+p.n+' làm việc '+hm(9)+' tới '+hm(18)+' giờ '+p.c+', tức '+hm(p.work[0])+' tới '+hm(p.work[1])+' giờ của bạn'+(p.b.length?', bận '+p.b.map(([a,b])=>hm(a)+' tới '+hm(b)).join(' và '):'')+'"><i style="left:'+pct(Math.max(A,p.work[0]))+';width:calc('+pct(Math.min(Z,p.work[1]))+' - '+pct(Math.max(A,p.work[0]))+')"></i>'+p.b.map(([a,b])=>'<s style="left:'+pct(a)+';width:calc('+pct(b)+' - '+pct(a)+')"></s>').join('')+(pick>=0?'<u style="left:'+pct(S[pick])+';width:calc('+pct(S[pick]+len/60)+' - '+pct(S[pick])+')"></u>':'')+'</div></div>').join('');
   r.querySelector('.c4-ft-n').textContent=S.length?'Có '+S.length+' khung '+len+' phút mọi người đều rảnh, tính theo giờ của bạn.':'Không có khung '+len+' phút nào cả ba cùng rảnh trong giờ làm. Thử 30 phút, hoặc ngày khác.';
   ol.innerHTML=S.slice(0,5).map((h,i)=>'<li><button type="button" data-k="'+i+'" aria-pressed="'+(i===pick)+'"><b>'+hm(h)+'–'+hm(h+len/60)+'</b><small>'+P.slice(1).map(p=>p.n+' '+hm(h-p.sh)).join(' · ')+'</small></button></li>').join('')};
  r.querySelector('.c4-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;len=+b.dataset.l;r.querySelectorAll('[data-l]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));pick=-1;draw()});
  ol.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;pick=+b.dataset.k;draw();ol.querySelector('[data-k="'+pick+'"]').focus()});
  di.addEventListener('change',()=>{pick=-1;draw()});draw()}
});
