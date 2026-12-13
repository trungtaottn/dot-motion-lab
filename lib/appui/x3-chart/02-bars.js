/* 2 ── Cột chồng / cạnh nhau / tỉ lệ, cột trượt giữa ba kiểu */
(window.APPX3=window.APPX3||[]).push({g:'dataviz',full:1,n:'Biểu đồ cột chồng · đổi kiểu',d:'Một bộ số, ba cách xem: chồng (xem tổng), cạnh nhau (so từng kênh), tỉ lệ % (xem cơ cấu). Cột trượt sang vị trí mới thay vì vẽ lại. Ba kênh khác nhau cả màu lẫn hoa văn nên in đen trắng vẫn đọc được. Tab vào biểu đồ rồi dùng ← → (quý) và ↑ ↓ (kênh).',
 b:X3CH,css:`.cb3 rect.b{transition:opacity .15s}.cb3 rect.b.dim{opacity:.35}.cb3 rect.b.hit{stroke:var(--dark);stroke-width:2}`,
 html:`<div class="px-s ch cb3" data-js="x3_bars"><div class="ch-h"><div><h4 id="x3b-t">Doanh thu theo kênh bán</h4><p>Đơn vị: triệu đồng</p></div><div class="ch-seg" role="radiogroup" aria-label="Kiểu biểu đồ"><button type="button" role="radio" aria-checked="true" data-m="stack">Chồng</button><button type="button" role="radio" aria-checked="false" data-m="group" tabindex="-1">Cạnh nhau</button><button type="button" role="radio" aria-checked="false" data-m="pct" tabindex="-1">Tỉ lệ %</button></div></div><ul class="ch-lg" aria-label="Chú thích"></ul><div class="ch-st" style="margin-top:8px"><svg class="ch-sv" viewBox="0 0 640 280" tabindex="0" role="group" aria-roledescription="biểu đồ cột" aria-labelledby="x3b-t" aria-describedby="x3b-sum"><defs></defs><g class="ax"></g><g class="bars"></g></svg><div class="ch-tip" aria-hidden="true"></div></div><p class="ch-sr" aria-live="polite"></p><p class="ch-sum" id="x3b-sum">Online tăng mạnh nhất, từ 180 lên 388 triệu, và chiếm 36% doanh thu quý 4.</p><details><summary>Xem bảng số liệu</summary><table></table></details></div>`,
 js(r){
  const Q=['Quý 1','Quý 2','Quý 3','Quý 4'];
  const S=[{n:'Tại quầy',c:'#b5452c',d:[420,465,438,512]},{n:'Online',c:'#2f6f8f',p:'h',d:[180,236,301,388]},{n:'Đại lý',c:'#8a6512',p:'o',d:[150,142,170,165]}];
  const W=640,H=280,L=56,R=12,T=14,B=30,band=(W-L-R)/Q.length,uid='x3b'+Math.random().toString(36).slice(2,8);
  const sv=r.querySelector('.ch-sv'),ax=sv.querySelector('.ax'),bars=sv.querySelector('.bars'),tip=r.querySelector('.ch-tip'),live=r.querySelector('[aria-live]');
  const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const f=v=>v.toLocaleString('vi-VN',{maximumFractionDigits:1}),tot=Q.map((_,q)=>S.reduce((a,s)=>a+s.d[q],0));
  const fill=s=>s.p?'url(#'+uid+s.p+')':s.c;
  sv.querySelector('defs').innerHTML=
   '<pattern id="'+uid+'h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="'+S[1].c+'"/><rect width="2.5" height="7" fill="#fff" opacity=".5"/></pattern>'+
   '<pattern id="'+uid+'o" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="'+S[2].c+'"/><circle cx="3.5" cy="3.5" r="1.4" fill="#fff" opacity=".6"/></pattern>';
  r.querySelector('.ch-lg').innerHTML=S.map(s=>'<li><svg width="14" height="14" aria-hidden="true"><rect width="14" height="14" rx="3" fill="'+fill(s)+'"/></svg>'+s.n+'</li>').join('');
  r.querySelector('table').innerHTML='<caption>Doanh thu theo kênh, triệu đồng</caption><thead><tr><th scope="col">Quý</th>'+S.map(s=>'<th scope="col" class="n">'+s.n+'</th>').join('')+'<th scope="col" class="n">Tổng</th></tr></thead><tbody>'+Q.map((q,i)=>'<tr><th scope="row">'+q+'</th>'+S.map(s=>'<td class="n">'+f(s.d[i])+'</td>').join('')+'<td class="n">'+f(tot[i])+'</td></tr>').join('')+'</tbody>';
  const R2=[];S.forEach((s,si)=>Q.forEach((_,q)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','rect');e.setAttribute('class','b');e.setAttribute('fill',fill(s));e.dataset.s=si;e.dataset.q=q;e.g={x:L+q*band+band/2,y:H-B,w:0,h:0};bars.append(e);R2.push(e)}));
  let mode='stack',top=1,raf=0,cs=-1,cq=-1;
  const nice=m=>{const s0=m/4,p=10**Math.floor(Math.log10(s0)),q=s0/p,st=(q<=1?1:q<=2?2:q<=2.5?2.5:q<=5?5:10)*p;return {top:Math.ceil(m/st)*st,st}};
  function target(e){const si=+e.dataset.s,q=+e.dataset.q,v=S[si].d[q],x0=L+q*band,ph=H-T-B;
   if(mode==='group'){const w=band*.72/S.length;return {x:x0+band*.14+si*w+1,w:w-2,h:v/top*ph,y:H-B-v/top*ph}}
   const below=S.slice(0,si).reduce((a,s)=>a+s.d[q],0),k=mode==='pct'?100/tot[q]:1,w=band*.5;
   return {x:x0+band*.25,w,h:v*k/top*ph,y:H-B-(below+v)*k/top*ph}}
  function axis(){const A=mode==='pct'?{top:100,st:25}:nice(Math.max(...(mode==='group'?S.flatMap(s=>s.d):tot))*1.05);top=A.top;const nk=Math.round(top/A.st);
   let g='';for(let k=0;k<=nk;k++){const v=A.st*k,y=H-B-v/top*(H-T-B);g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y+'" y2="'+y+'" stroke="#eee3dd"/><text x="'+(L-8)+'" y="'+(y+4)+'" text-anchor="end">'+f(v)+(mode==='pct'?'%':'')+'</text>'}
   Q.forEach((q,i)=>{g+='<text x="'+(L+i*band+band/2)+'" y="'+(H-8)+'" text-anchor="middle">'+q+'</text>'});ax.innerHTML=g}
  const put=(e,g)=>{e.g=g;e.setAttribute('x',g.x.toFixed(1));e.setAttribute('y',g.y.toFixed(1));e.setAttribute('width',Math.max(0,g.w).toFixed(1));e.setAttribute('height',Math.max(0,g.h).toFixed(1));e.setAttribute('rx',2)};
  function layout(){axis();const from=R2.map(e=>Object.assign({},e.g)),to=R2.map(target);cancelAnimationFrame(raf);
   if(RM){R2.forEach((e,i)=>put(e,to[i]));return}
   const t0=performance.now(),D=420,ease=t=>1-Math.pow(1-t,3);
   const step=now=>{const t=Math.min(1,(now-t0)/D),k=ease(t);R2.forEach((e,i)=>{const a=from[i],b=to[i];put(e,{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,w:a.w+(b.w-a.w)*k,h:a.h+(b.h-a.h)*k})});if(t<1)raf=requestAnimationFrame(step);else if(cs>=0)show(cs,cq,0)};
   raf=requestAnimationFrame(step)}
  function show(si,q,say){cs=si;cq=q;R2.forEach(e=>{const me=+e.dataset.s===si&&+e.dataset.q===q;e.classList.toggle('hit',me);e.classList.toggle('dim',!me)});
   const e=R2.find(e=>+e.dataset.s===si&&+e.dataset.q===q),g=target(e),v=S[si].d[q],pc=v/tot[q]*100;
   tip.innerHTML=Q[q]+' · '+S[si].n+'<br><b>'+f(v)+'</b> triệu · '+f(Math.round(pc))+'%<br>Tổng quý: '+f(tot[q])+' triệu';
   tip.style.left=(g.x+g.w/2)/W*100+'%';tip.style.top=g.y/H*100+'%';tip.classList.add('on');
   if(say)live.textContent=Q[q]+', '+S[si].n+': '+f(v)+' triệu đồng, '+f(Math.round(pc))+' phần trăm của quý.'}
  function hide(){cs=-1;R2.forEach(e=>e.classList.remove('hit','dim'));tip.classList.remove('on')}
  bars.addEventListener('pointermove',e=>{const b=e.target.closest('rect');if(b&&(+b.dataset.s!==cs||+b.dataset.q!==cq))show(+b.dataset.s,+b.dataset.q,0)});
  bars.addEventListener('pointerdown',e=>{const b=e.target.closest('rect');if(b)show(+b.dataset.s,+b.dataset.q,0)});
  sv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hide()});sv.addEventListener('blur',hide);
  sv.addEventListener('keydown',e=>{let s=cs<0?0:cs,q=cq<0?0:cq;const k=e.key;
   if(cs>=0){if(k==='ArrowRight')q=Math.min(Q.length-1,q+1);else if(k==='ArrowLeft')q=Math.max(0,q-1);else if(k==='ArrowUp')s=Math.min(S.length-1,s+1);else if(k==='ArrowDown')s=Math.max(0,s-1);else if(k==='Home')q=0;else if(k==='End')q=Q.length-1}
   if(k==='Escape'){hide();return}if(!/^(Arrow|Home|End)/.test(k))return;e.preventDefault();show(s,q,1)});
  const seg=[...r.querySelectorAll('.ch-seg button')];
  const pick=b=>{seg.forEach(x=>{x.setAttribute('aria-checked',String(x===b));x.tabIndex=x===b?0:-1});mode=b.dataset.m;layout();live.textContent='Kiểu '+b.textContent};
  seg.forEach((b,i)=>{b.addEventListener('click',()=>pick(b));b.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(!d)return;e.preventDefault();const n=seg[(i+d+seg.length)%seg.length];n.focus();pick(n)})});
  layout()}
});
