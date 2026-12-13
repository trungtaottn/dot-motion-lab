/* 4 ── Bullet chart cho OEE: thực tế, chỉ tiêu, dải mức */
(window.APPX3=window.APPX3||[]).push({g:'dataviz',full:1,n:'Bullet chart · OEE theo chuyền',d:'Gọn hơn đồng hồ đo: mỗi dòng có dải mức (kém, được, tốt), thanh thực tế và vạch chỉ tiêu. OEE tính từ Khả dụng × Hiệu suất × Chất lượng. Trạng thái có chữ và dấu, không chỉ màu. Chọn chuyền bằng phím mũi tên.',
 b:X3CH,css:`.bl{display:grid;gap:14px}.bl-r{display:grid;grid-template-columns:minmax(96px,130px) 1fr minmax(120px,150px);gap:12px;align-items:center}@media(max-width:600px){.bl-r{grid-template-columns:1fr;gap:4px}}.bl-r b{display:block;font-size:14px}.bl-r small{color:var(--mut);font-size:12px}.bl-t{position:relative;height:26px;border-radius:4px;overflow:hidden;background:linear-gradient(90deg,#e3d9d3 0 var(--b1),#ece4df var(--b1) var(--b2),#f6f1ee var(--b2))}.bl-t i{position:absolute;left:0;top:8px;bottom:8px;width:0;background:var(--dark);border-radius:2px;transition:width .5s cubic-bezier(.2,0,0,1)}.bl-t u{position:absolute;top:3px;bottom:3px;width:3px;margin-left:-1.5px;background:#C81E16;border-radius:2px;transition:left .5s cubic-bezier(.2,0,0,1)}.bl-v{font-variant-numeric:tabular-nums;font-size:14px}.bl-v strong{font-size:18px}.bl-s{display:block;font-size:12px;font-weight:700}.bl-s.ok{color:#2e6b3f}.bl-s.no{color:#a3271e}.bl-r.oee{padding-top:12px;border-top:1.5px solid #eee3dd}.bl-k{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--mut)}.bl-k span{display:inline-flex;gap:6px;align-items:center}.bl-k i{width:14px;height:10px;border-radius:2px}`,
 html:`<div class="px-s ch" data-js="x3_bullet"><div class="ch-h"><div><h4>OEE ca sáng hôm nay</h4><p>Vạch đỏ là chỉ tiêu, thanh đen là thực tế</p></div><div class="ch-seg" role="radiogroup" aria-label="Chọn chuyền"></div></div><div class="bl"></div><div class="bl-k" aria-hidden="true" style="margin-top:12px"><span><i style="background:#e3d9d3"></i>Kém</span><span><i style="background:#ece4df"></i>Được</span><span><i style="background:#f6f1ee;outline:1px solid #e2d8d2"></i>Tốt</span><span><i style="background:var(--dark);height:4px"></i>Thực tế</span><span><i style="background:#C81E16;width:3px"></i>Chỉ tiêu</span></div><p class="ch-sr" aria-live="polite"></p></div>`,
 js(r){
  const LN={'Chuyền SMT 1':[92,81,98.6],'Chuyền SMT 2':[86,88,99.2],'Chuyền lắp ráp':[78,74,97.5]};
  const K=[['Khả dụng','Thời gian chạy / kế hoạch',[0,100],[60,80],90],['Hiệu suất','Tốc độ thực / tốc độ chuẩn',[0,100],[60,80],85],['Chất lượng','Sản phẩm đạt / tổng',[90,100],[95,98],99],['OEE','Khả dụng × Hiệu suất × Chất lượng',[0,100],[50,70],75]];
  const f=v=>v.toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1});
  const box=r.querySelector('.bl'),seg=r.querySelector('.ch-seg'),live=r.querySelector('[aria-live]'),names=Object.keys(LN);
  const pos=(v,[a,b])=>Math.max(0,Math.min(100,(v-a)/(b-a)*100));
  box.innerHTML=K.map((k,i)=>'<div class="bl-r'+(i===3?' oee':'')+'"><div><b>'+k[0]+'</b><small>'+k[1]+'</small></div><div class="bl-t" style="--b1:'+pos(k[3][0],k[2])+'%;--b2:'+pos(k[3][1],k[2])+'%" role="img"><i></i><u style="left:'+pos(k[4],k[2])+'%"></u></div><div class="bl-v"><strong></strong>%<span class="bl-s"></span></div></div>').join('');
  seg.innerHTML=names.map((n,i)=>'<button type="button" role="radio" aria-checked="'+(i===0)+'" tabindex="'+(i?-1:0)+'">'+n.replace('Chuyền ','')+'</button>').join('');
  const rows=[...box.children],btn=[...seg.children];
  function set(i){const [a,p,q]=LN[names[i]],v=[a,p,q,a*p*q/1e4];
   rows.forEach((row,j)=>{const k=K[j],x=v[j],ok=x>=k[4];row.querySelector('i').style.width=pos(x,k[2])+'%';row.querySelector('strong').textContent=f(x);
    const s=row.querySelector('.bl-s');s.className='bl-s '+(ok?'ok':'no');s.textContent=ok?'✓ Đạt chỉ tiêu '+k[4]+'%':'▼ Thiếu '+f(k[4]-x)+' điểm';
    row.querySelector('.bl-t').setAttribute('aria-label',k[0]+' '+f(x)+' phần trăm, chỉ tiêu '+k[4]+' phần trăm, '+(ok?'đạt':'chưa đạt'))});
   btn.forEach((b,j)=>{b.setAttribute('aria-checked',String(j===i));b.tabIndex=j===i?0:-1});
   live.textContent=names[i]+': OEE '+f(v[3])+' phần trăm'}
  btn.forEach((b,i)=>{b.addEventListener('click',()=>set(i));b.addEventListener('keydown',e=>{const d=/Right|Down/.test(e.key)?1:/Left|Up/.test(e.key)?-1:0;if(!d)return;e.preventDefault();const n=(i+d+btn.length)%btn.length;btn[n].focus();set(n)})});
  set(0)}
});
