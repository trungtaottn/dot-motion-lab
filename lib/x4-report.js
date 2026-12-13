/* Application UI · Báo cáo nâng cao & in/PDF. Tự viết, không thư viện.
   Nguyên tắc: tổng của tỷ lệ tính từ tổng tử và tổng mẫu (không lấy trung bình các tỷ lệ); màu không đứng một mình;
   tăng hay giảm là tốt tuỳ chỉ số; bản in tách khỏi trang bằng một khung riêng nên chỉ in đúng tài liệu. */
const X4R=`.r4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.r4-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}.r4-hd h4{margin:0;font-size:17px}
.r4-seg{display:inline-flex;border:1.5px solid #e2d8d2;border-radius:10px;overflow:hidden}.r4-seg button{border:0;background:#fff;padding:6px 12px;font:600 13px/1 inherit;cursor:pointer;color:#1a1210}.r4-seg button+button{border-left:1.5px solid #e2d8d2}.r4-seg [aria-pressed=true]{background:#1a1210;color:#fff}
.r4-up{color:#2e6b3f}.r4-dn{color:#b3261e}.r4-num{font-variant-numeric:tabular-nums}`;

(window.APPX3=window.APPX3||[]).push(

/* 1 ── Bảng pivot */
{g:'reporting',full:1,n:'Bảng pivot · nhóm theo nhà máy, sắp xếp, xuất CSV',d:'Hàng là nhà máy và dây chuyền, cột là tháng. Bấm tên nhà máy để gập, mở nhóm; bấm tiêu đề cột để sắp xếp (đọc được trạng thái sắp xếp). Màu nền đậm nhạt theo giá trị nhưng số luôn hiện, không chỉ dựa vào màu. Đổi sang "Tỷ lệ lỗi" thì dòng tổng được tính đúng từ tổng lỗi chia tổng sản lượng, không lấy trung bình các tỷ lệ. Nút xuất CSV có BOM để Excel mở tiếng Việt không lỗi font.',
 b:X4R,css:`.r4-pv-w{overflow:auto;border:1px solid #eee3dd;border-radius:12px;max-height:420px}.r4-pv table{border-collapse:separate;border-spacing:0;width:100%;font-size:13px}
.r4-pv th,.r4-pv td{padding:7px 10px;border-bottom:1px solid #f1e9e4;white-space:nowrap}.r4-pv thead th{position:sticky;top:0;background:#fff;z-index:2;font-size:12px;color:#6b5c56;text-align:right;border-bottom:1.5px solid #e2d8d2}.r4-pv thead th:first-child{text-align:left;left:0;z-index:3}
.r4-pv thead button{border:0;background:none;font:inherit;color:inherit;cursor:pointer;padding:2px 0;display:inline-flex;gap:4px;align-items:center}.r4-pv thead button::after{content:"↕";opacity:.35}.r4-pv [aria-sort=ascending] button::after{content:"↑";opacity:1}.r4-pv [aria-sort=descending] button::after{content:"↓";opacity:1}
.r4-pv tbody th{position:sticky;left:0;background:#fff;text-align:left;font-weight:500;z-index:1}.r4-pv tr.grp th{font-weight:800}.r4-pv tr.grp button{border:0;background:none;font:inherit;cursor:pointer;padding:0;display:inline-flex;gap:6px;align-items:center;color:#1a1210}
.r4-pv tr.grp button::before{content:"▸";transition:rotate .2s}.r4-pv tr.grp [aria-expanded=true]::before{rotate:90deg}.r4-pv tr.ln th{padding-left:28px}
.r4-pv td{text-align:right;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--hc,#3d6b8a) calc(var(--v,0) * 28%),#fff)}.r4-pv.bad td{--hc:#C81E16}.r4-pv tr.grp td{font-weight:700}
.r4-pv tfoot th,.r4-pv tfoot td{position:sticky;bottom:0;background:#faf6f3;font-weight:800;border-top:1.5px solid #e2d8d2}.r4-pv tfoot th{left:0;z-index:3;text-align:left}`,
 html:`<div class="px-s r4-pv" data-js="x4_pivot"><div class="r4-hd"><h4 id="x4pv-t">Sản lượng theo dây chuyền</h4><div style="display:flex;gap:8px;flex-wrap:wrap"><div class="r4-seg" role="group" aria-label="Chỉ số"><button type="button" data-k="q" aria-pressed="true">Sản lượng</button><button type="button" data-k="d" aria-pressed="false">Tỷ lệ lỗi</button></div><button type="button" class="px-g r4-pv-csv">Xuất CSV</button></div></div>
<div class="r4-pv-w" tabindex="0" role="region" aria-labelledby="x4pv-t"><table><caption class="r4-sr"></caption><thead></thead><tbody></tbody><tfoot></tfoot></table></div><p class="r4-sr" role="status"></p></div>`,
 js(r){
  const M=['T7','T8','T9','T10','T11','T12'],P=[['Bắc Ninh',['SMT 1','SMT 2','Lắp ráp A']],['Đồng Nai',['SMT 3','Lắp ráp B']]];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const D={};P.forEach(([p,L])=>L.forEach(l=>{D[l]=M.map(()=>{const q=Math.round(38000+rnd()*24000);return {q,d:Math.round(q*(.004+rnd()*.012))}})}));
  let k='q',sort=-1,dir=-1;const open={'Bắc Ninh':true,'Đồng Nai':true};const vnf=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  const agg=(lines,j)=>{const q=lines.reduce((s,l)=>s+(j<0?D[l].reduce((a,x)=>a+x.q,0):D[l][j].q),0),d=lines.reduce((s,l)=>s+(j<0?D[l].reduce((a,x)=>a+x.d,0):D[l][j].d),0);return {q,d}};
  const val=o=>k==='q'?o.q:o.d/o.q*100,fmt=v=>k==='q'?vnf(Math.round(v)):v.toFixed(2).replace('.',',')+'%';
  const live=r.querySelector('[role=status]');
  const draw=()=>{const all=P.flatMap(p=>p[1]),cells=all.flatMap(l=>M.map((_,j)=>val(agg([l],j)))),lo=Math.min(...cells),hi=Math.max(...cells),sh=v=>((v-lo)/(hi-lo||1)).toFixed(2);
   r.classList.toggle('bad',k==='d');r.querySelector('#x4pv-t').textContent=k==='q'?'Sản lượng theo dây chuyền':'Tỷ lệ lỗi theo dây chuyền';r.querySelector('caption').textContent=(k==='q'?'Sản lượng':'Tỷ lệ lỗi')+' theo nhà máy và dây chuyền, tháng 7 tới tháng 12';
   const H=['Dây chuyền',...M,'Cả kỳ'];r.querySelector('thead').innerHTML='<tr>'+H.map((h,i)=>'<th scope="col"'+(i&&sort===i-1?' aria-sort="'+(dir>0?'ascending':'descending')+'"':'')+'>'+(i?'<button type="button" data-s="'+(i-1)+'">'+h+'</button>':h)+'</th>').join('')+'</tr>';
   const key=l=>val(agg(Array.isArray(l)?l:[l],sort===M.length?-1:sort));
   const groups=P.slice();if(sort>=0)groups.sort((a,b)=>(key(a[1])-key(b[1]))*dir);
   r.querySelector('tbody').innerHTML=groups.map(([p,L])=>{const LL=L.slice();if(sort>=0)LL.sort((a,b)=>(key(a)-key(b))*dir);
     return '<tr class="grp"><th scope="row"><button type="button" aria-expanded="'+open[p]+'" data-p="'+p+'">'+p+'<span class="r4-sr"> ('+L.length+' dây chuyền)</span></button></th>'+M.map((_,j)=>'<td>'+fmt(val(agg(L,j)))+'</td>').join('')+'<td>'+fmt(val(agg(L,-1)))+'</td></tr>'+
      (open[p]?LL.map(l=>'<tr class="ln"><th scope="row">'+l+'</th>'+M.map((_,j)=>{const v=val(agg([l],j));return '<td style="--v:'+sh(v)+'">'+fmt(v)+'</td>'}).join('')+'<td>'+fmt(val(agg([l],-1)))+'</td></tr>').join(''):'')}).join('');
   r.querySelector('tfoot').innerHTML='<tr><th scope="row">Tổng</th>'+M.map((_,j)=>'<td>'+fmt(val(agg(all,j)))+'</td>').join('')+'<td>'+fmt(val(agg(all,-1)))+'</td></tr>'};
  r.addEventListener('click',e=>{const s=e.target.closest('[data-s]'),g=e.target.closest('[data-p]'),m=e.target.closest('[data-k]');
   if(s){const i=+s.dataset.s;dir=sort===i?-dir:-1;sort=i;draw();r.querySelector('[data-s="'+i+'"]').focus();live.textContent='Sắp xếp theo '+(i===M.length?'cả kỳ':M[i])+', '+(dir>0?'tăng dần':'giảm dần')}
   if(g){open[g.dataset.p]=!open[g.dataset.p];draw();r.querySelector('[data-p="'+g.dataset.p+'"]').focus()}
   if(m){k=m.dataset.k;r.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(b===m)));draw()}});
  r.querySelector('.r4-pv-csv').addEventListener('click',()=>{const q=v=>'"'+String(v).replace(/"/g,'""')+'"',rows=[['Nhà máy','Dây chuyền',...M,'Cả kỳ']];
   P.forEach(([p,L])=>L.forEach(l=>rows.push([p,l,...M.map((_,j)=>k==='q'?agg([l],j).q:(val(agg([l],j))).toFixed(2)),k==='q'?agg([l],-1).q:val(agg([l],-1)).toFixed(2)])));
   const csv='﻿'+rows.map(x=>x.map(q).join(',')).join('\r\n');r.__csv=csv;
   try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=(k==='q'?'san-luong':'ty-le-loi')+'-T7-T12.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}catch(_){}
   live.textContent='Đã tạo tệp CSV '+(rows.length-1)+' dòng'});
  draw()}
},

