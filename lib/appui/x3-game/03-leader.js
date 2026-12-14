/* 3 ── Bảng xếp hạng FLIP */
(window.APPX3=window.APPX3||[]).push({g:'game',n:'Bảng xếp hạng tuần · đổi hạng có chuyển động',d:'Khi điểm thay đổi, các hàng trượt về vị trí mới bằng kỹ thuật FLIP: đo vị trí cũ một lượt, sắp xếp lại DOM, rồi chỉ chạy transform nên không làm trang phải dàn lại nhiều lần. Mũi tên lên xuống có chữ đi kèm. Có chế độ chỉ xem quanh hạng của bạn để không ai thấy mình bị bỏ xa.',
 b:X3GM,css:`.g4-lb{max-width:480px}.g4-lb ol{list-style:none;margin:0 0 10px;padding:0;display:grid;gap:4px}.g4-lb li{display:grid;grid-template-columns:30px 32px 1fr auto 44px;gap:10px;align-items:center;padding:7px 10px;border-radius:12px;background:#faf6f3;font-size:14px}.g4-lb li[hidden]{display:none}.g4-lb li.me{background:#1a1210;color:#fff}.g4-lb li b{font-variant-numeric:tabular-nums}.g4-lb li>span:first-child{font-weight:900;text-align:center;font-variant-numeric:tabular-nums}
.g4-lb-a{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:800;font-size:12px}.g4-lb-t{font-size:12px;font-weight:700;text-align:end}.g4-lb-t.up{color:#2e7d32}.g4-lb-t.dn{color:#b3261e}.g4-lb li.me .g4-lb-t.up{color:#9be3a8}.g4-lb li.me .g4-lb-t.dn{color:#ffb4ab}.g4-lb li.fly{transition:translate .5s cubic-bezier(.2,.8,.2,1)}.g4-lb li.hit b{animation:g4lbh .6s}@keyframes g4lbh{30%{scale:1.25}}
.g4-lb-o{display:flex;gap:6px;align-items:center;font-size:13px}.g4-lb-o input{accent-color:#1a1210;width:17px;height:17px;margin:0}`,
 html:`<div class="px-s g4-lb" data-js="x3_leader"><div class="g4-h"><b>Xếp hạng tuần · đội kho</b><small>Điểm từ đơn soạn đúng</small></div><ol></ol><div class="g4-row"><button type="button" class="px-b" data-a="me">+60 cho bạn</button><button type="button" class="px-g" data-a="day">Qua một ngày</button><label class="g4-lb-o"><input type="checkbox"> Chỉ xem quanh hạng của bạn</label></div><p class="g4-sr" aria-live="polite"></p></div>`,
 js(r){
  const ol=r.querySelector('ol'),live=r.querySelector('[aria-live]'),near=r.querySelector('input'),RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const P=[['Lan Trần','#b5452c',412],['Quân Nguyễn','#2f6f8f',388],['Thy Phạm','#5b6b2e',351],['Bạn','#C81E16',322,1],['Đức Lê','#6a3fa0',301],['Mai Võ','#8a4b12',287],['Hùng Đỗ','#2e7d32',240],['Vy Hồ','#7a6a64',198]].map((p,i)=>({n:p[0],c:p[1],s:p[2],me:!!p[3],id:i,rk:0,d:0}));
  const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
  ol.innerHTML=P.map(p=>'<li data-id="'+p.id+'"'+(p.me?' class="me"':'')+'><span></span><span class="g4-lb-a" style="background:'+p.c+'" aria-hidden="true">'+esc(p.n[0])+'</span><span>'+esc(p.n)+'</span><b></b><span class="g4-lb-t"></span></li>').join('');
  const li=id=>ol.querySelector('li[data-id="'+id+'"]');
  const paint=(hit)=>{P.sort((a,b)=>b.s-a.s).forEach((p,i)=>{const nr=i+1;p.d=p.rk?p.rk-nr:0;p.rk=nr});
   const first=new Map();if(!RM)P.forEach(p=>first.set(p.id,li(p.id).getBoundingClientRect().top));
   P.forEach(p=>{const e=li(p.id);ol.appendChild(e);e.children[0].textContent=p.rk;e.children[3].textContent=p.s;const t=e.children[4];t.className='g4-lb-t'+(p.d>0?' up':p.d<0?' dn':'');t.textContent=p.d>0?'▲'+p.d:p.d<0?'▼'+(-p.d):'';t.setAttribute('aria-label',p.d>0?'lên '+p.d+' hạng':p.d<0?'xuống '+(-p.d)+' hạng':'giữ hạng');e.classList.toggle('hit',!!(hit&&hit.includes(p.id)))});
   const me=P.findIndex(p=>p.me);P.forEach((p,i)=>li(p.id).hidden=near.checked&&Math.abs(i-me)>2);
   if(!RM){const moves=[];P.forEach(p=>{const e=li(p.id);if(e.hidden)return;const dy=first.get(p.id)-e.getBoundingClientRect().top;if(dy){e.classList.remove('fly');e.style.translate='0 '+dy+'px';moves.push(e)}});
    if(moves.length){void ol.offsetWidth;moves.forEach(e=>{e.classList.add('fly');e.style.translate='';e.addEventListener('transitionend',()=>e.classList.remove('fly'),{once:true})})}}
   return P[me]};
  r.querySelector('[data-a=me]').addEventListener('click',()=>{const m=P.find(p=>p.me);m.s+=60;const was=m.rk,x=paint([m.id]);live.textContent=x.rk<was?'Bạn lên hạng '+x.rk+'.':'Bạn có '+x.s+' điểm, giữ hạng '+x.rk+'.'});
  let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
  r.querySelector('[data-a=day]').addEventListener('click',()=>{const m=P.find(p=>p.me),was=m.rk;P.forEach(p=>p.s+=Math.round(10+rnd()*70));const x=paint(P.map(p=>p.id));live.textContent='Đã cộng điểm một ngày. Bạn đang hạng '+x.rk+(x.rk<was?', lên '+(was-x.rk)+' hạng.':x.rk>was?'.':', giữ nguyên.')});
  near.addEventListener('change',()=>paint());paint()}
});
