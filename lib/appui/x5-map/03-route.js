(window.APPX3=window.APPX3||[]).push({g:'map',full:1,n:'Theo dõi đơn đang giao · tuyến đường, mốc, giờ dự kiến',d:'Xe chạy dọc tuyến vẽ sẵn, vị trí tính theo độ dài từng đoạn (không cần getPointAtLength). Bốn mốc từ kho tới nhà bạn, mốc nào xong có dấu, mốc hiện tại đọc lên khi đổi. Giờ dự kiến hiện dạng khoảng ("14:20–14:40") vì giờ chính xác tới phút là hứa quá. Số điện thoại tài xế che bớt, bấm gọi qua tổng đài. Thanh "Xem như" để thử từng giai đoạn; khi giảm chuyển động xe nhảy thẳng tới vị trí mới.',
 b:X5MP,css:`.mp5-rt{display:grid;grid-template-columns:minmax(0,1fr) 240px;gap:14px;container-type:inline-size}@container (max-width:600px){.mp5-rt{grid-template-columns:1fr}}
.mp5-rt .path{fill:none;stroke:#d8d0c6;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}.mp5-rt .done{fill:none;stroke:#1a1210;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.mp5-rt .stop circle{fill:#fff;stroke:#1a1210;stroke-width:3}.mp5-rt .stop.ok circle{fill:#1a1210}.mp5-rt .stop text{font:600 11px system-ui,sans-serif;fill:#1a1210}
.mp5-rt .car{transition:transform .9s cubic-bezier(.3,.7,.3,1)}@media (prefers-reduced-motion:reduce){.mp5-rt .car{transition:none}}
.mp5-rt ol{list-style:none;margin:0;padding:0;display:grid;gap:0}.mp5-rt li{display:grid;grid-template-columns:22px 1fr;gap:8px;padding-bottom:12px;position:relative;font-size:13px}
.mp5-rt li::before{content:"";position:absolute;left:10px;top:20px;bottom:0;width:2px;background:#e4ddd4}.mp5-rt li:last-child::before{display:none}.mp5-rt li.ok::before{background:#1a1210}
.mp5-rt li i{width:20px;height:20px;border-radius:50%;border:2px solid #1a1210;background:#fff;display:grid;place-items:center;font:700 11px system-ui;font-style:normal;color:#fff}.mp5-rt li.ok i{background:#1a1210}.mp5-rt li.now i{box-shadow:0 0 0 4px #e24a2b44;border-color:#e24a2b}
.mp5-rt li small{color:#5c524a}.mp5-rt .eta{font:800 22px system-ui,sans-serif;margin:0}.mp5-rt .card{border:1.5px solid #e4ddd4;border-radius:14px;padding:12px;background:#fff;display:grid;gap:8px;align-content:start}
.mp5-rt input[type=range]{width:100%}`,
 html:`<div class="px-s mp5-rt" data-js="x5_route"><div><svg class="mp5-map" viewBox="0 0 520 300" role="img" aria-labelledby="x5rt-e"><path class="path"/><path class="done"/><g class="stops" aria-hidden="true"></g><g class="car" aria-hidden="true"><circle r="14" fill="#e24a2b"/><path d="M-7-3h9l4 4v4h-13z" fill="#fff"/><circle cx="-4" cy="6" r="2" fill="#e24a2b"/><circle cx="4" cy="6" r="2" fill="#e24a2b"/></g></svg>
<label class="px-m" style="font-size:12.5px;display:block;margin-top:8px">Xem như (thử giai đoạn) <input type="range" class="x5rt-s" min="0" max="100" value="58" aria-valuetext=""></label></div>
<div class="card"><p class="px-m" style="margin:0;font-size:12.5px">Đơn DML-48213 · dự kiến tới</p><p class="eta mp5-n" id="x5rt-e"></p><ol></ol><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="px-g x5rt-c" href="tel:19001234">Gọi tài xế qua tổng đài</a><span class="px-m" style="font-size:12px">Anh Tài · 09•• ••• 482</span></div><p class="mp5-sr" role="status"></p></div></div>`,
 js(r){
  const PTS=[[40,250],[120,250],[160,190],[260,190],[300,120],[400,120],[440,60],[480,60]],STOP=[['Kho Tân Thuận',0,'Đã lấy hàng 12:05'],['Trạm phân loại Q4',.3,'Đã qua 12:48'],['Bưu cục Thủ Thiêm',.66,'Tài xế nhận đơn'],['Nhà bạn',1,'Giao trong khoảng dự kiến']];
  const seg=PTS.slice(1).map((p,i)=>Math.hypot(p[0]-PTS[i][0],p[1]-PTS[i][1])),T=seg.reduce((a,b)=>a+b,0);
  const at=p=>{let d=p*T,i=0;while(i<seg.length-1&&d>seg[i]){d-=seg[i];i++}const f=Math.min(1,d/seg[i]),a=PTS[i],b=PTS[i+1];return{x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,i,pts:PTS.slice(0,i+1).concat([[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]])}};
  const d=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');r.querySelector('.path').setAttribute('d',d(PTS));
  r.querySelector('.stops').innerHTML=STOP.map((s,i)=>{const q=at(s[1]);return '<g class="stop" data-i="'+i+'" transform="translate('+q.x+' '+q.y+')"><circle r="7"/><text y="'+(i%2?24:-14)+'" text-anchor="middle">'+s[0]+'</text></g>'}).join('');
  const ol=r.querySelector('ol'),car=r.querySelector('.car'),eta=r.querySelector('.eta'),live=r.querySelector('[role=status]'),s=r.querySelector('.x5rt-s');let last=-1;
  const fmt=m=>{const h=Math.floor(m/60)%24,mi=m%60;return String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0')};
  const set=v=>{const p=v/100,q=at(p);car.setAttribute('transform','translate('+q.x.toFixed(1)+' '+q.y.toFixed(1)+')');r.querySelector('.done').setAttribute('d',d(q.pts));
   let k=0;STOP.forEach((st,i)=>{if(p>=st[1])k=i});const done=p>=1;
   ol.innerHTML=STOP.map((st,i)=>'<li class="'+(i<k||done?'ok':i===k?'now':'')+'"><i aria-hidden="true">'+(i<k||done?'✓':'')+'</i><span><b>'+st[0]+'</b><br><small>'+(i<k||done?'Xong · ':i===k?'Đang ở đây · ':'Sắp tới · ')+st[2]+'</small></span></li>').join('');
   r.querySelectorAll('.stop').forEach((g,i)=>g.classList.toggle('ok',i<=k));
   const left=Math.round((1-p)*48),base=13*60+52+Math.round(p*48);eta.textContent=done?'Đã giao':left<6?'Sắp tới, vài phút nữa':fmt(base+left-10)+'–'+fmt(base+left+10);
   s.setAttribute('aria-valuetext',done?'Đã giao':'Đang ở '+STOP[k][0]+', đi được '+Math.round(p*100)+'% quãng đường');
   const st=done?4:k;if(last>=0&&st!==last)live.textContent=done?'Đơn đã giao tới nhà bạn':'Đơn đang ở '+STOP[k][0];last=st};
  s.addEventListener('input',()=>set(+s.value));set(+s.value);r.__at=at}
});
