/* 3 ── Đi sâu từng cấp */
(window.APPX3=window.APPX3||[]).push({g:'reporting',n:'Biểu đồ đi sâu · nhà máy → dây chuyền → máy',d:'Thanh ngang OEE, bấm một thanh để đi xuống cấp dưới. Đường dẫn ở trên cho biết đang ở đâu và bấm để quay lên. Đi xuống thì focus về tiêu đề mới; quay lên thì focus trở lại đúng thanh vừa bấm, không phải tìm lại từ đầu. Cấp cuối không còn bấm được và ghi rõ là cấp máy.',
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
});