/* 2 ── Thẻ KPI so kỳ */
{g:'reporting',n:'Thẻ KPI so kỳ · tốt hay xấu tuỳ chỉ số',d:'Bốn chỉ số sản xuất với đường xu hướng 12 kỳ và vạch mục tiêu. So với tháng trước hoặc cùng kỳ năm trước. Mũi tên chỉ hướng tăng giảm, còn màu xanh đỏ theo ý nghĩa: tỷ lệ lỗi giảm là tốt nên màu xanh. Mỗi thẻ có câu đọc đầy đủ cho trình đọc màn hình, đường xu hướng chỉ là hình minh hoạ.',
 b:X4R,css:`.r4-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}.r4-kp article{border:1.5px solid #eee3dd;border-radius:14px;padding:12px;display:grid;gap:4px}
.r4-kp h5{margin:0;font-size:12.5px;color:#6b5c56;font-weight:600}.r4-kp .v{font-size:26px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.1}.r4-kp .v small{font-size:13px;font-weight:600;color:#7a6a64}
.r4-kp .dl{font-size:13px;font-weight:700;display:flex;gap:4px;align-items:center}.r4-kp .dl span{font-weight:500;color:#7a6a64}.r4-kp svg{width:100%;height:40px;overflow:visible}.r4-kp .tg{font-size:12px;color:#7a6a64}`,
 html:`<div class="px-s" data-js="x4_kpi"><div class="r4-hd"><h4>Tháng 12 · nhà máy Bắc Ninh</h4><div class="r4-seg" role="group" aria-label="So sánh với"><button type="button" data-c="m" aria-pressed="true">Tháng trước</button><button type="button" data-c="y" aria-pressed="false">Cùng kỳ năm trước</button></div></div><div class="r4-kp"></div></div>`,
 js(r){
  const K=[{n:'OEE',u:'%',t:85,up:1,s:[71,73,72,75,76,74,78,79,80,79,82,83.4],ly:76.1},{n:'Sản lượng',u:' bo mạch',t:240000,up:1,s:[198,205,201,214,220,218,226,231,229,236,233,241].map(x=>x*1000),ly:212000},{n:'Tỷ lệ lỗi',u:'%',t:.8,up:0,s:[1.4,1.3,1.35,1.2,1.1,1.15,1.05,.98,.95,.92,.88,.91],ly:1.22},{n:'Giao đúng hạn',u:'%',t:98,up:1,s:[94,95,93,96,96,95,97,97,96,98,97,96.5],ly:95.2}];
  let c='m';const f=(v,u)=>(u==='%'?String(+v.toFixed(2)).replace('.',','):String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'.'));
  const draw=()=>{r.querySelector('.r4-kp').innerHTML=K.map(k=>{const v=k.s[11],b=c==='m'?k.s[10]:k.ly,dlt=v-b,rel=dlt/b*100,good=k.up?dlt>=0:dlt<=0,lo=Math.min(...k.s,k.t),hi=Math.max(...k.s,k.t),y=x=>(36-(x-lo)/(hi-lo||1)*32).toFixed(1);
    const pts=k.s.map((x,i)=>(i*100/11).toFixed(1)+','+y(x)).join(' '),word=(dlt>=0?'tăng ':'giảm ')+f(Math.abs(dlt),k.u)+(k.u==='%'?' điểm':'')+' ('+(rel>=0?'+':'−')+Math.abs(rel).toFixed(1).replace('.',',')+'%)';
    const hit=k.up?v>=k.t:v<=k.t;
    return '<article aria-label="'+k.n+' '+f(v,k.u)+k.u+', '+word+' so với '+(c==='m'?'tháng trước':'cùng kỳ năm trước')+', '+(good?'tốt lên':'xấu đi')+'. Mục tiêu '+f(k.t,k.u)+k.u+', '+(hit?'đã đạt':'chưa đạt')+'."><h5>'+k.n+'</h5><div class="v" aria-hidden="true">'+f(v,k.u)+'<small>'+k.u+'</small></div>'+
     '<div class="dl '+(good?'r4-up':'r4-dn')+'" aria-hidden="true">'+(dlt>=0?'▲':'▼')+' '+(rel>=0?'+':'−')+Math.abs(rel).toFixed(1).replace('.',',')+'% <span>'+(good?'tốt lên':'xấu đi')+'</span></div>'+
     '<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="100" y1="'+y(k.t)+'" y2="'+y(k.t)+'" stroke="#7a6a64" stroke-dasharray="2 2" stroke-width="1" vector-effect="non-scaling-stroke"/><polyline points="'+pts+'" fill="none" stroke="'+(good?'#2e6b3f':'#C81E16')+'" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><circle cx="100" cy="'+y(v)+'" r="2.5" fill="'+(good?'#2e6b3f':'#C81E16')+'"/></svg>'+
     '<div class="tg" aria-hidden="true">Mục tiêu '+f(k.t,k.u)+k.u+' · '+(hit?'✓ đã đạt':'chưa đạt')+'</div></article>'}).join('')};
  r.querySelector('.r4-seg').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;c=b.dataset.c;r.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw()});draw()}
},

