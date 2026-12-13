/* Application UI · Biểu đồ nâng cao. Tự viết bằng SVG và CSS, không thư viện.
   Nguyên tắc: màu không đứng một mình (nét đứt, hoa văn, nhãn chữ), đường và cột tương phản ≥ 3:1 với nền,
   chi tiết khi rê chuột cũng mở được bằng phím (một điểm dừng Tab, phím mũi tên), có bảng số liệu và câu tóm tắt.
   Mỗi mục đẩy vào APPX3 (n, d, css, html có data-js, js(root), g = 'dataviz'). appx.js gộp APPX3 vào APPX. */
const X3CH=`.ch{width:100%;--mut:#7a6a64}.ch-h{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:flex-end;justify-content:space-between;margin-bottom:10px}.ch-h h4{margin:0;font-size:16px}.ch-h p{margin:2px 0 0;font-size:13px;color:var(--mut)}
.ch-lg{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none}.ch-lg button,.ch-lg li{display:inline-flex;gap:6px;align-items:center;border:1.5px solid #e2d8d2;background:#fff;border-radius:999px;min-height:32px;padding:0 10px;font-size:13px;color:var(--dark)}.ch-lg button[aria-pressed=false]{opacity:.55;text-decoration:line-through}.ch-lg svg{flex:none}
.ch-st{position:relative}.ch-sv{display:block;width:100%;height:auto;overflow:visible;touch-action:pan-y}.ch-sv text{font:12px Archivo,system-ui,sans-serif;fill:var(--mut)}.ch-sv:focus-visible{outline:2px solid var(--dark);outline-offset:4px;border-radius:6px}
.ch-tip{position:absolute;z-index:2;pointer-events:none;background:var(--dark);color:#fff;border-radius:8px;padding:6px 10px;font-size:13px;line-height:1.45;white-space:nowrap;transform:translate(-50%,calc(-100% - 12px));opacity:0;transition:opacity .12s}.ch-tip.on{opacity:1}.ch-tip b{font-variant-numeric:tabular-nums}
.ch-sum{margin:8px 0 0;font-size:14px}.ch details{margin-top:6px;font-size:13px}.ch summary{cursor:pointer;color:var(--mut);min-height:32px;display:flex;align-items:center}
.ch table{border-collapse:collapse;width:100%;font-size:13px;margin-top:4px}.ch caption{text-align:start;color:var(--mut);padding-bottom:4px}.ch th,.ch td{padding:6px 8px;border-top:1px solid #f1e9e4;text-align:start;font-weight:400}.ch thead th{font-weight:700}.ch .n{text-align:end;font-variant-numeric:tabular-nums}
.ch-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ch-seg{display:inline-flex;background:#efe6e1;border-radius:10px;padding:3px}.ch-seg button{border:0;background:none;border-radius:8px;min-height:32px;padding:0 12px;font-size:13px;font-weight:700;color:#6b5c56}.ch-seg button[aria-checked=true]{background:#fff;color:var(--dark);box-shadow:0 1px 4px rgba(0,0,0,.12)}.ch-seg button:focus-visible{outline:2px solid var(--dark)}`;

