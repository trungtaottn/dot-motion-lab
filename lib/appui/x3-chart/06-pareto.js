/* 6 ── Pareto lỗi: cột giảm dần + đường cộng dồn + mốc 80% */
(window.APPX3=window.APPX3||[]).push({g:'dataviz',full:1,n:'Pareto lỗi sản xuất · cột + cộng dồn',d:'Cột lỗi xếp giảm dần ("Khác" luôn cuối), đường % cộng dồn ở trục phải, vạch 80%. Các lỗi tạo nên 80% được tô đậm và ghi tên ở câu tóm tắt để biết xử lý gì trước. Đổi ca thì cột trượt về thứ tự mới. Tab vào biểu đồ rồi dùng ← →.',
 b:X3CH,css:`.pr rect.b{transition:fill .25s}.pr rect.b.hit{stroke:var(--dark);stroke-width:2}.pr .cum{fill:none;stroke:#C81E16;stroke-width:2.5;stroke-linejoin:round}.pr .cd{fill:#fff;stroke:#C81E16;stroke-width:2}.pr .r80{stroke:#C81E16;stroke-dasharray:5 4;opacity:.7}`,
 html:`<div class="px-s ch pr" data-js="x3_pareto"><div class="ch-h"><div><h4 id="x3p-t">Lỗi sau hàn, chuyền SMT 1</h4><p>Số bo mạch lỗi trong ca, xếp giảm dần</p></div><div class="ch-seg" role="radiogroup" aria-label="Chọn ca"><button type="button" role="radio" aria-checked="true">Ca 1</button><button type="button" role="radio" aria-checked="false" tabindex="-1">Ca 2</button></div></div><div class="ch-st"><svg class="ch-sv" viewBox="0 0 640 290" tabindex="0" role="group" aria-roledescription="biểu đồ Pareto" aria-labelledby="x3p-t" aria-describedby="x3p-sum"><g class="ax"></g><g class="bars"></g><g class="ln"></g></svg><div class="ch-tip" aria-hidden="true"></div></div><p class="ch-sr" aria-live="polite"></p><p class="ch-sum" id="x3p-sum"></p><details><summary>Xem bảng số liệu</summary><table></table></details></div>`,
 js(r){
  const SH=[{'Hàn thiếu thiếc':46,'Lệch linh kiện':31,'Cầu hàn':22,'Thiếu linh kiện':9,'Ngược cực':6,'Xước vỏ':4,'Khác':3},{'Lệch linh kiện':38,'Cầu hàn':27,'Hàn thiếu thiếc':18,'Bụi bẩn':12,'Thiếu linh kiện':7,'Ngược cực':5,'Khác':4}];
  const W=640,H=290,L=44,R=46,T=14,B=46,ph=H-T-B,sv=r.querySelector('.ch-sv'),ax=sv.querySelector('.ax'),bars=sv.querySelector('.bars'),ln=sv.querySelector('.ln'),tip=r.querySelector('.ch-tip'),live=r.querySelector('[aria-live]');
  const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),f=v=>v.toLocaleString('vi-VN',{maximumFractionDigits:1});
  const ALL=[...new Set(SH.flatMap(o=>Object.keys(o)))],BR={};
  ALL.forEach(k=>{const e=document.createElementNS('http://www.w3.org/2000/svg','rect');e.setAttribute('class','b');e.dataset.k=k;e.g={x:W/2,y:H-B,w:0,h:0};bars.append(e);BR[k]=e});
  let rows=[],top=1,raf=0,cur=-1,sh=0;
  const put=(e,g)=>{e.g=g;e.setAttribute('x',g.x.toFixed(1));e.setAttribute('y',g.y.toFixed(1));e.setAttribute('width',Math.max(0,g.w).toFixed(1));e.setAttribute('height',Math.max(0,g.h).toFixed(1));e.setAttribute('rx',2)};
  function build(){const o=SH[sh],tot=Object.values(o).reduce((a,b)=>a+b,0);
   rows=Object.entries(o).filter(([k])=>k!=='Khác').sort((a,b)=>b[1]-a[1]).concat(o['Khác']?[['Khác',o['Khác']]]:[]);
   let c=0;rows=rows.map(([k,v])=>{c+=v;return {k,v,p:v/tot*100,cum:c/tot*100}});
   const vital=rows.findIndex(x=>x.cum>=80);rows.forEach((x,i)=>x.vital=i<=vital);
   top=Math.ceil(rows[0].v*1.08/20)*20;const band=(W-L-R)/rows.length,bw=band*.62;
   let g='';for(let k=0;k<=4;k++){const y=H-B-k/4*ph;g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y+'" y2="'+y+'" stroke="#eee3dd"/><text x="'+(L-8)+'" y="'+(y+4)+'" text-anchor="end">'+f(top*k/4)+'</text><text x="'+(W-R+8)+'" y="'+(y+4)+'">'+k*25+'%</text>'}
   rows.forEach((x,i)=>{const cx=L+i*band+band/2,words=x.k.split(' '),half=Math.ceil(words.length/2);g+='<text x="'+cx+'" y="'+(H-B+16)+'" text-anchor="middle">'+words.slice(0,half).join(' ')+'</text><text x="'+cx+'" y="'+(H-B+30)+'" text-anchor="middle">'+words.slice(half).join(' ')+'</text>'});
   const y80=H-B-.8*ph;g+='<line class="r80" x1="'+L+'" x2="'+(W-R)+'" y1="'+y80+'" y2="'+y80+'"/><text x="'+(W-R-4)+'" y="'+(y80-6)+'" text-anchor="end" style="fill:#a3271e;font-weight:700">80%</text>';ax.innerHTML=g;
   const to={};ALL.forEach(k=>{const i=rows.findIndex(x=>x.k===k);if(i<0){const e=BR[k];to[k]={x:e.g.x+e.g.w/2,y:H-B,w:0,h:0};return}const x=rows[i];to[k]={x:L+i*band+(band-bw)/2,w:bw,h:x.v/top*ph,y:H-B-x.v/top*ph};BR[k].setAttribute('fill',x.vital?'#1a1210':'#b9aaa3')});
   const pts=rows.map((x,i)=>(L+i*band+band/2).toFixed(1)+','+(H-B-x.cum/100*ph).toFixed(1));
   ln.innerHTML='<polyline class="cum" points="'+pts.join(' ')+'"/>'+pts.map(p=>{const [x,y]=p.split(',');return '<circle class="cd" cx="'+x+'" cy="'+y+'" r="4"/>'}).join('');
   const from={};ALL.forEach(k=>from[k]=Object.assign({},BR[k].g));cancelAnimationFrame(raf);
   if(RM)ALL.forEach(k=>put(BR[k],to[k]));else{const t0=performance.now(),D=450;const s=now=>{const t=Math.min(1,(now-t0)/D),q=1-Math.pow(1-t,3);ALL.forEach(k=>{const a=from[k],b=to[k];put(BR[k],{x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q,w:a.w+(b.w-a.w)*q,h:a.h+(b.h-a.h)*q})});if(t<1)raf=requestAnimationFrame(s)};raf=requestAnimationFrame(s)}
   const v=rows.filter(x=>x.vital);
   r.querySelector('.ch-sum').textContent=v.length+' loại lỗi đầu ('+v.map(x=>x.k.toLowerCase()).join(', ')+') chiếm '+f(Math.round(v[v.length-1].cum))+'% số lỗi của ca. Xử lý các lỗi này trước.';
   r.querySelector('table').innerHTML='<caption>Lỗi sau hàn, '+(sh?'ca 2':'ca 1')+'</caption><thead><tr><th scope="col">Loại lỗi</th><th scope="col" class="n">Số lỗi</th><th scope="col" class="n">Tỉ lệ</th><th scope="col" class="n">Cộng dồn</th></tr></thead><tbody>'+rows.map(x=>'<tr><th scope="row">'+x.k+'</th><td class="n">'+x.v+'</td><td class="n">'+f(Math.round(x.p*10)/10)+'%</td><td class="n">'+f(Math.round(x.cum*10)/10)+'%</td></tr>').join('')+'</tbody>';
   if(cur>=rows.length)cur=rows.length-1;if(cur>=0)show(cur,0)}
  function show(i,say){cur=i;const x=rows[i],band=(W-L-R)/rows.length,cx=L+i*band+band/2;ALL.forEach(k=>BR[k].classList.toggle('hit',k===x.k));
   tip.innerHTML=x.k+'<br><b>'+x.v+'</b> lỗi · '+f(Math.round(x.p))+'%<br>Cộng dồn '+f(Math.round(x.cum))+'%';tip.style.left=cx/W*100+'%';tip.style.top=(H-B-Math.max(x.v/top,x.cum/100)*ph)/H*100+'%';tip.classList.add('on');
   if(say)live.textContent=x.k+': '+x.v+' lỗi, '+f(Math.round(x.p))+' phần trăm, cộng dồn '+f(Math.round(x.cum))+' phần trăm.'}
  function hide(){cur=-1;ALL.forEach(k=>BR[k].classList.remove('hit'));tip.classList.remove('on')}
  const at=e=>{const b=sv.getBoundingClientRect();if(!b.width)return -1;const x=(e.clientX-b.left)/b.width*W,i=Math.floor((x-L)/((W-L-R)/rows.length));return i>=0&&i<rows.length?i:-1};
  sv.addEventListener('pointermove',e=>{const i=at(e);if(i<0)hide();else if(i!==cur)show(i,0)});sv.addEventListener('pointerdown',e=>{const i=at(e);if(i>=0)show(i,0)});
  sv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hide()});sv.addEventListener('blur',hide);
  sv.addEventListener('keydown',e=>{let i=cur;const n=rows.length;if(e.key==='ArrowRight')i=cur<0?0:Math.min(n-1,cur+1);else if(e.key==='ArrowLeft')i=cur<0?0:Math.max(0,cur-1);else if(e.key==='Home')i=0;else if(e.key==='End')i=n-1;else if(e.key==='Escape'){hide();return}else return;e.preventDefault();show(i,1)});
  const btn=[...r.querySelectorAll('.ch-seg button')];
  const pick=i=>{sh=i;btn.forEach((b,j)=>{b.setAttribute('aria-checked',String(j===i));b.tabIndex=j===i?0:-1});r.querySelector('h4').textContent='Lỗi sau hàn, chuyền SMT 1 · '+btn[i].textContent;build()};
  btn.forEach((b,i)=>{b.addEventListener('click',()=>pick(i));b.addEventListener('keydown',e=>{if(!/Arrow/.test(e.key))return;e.preventDefault();const n=1-i;btn[n].focus();pick(n)})});
  build()}
});