/* 3 ── Đi sâu từng cấp */
{g:'reporting',n:'Biểu đồ đi sâu · nhà máy → dây chuyền → máy',d:'Thanh ngang OEE, bấm một thanh để đi xuống cấp dưới. Đường dẫn ở trên cho biết đang ở đâu và bấm để quay lên. Đi xuống thì focus về tiêu đề mới; quay lên thì focus trở lại đúng thanh vừa bấm, không phải tìm lại từ đầu. Cấp cuối không còn bấm được và ghi rõ là cấp máy.',
 b:X4R,css:`.r4-dd nav ol{list-style:none;margin:0 0 8px;padding:0;display:flex;flex-wrap:wrap;gap:4px;font-size:13px}.r4-dd nav li+li::before{content:"›";margin-right:4px;color:#7a6a64}.r4-dd nav button{border:0;background:none;padding:2px;font:inherit;text-decoration:underline;cursor:pointer;color:#1a1210}.r4-dd nav [aria-current]{font-weight:700}
.r4-dd h5{margin:0 0 8px;font-size:16px}.r4-dd h5:focus{outline:none}.r4-dd ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.r4-dd li>*{width:100%;display:grid;grid-template-columns:110px 1fr 54px;gap:8px;align-items:center;border:0;background:none;padding:4px 0;font:inherit;color:#1a1210;text-align:left}.r4-dd li>button{cursor:pointer;border-radius:8px}.r4-dd li>button:hover .bar{filter:brightness(1.1)}
.r4-dd .tr{height:20px;border-radius:6px;background:#f4eeea;overflow:hidden;position:relative}.r4-dd .bar{position:absolute;inset:0;transform-origin:0 50%;transform:scaleX(var(--w));background:var(--c);transition:transform .45s cubic-bezier(.2,0,0,1)}.r4-dd .tgt{position:absolute;top:-2px;bottom:-2px;width:2px;background:#1a1210;left:85%}
.r4-dd b{font-variant-numeric:tabular-nums;text-align:right}@starting-style{.r4-dd .bar{transform:scaleX(0)}}@media (prefers-reduced-motion:reduce){.r4-dd .bar{transition:none}}`,
 html:`<div class="px-s r4-dd" data-js="x4_drill"><nav aria-label="Cấp đang xem"><ol></ol></nav><h5 tabindex="-1"></h5><p class="px-m" style="margin:-4px 0 8px;font-size:12.5px">Vạch đen là mục tiêu 85%. Dưới mục tiêu tô màu cam.</p><ul></ul></div>`,
 js(r){
  const T={n:'Toàn công ty',c:[{n:'Bắc Ninh',c:[{n:'SMT 1',c:[{n:'Máy in kem'},{n:'Gắp đặt 1'},{n:'Gắp đặt 2'},{n:'Lò reflow'},{n:'AOI'}]},{n:'SMT 2',c:[{n:'Máy in kem'},{n:'Gắp đặt'},{n:'Lò reflow'}]},{n:'Lắp ráp A',c:[{n:'Trạm 1'},{n:'Trạm 2'}]}]},{n:'Đồng Nai',c:[{n:'SMT 3',c:[{n:'Máy in kem'},{n:'Gắp đặt'},{n:'Lò reflow'},{n:'AOI'}]},{n:'Lắp ráp B',c:[{n:'Trạm 1'},{n:'Trạm 2'},{n:'Trạm 3'}]}]}]};
  let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const fill=n=>{if(n.c){n.c.forEach(fill);n.v=n.c.reduce((a,x)=>a+x.v,0)/n.c.length}else n.v=68+rnd()*27};fill(T);
  const path=[T],from=[];const ul=r.querySelector('ul'),h=r.querySelector('h5'),ol=r.querySelector('nav ol'),lv=['công ty','nhà máy','dây chuyền','máy'];
  const draw=(focusIdx)=>{const n=path[path.length-1],leaf=!n.c[0].c;
   ol.innerHTML=path.map((p,i)=>'<li>'+(i<path.length-1?'<button type="button" data-up="'+i+'">'+p.n+'</button>':'<span aria-current="page">'+p.n+'</span>')+'</li>').join('');
   h.textContent='OEE '+n.n+' · '+n.c.length+' '+lv[path.length]+(leaf?' (cấp cuối)':'');
   ul.innerHTML=n.c.map((x,i)=>{const inner='<span>'+x.n+'</span><span class="tr" aria-hidden="true"><i class="bar" style="--w:'+(x.v/100).toFixed(3)+';--c:'+(x.v>=85?'#2e6b3f':'#d9822b')+'"></i><i class="tgt"></i></span><b>'+x.v.toFixed(1).replace('.',',')+'%</b>',lab=x.n+', OEE '+x.v.toFixed(1).replace('.',',')+'%, '+(x.v>=85?'đạt':'dưới')+' mục tiêu';
     return '<li>'+(leaf?'<div role="img" aria-label="'+lab+'">'+inner+'</div>':'<button type="button" data-i="'+i+'" aria-label="'+lab+'. Xem '+x.c.length+' '+lv[path.length+1]+'">'+inner+'</button>')+'</li>'}).join('');
   if(focusIdx==null)return;if(focusIdx<0)h.focus();else{const b=ul.querySelector('[data-i="'+focusIdx+'"]');b&&b.focus()}};
  ul.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;from.push(+b.dataset.i);path.push(path[path.length-1].c[+b.dataset.i]);draw(-1)});
  ol.addEventListener('click',e=>{const b=e.target.closest('[data-up]');if(!b)return;const k=+b.dataset.up;let idx=-1;while(path.length>k+1){path.pop();idx=from.pop()}draw(idx)});
  draw()}
},

