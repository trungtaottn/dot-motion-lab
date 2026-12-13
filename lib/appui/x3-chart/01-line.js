/* 1 ── Đường + vùng, dò điểm bằng chuột hoặc phím */
(window.APPX3=window.APPX3||[]).push({g:'dataviz',full:1,n:'Biểu đồ đường + vùng · dò điểm',d:'Hai dãy phân biệt bằng nét liền và nét đứt chứ không chỉ bằng màu. Rê chuột hoặc chạm để dò, hoặc Tab vào biểu đồ rồi dùng ← → Home End. Bấm chú thích để ẩn một dãy, trục tự co. Có câu tóm tắt và bảng số liệu.',
 b:X3CH,css:`.cl-x{stroke:var(--dark);stroke-width:1;opacity:0}.cl.on .cl-x{opacity:.35}.cl-p{opacity:0}.cl.on .cl-p.hit{opacity:1}`,
 html:`<div class="px-s ch cl" data-js="x3_line"><div class="ch-h"><div><h4 id="x3l-t">Doanh thu theo tháng</h4><p>Đơn vị: triệu đồng</p></div><div class="ch-lg" role="group" aria-label="Ẩn hoặc hiện dãy số liệu"></div></div><div class="ch-st"><svg class="ch-sv" viewBox="0 0 640 260" tabindex="0" role="group" aria-roledescription="biểu đồ đường" aria-labelledby="x3l-t" aria-describedby="x3l-sum"></svg><div class="ch-tip" aria-hidden="true"></div></div><p class="ch-sr" aria-live="polite"></p><p class="ch-sum" id="x3l-sum">Năm 2026 cao hơn cùng kỳ ở cả 12 tháng, cao nhất tháng 12 với 318 triệu đồng.</p><details><summary>Xem bảng số liệu</summary><table></table></details></div>`,
 js(r){
  const M=['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'];
  const S=[{n:'Năm 2026',c:'#b5452c',d:[182,176,205,198,224,241,236,258,249,272,291,318],on:1},
           {n:'Năm 2025',c:'#2f6f8f',dash:'6 5',d:[160,151,170,178,183,190,201,196,214,219,233,262],on:1}];
  const W=640,H=260,L=52,R=14,T=14,B=30,n=M.length;
  const sv=r.querySelector('.ch-sv'),tip=r.querySelector('.ch-tip'),live=r.querySelector('[aria-live]'),lg=r.querySelector('.ch-lg'),tb=r.querySelector('table');
  const f=v=>v.toLocaleString('vi-VN',{maximumFractionDigits:1});
  const X=i=>L+i*(W-L-R)/(n-1);
  const nice=m=>{const s0=m/4,p=10**Math.floor(Math.log10(s0)),q=s0/p,st=(q<=1?1:q<=2?2:q<=2.5?2.5:q<=5?5:10)*p;return {top:Math.ceil(m/st)*st,st}};
  let Y=v=>v,cur=-1;
  const sw=s=>'<svg width="18" height="10" aria-hidden="true"><line x1="1" y1="5" x2="17" y2="5" stroke="'+s.c+'" stroke-width="2.5"'+(s.dash?' stroke-dasharray="4 3"':'')+'/></svg>';
  lg.innerHTML=S.map((s,i)=>'<button type="button" aria-pressed="true" data-i="'+i+'">'+sw(s)+s.n+'</button>').join('');
  tb.innerHTML='<caption>Doanh thu theo tháng, triệu đồng</caption><thead><tr><th scope="col">Tháng</th>'+S.map(s=>'<th scope="col" class="n">'+s.n+'</th>').join('')+'</tr></thead><tbody>'+M.map((m,i)=>'<tr><th scope="row">'+m.replace('T','Tháng ')+'</th>'+S.map(s=>'<td class="n">'+f(s.d[i])+'</td>').join('')+'</tr>').join('')+'</tbody>';
  function draw(){
   const on=S.filter(s=>s.on),A=nice(Math.max(1,...on.flatMap(s=>s.d))*1.05),top=A.top,nk=Math.round(top/A.st);
   Y=v=>H-B-v/top*(H-T-B);
   let g='';
   for(let k=0;k<=nk;k++){const v=A.st*k,y=Y(v);g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y+'" y2="'+y+'" stroke="#eee3dd"/><text x="'+(L-8)+'" y="'+(y+4)+'" text-anchor="end">'+f(v)+'</text>'}
   M.forEach((m,i)=>{g+='<text x="'+X(i)+'" y="'+(H-8)+'" text-anchor="middle">'+m+'</text>'});
   S.forEach((s,si)=>{if(!s.on)return;const p=s.d.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1));
    if(si===0)g+='<path d="M'+X(0)+','+Y(0)+' L'+p.join(' L')+' L'+X(n-1)+','+Y(0)+'Z" fill="'+s.c+'" opacity=".12"/>';
    g+='<polyline points="'+p.join(' ')+'" fill="none" stroke="'+s.c+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"'+(s.dash?' stroke-dasharray="'+s.dash+'"':'')+'/>';
    s.d.forEach((v,i)=>{g+='<circle class="cl-p" data-i="'+i+'" cx="'+X(i)+'" cy="'+Y(v)+'" r="4.5" fill="#fff" stroke="'+s.c+'" stroke-width="2.5"/>'})});
   g+='<line class="cl-x" x1="0" x2="0" y1="'+T+'" y2="'+(H-B)+'"/>';
   sv.innerHTML=g;if(cur>=0)show(cur,0)}
  function show(i,say){
   cur=i;r.classList.add('on');const x=X(i),xl=sv.querySelector('.cl-x');xl.setAttribute('x1',x);xl.setAttribute('x2',x);
   sv.querySelectorAll('.cl-p').forEach(c=>c.classList.toggle('hit',+c.dataset.i===i));
   const on=S.filter(s=>s.on),yTop=Math.min(...on.map(s=>Y(s.d[i])));
   let d='';if(S[0].on&&S[1].on){const p=(S[0].d[i]/S[1].d[i]-1)*100;d=(p>=0?'tăng ':'giảm ')+f(Math.abs(p))+'% so với cùng kỳ'}
   tip.innerHTML='<span>'+M[i].replace('T','Tháng ')+'</span>'+on.map(s=>'<br>'+s.n+': <b>'+f(s.d[i])+'</b> triệu')+(d?'<br>'+d:'');
   tip.style.left=x/W*100+'%';tip.style.top=yTop/H*100+'%';tip.classList.add('on');
   if(say)live.textContent=M[i].replace('T','Tháng ')+'. '+on.map(s=>s.n+' '+f(s.d[i])+' triệu đồng').join(', ')+(d?', '+d:'')+'.'}
  function hide(){cur=-1;r.classList.remove('on');tip.classList.remove('on')}
  const at=e=>{const b=sv.getBoundingClientRect();if(!b.width)return -1;const x=(e.clientX-b.left)/b.width*W;return Math.max(0,Math.min(n-1,Math.round((x-L)/((W-L-R)/(n-1)))))};
  sv.addEventListener('pointermove',e=>{const i=at(e);if(i>=0&&i!==cur)show(i,0)});
  sv.addEventListener('pointerdown',e=>{const i=at(e);if(i>=0)show(i,0)});
  sv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hide()});
  sv.addEventListener('blur',hide);
  sv.addEventListener('keydown',e=>{let i=cur;
   if(e.key==='ArrowRight')i=cur<0?0:Math.min(n-1,cur+1);else if(e.key==='ArrowLeft')i=cur<0?0:Math.max(0,cur-1);
   else if(e.key==='Home')i=0;else if(e.key==='End')i=n-1;else if(e.key==='Escape'){hide();return}else return;
   e.preventDefault();show(i,1)});
  lg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=S[b.dataset.i];
   if(s.on&&S.filter(x=>x.on).length===1){live.textContent='Cần giữ ít nhất một dãy';return}
   s.on=!s.on;b.setAttribute('aria-pressed',String(!!s.on));draw()});
  draw()}
});
