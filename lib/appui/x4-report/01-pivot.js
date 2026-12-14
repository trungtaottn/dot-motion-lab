/* 1 ── Bảng pivot */
(window.APPX3=window.APPX3||[]).push({g:'reporting',full:1,n:'Bảng pivot · nhóm theo nhà máy, sắp xếp, xuất CSV',d:'Hàng là nhà máy và dây chuyền, cột là tháng. Bấm tên nhà máy để gập, mở nhóm; bấm tiêu đề cột để sắp xếp (đọc được trạng thái sắp xếp). Màu nền đậm nhạt theo giá trị nhưng số luôn hiện, không chỉ dựa vào màu. Đổi sang "Tỷ lệ lỗi" thì dòng tổng được tính đúng từ tổng lỗi chia tổng sản lượng, không lấy trung bình các tỷ lệ. Nút xuất CSV có BOM để Excel mở tiếng Việt không lỗi font.',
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
});