/* 4 ── Thanh lọc báo cáo */
{g:'reporting',full:1,n:'Thanh lọc báo cáo · khoảng ngày nhanh, so kỳ, lưu bộ lọc',d:'Chọn nhanh Hôm nay, 7 ngày, Tháng này, Quý này hoặc tự chọn; khoảng ngày luôn ghi ra cụ thể để không ai hiểu nhầm "tháng này" là tới hôm nay hay hết tháng. Bật so sánh thì tự tính kỳ trước cùng độ dài. Chọn nhiều dây chuyền bằng nút bật tắt. Mỗi bộ lọc đang bật là một thẻ có nút bỏ. Lưu bộ lọc thành chế độ xem để mở lại nhanh, và có đường dẫn để gửi người khác.',
 b:X4R,css:`.r4-fb .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}.r4-fb .lab{font-size:12.5px;font-weight:700;color:#6b5c56;min-width:72px}
.r4-fb .tg{border:1.5px solid #e2d8d2;background:#fff;border-radius:99px;padding:6px 12px;font:600 13px/1 inherit;cursor:pointer;color:#1a1210}.r4-fb .tg[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}
.r4-fb .rg{font-size:13px;font-variant-numeric:tabular-nums}.r4-fb .chips{display:flex;gap:6px;flex-wrap:wrap;min-height:30px;align-items:center;padding:8px 10px;border-radius:10px;background:#faf6f3;margin-bottom:10px}
.r4-fb .chip{display:inline-flex;align-items:center;gap:2px;border-radius:99px;background:#fff;border:1px solid #e2d8d2;padding:2px 2px 2px 10px;font-size:12.5px}.r4-fb .chip button{border:0;background:none;width:24px;height:24px;border-radius:50%;cursor:pointer;color:#6b5c56;font-size:14px}.r4-fb .chip button:hover{background:#f4eeea}
.r4-fb select.px-in{width:auto}.r4-fb .cus{display:flex;gap:6px;align-items:center}`,
 html:`<div class="px-s r4-fb" data-js="x4_filterbar"><div class="r4-hd"><h4>Bộ lọc báo cáo</h4><div style="display:flex;gap:6px;align-items:center"><label class="r4-sr" for="x4fb-v">Chế độ xem đã lưu</label><select class="px-in" id="x4fb-v"><option value="">Chế độ xem…</option></select><button type="button" class="px-g r4-fb-save">Lưu</button></div></div>
<div class="row" role="group" aria-labelledby="x4fb-l1"><span class="lab" id="x4fb-l1">Thời gian</span><span class="r4-fb-pr"></span></div>
<div class="row cus" hidden><label class="r4-sr" for="x4fb-a">Từ ngày</label><input class="px-in" type="date" id="x4fb-a" style="width:auto"><span>tới</span><label class="r4-sr" for="x4fb-b">Tới ngày</label><input class="px-in" type="date" id="x4fb-b" style="width:auto"></div>
<div class="row"><span class="lab">Khoảng</span><span class="rg r4-fb-rg"></span><label style="display:flex;gap:6px;align-items:center;font-size:13px;margin-left:auto"><input type="checkbox" class="r4-fb-cmp" style="accent-color:#1a1210;width:17px;height:17px;margin:0">So với kỳ trước</label></div>
<div class="row" role="group" aria-labelledby="x4fb-l2"><span class="lab" id="x4fb-l2">Dây chuyền</span><span class="r4-fb-ln"></span></div>
<div class="chips" aria-live="polite"></div><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><span class="px-m r4-fb-sum" style="font-size:13px"></span><span style="display:flex;gap:6px"><button type="button" class="px-g r4-fb-link">Chép đường dẫn</button><button type="button" class="px-g r4-fb-reset">Đặt lại</button></span></div><p class="r4-sr" role="status"></p></div>`,
 js(r){
  const PR=[['today','Hôm nay'],['7d','7 ngày qua'],['mtd','Tháng này'],['qtd','Quý này'],['cus','Tự chọn']],LN=['SMT 1','SMT 2','SMT 3','Lắp ráp A','Lắp ráp B'];
  const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),dm=d=>d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear(),day=864e5;
  const t=new Date();t.setHours(0,0,0,0);let st={p:'mtd',l:[],c:false,a:iso(t),b:iso(t)};const views=[];const live=r.querySelector('[role=status]');
  r.querySelector('.r4-fb-pr').innerHTML=PR.map(([k,n])=>'<button type="button" class="tg" data-p="'+k+'">'+n+'</button> ').join('');
  r.querySelector('.r4-fb-ln').innerHTML=LN.map(n=>'<button type="button" class="tg" data-l="'+n+'">'+n+'</button> ').join('');
  const range=()=>{const e=new Date(t);let s=new Date(t);if(st.p==='7d')s=new Date(t-6*day);if(st.p==='mtd')s=new Date(t.getFullYear(),t.getMonth(),1);if(st.p==='qtd')s=new Date(t.getFullYear(),Math.floor(t.getMonth()/3)*3,1);
   if(st.p==='cus'){const p=v=>{const [y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d)};s=p(st.a);const b=p(st.b);return b<s?[b,s]:[s,b]}return [s,e]};
  const draw=()=>{const [s,e]=range(),n=Math.round((e-s)/day)+1;r.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.p===st.p)));r.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',String(st.l.includes(b.dataset.l))));
   r.querySelector('.cus').hidden=st.p!=='cus';r.querySelector('.r4-fb-cmp').checked=st.c;
   const ps=new Date(s-n*day),pe=new Date(s-day);r.querySelector('.r4-fb-rg').textContent=dm(s)+' – '+dm(e)+' ('+n+' ngày'+(st.p==='mtd'||st.p==='qtd'?', tính tới hôm nay':'')+')'+(st.c?' · so với '+dm(ps)+' – '+dm(pe):'');
   const C=[[PR.find(p=>p[0]===st.p)[1]+(st.p==='cus'?' '+dm(s)+'–'+dm(e):''),'p'],...(st.c?[['So kỳ trước','c']]:[]),...st.l.map(l=>[l,'l:'+l])];
   r.querySelector('.chips').innerHTML=C.map(([n,k])=>'<span class="chip">'+n+(k==='p'?'':'<button type="button" data-x="'+k+'" aria-label="Bỏ lọc '+n+'">×</button>')+'</span>').join('');
   const cnt=C.length-1;r.querySelector('.r4-fb-sum').textContent=(st.l.length?st.l.length+' dây chuyền':'Tất cả dây chuyền')+' · '+cnt+' bộ lọc thêm';};
  const url=()=>'?ky='+st.p+(st.p==='cus'?'&tu='+st.a+'&den='+st.b:'')+(st.c?'&so=1':'')+(st.l.length?'&dc='+encodeURIComponent(st.l.join(',')):'');
  r.addEventListener('click',e=>{const p=e.target.closest('[data-p]'),l=e.target.closest('[data-l]'),x=e.target.closest('[data-x]');
   if(p){st.p=p.dataset.p;draw();if(st.p==='cus')r.querySelector('#x4fb-a').focus()}
   if(l){const n=l.dataset.l;st.l=st.l.includes(n)?st.l.filter(v=>v!==n):[...st.l,n];draw()}
   if(x){const k=x.dataset.x;if(k==='c')st.c=false;else st.l=st.l.filter(v=>'l:'+v!==k);draw();live.textContent='Đã bỏ một bộ lọc';(r.querySelector('.chips button')||r.querySelector('.r4-fb-reset')).focus()}});
  r.querySelector('.r4-fb-cmp').addEventListener('change',e=>{st.c=e.target.checked;draw()});
  r.querySelectorAll('.cus input').forEach(i=>{i.value=i.id==='x4fb-a'?st.a:st.b;i.addEventListener('change',()=>{st[i.id==='x4fb-a'?'a':'b']=i.value||iso(t);if(st.a>st.b){[st.a,st.b]=[st.b,st.a];r.querySelector('#x4fb-a').value=st.a;r.querySelector('#x4fb-b').value=st.b;live.textContent='Đã đổi chỗ hai ngày cho đúng thứ tự'}draw()})});
  r.querySelector('.r4-fb-reset').addEventListener('click',()=>{st={p:'mtd',l:[],c:false,a:iso(t),b:iso(t)};draw();live.textContent='Đã đặt lại bộ lọc'});
  const sel=r.querySelector('#x4fb-v');
  r.querySelector('.r4-fb-save').addEventListener('click',()=>{const name=(st.l.length?st.l.join(', '):'Tất cả')+' · '+PR.find(p=>p[0]===st.p)[1];views.push({name,s:JSON.parse(JSON.stringify(st))});sel.insertAdjacentHTML('beforeend','<option value="'+(views.length-1)+'"></option>');sel.lastChild.textContent=name;sel.value=String(views.length-1);live.textContent='Đã lưu chế độ xem "'+name+'"'});
  sel.addEventListener('change',()=>{const v=views[+sel.value];if(v){st=JSON.parse(JSON.stringify(v.s));draw();live.textContent='Đã mở chế độ xem "'+v.name+'"'}});
  r.querySelector('.r4-fb-link').addEventListener('click',()=>{const u=url(),ok=()=>{live.textContent='Đã chép đường dẫn bộ lọc'};r.__url=u;try{navigator.clipboard.writeText(location.origin+location.pathname+u).then(ok,ok)}catch(_){ok()}});
  draw()}
},

