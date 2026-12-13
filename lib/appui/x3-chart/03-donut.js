/* 3 ── Donut, chú thích là danh sách nút có số và % */
(window.APPX3=window.APPX3||[]).push({g:'dataviz',n:'Donut cơ cấu chi phí',d:'Chú thích là danh sách nút có tên, số tiền và % nên không phải đoán màu. Rê lên lát cắt hoặc Tab qua chú thích: lát nổi ra, giữa vòng hiện chi tiết. Vòng vẽ dần khi mở, bỏ qua nếu bật giảm chuyển động.',
 b:X3CH,css:`.dn{display:grid;grid-template-columns:minmax(180px,220px) 1fr;gap:18px;align-items:center}@media(max-width:560px){.dn{grid-template-columns:1fr;justify-items:center}}.dn svg{width:100%;max-width:220px;overflow:visible}.dn path{transition:transform .2s cubic-bezier(.2,0,0,1),opacity .15s}.dn.act path:not(.on){opacity:.35}.dn-c text{fill:var(--dark)}.dn-c .s{font-size:11px;fill:var(--mut)}.dn ol{list-style:none;margin:0;padding:0;display:grid;gap:2px;width:100%}.dn li button{display:grid;grid-template-columns:12px 1fr auto auto;gap:10px;align-items:center;width:100%;border:0;background:none;border-radius:8px;padding:6px 8px;text-align:start;color:var(--dark);min-height:36px}.dn li button:hover,.dn li button.on{background:#f6f1ee}.dn li i{width:12px;height:12px;border-radius:3px}.dn li span{font-variant-numeric:tabular-nums;text-align:end}.dn li em{font-style:normal;color:var(--mut);font-variant-numeric:tabular-nums;min-width:3.2em;text-align:end}`,
 html:`<div class="px-s ch" data-js="x3_donut"><div class="ch-h"><div><h4>Chi phí tháng 11</h4><p>Đơn vị: triệu đồng</p></div></div><div class="dn"><svg viewBox="-110 -110 220 220" aria-hidden="true"><g class="sl"></g><g class="dn-c"><text class="v" text-anchor="middle" y="2" font-size="22" font-weight="800"></text><text class="s l" text-anchor="middle" y="22"></text></g></svg><ol aria-label="Các khoản chi"></ol></div><p class="ch-sum">Nguyên liệu và nhân công chiếm gần 72% tổng chi.</p></div>`,
 js(r){
  const D=[['Nguyên liệu',412,'#b5452c'],['Nhân công',268,'#2f6f8f'],['Mặt bằng',120,'#8a6512'],['Marketing',58,'#5b6b2e'],['Điện nước',46,'#7a4f8f'],['Vận chuyển',31,'#a04a6a'],['Khác',18,'#6b625e']];
  const tot=D.reduce((a,d)=>a+d[1],0),f=v=>v.toLocaleString('vi-VN',{maximumFractionDigits:1}),pc=v=>f(Math.round(v/tot*1000)/10)+'%';
  const dn=r.querySelector('.dn'),sl=r.querySelector('.sl'),cv=r.querySelector('.dn-c .v'),cl=r.querySelector('.dn-c .l'),ol=r.querySelector('ol');
  const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const R0=62,R1=100,GAP=.012;
  const pt=(a,rad)=>(Math.cos(a)*rad).toFixed(2)+','+(Math.sin(a)*rad).toFixed(2);
  const arc=(a0,a1)=>{const lg=a1-a0>Math.PI?1:0;return 'M'+pt(a0,R1)+' A'+R1+','+R1+' 0 '+lg+' 1 '+pt(a1,R1)+' L'+pt(a1,R0)+' A'+R0+','+R0+' 0 '+lg+' 0 '+pt(a0,R0)+'Z'};
  let acc=-Math.PI/2;const A=D.map(d=>{const a0=acc,a1=acc+d[1]/tot*Math.PI*2;acc=a1;return [a0,a1]});
  sl.innerHTML=D.map((d,i)=>'<path data-i="'+i+'" fill="'+d[2]+'"/>').join('');
  const P=[...sl.children];
  ol.innerHTML=D.map((d,i)=>'<li><button type="button" data-i="'+i+'"><i style="background:'+d[2]+'"></i>'+d[0]+'<span>'+f(d[1])+'</span><em>'+pc(d[1])+'</em></button></li>').join('');
  const B=[...ol.querySelectorAll('button')];
  const idle=()=>{cv.textContent=f(tot);cl.textContent='triệu đồng · tổng chi'};
  function paint(k){P.forEach((p,i)=>{const [a0,a1]=A[i],e=a0+(a1-a0)*k;p.setAttribute('d',e-a0>GAP*2?arc(a0+GAP,e-GAP):'')})}
  function on(i){dn.classList.add('act');P.forEach((p,j)=>{p.classList.toggle('on',j===i);const m=(A[j][0]+A[j][1])/2;p.style.transform=j===i?'translate('+(Math.cos(m)*7).toFixed(1)+'px,'+(Math.sin(m)*7).toFixed(1)+'px)':''});B.forEach((b,j)=>b.classList.toggle('on',j===i));cv.textContent=pc(D[i][1]);cl.textContent=D[i][0]+' · '+f(D[i][1])+' tr'}
  function off(){dn.classList.remove('act');P.forEach(p=>{p.classList.remove('on');p.style.transform=''});B.forEach(b=>b.classList.remove('on'));idle()}
  sl.addEventListener('pointerover',e=>{const p=e.target.closest('path');if(p)on(+p.dataset.i)});
  sl.addEventListener('pointerleave',off);
  B.forEach((b,i)=>{b.addEventListener('focus',()=>on(i));b.addEventListener('mouseenter',()=>on(i));b.addEventListener('blur',off);b.addEventListener('mouseleave',()=>{if(document.activeElement!==b)off()})});
  idle();
  if(RM)paint(1);else{const t0=performance.now();const s=t=>{const k=Math.min(1,(t-t0)/700);paint(1-Math.pow(1-k,3));if(k<1)requestAnimationFrame(s)};paint(0);requestAnimationFrame(s)}}
});
