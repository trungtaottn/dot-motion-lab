/* 3 ── view transition trong phạm vi một phần tử */
(window.APPX3=window.APPX3||[]).push({g:'fresh',full:1,n:'View transition trong một khung',d:'Tích xong một việc là thẻ bay sang cột Xong, xoá thì các thẻ còn lại trượt lấp chỗ, xáo thì tất cả tự tìm chỗ mới. Trình duyệt có element.startViewTransition (Chrome 147) chỉ chụp đúng khung này, phần còn lại của trang vẫn bấm được. Không có thì dùng view transition cả trang, cũ hơn nữa thì tự trượt bằng FLIP.',
 b:X3FR,css:`.n3-vt-b{display:grid;grid-template-columns:1fr 1fr;gap:12px;contain:layout}.n3-vt-b section{background:#f6f1ee;border-radius:14px;padding:10px;min-height:150px}.n3-vt-b h4{margin:2px 4px 8px;font-size:13px;display:flex;justify-content:space-between}.n3-vt-b h4 span{color:#7a6a64;font-variant-numeric:tabular-nums}.n3-vt-c{list-style:none;margin:0;padding:0;display:grid;gap:6px}.n3-vt-c li{display:flex;align-items:center;gap:6px;background:#fff;border:1.5px solid #eee3dd;border-radius:10px;padding:4px 4px 4px 10px;font-size:14px}.n3-vt-c label{flex:1;display:flex;gap:8px;align-items:center;min-height:32px;cursor:pointer}.n3-vt-c input{accent-color:#1a1210;width:17px;height:17px;margin:0}.n3-vt-c [data-c="1"] span,.n3-vt-c li.ok span{text-decoration:line-through;color:#7a6a64}.n3-vt-e{font-size:13px;color:#7a6a64;padding:8px 4px}
.n3-vt-f{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.n3-vt-f .px-in{flex:1;min-width:160px}
::view-transition-group(*.n3vt){animation-duration:.38s;animation-timing-function:cubic-bezier(.2,0,0,1)}
.n3-vt-b::view-transition-group(*.n3vt){animation-duration:.38s;animation-timing-function:cubic-bezier(.2,0,0,1)}
@media (max-width:520px){.n3-vt-b{grid-template-columns:1fr}}`,
 html:`<div class="px-s n3-vt" data-js="x3_vtscope"><div class="n3-top"><b>Bảng việc ca sáng</b><span class="n3-sup"></span></div><div class="n3-vt-b"><section><h4>Cần làm <span></span></h4><ul class="n3-vt-c" data-c="0"></ul></section><section><h4>Xong <span></span></h4><ul class="n3-vt-c" data-c="1"></ul></section></div><form class="n3-vt-f"><input class="px-in" aria-label="Việc mới" placeholder="Thêm việc…" maxlength="60"><button class="px-b">Thêm</button><button type="button" class="px-g" data-a="mix">Xáo</button><button type="button" class="px-g" data-a="az">A → Z</button></form><p class="n3-sr" aria-live="polite"></p></div>`,
 js(r){
  const B=r.querySelector('.n3-vt-b'),U=[...r.querySelectorAll('.n3-vt-c')],H=[...r.querySelectorAll('.n3-vt-b h4 span')],f=r.querySelector('form'),inp=f.querySelector('input'),live=r.querySelector('[aria-live]'),sup=r.querySelector('.n3-sup');
  const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),uid=Math.random().toString(36).slice(2,7);
  const mode=B.startViewTransition?'el':document.startViewTransition?'doc':'flip';
  sup.dataset.ok=mode==='el';sup.textContent=mode==='el'?'✓ View transition chỉ trong khung này':mode==='doc'?'↺ Dùng view transition cả trang':'↺ Dùng FLIP tự viết';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let D=[['Mở cửa kho B',0],['Kiểm nhiệt độ kho lạnh',0],['Nhận 12 kiện hàng Tân Phú',0],['Dán nhãn khu C',1],['Sạc máy quét',0]].map(([t,c],i)=>({id:i+1,t,c})),nid=10;
  function draw(){U.forEach((u,c)=>{const L=D.filter(x=>x.c===c);H[c].textContent=L.length;u.innerHTML=L.length?L.map(x=>'<li data-id="'+x.id+'" style="view-transition-name:n3v'+uid+x.id+';view-transition-class:n3vt"><label><input type="checkbox"'+(c?' checked':'')+'><span>'+esc(x.t)+'</span></label><button type="button" class="n3-ib" data-a="del" aria-label="Xoá '+esc(x.t)+'">✕</button></li>').join(''):'<li class="n3-vt-e" style="border:0;background:none">'+(c?'Chưa xong việc nào':'Hết việc rồi 🎉')+'</li>'})}
  function vt(fn,focus){const after=()=>{if(focus){const e=r.querySelector(focus);e&&e.focus()}};
   if(RM){fn();after();return}
   if(mode==='el'){const t=B.startViewTransition(fn);t.updateCallbackDone.then(after,after);return}
   if(mode==='doc'){const t=document.startViewTransition(fn);t.updateCallbackDone.then(after,after);return}
   const A=new Map([...B.querySelectorAll('li[data-id]')].map(e=>[e.dataset.id,e.getBoundingClientRect()]));fn();after();
   B.querySelectorAll('li[data-id]').forEach(e=>{if(!e.animate)return;const a=A.get(e.dataset.id),b=e.getBoundingClientRect();
    if(!a){e.animate([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});return}
    const dx=a.left-b.left,dy=a.top-b.top;if(dx||dy)e.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'none'}],{duration:340,easing:'cubic-bezier(.2,0,0,1)'})})}
  B.addEventListener('change',e=>{const li=e.target.closest('li[data-id]');if(!li)return;const x=D.find(d=>d.id===+li.dataset.id);x.c=e.target.checked?1:0;
   vt(draw,'li[data-id="'+x.id+'"] input');live.textContent=(x.c?'Đã xong: ':'Chuyển về cần làm: ')+x.t});
  B.addEventListener('click',e=>{const b=e.target.closest('[data-a=del]');if(!b)return;const id=+b.closest('li').dataset.id,i=D.findIndex(d=>d.id===id),x=D[i];D.splice(i,1);
   const nx=D.filter(d=>d.c===x.c)[0];vt(draw,nx?'li[data-id="'+nx.id+'"] input':'input.px-in');live.textContent='Đã xoá '+x.t});
  f.addEventListener('submit',e=>{e.preventDefault();const t=inp.value.trim();if(!t){inp.focus();return}const x={id:++nid,t,c:0};D.unshift(x);inp.value='';vt(draw,'input.px-in');live.textContent='Đã thêm '+t});
  f.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;
   if(a.dataset.a==='mix'){for(let i=D.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[D[i],D[j]]=[D[j],D[i]]}live.textContent='Đã xáo thứ tự'}
   else{D.sort((p,q)=>p.t.localeCompare(q.t,'vi'));live.textContent='Đã xếp theo tên'}
   vt(draw)});
  draw()}
});