/* 5 ── Báo cáo in A4 */
{g:'print',full:1,n:'Báo cáo in A4 · lặp tiêu đề bảng, số trang, chỉ in đúng tài liệu',d:'Xem trước trên khổ giấy A4 thu nhỏ. Bấm "In hoặc lưu PDF" thì báo cáo được dựng trong một khung riêng nên máy in chỉ in tài liệu này, không in cả trang web. Khi in: lề 14mm, tiêu đề bảng lặp lại đầu mỗi trang, không cắt đôi một dòng, chân trang có "Trang x / y", nền màu được giữ. Chọn hướng giấy dọc hoặc ngang và bật tắt cột ghi chú trước khi in.',
 b:X4R,css:`.r4-pr-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.r4-pr-st{background:#ece6e2;border-radius:12px;padding:16px;overflow:auto;max-height:460px}
.r4-paper{background:#fff;margin:auto;box-shadow:0 2px 10px rgba(0,0,0,.12);padding:28px 30px;width:595px;font-size:11px;color:#1a1210;transform-origin:top center}.r4-paper.land{width:842px}
.r4-doc h1{font-size:16px;margin:0}.r4-doc .meta{display:flex;justify-content:space-between;border-bottom:2px solid #1a1210;padding-bottom:8px;margin-bottom:10px;gap:10px}.r4-doc .meta p{margin:2px 0;color:#6b5c56}
.r4-doc table{width:100%;border-collapse:collapse}.r4-doc th,.r4-doc td{border-bottom:1px solid #e2d8d2;padding:4px 6px;text-align:left}.r4-doc th{background:#f4eeea;font-size:10px;text-transform:uppercase;letter-spacing:.03em}.r4-doc td.n{text-align:right;font-variant-numeric:tabular-nums}
.r4-doc .ng{color:#b3261e;font-weight:700}.r4-doc .sig{display:flex;justify-content:space-around;margin-top:18px;text-align:center}.r4-doc .sig p{margin:0 0 40px;font-weight:700}`,
 html:`<div class="px-s" data-js="x4_print"><div class="r4-pr-bar"><div class="r4-seg" role="group" aria-label="Hướng giấy"><button type="button" data-o="p" aria-pressed="true">Dọc</button><button type="button" data-o="l" aria-pressed="false">Ngang</button></div><label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" class="r4-pr-note" checked style="accent-color:#1a1210;width:17px;height:17px;margin:0">Cột ghi chú</label><span class="px-m r4-pr-pg" style="font-size:13px"></span><button type="button" class="px-b r4-pr-go" style="margin-left:auto">In hoặc lưu PDF</button></div>
<div class="r4-pr-st" tabindex="0" role="region" aria-label="Xem trước bản in"><div class="r4-paper"><div class="r4-doc"></div></div></div><p class="r4-sr" role="status"></p></div>`,
 js(r){
  const doc=r.querySelector('.r4-doc'),paper=r.querySelector('.r4-paper'),live=r.querySelector('[role=status]');let land=false,note=true;
  let s=3;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const L=['SMT 1','SMT 2','SMT 3'],P=['PCB-A12','PCB-B07','PCB-C33','PCB-D19'];
  const rows=[...Array(46)].map((_,i)=>{const q=Math.round(800+rnd()*1600),ng=Math.round(q*rnd()*.02);return {d:(1+Math.floor(i/3))+'/12',ca:['Sáng','Chiều','Đêm'][i%3],l:L[i%3],p:P[Math.floor(rnd()*4)],q,ng,nt:ng/q>.015?'Kiểm lại máy gắp':''}});
  const vnf=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  const html=()=>{const tq=rows.reduce((a,x)=>a+x.q,0),tn=rows.reduce((a,x)=>a+x.ng,0);
   return '<div class="meta"><div><h1>Báo cáo sản xuất theo ca</h1><p>Nhà máy Bắc Ninh · 1/12 – 16/12</p></div><div style="text-align:right"><p>Mã: BC-SX-2612</p><p>Lập ngày '+new Date().toLocaleDateString('vi-VN')+'</p></div></div>'+
    '<table><thead><tr><th>Ngày</th><th>Ca</th><th>Dây chuyền</th><th>Mã hàng</th><th style="text-align:right">Sản lượng</th><th style="text-align:right">Lỗi</th><th style="text-align:right">Tỷ lệ</th>'+(note?'<th>Ghi chú</th>':'')+'</tr></thead><tbody>'+
    rows.map(x=>{const p=x.ng/x.q*100;return '<tr><td>'+x.d+'</td><td>'+x.ca+'</td><td>'+x.l+'</td><td>'+x.p+'</td><td class="n">'+vnf(x.q)+'</td><td class="n">'+x.ng+'</td><td class="n'+(p>1.5?' ng':'')+'">'+p.toFixed(2).replace('.',',')+'%'+(p>1.5?' ▲':'')+'</td>'+(note?'<td>'+x.nt+'</td>':'')+'</tr>'}).join('')+
    '</tbody><tfoot><tr><th colspan="4">Tổng</th><th class="n" style="text-align:right">'+vnf(tq)+'</th><th style="text-align:right">'+tn+'</th><th style="text-align:right">'+(tn/tq*100).toFixed(2).replace('.',',')+'%</th>'+(note?'<th></th>':'')+'</tr></tfoot></table>'+
    '<div class="sig"><div><p>Người lập</p>Trưởng ca</div><div><p>Duyệt</p>Quản đốc</div></div>'};
  const fit=()=>{const st=r.querySelector('.r4-pr-st'),w=(st.clientWidth||600)-32,pw=land?842:595;paper.style.transform=w<pw?'scale('+(w/pw).toFixed(3)+')':'';paper.style.marginBottom=w<pw?(-(1-w/pw)*(paper.offsetHeight||0))+'px':''};
  const draw=()=>{doc.innerHTML=html();paper.classList.toggle('land',land);const per=land?18:30;r.querySelector('.r4-pr-pg').textContent='Khoảng '+Math.ceil((rows.length+6)/per)+' trang A4 '+(land?'ngang':'dọc');fit()};
  const PRINT=`@page{size:A4 ORI;margin:14mm 12mm 16mm;@bottom-right{content:"Trang " counter(page) " / " counter(pages);font:9pt sans-serif;color:#6b5c56}@bottom-left{content:"BC-SX-2612 · Dot Motion Lab";font:9pt sans-serif;color:#6b5c56}}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:10pt/1.4 system-ui,sans-serif;color:#1a1210}thead{display:table-header-group}tfoot{display:table-row-group}tr,.sig{break-inside:avoid}h1{break-after:avoid}`;
  r.querySelector('.r4-pr-go').addEventListener('click',()=>{const css=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n').match(/\.r4-doc[^{}]*\{[^}]*\}/g)||[];
   const f=document.createElement('iframe');f.title='Bản in';f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.append(f);
   const d=f.contentDocument;d.open();d.write('<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Báo cáo sản xuất theo ca</title><style>'+PRINT.replace('ORI',land?'landscape':'portrait')+css.join('')+'</style></head><body><div class="r4-doc">'+html()+'</div></body></html>');d.close();
   r.__printDoc=d.documentElement.outerHTML;live.textContent='Đang mở hộp thoại in. Chọn "Lưu dưới dạng PDF" nếu muốn có tệp PDF.';
   setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(_){}setTimeout(()=>f.remove(),1500)},50)});
  r.querySelector('.r4-seg').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;land=b.dataset.o==='l';r.querySelectorAll('[data-o]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw()});
  r.querySelector('.r4-pr-note').addEventListener('change',e=>{note=e.target.checked;draw()});
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(r.querySelector('.r4-pr-st'));draw()}
},