(window.APPX3=window.APPX3||[]).push(

/* 1 ── Đường + vùng, dò điểm bằng chuột hoặc phím */
{g:'dataviz',full:1,n:'Biểu đồ đường + vùng · dò điểm',d:'Hai dãy phân biệt bằng nét liền và nét đứt chứ không chỉ bằng màu. Rê chuột hoặc chạm để dò, hoặc Tab vào biểu đồ rồi dùng ← → Home End. Bấm chú thích để ẩn một dãy, trục tự co. Có câu tóm tắt và bảng số liệu.',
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
},

/* 2 ── Cột chồng / cạnh nhau / tỉ lệ, cột trượt giữa ba kiểu */
{g:'dataviz',full:1,n:'Biểu đồ cột chồng · đổi kiểu',d:'Một bộ số, ba cách xem: chồng (xem tổng), cạnh nhau (so từng kênh), tỉ lệ % (xem cơ cấu). Cột trượt sang vị trí mới thay vì vẽ lại. Ba kênh khác nhau cả màu lẫn hoa văn nên in đen trắng vẫn đọc được. Tab vào biểu đồ rồi dùng ← → (quý) và ↑ ↓ (kênh).',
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
},

/* 3 ── Donut, chú thích là danh sách nút có số và % */
{g:'dataviz',n:'Donut cơ cấu chi phí',d:'Chú thích là danh sách nút có tên, số tiền và % nên không phải đoán màu. Rê lên lát cắt hoặc Tab qua chú thích: lát nổi ra, giữa vòng hiện chi tiết. Vòng vẽ dần khi mở, bỏ qua nếu bật giảm chuyển động.',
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
},

/* 4 ── Bullet chart cho OEE: thực tế, chỉ tiêu, dải mức */
{g:'dataviz',full:1,n:'Bullet chart · OEE theo chuyền',d:'Gọn hơn đồng hồ đo: mỗi dòng có dải mức (kém, được, tốt), thanh thực tế và vạch chỉ tiêu. OEE tính từ Khả dụng × Hiệu suất × Chất lượng. Trạng thái có chữ và dấu, không chỉ màu. Chọn chuyền bằng phím mũi tên.',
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
},

/* 5 ── Phễu chuyển đổi, so với tuần trước */
{g:'dataviz',n:'Phễu chuyển đổi · so tuần trước',d:'Mỗi bước là một dòng chữ có số thật, giữa các bước ghi % đi tiếp và số người rời đi. Bước rơi nhiều nhất được đánh dấu để biết sửa chỗ nào trước. Đổi tuần thì thanh co giãn và hiện chênh lệch.',
 b:X3CH,css:`.fn ol{list-style:none;margin:0;padding:0;display:grid;gap:0}.fn li{display:grid;grid-template-columns:1fr;gap:4px}.fn-b{position:relative;height:38px;display:flex;justify-content:center}.fn-b i{display:block;height:100%;width:0;border-radius:8px;background:var(--dark);transition:width .45s cubic-bezier(.2,0,0,1),background .2s}.fn li:nth-child(n+2) .fn-b i{background:#4a3a35}.fn li:nth-child(n+3) .fn-b i{background:#6b5a54}.fn li:nth-child(n+4) .fn-b i{background:#8c7b74}.fn li:nth-child(n+5) .fn-b i{background:#a08e87}.fn-b span{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:14px;color:#fff;font-weight:700;text-shadow:0 1px 2px rgba(0,0,0,.4)}.fn-b span em{font-style:normal;font-variant-numeric:tabular-nums}.fn-d{font-size:12px;color:var(--mut);text-align:center;padding:4px 0 6px;font-variant-numeric:tabular-nums}.fn-d.worst{color:#a3271e;font-weight:700}.fn-k{display:flex;gap:18px;flex-wrap:wrap;margin-top:12px;font-size:14px}.fn-k b{font-size:20px;font-variant-numeric:tabular-nums}.fn-k small{display:block;color:var(--mut);font-size:12px}`,
 html:`<div class="px-s ch fn" data-js="x3_funnel"><div class="ch-h"><div><h4>Phễu đặt hàng online</h4><p>Số phiên truy cập</p></div><div class="ch-seg" role="radiogroup" aria-label="Chọn tuần"><button type="button" role="radio" aria-checked="true" data-w="0">Tuần này</button><button type="button" role="radio" aria-checked="false" data-w="1" tabindex="-1">Tuần trước</button></div></div><ol></ol><div class="fn-k"></div><p class="ch-sr" aria-live="polite"></p></div>`,
 js(r){
  const ST=['Vào trang','Xem sản phẩm','Thêm vào giỏ','Bắt đầu thanh toán','Đặt hàng'],WK=[[12840,3120,1180,642,498],[11920,2860,1010,590,431]];
  const f=v=>v.toLocaleString('vi-VN',{maximumFractionDigits:1}),p1=v=>f(Math.round(v*1000)/10)+'%';
  const ol=r.querySelector('ol'),kp=r.querySelector('.fn-k'),live=r.querySelector('[aria-live]'),btn=[...r.querySelectorAll('.ch-seg button')];
  ol.innerHTML=ST.map((s,i)=>'<li><div class="fn-b"><i></i><span><b>'+s+'</b><em></em></span></div>'+(i<ST.length-1?'<div class="fn-d"></div>':'')+'</li>').join('');
  const li=[...ol.children];
  function set(w){const d=WK[w],o=WK[1-w],mx=WK[0][0];let worst=0,wr=1;
   for(let i=0;i<d.length-1;i++){const k=d[i+1]/d[i];if(k<wr){wr=k;worst=i}}
   li.forEach((l,i)=>{l.querySelector('i').style.width=Math.max(18,d[i]/mx*100)+'%';l.querySelector('em').textContent=f(d[i]);
    const dd=l.querySelector('.fn-d');if(dd){const k=d[i+1]/d[i];dd.textContent='↓ '+p1(k)+' đi tiếp · '+f(d[i]-d[i+1])+' rời đi'+(i===worst?' · rơi nhiều nhất':'');dd.classList.toggle('worst',i===worst)}});
   const cr=d[4]/d[0],cro=o[4]/o[0],dp=(cr-cro)*100;
   kp.innerHTML='<div><small>Tỉ lệ chuyển đổi</small><b>'+p1(cr)+'</b> <span>'+(dp>=0?'▲ ':'▼ ')+f(Math.abs(Math.round(dp*100)/100))+' điểm so với '+(w?'tuần này':'tuần trước')+'</span></div><div><small>Đơn hàng</small><b>'+f(d[4])+'</b></div>';
   btn.forEach((b,j)=>{b.setAttribute('aria-checked',String(j===w));b.tabIndex=j===w?0:-1});
   live.textContent=btn[w].textContent+': chuyển đổi '+p1(cr)+', rơi nhiều nhất ở bước '+ST[worst]+' sang '+ST[worst+1]}
  btn.forEach((b,i)=>{b.addEventListener('click',()=>set(i));b.addEventListener('keydown',e=>{if(!/Arrow/.test(e.key))return;e.preventDefault();const n=1-i;btn[n].focus();set(n)})});
  set(0)}
},

/* 6 ── Pareto lỗi: cột giảm dần + đường cộng dồn + mốc 80% */
{g:'dataviz',full:1,n:'Pareto lỗi sản xuất · cột + cộng dồn',d:'Cột lỗi xếp giảm dần ("Khác" luôn cuối), đường % cộng dồn ở trục phải, vạch 80%. Các lỗi tạo nên 80% được tô đậm và ghi tên ở câu tóm tắt để biết xử lý gì trước. Đổi ca thì cột trượt về thứ tự mới. Tab vào biểu đồ rồi dùng ← →.',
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
}
);
