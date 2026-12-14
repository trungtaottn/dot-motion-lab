/* 6 ── Lịch trong ngày */
(window.APPX3=window.APPX3||[]).push({g:'calendar',n:'Lịch trong ngày · đang diễn ra, sắp tới, nút vào họp mở trước 5 phút',d:'Danh sách theo ngày với tiêu đề dính trên đầu khi cuộn (Hôm nay, Ngày mai, Thứ Năm…). Lịch đang diễn ra có thanh tiến độ và còn bao nhiêu phút. Nút "Vào họp" chỉ bật từ 5 phút trước giờ họp, trước đó ghi "mở lúc 13:55". Lịch đã qua được ẩn, có nút hiện lại. Cập nhật mỗi phút và chỉ khi danh sách đang hiện trên màn hình.',
 b:X4C,css:`.c4-ag{max-width:460px;margin:auto}.c4-ag-sc{max-height:380px;overflow:auto;overscroll-behavior:contain;margin:0 -4px;padding:0 4px}
.c4-ag h5{position:sticky;top:0;z-index:1;margin:0;padding:8px 0 6px;background:#fff;font-size:13px;color:#6b5c56;display:flex;justify-content:space-between}.c4-ag h5 b{color:#1a1210}
.c4-ag ul{list-style:none;margin:0 0 6px;padding:0;display:grid;gap:6px}.c4-ag li{display:grid;grid-template-columns:64px 1fr auto;gap:10px;align-items:center;padding:9px 10px;border-radius:12px;border:1.5px solid #eee3dd}
.c4-ag time{font-variant-numeric:tabular-nums;font-size:13px;font-weight:700;line-height:1.25}.c4-ag time small{display:block;font-weight:500;color:#7a6a64}.c4-ag li b{display:block;font-size:14px}.c4-ag li span>small{color:#6b5c56}
.c4-ag li.now{border-color:#C81E16;background:#fff8f7}.c4-ag li.past{opacity:.55}.c4-ag-pg{height:4px;border-radius:2px;background:#f3dcd9;margin-top:6px;overflow:hidden}.c4-ag-pg i{display:block;height:100%;background:#C81E16;transform-origin:0 50%}
.c4-ag li .px-b,.c4-ag li .px-g{min-height:34px;padding:0 12px;font-size:13px}.c4-ag li [aria-disabled=true]{opacity:.5;cursor:not-allowed}`,
 html:`<div class="px-s c4-ag" data-js="x4_agenda"><div class="c4-hd"><h4>Lịch của bạn</h4><button type="button" class="c4-ag-past" aria-pressed="false" style="background:none;border:0;text-decoration:underline;font-weight:600;cursor:pointer;color:#1a1210">Hiện lịch đã qua</button></div><div class="c4-ag-sc" tabindex="0" aria-label="Danh sách lịch"></div><p class="c4-sr" role="status"></p></div>`,
 js(r){
  const W=['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],now0=Date.now(),M=6e4;
  // lịch xếp theo giờ thật: một cái vừa xong, một cái đang chạy, một cái sắp tới trong 3 phút, còn lại rải ra các ngày sau
  const E=[[-95,-35,'Giao ban sản xuất','Phòng A',0],[-20,25,'Rà KPI tháng','Online',1],[3,33,'Gọi khách hàng Samsung EMS','Online',1],[120,180,'Duyệt deck MES','Phòng B',0],[60*24+60,60*24+120,'Audit line SMT 2','Xưởng 2',0],[60*24+300,60*24+330,'1-1 với trưởng ca','Online',1],[60*72,60*72+90,'Demo MOM cho khách','Online',1]].map(([a,b,t,p,o])=>({s:now0+a*M,e:now0+b*M,t,p,o}));
  const sc=r.querySelector('.c4-ag-sc'),live=r.querySelector('[role=status]'),pb=r.querySelector('.c4-ag-past');let showPast=false,iv=0,lastNow='';
  const hm=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')},esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const day0=ms=>{const d=new Date(ms);d.setHours(0,0,0,0);return d.getTime()};
  const label=ms=>{const n=Math.round((day0(ms)-day0(Date.now()))/864e5),d=new Date(ms);return n===0?'Hôm nay':n===1?'Ngày mai':W[d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)};
  const draw=()=>{const t=Date.now(),G={};E.filter(e=>showPast||e.e>t).forEach(e=>(G[day0(e.s)]=G[day0(e.s)]||[]).push(e));
   const cur=E.find(e=>e.s<=t&&e.e>t);
   sc.innerHTML=Object.keys(G).sort().map(k=>'<h5><b>'+label(+k)+'</b><span>'+G[k].length+' lịch</span></h5><ul>'+G[k].map(e=>{const past=e.e<=t,on=e.s<=t&&!past,open=e.s-5*M<=t&&!past,left=Math.ceil((e.e-t)/M),inMin=Math.ceil((e.s-t)/M);
     return '<li class="'+(on?'now':past?'past':'')+'"><time>'+hm(e.s)+'<small>'+hm(e.e)+'</small></time><span><b>'+esc(e.t)+'</b><small>'+esc(e.p)+(on?' · còn '+left+' phút':!past&&inMin<=60?' · sau '+inMin+' phút':'')+'</small>'+(on?'<div class="c4-ag-pg" role="progressbar" aria-label="Đã qua" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round((t-e.s)/(e.e-e.s)*100)+'"><i style="transform:scaleX('+((t-e.s)/(e.e-e.s)).toFixed(3)+')"></i></div>':'')+'</span>'+
      (e.o&&!past?'<button type="button" class="'+(open?'px-b':'px-g')+'" aria-disabled="'+!open+'" data-t="'+esc(e.t)+'"'+(open?'':' aria-describedby="x4ag-w'+e.s+'"')+'>Vào họp</button>'+(open?'':'<span class="c4-sr" id="x4ag-w'+e.s+'">mở lúc '+hm(e.s-5*M)+'</span>'):'<span></span>')+'</li>'}).join('')+'</ul>').join('')||'<p class="px-m">Không còn lịch nào. Bật "Hiện lịch đã qua" để xem lại.</p>';
   const nk=cur?cur.t:'';if(nk!==lastNow){lastNow=nk;if(nk)live.textContent='Đang diễn ra: '+nk}};
  sc.addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;if(b.getAttribute('aria-disabled')==='true'){live.textContent='';setTimeout(()=>live.textContent='Phòng họp "'+b.dataset.t+'" chưa mở. '+b.nextElementSibling.textContent+'.',30);return}live.textContent='Bản mẫu: mở phòng họp "'+b.dataset.t+'".'});
  pb.addEventListener('click',()=>{showPast=!showPast;pb.setAttribute('aria-pressed',String(showPast));pb.textContent=showPast?'Ẩn lịch đã qua':'Hiện lịch đã qua';draw()});
  const on=v=>{clearInterval(iv);iv=0;if(v&&!document.hidden){draw();iv=setInterval(draw,30000)}};
  if('IntersectionObserver' in window)new IntersectionObserver(es=>on(es[es.length-1].isIntersecting)).observe(r);else on(true);
  document.addEventListener('visibilitychange',()=>on(!document.hidden));draw()}
});