/* 6 ── Hoá đơn GTGT */
{g:'print',full:1,n:'Hoá đơn GTGT · thuế suất từng dòng, số tiền bằng chữ',d:'Bố cục hoá đơn giá trị gia tăng: bên bán, bên mua, bảng hàng hoá có thuế suất riêng từng dòng (8% hoặc 10%), cộng tiền theo từng mức thuế, tổng thanh toán và dòng "Số tiền viết bằng chữ" tự sinh đúng cách đọc tiếng Việt (mốt, lăm, linh, không trăm). Sửa số lượng là mọi con số tính lại. Ô thử bên dưới để đọc bất kỳ số nào. In ra khổ A4 giống mẫu báo cáo. Đây là bố cục minh hoạ, không phải hoá đơn điện tử có mã của cơ quan thuế.',
 b:X4R,css:`.r4-iv-doc{border:1.5px solid #e2d8d2;border-radius:12px;padding:18px;font-size:13px;background:#fff}.r4-iv-doc h1{text-align:center;font-size:18px;margin:0;letter-spacing:.02em}.r4-iv-doc .sub{text-align:center;margin:2px 0 12px;color:#6b5c56;font-size:12px}
.r4-iv-doc .pt{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}.r4-iv-doc .pt p{margin:2px 0}.r4-iv-doc .pt b{display:block;font-size:12px;color:#6b5c56;margin-bottom:2px;text-transform:uppercase;letter-spacing:.03em}
.r4-iv-doc table{width:100%;border-collapse:collapse;font-size:12.5px}.r4-iv-doc th,.r4-iv-doc td{border:1px solid #e2d8d2;padding:5px 6px}.r4-iv-doc th{background:#f4eeea;font-size:11.5px}.r4-iv-doc td.n{text-align:right;font-variant-numeric:tabular-nums}
.r4-iv-doc input{width:56px;text-align:right;border:1px solid #e2d8d2;border-radius:6px;padding:3px 4px;font:inherit}.r4-iv-doc .sum td{font-weight:700}.r4-iv-doc .wd{margin:10px 0 0;padding:8px 10px;background:#faf6f3;border-radius:8px}.r4-iv-doc .wd i{font-style:italic}
@container (max-width:520px){.r4-iv-doc .pt{grid-template-columns:1fr}}.r4-iv-try{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:12px}.r4-iv-try output{font-style:italic;font-size:13.5px;flex-basis:100%}`,
 html:`<div class="px-s r4-iv" data-js="x4_invoice"><div class="r4-hd"><h4>Hoá đơn giá trị gia tăng</h4><button type="button" class="px-b r4-iv-go">In hoặc lưu PDF</button></div><div class="r4-iv-doc"></div>
<div class="r4-iv-try"><label for="x4iv-n" style="font-weight:700;font-size:13px">Thử đọc số</label><input class="px-in" id="x4iv-n" inputmode="numeric" value="1005021" style="width:160px"><output for="x4iv-n" aria-live="polite"></output></div><p class="r4-sr" role="status"></p></div>`,
 js(r){
  const U=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'],G=['','nghìn','triệu','tỷ','nghìn tỷ','triệu tỷ'];
  const three=(n,full)=>{const h=Math.floor(n/100),t=Math.floor(n%100/10),o=n%10,w=[];if(h||full)w.push(U[h],'trăm');
   if(t===0){if(o&&(h||full))w.push('linh')}else if(t===1)w.push('mười');else w.push(U[t],'mươi');
   if(o){if(o===1&&t>1)w.push('mốt');else if(o===5&&t>0)w.push('lăm');else if(o===4&&t>1)w.push('tư');else w.push(U[o])}return w.join(' ')};
  const words=n=>{n=Math.floor(Math.abs(n));if(!n)return 'Không đồng';const g=[];while(n>0){g.push(n%1000);n=Math.floor(n/1000)}const out=[];
   for(let i=g.length-1;i>=0;i--){if(!g[i])continue;out.push(three(g[i],i<g.length-1)+(G[i]?' '+G[i]:''))}const s=out.join(' ').replace(/\s+/g,' ').trim();return s[0].toUpperCase()+s.slice(1)+' đồng'};
  r.__words=words;
  const IT=[{n:'Bo mạch điều khiển PCB-A12',u:'Cái',q:120,p:185000,v:8},{n:'Dịch vụ lắp ráp SMT theo lô',u:'Lô',q:2,p:4500000,v:10},{n:'Kem hàn không chì 500g',u:'Hộp',q:15,p:1260000,v:8},{n:'Phí vận chuyển',u:'Chuyến',q:1,p:350000,v:10}];
  const vnf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),doc=r.querySelector('.r4-iv-doc'),live=r.querySelector('[role=status]');
  const body=(print)=>{const by={};IT.forEach(x=>{const a=x.q*x.p;by[x.v]=by[x.v]||{a:0,t:0};by[x.v].a+=a;by[x.v].t+=Math.round(a*x.v/100)});const sub=Object.values(by).reduce((s,x)=>s+x.a,0),tax=Object.values(by).reduce((s,x)=>s+x.t,0),tot=sub+tax;
   return '<h1>HOÁ ĐƠN GIÁ TRỊ GIA TĂNG</h1><p class="sub">Bản minh hoạ · Ngày '+new Date().getDate()+' tháng '+(new Date().getMonth()+1)+' năm '+new Date().getFullYear()+' · Ký hiệu 1C26TDM · Số 0000128</p>'+
    '<div class="pt"><div><b>Đơn vị bán</b><p><strong>Công ty TNHH Dot Motion Lab</strong></p><p>Mã số thuế: 0109 999 999</p><p>KCN Quế Võ, Bắc Ninh</p></div><div><b>Người mua</b><p><strong>Công ty CP Điện tử Mẫu</strong></p><p>Mã số thuế: 0312 345 678</p><p>Hình thức thanh toán: Chuyển khoản</p></div></div>'+
    '<table><thead><tr><th>STT</th><th>Tên hàng hoá, dịch vụ</th><th>ĐVT</th><th>Số lượng</th><th>Đơn giá</th><th>Thuế suất</th><th>Thành tiền</th></tr></thead><tbody>'+
    IT.map((x,i)=>'<tr><td class="n">'+(i+1)+'</td><td>'+x.n+'</td><td>'+x.u+'</td><td class="n">'+(print?vnf(x.q):'<input type="number" min="0" max="99999" value="'+x.q+'" data-i="'+i+'" aria-label="Số lượng '+x.n+'">')+'</td><td class="n">'+vnf(x.p)+'</td><td class="n">'+x.v+'%</td><td class="n">'+vnf(x.q*x.p)+'</td></tr>').join('')+'</tbody><tbody class="sum">'+
    Object.keys(by).sort((a,b)=>a-b).map(v=>'<tr><td colspan="6">Cộng tiền hàng chịu thuế '+v+'% · Tiền thuế GTGT '+v+'%: '+vnf(by[v].t)+'</td><td class="n">'+vnf(by[v].a)+'</td></tr>').join('')+
    '<tr><td colspan="6">Tổng tiền thuế GTGT</td><td class="n">'+vnf(tax)+'</td></tr><tr><td colspan="6">Tổng tiền thanh toán</td><td class="n">'+vnf(tot)+'</td></tr></tbody></table><p class="wd">Số tiền viết bằng chữ: <i>'+words(tot)+'.</i></p>'};
  const draw=()=>{doc.innerHTML=body(false)};
  doc.addEventListener('change',e=>{const i=e.target.closest('[data-i]');if(!i)return;IT[+i.dataset.i].q=Math.max(0,Math.min(99999,parseInt(i.value,10)||0));draw();doc.querySelector('[data-i="'+i.dataset.i+'"]').focus();live.textContent='Tổng mới: '+doc.querySelector('.wd i').textContent});
  const ti=r.querySelector('#x4iv-n'),to=r.querySelector('output');const tr=()=>{const d=ti.value.replace(/\D/g,'').slice(0,18);to.textContent=d?words(+d):''};ti.addEventListener('input',tr);
  r.querySelector('.r4-iv-go').addEventListener('click',()=>{const css=([...document.querySelectorAll('style')].map(s=>s.textContent).join('\n').match(/\.r4-iv-doc[^{}]*\{[^}]*\}/g)||[]).join('');
   const f=document.createElement('iframe');f.title='Bản in';f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.append(f);const d=f.contentDocument;
   d.open();d.write('<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Hoá đơn 0000128</title><style>@page{size:A4;margin:14mm}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:10.5pt/1.45 system-ui,sans-serif}tr{break-inside:avoid}'+css+'.r4-iv-doc{border:0;padding:0}</style></head><body><div class="r4-iv-doc">'+body(true)+'</div></body></html>');d.close();
   r.__printDoc=d.documentElement.outerHTML;live.textContent='Đang mở hộp thoại in.';setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(_){}setTimeout(()=>f.remove(),1500)},50)});
  draw();tr()}
}
);
