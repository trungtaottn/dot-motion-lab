/* 4 ── Đặt phòng / máy theo dải giờ */
(window.APPX3=window.APPX3||[]).push({g:'calendar',full:1,n:'Đặt phòng, máy theo dải giờ · chọn bằng chuột hoặc phím',d:'Mỗi hàng là một phòng họp hoặc một máy, cột là nửa giờ từ 8 tới 18 giờ. Bấm ô trống để chọn, bấm ô khác cùng hàng để kéo dài; hoặc dùng phím: một điểm dừng Tab cho cả bảng, mũi tên để đi, Space chọn, Shift + mũi tên để kéo dài. Chọn trúng giờ đã có người đặt thì báo rõ trùng với lịch nào. Phòng không đủ chỗ cho số người họp thì mờ đi và ghi lý do.',
 b:X4C,css:`.c4-rs-w{overflow-x:auto;border:1px solid #eee3dd;border-radius:12px}.c4-rs table{border-collapse:separate;border-spacing:0;min-width:640px;width:100%}
.c4-rs th{font-size:11.5px;font-weight:600;color:#7a6a64;padding:4px 0;text-align:left}.c4-rs thead th{position:relative}.c4-rs thead th span{position:absolute;translate:-50% 0}
.c4-rs tbody th{position:sticky;left:0;background:#fff;z-index:1;padding:6px 10px;font-size:13px;color:#1a1210;white-space:nowrap;border-right:1px solid #eee3dd;min-width:120px}.c4-rs tbody th small{display:block;color:#7a6a64;font-weight:500}
.c4-rs td{height:40px;padding:0;border-left:1px solid #f4eeea;border-top:1px solid #f4eeea;position:relative}.c4-rs td:nth-child(odd){border-left-color:#e6dad3}
.c4-rs td>button{position:absolute;inset:3px 1px;border:0;border-radius:4px;background:transparent;cursor:pointer;padding:0}.c4-rs td>button:hover{background:#faf1ec}.c4-rs td>button:focus-visible{outline:2px solid #1a1210;outline-offset:0;z-index:2}
.c4-rs td.bk>button{background:repeating-linear-gradient(135deg,#d8c9c0 0 3px,#efe6e1 3px 7px);cursor:not-allowed}.c4-rs td.bk>button[data-first]::after{content:attr(data-first);position:absolute;left:4px;top:50%;translate:0 -50%;font-size:10.5px;font-weight:700;white-space:nowrap;color:#4a3d38;background:#fff;border-radius:4px;padding:1px 4px;z-index:1}
.c4-rs td.sel>button{background:#1a1210}.c4-rs td.bad>button{background:#C81E16}.c4-rs tr.no th,.c4-rs tr.no td{opacity:.45}
.c4-rs-ft{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px}.c4-rs-msg{font-size:14px;margin:0}.c4-rs-msg.er{color:#b3261e}`,
 html:`<div class="px-s c4-rs" data-js="x4_rooms"><div class="c4-hd"><h4>Đặt phòng và máy hôm nay</h4><label style="display:flex;gap:6px;align-items:center;font-size:13px;font-weight:600">Số người <input class="px-in" type="number" min="1" max="30" value="6" style="width:70px" aria-describedby="x4rs-h"></label></div><p class="c4-sr" id="x4rs-h">Phòng ít chỗ hơn số người sẽ bị mờ.</p>
<div class="c4-rs-w"><table role="grid" aria-label="Lịch đặt phòng, cột là nửa giờ từ 8 tới 18 giờ"><thead><tr><th></th></tr></thead><tbody></tbody></table></div>
<div class="c4-rs-ft"><p class="c4-rs-msg" aria-live="polite">Chọn một ô trống để bắt đầu.</p><button type="button" class="px-b c4-rs-go" disabled>Đặt</button></div></div>`,
 js(r){
  const R=[{n:'Phòng họp A',c:12,b:[[2,4,'Giao ban'],[12,15,'Đào tạo']]},{n:'Phòng họp B',c:6,b:[[4,6,'Phỏng vấn'],[10,11,'1-1']]},{n:'Phòng nhỏ C',c:3,b:[[0,2,'Gọi khách']]},{n:'Line SMT 2',c:0,u:'máy',b:[[6,10,'Chạy lô 2612'],[16,18,'Bảo trì']]}];
  const N=20,lbl=k=>{const h=8+k/2;return String(Math.floor(h)).padStart(2,'0')+':'+(k%2?'30':'00')};
  const tb=r.querySelector('tbody'),msg=r.querySelector('.c4-rs-msg'),go=r.querySelector('.c4-rs-go'),ppl=r.querySelector('input[type=number]');
  r.querySelector('thead tr').innerHTML+=[...Array(N)].map((_,k)=>'<th scope="col">'+(k%2?'':'<span>'+(8+k/2)+'h</span>')+'<span class="c4-sr">'+lbl(k)+'</span></th>').join('');
  const owner=(ri,k)=>R[ri].b.find(([a,b])=>k>=a&&k<b);
  tb.innerHTML=R.map((x,ri)=>'<tr data-r="'+ri+'"><th scope="row">'+x.n+'<small>'+(x.u?'Máy':x.c+' chỗ')+'</small></th>'+[...Array(N)].map((_,k)=>{const o=owner(ri,k);return '<td role="gridcell" class="'+(o?'bk':'')+'"><button type="button" tabindex="-1" data-k="'+k+'"'+(o&&o[0]===k?' data-first="'+o[2]+'"':'')+' aria-label="'+x.n+', '+lbl(k)+' tới '+lbl(k+1)+(o?', đã đặt: '+o[2]:', trống')+'"></button></td>'}).join('')+'</tr>').join('');
  let cur=[0,0],sel=null;const cell=(ri,k)=>tb.querySelector('tr[data-r="'+ri+'"] [data-k="'+k+'"]');cell(0,0).tabIndex=0;
  const fit=ri=>R[ri].u||R[ri].c>=+ppl.value;
  const paint=()=>{tb.querySelectorAll('td').forEach(td=>td.classList.remove('sel','bad'));if(!sel){go.disabled=true;return}const [ri,a,b]=sel,clash=R[ri].b.find(([x,y])=>a<y&&b>x);
   for(let k=a;k<b;k++)cell(ri,k).parentNode.classList.add(clash?'bad':'sel');
   if(clash){msg.className='c4-rs-msg er';msg.textContent='Trùng với "'+clash[2]+'" '+lbl(clash[0])+'–'+lbl(clash[1])+' ở '+R[ri].n+'. Chọn giờ khác.';go.disabled=true;return}
   if(!fit(ri)){msg.className='c4-rs-msg er';msg.textContent=R[ri].n+' chỉ có '+R[ri].c+' chỗ, ít hơn '+ppl.value+' người.';go.disabled=true;return}
   msg.className='c4-rs-msg';msg.textContent=R[ri].n+', '+lbl(a)+'–'+lbl(b)+' ('+((b-a)*30)+' phút).';go.disabled=false;go.textContent='Đặt '+R[ri].n+' '+lbl(a)+'–'+lbl(b)};
  const move=(ri,k,focus)=>{ri=Math.max(0,Math.min(R.length-1,ri));k=Math.max(0,Math.min(N-1,k));cell(...cur).tabIndex=-1;cur=[ri,k];const c=cell(ri,k);c.tabIndex=0;focus&&c.focus()};
  const choose=(ri,k,extend)=>{if(extend&&sel&&sel[0]===ri){const anchor=sel[3];sel=[ri,Math.min(anchor,k),Math.max(anchor,k)+1,anchor]}else{if(owner(ri,k)){msg.className='c4-rs-msg er';msg.textContent='Giờ này đã có lịch "'+owner(ri,k)[2]+'".';sel=null;paint();return}sel=[ri,k,k+1,k]}paint()};
  tb.addEventListener('focusin',e=>{const b=e.target.closest('[data-k]');if(b){const ri=+b.closest('tr').dataset.r,k=+b.dataset.k;if(ri!==cur[0]||k!==cur[1]){cell(...cur).tabIndex=-1;cur=[ri,k];b.tabIndex=0}}});
  tb.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const ri=+b.closest('tr').dataset.r,k=+b.dataset.k;move(ri,k,false);choose(ri,k,!!sel&&sel[0]===ri&&!e.altKey)});
  tb.addEventListener('keydown',e=>{const [ri,k]=cur,M={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0],Home:[0,-k],End:[0,N-1-k]}[e.key];
   if(M){e.preventDefault();move(ri+M[0],k+M[1],true);if(e.shiftKey&&M[0]===0)choose(cur[0],cur[1],true)}else if(e.key===' '||e.key==='Enter'){e.preventDefault();choose(ri,k,false)}else if(e.key==='Escape'){sel=null;paint();msg.className='c4-rs-msg';msg.textContent='Đã bỏ chọn.'}});
  const fitRows=()=>tb.querySelectorAll('tr').forEach((tr,ri)=>{tr.classList.toggle('no',!fit(ri));tr.querySelector('th small').textContent=R[ri].u?'Máy':R[ri].c+' chỗ'+(fit(ri)?'':' · không đủ')});
  ppl.addEventListener('input',()=>{fitRows();paint()});
  go.addEventListener('click',()=>{if(!sel)return;const [ri,a,b]=sel;R[ri].b.push([a,b,'Bạn đặt']);for(let k=a;k<b;k++){const c=cell(ri,k);c.parentNode.classList.add('bk');c.setAttribute('aria-label',R[ri].n+', '+lbl(k)+' tới '+lbl(k+1)+', đã đặt: Bạn đặt');if(k===a)c.dataset.first='Bạn đặt'}
   sel=null;paint();msg.className='c4-rs-msg';msg.textContent='✓ Đã đặt '+R[ri].n+' '+lbl(a)+'–'+lbl(b)+'.';go.textContent='Đặt'});
  fitRows()}
});
