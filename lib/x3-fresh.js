/* Application UI · Tính năng web rất mới + hiệu ứng vui. Tự viết, không thư viện.
   Cách tối ưu chung cho cả nhóm:
   - CSS làm phần chính. JS chỉ chạy khi trình duyệt chưa hỗ trợ (dò bằng CSS.supports một lần lúc khởi tạo).
   - Chỉ hoạt hoạ transform, opacity, scale, translate, rotate; không đổi width/height/top khi đang chạy.
   - Sự kiện con trỏ và cuộn đăng ký passive, gộp vào một requestAnimationFrame mỗi khung hình; đọc kích thước trước, ghi style sau.
   - Dừng hẳn khi khối không nằm trên màn hình (IntersectionObserver) và tôn trọng prefers-reduced-motion.
   - Không bao giờ giấu nội dung chỉ vì hiệu ứng không chạy: trạng thái mặc định luôn đọc được. */
const X3FR=`.n3-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}.n3-top b{font-size:15px}.n3-sup{font-size:12px;font-weight:700;border-radius:999px;padding:3px 10px;background:#eef6f0;color:#2e6b3f}.n3-sup[data-ok=false]{background:#fbf1e6;color:#8a4b12}.n3-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.n3-ib{border:0;background:none;border-radius:8px;min-width:32px;min-height:32px;color:#6b5c56;font-size:14px}.n3-ib:hover{background:#f1e9e4}.n3-ib:focus-visible{outline:2px solid var(--dark)}.n3-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}`;

(window.APPX3=window.APPX3||[]).push(

/* 1 ── corner-shape */
{g:'fresh',full:1,n:'Góc kiểu mới · corner-shape',d:'Ngoài bo tròn, góc giờ cắt vát, khoét lõm, khía, hay squircle kiểu icon điện thoại. Kéo thanh để đổi độ cong superellipse và bán kính. Toàn CSS, JS chỉ để nối thanh trượt. Chrome 139 trở lên; trình duyệt khác tự về góc bo thường, vẫn đọc và bấm được.',
 b:X3FR,css:`.n3-cs-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:14px}.n3-cs-t{aspect-ratio:1;border-radius:var(--r,34px);corner-shape:var(--s,round);background:#1a1210;color:#fff;display:grid;align-content:end;padding:12px;font-weight:800;font-size:14px;transition:border-radius .35s cubic-bezier(.2,0,0,1)}.n3-cs-t small{display:block;font-weight:500;font-size:11px;opacity:.7}.n3-cs-t:nth-child(3n+2){background:#C81E16}.n3-cs-t:nth-child(3n){background:#efe6e1;color:#1a1210}
.n3-cs-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:16px 0 4px}.n3-cs-k label{display:grid;gap:4px;font-size:13px;font-weight:700}.n3-cs-k input{accent-color:#1a1210}.n3-cs-k output{font-weight:500;color:#7a6a64}
.n3-cs-d{display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-top:14px}.n3-cs-tk{padding:14px 22px;background:#f2c14e;color:#1a1210;border-radius:14px;corner-shape:scoop;font-weight:800}.n3-cs-tg{padding:8px 16px 8px 26px;background:#2f6f8f;color:#fff;border-radius:22px 8px 8px 22px;corner-shape:bevel round round bevel;font-weight:700;font-size:13px}.n3-cs-bt{border:0;min-height:44px;padding:0 22px;border-radius:16px;corner-shape:squircle;background:#1a1210;color:#fff;font-weight:700}
.n3-cs-no{display:none;font-size:13px;color:#8a4b12;margin:10px 0 0}@supports not (corner-shape:squircle){.n3-cs-no{display:block}}`,
 html:`<div class="px-s n3-cs" data-js="x3_corner"><div class="n3-top"><b>Góc kiểu mới</b><span class="n3-sup"></span></div><div class="n3-cs-g"><div class="n3-cs-t" style="--s:round">round<small>bo tròn quen thuộc</small></div><div class="n3-cs-t" style="--s:squircle">squircle<small>mềm như icon app</small></div><div class="n3-cs-t" style="--s:bevel">bevel<small>cắt vát</small></div><div class="n3-cs-t" style="--s:scoop">scoop<small>khoét lõm</small></div><div class="n3-cs-t" style="--s:notch">notch<small>khía vuông</small></div><div class="n3-cs-t" style="--s:superellipse(var(--k,2))">superellipse<small class="n3-cs-kn">k = 2</small></div></div><div class="n3-cs-k"><label>Độ cong superellipse <output class="n3-cs-ko">2 · squircle</output><input type="range" min="-3" max="3" step="0.1" value="2" data-v="k"></label><label>Bán kính góc <output class="n3-cs-ro">34 px</output><input type="range" min="6" max="56" step="1" value="34" data-v="r"></label></div><div class="n3-cs-d"><span class="n3-cs-tk">Vé ca đêm · 22:00</span><span class="n3-cs-tg">Hàng dễ vỡ</span><button type="button" class="n3-cs-bt">Nút squircle</button></div><p class="n3-cs-no">Trình duyệt này chưa có corner-shape nên các góc đang bo tròn. Mở bằng Chrome 139 trở lên để xem đủ kiểu.</p></div>`,
 js(r){
  const ok=!!(window.CSS&&CSS.supports&&CSS.supports('corner-shape','squircle')),sup=r.querySelector('.n3-sup');
  sup.dataset.ok=ok;sup.textContent=ok?'✓ Đang chạy corner-shape thật':'↺ Chưa hỗ trợ, đang dùng góc bo thường';
  const NM={'2':'squircle','1':'round','0':'bevel','-1':'scoop'},ko=r.querySelector('.n3-cs-ko'),ro=r.querySelector('.n3-cs-ro'),kn=r.querySelector('.n3-cs-kn');
  r.addEventListener('input',e=>{const t=e.target,v=t.dataset.v;if(!v)return;
   if(v==='k'){r.style.setProperty('--k',t.value);const n=NM[String(+t.value)];ko.textContent=t.value.replace('.',',')+(n?' · '+n:'');kn.textContent='k = '+t.value.replace('.',',')}
   else{r.querySelectorAll('.n3-cs-t').forEach(x=>x.style.setProperty('--r',t.value+'px'));ro.textContent=t.value+' px'}})}
},

/* 2 ── sibling-index() / sibling-count() */
{g:'fresh',full:1,n:'Xoè quạt và so le bằng sibling-index()',d:'Mỗi lá bài tự biết mình đứng thứ mấy và có bao nhiêu lá, nên thêm hay bớt lá là cả quạt tự xoè lại. Danh sách bên dưới hiện so le mà không cần đánh số --i bằng tay. Lá mới bay vào nhờ @starting-style. Trình duyệt cũ: JS đặt --i và --n một lần mỗi khi danh sách đổi.',
 b:X3FR,css:`.n3-sf{display:grid;gap:14px}.n3-sf-fan{list-style:none;margin:0;padding:0;height:200px;display:grid;justify-items:center;align-items:end}.n3-sf-fan li{grid-area:1/1;width:88px;height:128px;border-radius:12px;background:#fff;border:1.5px solid #d8ccc6;box-shadow:0 6px 16px rgba(26,18,16,.14);transform-origin:50% 165%;rotate:calc((var(--i,0) - (var(--n,1) - 1) / 2) * 9deg);transition:rotate .55s cubic-bezier(.3,1.35,.5,1),translate .25s,opacity .3s;display:grid;grid-template-rows:auto 1fr auto;padding:6px 8px;font-weight:800;font-size:18px;line-height:1;color:#1a1210}.n3-sf-fan li.r{color:#C81E16}.n3-sf-fan li span{align-self:center;justify-self:center;font-size:30px}.n3-sf-fan li i{font-style:normal;justify-self:end;rotate:180deg}.n3-sf-fan li:hover,.n3-sf-fan li:focus-visible{translate:0 -18px;outline:none;border-color:#1a1210;z-index:1}
@starting-style{.n3-sf-fan li{opacity:0;translate:0 60px}}
.n3-sf-l{list-style:none;margin:0;padding:0;display:grid;gap:6px}.n3-sf-l li{display:flex;gap:10px;align-items:center;padding:8px 12px;border-radius:10px;background:#f6f1ee;font-size:14px;animation:n3sfin .5s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0) * 70ms)}.n3-sf-l li b{font-variant-numeric:tabular-nums;color:#7a6a64;width:1.5em}
@keyframes n3sfin{from{opacity:0;translate:-18px 0}}
@supports (z-index:sibling-index()){.n3-sf-fan li,.n3-sf-l li{--i:calc(sibling-index() - 1);--n:sibling-count()}}`,
 html:`<div class="px-s n3-sf" data-js="x3_sibling"><div class="n3-top" style="margin:0"><b>Quạt bài tự xoè</b><span class="n3-sup"></span></div><ul class="n3-sf-fan" aria-label="Bộ lá bài"></ul><div class="n3-row"><button type="button" class="px-b" data-a="add">Thêm lá</button><button type="button" class="px-g" data-a="rm">Bớt lá</button><button type="button" class="px-g" data-a="mix">Xáo</button><span class="px-m n3-sf-c"></span></div><ol class="n3-sf-l"><li><b>1</b>Nhận hàng ở cửa B</li><li><b>2</b>Đếm và quét mã</li><li><b>3</b>Đối chiếu phiếu nhập</li><li><b>4</b>Xếp lên kệ theo khu</li><li><b>5</b>Chụp ảnh kệ, báo xong</li></ol><div><button type="button" class="px-g" data-a="play">Phát lại so le</button></div><p class="n3-sr" aria-live="polite"></p></div>`,
 js(r){
  const nat=!!(window.CSS&&CSS.supports&&CSS.supports('z-index','sibling-index()')),sup=r.querySelector('.n3-sup'),fan=r.querySelector('.n3-sf-fan'),lst=r.querySelector('.n3-sf-l'),live=r.querySelector('[aria-live]'),cnt=r.querySelector('.n3-sf-c');
  sup.dataset.ok=nat;sup.textContent=nat?'✓ sibling-index() chạy thật, không cần JS đánh số':'↺ Chưa hỗ trợ, JS đánh số --i --n';
  const RK=['A','K','Q','J','10','9','8','7','6'],SU=[['♠','bích'],['♥','cơ'],['♦','rô'],['♣','chuồn']];let k=0;
  const idx=()=>{if(nat)return;[fan,lst].forEach(p=>{const a=[...p.children];a.forEach((e,i)=>{e.style.setProperty('--i',i);e.style.setProperty('--n',a.length)})})};
  const card=()=>{const rk=RK[k%RK.length],[s,sn]=SU[k%4];k++;return '<li tabindex="0" class="'+(k%4===2||k%4===3?'r':'')+'" aria-label="'+rk+' '+sn+'">'+rk+'<span aria-hidden="true">'+s+'</span><i aria-hidden="true">'+rk+'</i></li>'};
  const say=()=>{cnt.textContent=fan.children.length+' lá';live.textContent=fan.children.length+' lá bài trên tay'};
  fan.innerHTML=Array.from({length:5},card).join('');idx();say();
  r.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const t=a.dataset.a;
   if(t==='add'){if(fan.children.length>=9){live.textContent='Tối đa 9 lá';return}fan.insertAdjacentHTML('beforeend',card())}
   else if(t==='rm'){if(fan.children.length<=1){live.textContent='Còn một lá thôi';return}fan.lastElementChild.remove()}
   else if(t==='mix'){const a2=[...fan.children];for(let i=a2.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a2[i],a2[j]]=[a2[j],a2[i]]}fan.append(...a2)}
   else if(t==='play'){const a2=[...lst.children];lst.replaceChildren();void lst.offsetWidth;lst.append(...a2);idx();return}
   idx();say()})}
},

/* 3 ── view transition trong phạm vi một phần tử */
{g:'fresh',full:1,n:'View transition trong một khung',d:'Tích xong một việc là thẻ bay sang cột Xong, xoá thì các thẻ còn lại trượt lấp chỗ, xáo thì tất cả tự tìm chỗ mới. Trình duyệt có element.startViewTransition (Chrome 147) chỉ chụp đúng khung này, phần còn lại của trang vẫn bấm được. Không có thì dùng view transition cả trang, cũ hơn nữa thì tự trượt bằng FLIP.',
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
},

/* 4 ── container scroll-state queries */
{g:'fresh',n:'Thanh tiêu đề biết hướng cuộn · scroll-state',d:'Cuộn xuống thì thanh trên trượt đi, cuộn lên thì hiện lại. Tiêu đề ngày đổ bóng khi đang dính, chip nằm giữa hàng tự to lên khi khớp. Cả ba là truy vấn @container scroll-state, không có dòng JS nào khi trình duyệt hỗ trợ (Chrome 144). Chỗ khác JS gom sự kiện cuộn vào một khung hình.',
 b:X3FR,css:`.n3-ss-ph{width:min(320px,100%);margin:0 auto;border:8px solid #1a1210;border-radius:30px;overflow:hidden;height:380px;background:#fff}.n3-ss-v{height:100%;overflow:auto;container:n3ssv/scroll-state;overscroll-behavior:contain;scrollbar-width:thin}.n3-ss-v:focus-visible{outline:3px solid #C81E16;outline-offset:-3px}
.n3-ss-h{position:sticky;top:0;z-index:3;display:flex;justify-content:space-between;align-items:center;height:50px;padding:0 14px;background:#1a1210;color:#fff;transition:translate .28s cubic-bezier(.2,0,0,1)}
.n3-ss-s{position:sticky;top:50px;z-index:2;margin:0;container:n3sss/scroll-state}.n3-ss-s span{display:block;padding:8px 14px;background:#fff;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#7a6a64;transition:box-shadow .2s,background .2s}
@container n3ssv scroll-state(scrolled:bottom){.n3-ss-h{translate:0 -100%}.n3-ss-s{top:0}}
@container n3sss scroll-state(stuck:top){span{box-shadow:0 8px 12px -8px rgba(26,18,16,.35);background:#faf6f3}}
.n3-ss-v[data-dir=down] .n3-ss-h{translate:0 -100%}.n3-ss-v[data-dir=down] .n3-ss-s{top:0}.n3-ss-s.stuck span{box-shadow:0 8px 12px -8px rgba(26,18,16,.35);background:#faf6f3}
.n3-ss-cs{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px calc(50% - 40px);scrollbar-width:none}.n3-ss-c{flex:none;scroll-snap-align:center;container:n3ssc/scroll-state}.n3-ss-c span{display:block;width:80px;text-align:center;padding:7px 0;border-radius:999px;background:#f1e9e4;font-size:13px;font-weight:700;transition:scale .2s,background .2s,color .2s}
@container n3ssc scroll-state(snapped:x){span{scale:1.12;background:#1a1210;color:#fff}}.n3-ss-c.on span{scale:1.12;background:#1a1210;color:#fff}
.n3-ss-r{display:flex;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #f1e9e4;font-size:14px}.n3-ss-r small{color:#7a6a64}`,
 html:`<div class="px-s n3-ss" data-js="x3_scrollstate"><div class="n3-top"><b>Cuộn thử trong điện thoại</b><span class="n3-sup"></span></div><div class="n3-ss-ph"><div class="n3-ss-v" tabindex="0" aria-label="Danh sách phiếu kho, cuộn được"><header class="n3-ss-h"><b>Kho Q7</b><span aria-hidden="true">⌕</span></header><div class="n3-ss-cs" aria-label="Lọc theo khu"></div><div class="n3-ss-b"></div></div></div></div>`,
 js(r){
  const v=r.querySelector('.n3-ss-v'),cs=r.querySelector('.n3-ss-cs'),bd=r.querySelector('.n3-ss-b'),sup=r.querySelector('.n3-sup');
  cs.innerHTML=['Tất cả','Khu A','Khu B','Khu C','Kho lạnh','Hàng trả','Chờ duyệt'].map(t=>'<div class="n3-ss-c"><span>'+t+'</span></div>').join('');
  const DAY=['Hôm nay','Hôm qua','Thứ Hai'],IT=['Nhập 12 kiện Tân Phú','Xuất 4 pallet đi Bình Dương','Kiểm kê khu C','Trả hàng lỗi 2 thùng','Chuyển kho lạnh sang B','Nhập 30 thùng nước'];
  bd.innerHTML=DAY.map((d,k)=>'<section><h5 class="n3-ss-s"><span>'+d+'</span></h5>'+IT.map((t,i)=>'<div class="n3-ss-r"><span>'+t+'</span><small>'+String(7+i*2-k).padStart(2,'0')+':'+(i*7%60+10)+'</small></div>').join('')+'</section>').join('');
  const nat=!!(window.CSS&&CSS.supports&&CSS.supports('container-type','scroll-state'));
  sup.dataset.ok=nat;sup.textContent=nat?'✓ Chạy bằng CSS, không có JS cuộn':'↺ Chưa hỗ trợ, JS dự phòng';
  if(nat)return;
  const S=[...r.querySelectorAll('.n3-ss-s')];let last=0,raf=0;
  const tick=()=>{raf=0;const y=v.scrollTop,top=v.getBoundingClientRect().top,dir=y<8?'up':y>last+4?'down':y<last-4?'up':v.dataset.dir||'up';
   const off=dir==='down'?0:50,st=S.map(s=>{const b=s.getBoundingClientRect().top-top,p=s.parentElement.getBoundingClientRect();return b<=off+1&&p.bottom-top>off+s.offsetHeight});
   if(Math.abs(y-last)>4||y<8)last=y;v.dataset.dir=dir;S.forEach((s,i)=>s.classList.toggle('stuck',st[i]))};
  v.addEventListener('scroll',()=>{raf||(raf=requestAnimationFrame(tick))},{passive:true});
  if('IntersectionObserver' in window){const C=[...cs.children],io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{root:cs,rootMargin:'0px -49% 0px -49%'});C.forEach(c=>io.observe(c))}}
},

/* 5 ── ::scroll-marker carousel */
{g:'fresh',full:1,n:'Băng chuyền thuần CSS · ::scroll-marker',d:'Chấm trang và nút trước, sau do chính trình duyệt tạo từ ::scroll-marker và ::scroll-button, tự biết đang ở trang nào, tự mờ nút ở hai đầu, dùng được bằng phím. Thẻ phóng to dần khi vào giữa nhờ animation-timeline: view(). Chrome 135 trở lên không chạy JS nào; trình duyệt khác JS dựng chấm và nút.',
 b:X3FR,css:`.n3-sc-w{position:relative}.n3-sc-r{list-style:none;margin:0;padding:6px 7%;display:grid;grid-auto-flow:column;grid-auto-columns:86%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;overscroll-behavior-x:contain;scroll-marker-group:after}.n3-sc-r::-webkit-scrollbar{display:none}.n3-sc-r:focus-visible{outline:2px solid #1a1210;outline-offset:2px;border-radius:12px}.n3-sc-r>li{scroll-snap-align:center}
.n3-sc-c{height:200px;border-radius:20px;padding:18px;display:grid;grid-template-rows:1fr auto;background:hsl(var(--h) 70% 92%);color:#1a1210}.n3-sc-c span{font-size:64px;line-height:1}.n3-sc-c b{font-size:18px;display:block}.n3-sc-c small{font-size:13px;color:#5b4c47}
@supports (animation-timeline:view()){.n3-sc-c{animation:n3scz linear both;animation-timeline:view(inline);animation-range:cover}}@keyframes n3scz{0%,100%{scale:.9;opacity:.55}40%,60%{scale:1;opacity:1}}
.n3-sc-r>li::scroll-marker{content:'';width:10px;height:10px;border-radius:5px;background:#d8ccc6;transition:width .25s,background .25s}.n3-sc-r>li::scroll-marker:target-current{width:26px;background:#1a1210}.n3-sc-r>li::scroll-marker:focus-visible{outline:2px solid #C81E16;outline-offset:2px}.n3-sc-r::scroll-marker-group{display:flex;gap:8px;justify-content:center;padding-top:12px}
.n3-sc-r::scroll-button(*){position:absolute;top:82px;width:40px;height:40px;border-radius:50%;border:0;background:#fff;box-shadow:0 4px 14px rgba(26,18,16,.2);font-size:22px;color:#1a1210;cursor:pointer;z-index:1}.n3-sc-r::scroll-button(*):disabled{opacity:.3;cursor:default}.n3-sc-r::scroll-button(left){content:'‹'/'Trước';left:2px}.n3-sc-r::scroll-button(right){content:'›'/'Sau';right:2px}
.n3-sc-fb{display:flex;gap:10px;justify-content:center;align-items:center;padding-top:10px}.n3-sc-fb[hidden]{display:none}.n3-sc-fb .n3-sc-a{width:38px;height:38px;border-radius:50%;border:1.5px solid #e2d8d2;background:#fff;font-size:20px;color:#1a1210}.n3-sc-fb .n3-sc-a:disabled{opacity:.3}.n3-sc-d{display:flex;gap:8px}.n3-sc-d button{width:10px;height:10px;padding:0;border:0;border-radius:5px;background:#d8ccc6;transition:width .25s,background .25s}.n3-sc-d button[aria-current=true]{width:26px;background:#1a1210}`,
 html:`<div class="px-s n3-sc" data-js="x3_carousel"><div class="n3-top"><b>Món mới tuần này</b><span class="n3-sup"></span></div><div class="n3-sc-w"><ul class="n3-sc-r" tabindex="0" aria-label="Món mới, cuộn ngang"><li aria-label="1 trên 5"><div class="n3-sc-c" style="--h:12"><span aria-hidden="true">🍜</span><div><b>Bún bò Huế</b><small>Nước dùng hầm 8 tiếng · 55.000đ</small></div></div></li><li aria-label="2 trên 5"><div class="n3-sc-c" style="--h:45"><span aria-hidden="true">🥖</span><div><b>Bánh mì chảo</b><small>Có thêm pate gan · 45.000đ</small></div></div></li><li aria-label="3 trên 5"><div class="n3-sc-c" style="--h:150"><span aria-hidden="true">🥗</span><div><b>Gỏi cuốn tôm</b><small>Chấm tương đậu phộng · 40.000đ</small></div></div></li><li aria-label="4 trên 5"><div class="n3-sc-c" style="--h:200"><span aria-hidden="true">🍧</span><div><b>Chè khúc bạch</b><small>Ít ngọt, nhiều vải · 30.000đ</small></div></div></li><li aria-label="5 trên 5"><div class="n3-sc-c" style="--h:280"><span aria-hidden="true">☕</span><div><b>Cà phê muối</b><small>Kem mặn tự đánh · 35.000đ</small></div></div></li></ul><div class="n3-sc-fb" hidden><button type="button" class="n3-sc-a" data-d="-1" aria-label="Trước">‹</button><div class="n3-sc-d"></div><button type="button" class="n3-sc-a" data-d="1" aria-label="Sau">›</button></div></div></div>`,
 js(r){
  const nat=!!(window.CSS&&CSS.supports&&CSS.supports('selector(::scroll-marker)')),sup=r.querySelector('.n3-sup');
  sup.dataset.ok=nat;sup.textContent=nat?'✓ Chấm và nút do trình duyệt tạo, 0 dòng JS':'↺ Chưa hỗ trợ, JS dựng chấm và nút';
  if(nat)return;
  const sc=r.querySelector('.n3-sc-r'),fb=r.querySelector('.n3-sc-fb'),dots=fb.querySelector('.n3-sc-d'),[pv,nx]=fb.querySelectorAll('.n3-sc-a'),L=[...sc.children];let cur=0;
  fb.hidden=false;dots.innerHTML=L.map((_,i)=>'<button type="button" aria-label="Món '+(i+1)+'" aria-current="'+(i===0)+'"></button>').join('');const DB=[...dots.children];
  const go=i=>{i=Math.max(0,Math.min(L.length-1,i));sc.scrollTo({left:L[i].offsetLeft-(sc.clientWidth-L[i].offsetWidth)/2,behavior:'smooth'})};
  const mark=i=>{cur=i;DB.forEach((b,k)=>b.setAttribute('aria-current',String(k===i)));pv.disabled=i===0;nx.disabled=i===L.length-1};
  DB.forEach((b,i)=>b.addEventListener('click',()=>go(i)));[pv,nx].forEach(b=>b.addEventListener('click',()=>go(cur+ +b.dataset.d)));mark(0);
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mark(L.indexOf(e.target))}),{root:sc,threshold:.6});L.forEach(l=>io.observe(l))}}
},

/* 6 ── interestfor + popover=hint */
{g:'fresh',n:'Thẻ hồ sơ khi rê · interestfor',d:'Rê chuột hoặc focus vào tên là hiện thẻ hồ sơ, rời ra thì tắt sau một nhịp, Esc để đóng, chạm trên điện thoại cũng mở. Trình duyệt có interestfor và popover="hint" (Chrome 142) lo hết độ trễ, phím và vị trí bám theo tên. Chỗ khác JS giữ đúng các độ trễ đó.',
 b:X3FR,css:`.n3-hc p{margin:0;font-size:15px;line-height:1.7}.n3-hc-t{color:#9c2f1a;font-weight:700;text-decoration:underline dotted;text-underline-offset:3px;interest-delay:.35s .2s}.n3-hc-t:focus-visible{outline:2px solid #1a1210;outline-offset:2px;border-radius:4px}
.n3-hc-c{margin:0;inset:auto;position-area:bottom span-right;position-try-fallbacks:flip-block,flip-inline;margin-top:8px;width:264px;padding:14px;border:1.5px solid #e2d8d2;border-radius:16px;background:#fff;color:#1a1210;box-shadow:0 18px 40px rgba(26,18,16,.18);font:400 14px/1.45 Archivo,system-ui,sans-serif;opacity:0;translate:0 -4px;transition:opacity .18s,translate .18s,display .18s allow-discrete,overlay .18s allow-discrete}.n3-hc-c:popover-open,.n3-hc-c.on{opacity:1;translate:none}@starting-style{.n3-hc-c:popover-open{opacity:0;translate:0 -4px}}.n3-hc-c[hidden]{display:none}
.n3-hc-c header{display:flex;gap:10px;align-items:center}.n3-hc-c header i{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;color:#fff;font-style:normal;font-weight:800}.n3-hc-c header small{display:block;color:#7a6a64}.n3-hc-c dl{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:12px 0}.n3-hc-c dt{font-size:11px;color:#7a6a64}.n3-hc-c dd{margin:0;font-weight:800;font-variant-numeric:tabular-nums}.n3-hc-o{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:#2e6b3f;font-weight:700}.n3-hc-o::before{content:'';width:8px;height:8px;border-radius:50%;background:#2e6b3f}`,
 html:`<div class="px-s n3-hc" data-js="x3_hovercard"><div class="n3-top"><b>Rê vào tên người</b><span class="n3-sup"></span></div><p>Phiếu nhập <b>#NK-2291</b> do <a href="#x3hc-q" class="n3-hc-t" interestfor="x3hc-q">@Quân Nguyễn</a> duyệt lúc 08:12, <a href="#x3hc-t" class="n3-hc-t" interestfor="x3hc-t">@Thy Trần</a> kiểm đếm, còn thiếu 2 kiện.</p><div id="x3hc-q" class="n3-hc-c" popover="hint" role="group" aria-label="Hồ sơ Quân Nguyễn"><header><i style="background:#2f6f8f" aria-hidden="true">Q</i><div><b>Quân Nguyễn</b><small>Trưởng kho Q7</small></div></header><dl><div><dt>Phiếu đã duyệt</dt><dd>1.284</dd></div><div><dt>Duyệt trung bình</dt><dd>6 phút</dd></div></dl><span class="n3-hc-o">Đang trong ca</span></div><div id="x3hc-t" class="n3-hc-c" popover="hint" role="group" aria-label="Hồ sơ Thy Trần"><header><i style="background:#5b6b2e" aria-hidden="true">T</i><div><b>Thy Trần</b><small>Thủ kho · khu B, C</small></div></header><dl><div><dt>Kiện đã đếm</dt><dd>9.310</dd></div><div><dt>Sai lệch</dt><dd>0,2%</dd></div></dl><span class="n3-hc-o">Đang trong ca</span></div></div>`,
 js(r){
  const A=window.HTMLAnchorElement,nat=!!(A&&'interestForElement' in A.prototype),pop=!!HTMLElement.prototype.showPopover,anc=!!(window.CSS&&CSS.supports&&CSS.supports('position-area','bottom')),sup=r.querySelector('.n3-sup');
  sup.dataset.ok=nat;sup.textContent=nat?'✓ interestfor chạy thật':'↺ Chưa hỗ trợ, JS giữ độ trễ và phím';
  const T=[...r.querySelectorAll('.n3-hc-t')];
  const isOpen=c=>pop?c.matches(':popover-open'):!c.hidden;
  const place=(t,c)=>{if(anc)return;const b=t.getBoundingClientRect();c.style.position='fixed';c.style.left=Math.max(8,Math.min(innerWidth-272,b.left))+'px';c.style.top=(b.bottom+8)+'px'};
  const open=(t,c)=>{if(isOpen(c))return;T.forEach(x=>{const o=r.querySelector('#'+x.getAttribute('interestfor'));if(o!==c)close(o)});if(pop){try{c.showPopover({source:t})}catch(e){c.showPopover()}}else{c.hidden=false;c.classList.add('on')}place(t,c);t.setAttribute('aria-expanded','true')};
  const close=c=>{if(!isOpen(c))return;if(pop)c.hidePopover();else{c.hidden=true;c.classList.remove('on')}const t=T.find(x=>x.getAttribute('interestfor')===c.id);t&&t.setAttribute('aria-expanded','false')};
  if(!pop)r.querySelectorAll('.n3-hc-c').forEach(c=>c.hidden=true);
  T.forEach(t=>{const c=r.querySelector('#'+t.getAttribute('interestfor'));let ti=0;t.setAttribute('aria-expanded','false');
   t.addEventListener('click',e=>{e.preventDefault();clearTimeout(ti);isOpen(c)?close(c):open(t,c)});
   if(nat)return;
   const later=(f,ms)=>{clearTimeout(ti);ti=setTimeout(f,ms)},keep=()=>clearTimeout(ti),hide=()=>later(()=>close(c),200);
   t.addEventListener('pointerenter',()=>later(()=>open(t,c),350));t.addEventListener('focus',()=>later(()=>open(t,c),350));t.addEventListener('pointerleave',hide);t.addEventListener('blur',hide);
   c.addEventListener('pointerenter',keep);c.addEventListener('focusin',keep);c.addEventListener('pointerleave',hide);c.addEventListener('focusout',hide)});
  r.addEventListener('keydown',e=>{if(e.key==='Escape')r.querySelectorAll('.n3-hc-c').forEach(close)})}
},

/* 7 ── customizable select */
{g:'fresh',n:'Select tự trang trí · appearance: base-select',d:'Vẫn là thẻ select thật nên phím, điện thoại, trình đọc màn hình và form đều chạy sẵn, nhưng giờ tô được từng dòng, có chấm màu, dấu tick, mũi tên xoay, danh sách mở ra có hiệu ứng. Chrome 135 trở lên; trình duyệt khác thấy select thường, vẫn chọn được.',
 b:X3FR,css:`.n3-bs-l{display:block;font-weight:700;font-size:13px;margin-bottom:6px}.n3-bs-s{min-height:46px;width:100%;max-width:320px;border:1.5px solid #e2d8d2;border-radius:12px;padding:0 12px;font:inherit;font-size:15px;background:#fff;color:#1a1210}.n3-bs-s:focus-visible{outline:2px solid #1a1210;outline-offset:2px}
@supports (appearance:base-select){.n3-bs-s,.n3-bs-s::picker(select){appearance:base-select}.n3-bs-s{display:flex;align-items:center;gap:8px;transition:border-color .15s}.n3-bs-s:open{border-color:#1a1210}
.n3-bs-s::picker-icon{content:'';width:8px;height:8px;border:solid #1a1210;border-width:0 2px 2px 0;rotate:45deg;translate:0 -2px;transition:rotate .25s,translate .25s}.n3-bs-s:open::picker-icon{rotate:225deg;translate:0 2px}
.n3-bs-s::picker(select){border:1.5px solid #e2d8d2;border-radius:16px;padding:6px;margin-top:6px;background:#fff;box-shadow:0 18px 40px rgba(26,18,16,.16);opacity:0;translate:0 -6px;transition:opacity .2s,translate .2s,display .2s allow-discrete,overlay .2s allow-discrete}.n3-bs-s:open::picker(select){opacity:1;translate:none}@starting-style{.n3-bs-s:open::picker(select){opacity:0;translate:0 -6px}}
.n3-bs-s option{display:flex;gap:10px;align-items:center;padding:9px 10px;border-radius:10px;font-size:15px;min-width:260px}.n3-bs-s option::before,.n3-bs-s selectedcontent::before{content:'';width:10px;height:10px;border-radius:50%;background:var(--c);flex:none}.n3-bs-s selectedcontent{display:flex;gap:8px;align-items:center}.n3-bs-s selectedcontent::before{background:var(--sel,#2f6f8f)}.n3-bs-s option:hover,.n3-bs-s option:focus-visible{background:#f6f1ee;outline:0}.n3-bs-s option:checked{font-weight:800}.n3-bs-s option::checkmark{content:'✓';order:1;margin-left:auto}
@supports (z-index:sibling-index()){.n3-bs-s:open option{animation:n3bsin .22s both;animation-delay:calc(sibling-index() * 25ms)}}}
@keyframes n3bsin{from{opacity:0;translate:0 -4px}}`,
 html:`<div class="px-s n3-bs" data-js="x3_select"><div class="n3-top"><b>Đổi trạng thái đơn</b><span class="n3-sup"></span></div><label class="n3-bs-l" for="x3bs">Trạng thái đơn #DH-5521</label><select id="x3bs" class="n3-bs-s"><button><selectedcontent></selectedcontent></button><option value="new" style="--c:#2f6f8f" selected>Mới tạo</option><option value="pick" style="--c:#8a6512">Đang soạn hàng</option><option value="ship" style="--c:#7a4f8f">Đang giao</option><option value="done" style="--c:#2e6b3f">Đã giao</option><option value="back" style="--c:#C81E16">Bị trả về</option></select><p class="px-m n3-bs-o" aria-live="polite" style="margin:10px 0 0"></p></div>`,
 js(r){
  const ok=!!(window.CSS&&CSS.supports&&CSS.supports('appearance','base-select')),sup=r.querySelector('.n3-sup'),s=r.querySelector('select'),o=r.querySelector('.n3-bs-o');
  sup.dataset.ok=ok;sup.textContent=ok?'✓ Select tự trang trí chạy thật':'↺ Chưa hỗ trợ, đang là select thường';
  const set=say=>{const op=s.options[s.selectedIndex];s.style.setProperty('--sel',op.style.getPropertyValue('--c'));if(say)o.textContent='Đã chuyển đơn sang: '+op.textContent};
  s.addEventListener('change',()=>set(1));set(0)}
},

/* 8 ── invoker commands + closedby + @starting-style */
{g:'fresh',n:'Hộp thoại mở bằng commandfor · thông báo xếp chồng',d:'Nút mở hộp thoại bằng commandfor và command, bấm ra ngoài hay Esc để đóng nhờ closedby="any", nút Huỷ và Xoá đóng bằng form method="dialog". Cả bước mở lẫn đóng không cần JS, hiệu ứng vào ra bằng @starting-style. Thông báo xếp chồng theo sibling-index(), rê vào thì xoè ra và dừng đếm giờ.',
 b:X3FR,css:`.n3-dl-d{border:0;border-radius:18px;padding:20px;width:min(360px,calc(100% - 32px));box-shadow:0 30px 60px rgba(26,18,16,.3);color:#1a1210;font:400 15px/1.5 Archivo,system-ui,sans-serif;opacity:0;scale:.94;transition:opacity .22s,scale .22s,display .22s allow-discrete,overlay .22s allow-discrete}.n3-dl-d[open]{opacity:1;scale:1}@starting-style{.n3-dl-d[open]{opacity:0;scale:.94}}.n3-dl-d::backdrop{background:rgba(26,18,16,0);transition:background .22s,display .22s allow-discrete,overlay .22s allow-discrete}.n3-dl-d[open]::backdrop{background:rgba(26,18,16,.45)}@starting-style{.n3-dl-d[open]::backdrop{background:rgba(26,18,16,0)}}.n3-dl-d h4{margin:0 0 6px;font-size:18px}.n3-dl-d p{margin:0 0 16px;color:#5b4c47}.n3-dl-b{display:flex;gap:8px;justify-content:flex-end}.n3-dl-b button{font:inherit;cursor:pointer}.n3-dl-x{background:#C81E16!important}
.n3-dl-t{list-style:none;margin:16px 0 0;padding:0;min-height:170px;display:grid;align-items:end}.n3-dl-t li{grid-area:1/1;--k:calc(var(--n,1) - 1 - var(--i,0));translate:0 calc(var(--k) * -12px);scale:calc(1 - var(--k) * .06);opacity:calc(1 - var(--k) * .3);transition:translate .3s cubic-bezier(.2,0,0,1),scale .3s,opacity .3s;background:#1a1210;color:#fff;border-radius:12px;padding:8px 8px 8px 14px;display:flex;align-items:center;gap:10px;font-size:14px;box-shadow:0 10px 24px rgba(26,18,16,.22)}.n3-dl-t li span{flex:1}.n3-dl-t li button{border:0;background:#ffffff26;color:#fff;border-radius:8px;min-height:30px;padding:0 10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
@supports (z-index:sibling-index()){.n3-dl-t li{--i:calc(sibling-index() - 1);--n:sibling-count()}}
@starting-style{.n3-dl-t li{opacity:0;translate:0 24px}}.n3-dl-t li.out{opacity:0;translate:0 24px}.n3-dl-t:hover li,.n3-dl-t:focus-within li{translate:0 calc(var(--k) * -54px);scale:1;opacity:1}`,
 html:`<div class="px-s n3-dl" data-js="x3_dialog"><div class="n3-top"><b>Dọn phiếu nháp</b><span class="n3-sup"></span></div><p class="px-m" style="margin:0 0 12px">Có 3 phiếu nháp cũ hơn 30 ngày.</p><div class="n3-row"><button type="button" class="px-b" commandfor="x3dl" command="show-modal">Xoá 3 phiếu nháp</button><button type="button" class="px-g" data-a="save">Lưu nháp mới</button></div><dialog id="x3dl" class="n3-dl-d" closedby="any" aria-labelledby="x3dl-h"><h4 id="x3dl-h">Xoá 3 phiếu nháp?</h4><p>Phiếu sẽ nằm trong thùng rác 30 ngày, trong thời gian đó khôi phục được.</p><form method="dialog" class="n3-dl-b"><button class="px-g" value="no" autofocus>Huỷ</button><button class="px-b n3-dl-x" value="ok">Xoá</button></form></dialog><ol class="n3-dl-t" aria-live="polite" aria-label="Thông báo"></ol></div>`,
 js(r){
  const d=r.querySelector('dialog'),t=r.querySelector('.n3-dl-t'),op=r.querySelector('[commandfor]'),B=window.HTMLButtonElement,D=window.HTMLDialogElement,sup=r.querySelector('.n3-sup');
  const cmd=!!(B&&'command' in B.prototype),cb=!!(D&&'closedBy' in D.prototype),nat=!!(window.CSS&&CSS.supports&&CSS.supports('z-index','sibling-index()'));
  sup.dataset.ok=cmd;sup.textContent=cmd?'✓ Mở đóng bằng HTML, không JS':'↺ Chưa có commandfor, JS mở thay';
  const show=()=>{if(d.showModal)d.showModal();else d.setAttribute('open','')},hide=v=>{if(d.close)d.close(v);else{d.removeAttribute('open');d.returnValue=v;d.dispatchEvent(new Event('close'))}};
  if(!cmd)op.addEventListener('click',show);
  if(!cb)d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)hide('no')}});
  if(!d.showModal)d.querySelector('form').addEventListener('submit',e=>{e.preventDefault();hide(e.submitter?e.submitter.value:'no')});
  const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);let paused=false;
  const idx=()=>{if(nat)return;const a=[...t.children].filter(x=>!x.classList.contains('out'));a.forEach((e,i)=>{e.style.setProperty('--i',i);e.style.setProperty('--n',a.length)})};
  const drop=li=>{if(li.classList.contains('out'))return;li.classList.add('out');idx();setTimeout(()=>{li.remove();idx()},RM?0:320)};
  const toast=(txt,undo)=>{const li=document.createElement('li');li.innerHTML='<span></span>'+(undo?'<button type="button">Hoàn tác</button>':'');li.firstChild.textContent=txt;li.left=5000;t.append(li);tk||(tk=setInterval(tick,500));
   const live=[...t.children].filter(x=>!x.classList.contains('out'));if(live.length>3)drop(live[0]);idx();
   if(undo)li.querySelector('button').addEventListener('click',()=>{drop(li);toast('Đã khôi phục 3 phiếu nháp')})};
  /* đồng hồ chỉ chạy khi đang có thông báo, hết thông báo thì tự tắt */
  let tk=0;const tick=()=>{if(paused||document.hidden)return;const L=[...t.children].filter(li=>!li.classList.contains('out'));L.forEach(li=>{li.left-=500;if(li.left<=0)drop(li)});if(!L.some(li=>li.left>0)){clearInterval(tk);tk=0}};
  t.addEventListener('pointerenter',()=>paused=true);t.addEventListener('pointerleave',()=>paused=t.contains(document.activeElement));t.addEventListener('focusin',()=>paused=true);t.addEventListener('focusout',e=>{if(!t.contains(e.relatedTarget))paused=false});
  d.addEventListener('close',()=>{if(d.returnValue==='ok')toast('Đã xoá 3 phiếu nháp',1);d.returnValue='';op.focus()});
  r.querySelector('[data-a=save]').addEventListener('click',()=>toast('Đã lưu nháp lúc '+new Date().toTimeString().slice(0,5)))}
},

/* 9 ── scroll-triggered + scroll-driven */
{g:'fresh',n:'Hiện khi cuộn tới · không cần JS',d:'Thanh tiến độ chạy theo vị trí cuộn bằng animation-timeline: scroll() (giờ có ở mọi trình duyệt lớn). Từng khối trượt vào và con số đếm lên khi cuộn tới nhờ timeline-trigger và animation-trigger (Chrome 146), cuộn ngược thì chạy lùi. Con số đếm bằng @property kiểu số nguyên, không có setInterval. Chỗ chưa hỗ trợ dùng IntersectionObserver; không có gì thì số vẫn hiện đủ.',
 b:X3FR,css:`@property --n3v{syntax:'<integer>';inherits:false;initial-value:0}
.n3-st-v{position:relative;height:330px;overflow:auto;border-radius:14px;background:#f6f1ee;overscroll-behavior:contain}.n3-st-v:focus-visible{outline:2px solid #1a1210;outline-offset:2px}.n3-st-pg{position:sticky;top:0;z-index:2;height:5px;background:#C81E16;transform-origin:0 50%;scale:var(--p,0) 1}@supports (animation-timeline:scroll()){.n3-st-pg{animation:n3stp linear both;animation-timeline:scroll()}}@keyframes n3stp{from{scale:0 1}to{scale:1 1}}
.n3-st-h{height:150px;display:grid;place-items:center;color:#7a6a64;font-size:14px}.n3-st-i{margin:0 14px 140px;padding:18px;border-radius:16px;background:#fff;box-shadow:0 8px 20px rgba(26,18,16,.08);transition:opacity .5s,translate .5s cubic-bezier(.2,0,0,1)}.n3-st-i:last-child{margin-bottom:60px}
.n3-st-n{display:block;font-size:42px;font-weight:900;line-height:1;font-variant-numeric:tabular-nums;--n3v:var(--to);counter-reset:n3v var(--n3v);transition:--n3v 1.2s cubic-bezier(.2,0,0,1)}.n3-st-n::after{content:counter(n3v) var(--suf,'')}.n3-st-i span{color:#5b4c47;font-size:14px}
.n3-st.js .n3-st-i:not(.in){opacity:0;translate:0 26px}.n3-st.js .n3-st-i:not(.in) .n3-st-n{--n3v:0}
@supports (timeline-trigger-name:--t){.n3-st-i{timeline-trigger:--n3t view() entry 100% exit 0%;animation:n3str .6s cubic-bezier(.2,0,0,1) both;animation-trigger:--n3t play-forwards play-backwards}.n3-st-n{animation:n3stc 1.2s cubic-bezier(.2,0,0,1) both;animation-trigger:--n3t play-forwards play-backwards}}
@keyframes n3str{from{opacity:0;translate:0 26px}}@keyframes n3stc{from{--n3v:0}to{--n3v:var(--to)}}`,
 html:`<div class="px-s n3-st" data-js="x3_scrolltrigger"><div class="n3-top"><b>Báo cáo tháng 11</b><span class="n3-sup"></span></div><div class="n3-st-v" tabindex="0" aria-label="Báo cáo, cuộn xuống để xem"><div class="n3-st-pg" aria-hidden="true"></div><div class="n3-st-h">Cuộn xuống ↓</div><section class="n3-st-i"><b class="n3-st-n" style="--to:1284" aria-hidden="true"></b><span class="n3-sr">1284</span><span>đơn giao trong tháng</span></section><section class="n3-st-i"><b class="n3-st-n" style="--to:97;--suf:'%'" aria-hidden="true"></b><span class="n3-sr">97 phần trăm</span><span>đơn đúng hẹn</span></section><section class="n3-st-i"><b class="n3-st-n" style="--to:42;--suf:' phút'" aria-hidden="true"></b><span class="n3-sr">42 phút</span><span>soạn hàng trung bình mỗi đơn</span></section><section class="n3-st-i"><b class="n3-st-n" style="--to:3" aria-hidden="true"></b><span class="n3-sr">3</span><span>sự cố, giảm từ 11 của tháng trước</span></section></div></div>`,
 js(r){
  const C=window.CSS&&CSS.supports?CSS.supports.bind(CSS):()=>false,trig=C('timeline-trigger-name','--t'),sda=C('animation-timeline','scroll()'),v=r.querySelector('.n3-st-v'),pg=r.querySelector('.n3-st-pg'),sup=r.querySelector('.n3-sup');
  sup.dataset.ok=trig;sup.textContent=trig?'✓ Kích hoạt theo cuộn chạy bằng CSS':'↺ Chưa hỗ trợ, IntersectionObserver thay';
  if(!trig&&'IntersectionObserver' in window){r.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{root:v,threshold:.35});r.querySelectorAll('.n3-st-i').forEach(s=>io.observe(s))}
  if(!sda){let raf=0;v.addEventListener('scroll',()=>{raf||(raf=requestAnimationFrame(()=>{raf=0;const m=v.scrollHeight-v.clientHeight;pg.style.setProperty('--p',m>0?(v.scrollTop/m).toFixed(3):0)}))},{passive:true})}}
},

/* 10 ── contrast-color() */
{g:'fresh',n:'Chữ tự chọn đen hay trắng · contrast-color()',d:'Đổi màu nền là chữ tự chuyển đen hoặc trắng cho dễ đọc, không cần đặt tay từng nhãn. Chrome 147 làm bằng contrast-color(); chỗ khác JS tính độ sáng theo WCAG rồi chọn. Bên dưới luôn hiện tỉ lệ tương phản và mức đạt.',
 b:X3FR,css:`.n3-cc-g{display:flex;gap:8px;flex-wrap:wrap}.n3-cc-x{background:var(--c);color:var(--fg,#fff);border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px}.n3-cc-big{margin-top:14px;border-radius:16px;padding:22px 18px;background:var(--c);color:var(--fg,#fff);transition:background .2s,color .2s}.n3-cc-big b{display:block;font-size:22px}.n3-cc-big small{font-size:13px;opacity:.85}
@supports (color:contrast-color(red)){.n3-cc-x,.n3-cc-big{color:contrast-color(var(--c))}}
.n3-cc-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-top:12px}.n3-cc-k label{display:grid;gap:4px;font-size:13px;font-weight:700}.n3-cc-k input{accent-color:#1a1210}`,
 html:`<div class="px-s n3-cc" data-js="x3_contrast"><div class="n3-top"><b>Nhãn trạng thái tự đổi màu chữ</b><span class="n3-sup"></span></div><div class="n3-cc-g"><span class="n3-cc-x" style="--c:#C81E16">Khẩn</span><span class="n3-cc-x" style="--c:#f2c14e">Chờ duyệt</span><span class="n3-cc-x" style="--c:#2f6f8f">Đang giao</span><span class="n3-cc-x" style="--c:#9be3c3">Đã nhận</span><span class="n3-cc-x" style="--c:#5b6b2e">Kho lạnh</span><span class="n3-cc-x" style="--c:#ffd6e0">Quà tặng</span><span class="n3-cc-x" style="--c:#1a1210">Lưu trữ</span><span class="n3-cc-x" style="--c:#e8e8e8">Nháp</span></div><div class="n3-cc-big"><b>Màu thương hiệu của bạn</b><small class="n3-cc-r"></small></div><div class="n3-cc-k"><label>Sắc độ <input type="range" min="0" max="360" value="4" data-v="h"></label><label>Độ sáng <input type="range" min="8" max="96" value="44" data-v="l"></label></div></div>`,
 js(r){
  const ok=!!(window.CSS&&CSS.supports&&CSS.supports('color','contrast-color(red)')),sup=r.querySelector('.n3-sup'),big=r.querySelector('.n3-cc-big'),out=r.querySelector('.n3-cc-r'),[hI,lI]=r.querySelectorAll('input');
  sup.dataset.ok=ok;sup.textContent=ok?'✓ contrast-color() chạy thật':'↺ Chưa hỗ trợ, JS tính độ sáng';
  const lin=c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4},lum=([R,G,B])=>.2126*lin(R)+.7152*lin(G)+.0722*lin(B);
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const hsl=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return [f(0),f(8),f(4)].map(x=>Math.round(x*255))};
  const pick=rgb=>{const L=lum(rgb),cw=1.05/(L+.05),cb=(L+.05)/.05;return cb>=cw?['#000',cb]:['#fff',cw]};
  r.querySelectorAll('.n3-cc-x').forEach(x=>{const[fg]=pick(hex(x.style.getPropertyValue('--c').trim()));if(!ok)x.style.setProperty('--fg',fg)});
  const upd=()=>{const h=+hI.value,l=+lI.value,c='hsl('+h+' 72% '+l+'%)',[fg,ratio]=pick(hsl(h,72,l));big.style.setProperty('--c',c);if(!ok)big.style.setProperty('--fg',fg);
   const q=ratio>=7?'đạt AAA':ratio>=4.5?'đạt AA':ratio>=3?'chỉ đủ cho chữ lớn':'chưa đạt';out.textContent='Chữ '+(fg==='#000'?'đen':'trắng')+' · tương phản '+ratio.toFixed(1).replace('.',',')+':1 · '+q};
  r.addEventListener('input',upd);upd()}
},
/* 11 ── Đôi mắt nhìn theo */
{g:'fresh',n:'Đôi mắt nhìn theo con trỏ · trang 404',d:'Hai con mắt dõi theo chuột, khi bạn gõ thì nhìn xuống chỗ con trỏ chữ, đứng yên 4 giây thì liếc quanh, thỉnh thoảng chớp. Gom sự kiện chuột vào một khung hình, đọc vị trí hai mắt trước rồi mới ghi style, rời màn hình thì ngừng tính. Giảm chuyển động: mắt vẫn nhìn theo nhưng không liếc, không chớp.',
 b:X3FR,css:`.n3-ey{text-align:center;max-width:440px;margin:auto}.n3-ey-f{display:flex;gap:14px;justify-content:center;margin:4px 0 12px}.n3-ey-e{width:66px;height:66px;border-radius:50%;background:#fff;border:3px solid #1a1210;display:grid;place-items:center;overflow:hidden;animation:n3eyb 5.5s infinite}.n3-ey-e+.n3-ey-e{animation-delay:.04s}@keyframes n3eyb{0%,44%,48%,100%{scale:1 1}46%{scale:1 .08}}
.n3-ey-e i{width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff 0 3px,#1a1210 4px);translate:var(--x,0) var(--y,0);transition:translate .09s linear}.n3-ey.idle .n3-ey-e i{animation:n3eyw 5s ease-in-out infinite}@keyframes n3eyw{0%,100%{translate:0 0}20%{translate:-15px -5px}45%{translate:14px -3px}70%{translate:4px 12px}}
.n3-ey.huh .n3-ey-e{animation:n3eyh .5s}@keyframes n3eyh{30%{scale:1.15 .85}60%{scale:.95 1.08}}
.n3-ey h4{margin:0 0 4px;font-size:20px}.n3-ey-s{display:flex;gap:8px;margin-top:14px}.n3-ey-s .px-in{flex:1}.n3-ey-m{min-height:20px;margin:8px 0 0;font-size:13px;color:#7a6a64}`,
 html:`<div class="px-s n3-ey" data-js="x3_eyes"><div class="n3-ey-f" aria-hidden="true"><span class="n3-ey-e"><i></i></span><span class="n3-ey-e"><i></i></span></div><h4>Ơ, trang này đi đâu mất rồi</h4><p class="px-m" style="margin:0">Lỗi 404. Hai con mắt cũng đang tìm giúp bạn.</p><form class="n3-ey-s" role="search"><input class="px-in" aria-label="Tìm trong kho" placeholder="Tìm món, đơn, người…"><button class="px-b">Tìm</button></form><p class="n3-ey-m" aria-live="polite"></p></div>`,
 js(r){
  const E=[...r.querySelectorAll('.n3-ey-e')],I=E.map(e=>e.firstElementChild),q=r.querySelector('input'),msg=r.querySelector('.n3-ey-m');
  const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);let px=null,py=0,raf=0,vis=true,idle=0;
  const look=()=>{raf=0;if(px===null)return;const B=E.map(e=>e.getBoundingClientRect());B.forEach((b,k)=>{const dx=px-(b.left+b.width/2),dy=py-(b.top+b.height/2),d=Math.hypot(dx,dy)||1,m=Math.min(17,d/5);I[k].style.setProperty('--x',(dx/d*m).toFixed(1)+'px');I[k].style.setProperty('--y',(dy/d*m).toFixed(1)+'px')})};
  const at=(x,y)=>{px=x;py=y;r.classList.remove('idle');clearTimeout(idle);if(!RM)idle=setTimeout(()=>{r.classList.add('idle');I.forEach(i=>{i.style.removeProperty('--x');i.style.removeProperty('--y')})},4000);raf||(raf=requestAnimationFrame(look))};
  const mv=e=>at(e.clientX,e.clientY),on=v=>{if(v===vis)return;vis=v;document[(v?'add':'remove')+'EventListener']('pointermove',mv,{passive:true})};vis=false;on(true);
  if('IntersectionObserver' in window)new IntersectionObserver(es=>on(es[0].isIntersecting)).observe(r);
  const caret=()=>{const b=q.getBoundingClientRect();at(b.left+Math.min(b.width-10,14+q.value.length*8),b.top+b.height/2)};
  q.addEventListener('input',caret);q.addEventListener('focus',caret);
  r.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const v=q.value.trim();r.classList.remove('huh');void r.offsetWidth;r.classList.add('huh');msg.textContent=v?'Đang tìm “'+v+'”… (bản mẫu, chưa nối dữ liệu)':'Gõ gì đó đã, mắt mình chưa đọc được suy nghĩ 👀';if(!v)q.focus()});
  if(!RM)r.classList.add('idle')}
},

/* 12 ── Mascot che mắt */
{g:'fresh',n:'Mascot che mắt khi nhập mật khẩu',d:'Chú chấm đỏ nhìn theo chữ bạn gõ ở ô email, tới ô mật khẩu thì lấy tay che mắt, bật Hiện mật khẩu thì hé một tay ra nhìn trộm. Sai thì lắc đầu và báo lỗi rõ ràng ngay dưới ô, đúng thì nhảy lên cười. Hình tự vẽ bằng SVG, chỉ đổi translate nên nhẹ. Form vẫn chuẩn: nhãn thật, autocomplete đúng, lỗi gắn vào ô bằng aria-describedby.',
 b:X3FR,css:`.n3-sh{max-width:360px;margin:auto}.n3-sh-m{display:block;width:150px;height:112px;margin:0 auto 8px;overflow:hidden}.n3-sh-al,.n3-sh-ar{translate:0 64px;transition:translate .38s cubic-bezier(.3,1.4,.5,1)}.n3-sh.cover .n3-sh-al,.n3-sh.cover .n3-sh-ar{translate:0 0}.n3-sh.peek .n3-sh-ar{translate:0 20px}.n3-sh-p{translate:var(--x,0) var(--y,0);transition:translate .15s}.n3-sh-hp{opacity:0}.n3-sh.ok .n3-sh-hp{opacity:1}.n3-sh.ok .n3-sh-mo{opacity:0}.n3-sh.ok .n3-sh-b{animation:n3shj .6s}.n3-sh.no .n3-sh-m{animation:n3shs .42s}@keyframes n3shj{40%{translate:0 -10px}}@keyframes n3shs{20%,60%{translate:-7px 0}40%,80%{translate:7px 0}}
.n3-sh-f{display:grid;gap:10px}.n3-sh-f label{display:grid;gap:4px;font-size:13px;font-weight:700}.n3-sh-f .px-in[aria-invalid=true]{border-color:#C81E16}.n3-sh-c{display:flex!important;grid-auto-flow:column;align-items:center;gap:8px!important;font-weight:500!important}.n3-sh-c input{accent-color:#1a1210;width:17px;height:17px;margin:0}.n3-sh-er{min-height:18px;margin:0;font-size:13px;color:#b3261e}.n3-sh-er.good{color:#2e6b3f}`,
 html:`<div class="px-s n3-sh" data-js="x3_shy"><svg class="n3-sh-m" viewBox="0 0 160 120" aria-hidden="true"><ellipse cx="80" cy="113" rx="40" ry="5" fill="#1a1210" fill-opacity=".12"/><g class="n3-sh-b"><circle cx="80" cy="64" r="44" fill="#C81E16"/><circle cx="62" cy="56" r="11" fill="#fff"/><circle cx="98" cy="56" r="11" fill="#fff"/><g class="n3-sh-p"><circle cx="62" cy="56" r="5" fill="#1a1210"/><circle cx="98" cy="56" r="5" fill="#1a1210"/></g><circle cx="50" cy="74" r="6" fill="#ff8f86"/><circle cx="110" cy="74" r="6" fill="#ff8f86"/><path class="n3-sh-mo" d="M71 82 Q80 88 89 82" stroke="#1a1210" stroke-width="4" fill="none" stroke-linecap="round"/><path class="n3-sh-hp" d="M67 80 Q80 98 93 80 Z" fill="#1a1210"/></g><g class="n3-sh-al"><ellipse cx="60" cy="58" rx="18" ry="14" fill="#9e160f"/></g><g class="n3-sh-ar"><ellipse cx="100" cy="58" rx="18" ry="14" fill="#9e160f"/></g></svg><form class="n3-sh-f" novalidate><label>Email<input class="px-in" type="email" autocomplete="username" aria-describedby="x3sh-er" placeholder="ban@congty.vn"></label><label>Mật khẩu<input class="px-in" type="password" autocomplete="current-password" aria-describedby="x3sh-er"></label><label class="n3-sh-c"><input type="checkbox"> Hiện mật khẩu</label><p class="n3-sh-er" id="x3sh-er" aria-live="polite"></p><button class="px-b">Đăng nhập</button></form></div>`,
 js(r){
  const f=r.querySelector('form'),[em,pw,sh]=f.querySelectorAll('input'),er=r.querySelector('.n3-sh-er'),P=r.querySelector('.n3-sh-p');let t=0;
  const mode=s=>{r.classList.toggle('cover',s==='cover'||s==='peek');r.classList.toggle('peek',s==='peek')};
  const eyes=(x,y)=>{P.style.setProperty('--x',x+'px');P.style.setProperty('--y',y+'px')};
  const watch=()=>{mode('watch');eyes((-5+10*Math.min(1,em.value.length/26)).toFixed(1),4)};
  em.addEventListener('focus',watch);em.addEventListener('input',watch);
  const hide=()=>mode(sh.checked?'peek':'cover');pw.addEventListener('focus',hide);
  sh.addEventListener('change',()=>{pw.type=sh.checked?'text':'password';if(document.activeElement===pw||document.activeElement===sh)hide()});sh.addEventListener('focus',hide);
  f.addEventListener('focusout',e=>{if(!f.contains(e.relatedTarget)){mode('idle');eyes(0,0)}});
  const kick=c=>{r.classList.remove('ok','no');void r.offsetWidth;r.classList.add(c)};
  f.addEventListener('submit',e=>{e.preventDefault();clearTimeout(t);const bad=[];em.setAttribute('aria-invalid',String(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())));pw.setAttribute('aria-invalid',String(pw.value.length<6));
   if(em.getAttribute('aria-invalid')==='true')bad.push('Email chưa đúng dạng, ví dụ ban@congty.vn');if(pw.getAttribute('aria-invalid')==='true')bad.push('Mật khẩu cần ít nhất 6 ký tự');
   er.classList.toggle('good',!bad.length);
   if(bad.length){er.textContent=bad.join('. ')+'.';kick('no');(em.getAttribute('aria-invalid')==='true'?em:pw).focus()}
   else{er.textContent='Chào bạn! Đây là bản mẫu nên không gửi đi đâu cả.';mode('idle');eyes(0,0);kick('ok');t=setTimeout(()=>r.classList.remove('ok'),2600)}})}
},

/* 13 ── Nút dẻo biết than */
{g:'fresh',n:'Nút Lưu dẻo biết than thở',d:'Bấm là nút bẹp xuống rồi nảy lại bằng easing linear() tự vẽ đường lò xo. Bấm liên tục thì nút bắt đầu than, đổi màu, lắc, cuối cùng chảy xệ và nghỉ 3 giây. Bài học thật bên trong: bấm 17 lần vẫn chỉ lưu một lần, và câu báo chỉ đổi ở các mốc nên trình đọc màn hình không bị dội.',
 b:X3FR,css:`.n3-sq{display:grid;justify-items:center;gap:10px;text-align:center;padding:30px 18px}.n3-sq-b{border:0;min-height:58px;padding:0 36px;border-radius:18px;background:#1a1210;color:#fff;font:800 17px Archivo,system-ui,sans-serif;cursor:pointer;transition:scale .6s linear(0,.55 7%,1.13 21%,.95 37%,1.03 54%,.99 74%,1),background .3s,border-radius .4s,translate .4s}.n3-sq-b:active{scale:1.12 .8;transition-duration:.07s;transition-timing-function:ease-out}.n3-sq-b:focus-visible{outline:3px solid #C81E16;outline-offset:3px}.n3-sq-b[aria-disabled=true]{cursor:wait}
.n3-sq[data-m="2"] .n3-sq-b{background:#8a4b12}.n3-sq[data-m="3"] .n3-sq-b{background:#C81E16;animation:n3sqw .35s 2}.n3-sq[data-m="4"] .n3-sq-b{border-radius:18px 18px 42px 42px;translate:0 8px;scale:1.08 .8;background:#7a6a64}@keyframes n3sqw{25%{rotate:-4deg}75%{rotate:4deg}}
.n3-sq-m{min-height:24px;margin:0;font-weight:700}.n3-sq-c{font-size:12px;color:#7a6a64;margin:0;min-height:16px}`,
 html:`<div class="px-s n3-sq" data-js="x3_squish" data-m="1"><button type="button" class="n3-sq-b">Lưu</button><p class="n3-sq-m" aria-live="polite"></p><p class="n3-sq-c"></p><p class="px-m" style="margin:0">Bấm liên tục thử xem.</p></div>`,
 js(r){
  const b=r.querySelector('button'),m=r.querySelector('.n3-sq-m'),c=r.querySelector('.n3-sq-c');let n=0,t=0,busy=0;
  const L=[[1,'Đã lưu ✓',1],[3,'Lưu rồi mà, yên tâm 🙂',1],[6,'Bạn bấm nhanh hơn ổ cứng quay đó',2],[9,'Ui, nhẹ tay thôi 😣',3],[13,'Mình lưu 13 lần rồi, nội dung vẫn y nguyên',3],[17,'Thôi mình đi uống nước, lát quay lại 🫠',4]];
  const reset=()=>{n=0;r.dataset.m=1;c.textContent=''};
  b.addEventListener('click',()=>{if(busy)return;n++;clearTimeout(t);const hit=L.find(l=>l[0]===n);if(hit){m.textContent=hit[1];r.dataset.m=hit[2]}
   c.textContent='Đã bấm '+n+' lần · lưu thật 1 lần';
   if(n>=17){busy=1;b.setAttribute('aria-disabled','true');t=setTimeout(()=>{busy=0;b.removeAttribute('aria-disabled');reset();m.textContent='Mình về rồi. Mọi thứ vẫn được lưu ✓'},3000);return}
   t=setTimeout(reset,2500)})}
},

/* 14 ── Sticker bóc được */
{g:'fresh',n:'Sticker bóc ra lấy mã giảm giá',d:'Rê vào là mép sticker cong lên, kéo sang trái để bóc, quá nửa thì sticker rơi xuống và lộ mã bên dưới, chưa tới thì bật về chỗ cũ. Bàn phím: mũi tên trái bóc dần, Enter bóc luôn. Độ bóc là một biến CSS đăng ký bằng @property nên bật về có lò xo mà không cần vòng lặp JS. Mã bên dưới bị khoá (inert) tới khi lộ ra.',
 b:X3FR,css:`@property --n3p{syntax:'<number>';inherits:true;initial-value:0}
.n3-pk{display:grid;justify-items:center;gap:12px}.n3-pk-w{position:relative;width:260px;height:150px}.n3-pk-u{position:absolute;inset:0;border:2px dashed #d8ccc6;border-radius:16px;display:grid;place-content:center;justify-items:center;gap:6px;text-align:center;background:#faf6f3}.n3-pk-u b{font-size:24px;letter-spacing:.1em}.n3-pk-u small{color:#7a6a64;font-size:12px}
.n3-pk-s{position:absolute;inset:0;border:0;padding:0;background:none;cursor:grab;touch-action:none;--n3p:0;transition:--n3p .55s cubic-bezier(.3,1.5,.6,1),translate .6s cubic-bezier(.5,0,.8,.4),rotate .6s cubic-bezier(.5,0,.8,.4),opacity .6s}.n3-pk-s:hover,.n3-pk-s:focus-visible{--n3p:.08}.n3-pk-s.drag{transition:none;cursor:grabbing}.n3-pk-s:focus-visible{outline:3px solid #1a1210;outline-offset:4px;border-radius:16px}.n3-pk-s.gone{translate:70px 190px;rotate:40deg;opacity:0;pointer-events:none}
.n3-pk-f{position:absolute;inset:0;border-radius:16px;background:radial-gradient(#ffffff38 2px,transparent 2.5px) 0 0/14px 14px,#C81E16;color:#fff;clip-path:inset(0 calc(var(--n3p) * 100%) 0 0 round 16px);display:grid;place-content:center;text-align:center;font:900 24px/1.15 Archivo,system-ui,sans-serif}.n3-pk-f small{font:700 12px Archivo,system-ui,sans-serif;opacity:.85}
.n3-pk-k{position:absolute;inset:0;border-radius:16px 4px 4px 16px;background:linear-gradient(to left,#cfc5c0,#fbf8f6 55%,#e6ddd8);box-shadow:-4px 0 12px rgba(26,18,16,.25);transform-origin:100% 50%;translate:calc(var(--n3p) * -100%) 0;scale:var(--n3p) 1;pointer-events:none}`,
 html:`<div class="px-s n3-pk" data-js="x3_peel"><div class="n3-pk-w"><div class="n3-pk-u" inert><small>Mã giảm 10% cho đơn đầu</small><b>DOT26</b><button type="button" class="px-g n3-pk-cp">Chép mã</button></div><button type="button" class="n3-pk-s" aria-label="Sticker che mã giảm giá. Kéo sang trái hoặc nhấn Enter để bóc"><span class="n3-pk-f" aria-hidden="true">Bóc tôi ra<small>có quà bên dưới</small></span><span class="n3-pk-k" aria-hidden="true"></span></button></div><button type="button" class="px-g" data-a="again" hidden>Dán lại</button><p class="n3-sr" aria-live="polite"></p></div>`,
 js(r){
  const s=r.querySelector('.n3-pk-s'),u=r.querySelector('.n3-pk-u'),cp=r.querySelector('.n3-pk-cp'),ag=r.querySelector('[data-a=again]'),live=r.querySelector('[aria-live]');
  const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);let x0=0,W=260,p=0,moved=0;
  const set=v=>{p=Math.max(0,Math.min(.62,v));s.style.setProperty('--n3p',p.toFixed(3))};
  const back=()=>{s.classList.remove('drag');s.style.removeProperty('--n3p');p=0};
  const off=()=>{s.classList.remove('drag');s.style.removeProperty('--n3p');s.classList.add('gone');u.removeAttribute('inert');ag.hidden=false;live.textContent='Đã bóc sticker. Mã giảm giá DOT26';setTimeout(()=>{s.hidden=true;cp.focus()},RM?0:600)};
  s.addEventListener('pointerdown',e=>{x0=e.clientX;moved=0;W=s.getBoundingClientRect().width||260;s.setPointerCapture&&s.setPointerCapture(e.pointerId);s.classList.add('drag');set(.08)});
  s.addEventListener('pointermove',e=>{if(!s.classList.contains('drag'))return;moved=1;set(.08+(x0-e.clientX)/W)});
  s.addEventListener('pointerup',()=>{if(!s.classList.contains('drag'))return;p>.42?off():back()});s.addEventListener('pointercancel',back);
  s.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();set(p+.12);if(p>.42)off()}else if(e.key==='ArrowRight'){e.preventDefault();set(p-.12);if(!p)back()}});
  s.addEventListener('click',e=>{if(e.detail===0){set(.5);setTimeout(off,RM?0:220)}});
  cp.addEventListener('click',()=>{const done=()=>live.textContent='Đã chép mã DOT26',fail=()=>live.textContent='Không chép được, mã là DOT26';navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText('DOT26').then(done,fail):fail()});
  ag.addEventListener('click',()=>{s.hidden=false;s.classList.remove('gone');back();u.setAttribute('inert','');ag.hidden=true;s.focus();live.textContent='Đã dán lại sticker'})}
},

/* 15 ── Lịch xé */
{g:'fresh',n:'Lịch xé ngày · mỗi tờ một lời nhắn',d:'Bấm nút hoặc kéo tờ lịch xuống là tờ hôm nay bị xé, xoay rồi rơi, tờ ngày mai lộ ra kèm một lời nhắn công sở. Chỉ có 3 tờ trong DOM: tờ rơi xong được ghi ngày mới rồi xếp xuống dưới cùng, xé bao nhiêu cũng không phình trang. Chủ nhật in số đỏ như lịch thật.',
 b:X3FR,css:`.n3-tc{display:grid;justify-items:center;gap:12px}.n3-tc-s{position:relative;width:220px;height:256px;cursor:grab;touch-action:pan-x}.n3-tc-p{position:absolute;inset:0;border-radius:6px 6px 14px 14px;background:#fff;box-shadow:0 2px 0 #e2d8d2,0 10px 24px rgba(26,18,16,.14);display:grid;grid-template-rows:auto 1fr auto;overflow:hidden;transform-origin:8% 0;text-align:center;transition:translate .25s,scale .25s}.n3-tc-p:nth-last-child(2){translate:0 4px;scale:.985}.n3-tc-p:nth-last-child(3){translate:0 8px;scale:.97}
.n3-tc-p header{background:#C81E16;color:#fff;font-weight:800;font-size:13px;letter-spacing:.12em;padding:13px 0 8px;position:relative}.n3-tc-p header::before{content:'';position:absolute;left:0;right:0;top:0;height:6px;background:radial-gradient(circle at 6px 0,#1a1210 2.5px,transparent 3px) 0 0/12px 6px}.n3-tc-p div{align-self:center}.n3-tc-p b{display:block;font-size:92px;line-height:1;font-weight:900;color:#1a1210;font-variant-numeric:tabular-nums}.n3-tc-p.sun b{color:#C81E16}.n3-tc-p span{display:block;font-weight:700;font-size:14px}.n3-tc-p p{margin:0;padding:10px 14px 14px;font-size:12.5px;color:#5b4c47;line-height:1.4;border-top:1px dashed #eee3dd}
.n3-tc-p.pull{translate:0 calc(var(--d,0) * 1px);transition:none}.n3-tc-p.torn{animation:n3tcf .75s cubic-bezier(.5,0,.75,.5) forwards}@keyframes n3tcf{0%{transform:none}22%{transform:rotate(-7deg)}100%{transform:translate(-30px,300px) rotate(-42deg);opacity:0}}`,
 html:`<div class="px-s n3-tc" data-js="x3_tearcal"><div class="n3-tc-s" aria-hidden="true"><div class="n3-tc-p"></div><div class="n3-tc-p"></div><div class="n3-tc-p"></div></div><p class="n3-sr n3-tc-now" aria-live="polite"></p><button type="button" class="px-b">Xé tờ này</button></div>`,
 js(r){
  const st=r.querySelector('.n3-tc-s'),now=r.querySelector('.n3-tc-now'),btn=r.querySelector('button'),RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const WD=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
  const TIP=['Hôm nay hợp để đóng bớt 3 tab trình duyệt.','Họp 15 phút thì đừng để thành 50 phút.','Uống một ly nước trước ly cà phê thứ hai.','Đặt tên file đừng có _final_final2.','Commit nhỏ, ngủ ngon.','Trả lời nốt tin nhắn tồn từ thứ Hai.','Đứng dậy vươn vai, ghế không giận đâu.','Ghi lại một việc làm tốt hôm qua.','Kiểm kho trước, lướt mạng sau.','Hỏi đồng nghiệp một câu không dính tới công việc.','Dọn bàn 5 phút, tìm đồ nhanh gấp đôi.','Sau 5 giờ chiều đừng sửa gì trên hệ thống thật.'];
  const base=new Date();base.setHours(12,0,0,0);let k=0,busy=0;
  const day=n=>{const d=new Date(base);d.setDate(d.getDate()+n);return d};
  const tip=d=>TIP[Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)%TIP.length];
  const fill=(el,n)=>{const d=day(n);el.classList.toggle('sun',d.getDay()===0);el.innerHTML='<header>THÁNG '+(d.getMonth()+1)+' · '+d.getFullYear()+'</header><div><b>'+d.getDate()+'</b><span>'+WD[d.getDay()]+(n===0?' · hôm nay':'')+'</span></div><p>'+tip(d)+'</p>'};
  const say=()=>{const d=day(k);now.textContent=WD[d.getDay()]+' ngày '+d.getDate()+' tháng '+(d.getMonth()+1)+(k===0?', hôm nay':'')+'. '+tip(d)};
  const P=[...st.children];P.forEach((el,i)=>fill(el,2-i));now.textContent='';say();
  const tear=()=>{if(busy)return;busy=1;const top=st.lastElementChild;top.classList.remove('pull');top.style.removeProperty('--d');
   const done=()=>{top.classList.remove('torn');k++;fill(top,k+2);st.prepend(top);busy=0;say()};
   if(RM){done();return}top.classList.add('torn');let ok=0;const fin=()=>{if(ok)return;ok=1;done()};top.addEventListener('animationend',fin,{once:true});setTimeout(fin,820)};
  btn.addEventListener('click',tear);
  let y0=null;st.addEventListener('pointerdown',e=>{if(busy)return;y0=e.clientY;st.setPointerCapture&&st.setPointerCapture(e.pointerId);st.lastElementChild.classList.add('pull')});
  st.addEventListener('pointermove',e=>{if(y0===null)return;st.lastElementChild.style.setProperty('--d',Math.max(0,Math.min(40,(e.clientY-y0)*.6)).toFixed(1))});
  const up=e=>{if(y0===null)return;const d=e.clientY-y0;y0=null;const top=st.lastElementChild;if(d>40)tear();else{top.classList.remove('pull');top.style.removeProperty('--d')}};
  st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up)}
},

/* 16 ── Dây đèn đổi giao diện tối */
{g:'fresh',n:'Kéo dây đèn để bật giao diện tối',d:'Kéo sợi dây xuống rồi thả: đèn tắt, cả thẻ chuyển sang tối bằng một vòng tròn loang ra từ bóng đèn (view transition), dây bật lên nảy như lò xo nhờ linear(). Nhấn Space hoặc Enter cũng giật dây được. Dây là một nút role="switch" có trạng thái bật tắt cho trình đọc màn hình.',
 b:X3FR,css:`@property --n3d{syntax:'<number>';inherits:true;initial-value:0}
.n3-lp{--bgc:#fffaf3;--fgc:#1a1210;--sub:#7a6a64;--card:#fff;position:relative;background:var(--bgc);color:var(--fgc);transition:background .45s,color .45s;overflow:hidden;min-height:300px;padding:22px 96px 22px 22px}.n3-lp.dark{--bgc:#16110f;--fgc:#f3ebe7;--sub:#b5a7a1;--card:#241c19}.n3-lp h4{margin:0 0 6px;font-size:20px}.n3-lp p{margin:0 0 14px;color:var(--sub);font-size:14px;max-width:34ch;transition:color .45s}
.n3-lp-k{display:flex;gap:8px;flex-wrap:wrap}.n3-lp-k span{background:var(--card);border-radius:12px;padding:10px 12px;font-size:13px;transition:background .45s}.n3-lp-k b{display:block;font-size:18px}
.n3-lp-l{position:absolute;top:0;right:30px;width:60px;height:56px;pointer-events:none}.n3-lp-g{transition:opacity .45s}.n3-lp.dark .n3-lp-g{opacity:0}
.n3-lp-c{position:absolute;top:44px;right:54px;width:14px;padding:0;border:0;background:none;display:grid;justify-items:center;cursor:grab;touch-action:none;--n3d:0;transition:--n3d .75s linear(0,1.25 12%,.8 28%,1.08 46%,.97 66%,1)}.n3-lp-c.drag{transition:none;cursor:grabbing}.n3-lp-c i{display:block;width:2px;height:70px;background:var(--fgc);transform-origin:50% 0;scale:1 calc(1 + var(--n3d) / 70);transition:background .45s}.n3-lp-c b{display:block;width:14px;height:20px;border-radius:7px;background:#C81E16;translate:0 calc(var(--n3d) * 1px - 1px)}.n3-lp-c:focus-visible{outline:none}.n3-lp-c:focus-visible b{outline:3px solid #f2c14e;outline-offset:3px}.n3-lp-c.tug{animation:n3lpt .55s}@keyframes n3lpt{35%{--n3d:34}}
::view-transition-new(*.n3lpx){animation:n3lpr .55s ease-out}::view-transition-old(*.n3lpx){animation:none}@keyframes n3lpr{from{clip-path:circle(0 at calc(100% - 60px) 50px)}to{clip-path:circle(160% at calc(100% - 60px) 50px)}}`,
 html:`<div class="px-s n3-lp" data-js="x3_lamp"><svg class="n3-lp-l" viewBox="0 0 60 56" aria-hidden="true"><circle class="n3-lp-g" cx="30" cy="46" r="20" fill="#f2c14e" fill-opacity=".35"/><path d="M8 36 Q30 0 52 36 Z" fill="#1a1210"/><circle cx="30" cy="40" r="8" fill="#f2c14e"/></svg><h4>Ca đêm kho Q7</h4><p>Kéo sợi dây đèn bên phải xuống rồi thả để tắt đèn. Giao diện tối dịu mắt hơn khi trực khuya.</p><div class="n3-lp-k"><span><b>42</b>đơn chờ soạn</span><span><b>3</b>xe đang tới</span><span><b>18°C</b>kho lạnh</span></div><button type="button" class="n3-lp-c" role="switch" aria-checked="false" aria-label="Dây đèn, tắt đèn để dùng giao diện tối"><i></i><b></b></button></div>`,
 js(r){
  const c=r.querySelector('.n3-lp-c'),RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),uid=Math.random().toString(36).slice(2,7);let y0=null,d=0,moved=0;
  const flip=()=>{const go=()=>{const on=r.classList.toggle('dark');c.setAttribute('aria-checked',String(on))};
   if(RM||!document.startViewTransition){go();return}r.style.viewTransitionName='n3lp'+uid;r.style.setProperty('view-transition-class','n3lpx');
   const t=document.startViewTransition(go),clr=()=>{r.style.viewTransitionName='';r.style.removeProperty('view-transition-class')};t.finished.then(clr,clr)};
  const tug=()=>{c.classList.remove('tug');void c.offsetWidth;c.classList.add('tug');setTimeout(flip,RM?0:200)};
  c.addEventListener('pointerdown',e=>{y0=e.clientY;d=0;moved=0;c.setPointerCapture&&c.setPointerCapture(e.pointerId);c.classList.add('drag')});
  c.addEventListener('pointermove',e=>{if(y0===null)return;d=Math.max(0,Math.min(60,(e.clientY-y0)*.8));if(d>3)moved=1;c.style.setProperty('--n3d',d.toFixed(1))});
  const up=()=>{if(y0===null)return;y0=null;c.classList.remove('drag');c.style.removeProperty('--n3d');if(!moved)tug();else if(d>26)flip()};
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',()=>{y0=null;c.classList.remove('drag');c.style.removeProperty('--n3d')});
  c.addEventListener('click',e=>{if(e.detail===0)tug()})}
},

/* 17 ── Thanh cảm xúc */
{g:'fresh',n:'Thanh trượt cảm xúc · mặt đổi theo',d:'Kéo thanh là khuôn mặt đổi từ mệt tới vui: miệng cong dần, lông mày nhíu hay giãn, mắt híp khi cười, màu da trộn đỏ, vàng, xanh bằng color-mix. Vẫn là input range thật nên phím mũi tên, Home, End và trình đọc màn hình đều chạy; aria-valuetext đọc chữ chứ không đọc số khô.',
 b:X3FR,css:`.n3-md{display:grid;justify-items:center;gap:10px;text-align:center;--v:50}.n3-md-f{width:124px;height:124px;overflow:visible}.n3-md-f.pop{animation:n3mdp .35s}@keyframes n3mdp{40%{scale:1.1}}.n3-md-bg{fill:color-mix(in oklch,color-mix(in oklch,#e0583c,#f2c14e calc(min(var(--v),50) * 2%)),#3f9d5a calc(max(var(--v) - 50,0) * 2%));transition:fill .15s}.n3-md label{font-weight:800;font-size:15px}.n3-md input{width:min(280px,100%);accent-color:#1a1210}.n3-md-o{font-weight:800;font-size:18px}.n3-md-t{margin:0;font-size:13px;color:#7a6a64;min-height:18px}`,
 html:`<div class="px-s n3-md" data-js="x3_mood"><svg class="n3-md-f" viewBox="0 0 100 100" aria-hidden="true"><circle class="n3-md-bg" cx="50" cy="50" r="44"/><path class="n3-md-br" d="" stroke="#1a1210" stroke-width="4" stroke-linecap="round" fill="none"/><ellipse class="n3-md-e" cx="36" cy="44" rx="5" ry="6" fill="#1a1210"/><ellipse class="n3-md-e" cx="64" cy="44" rx="5" ry="6" fill="#1a1210"/><path class="n3-md-m" d="" stroke="#1a1210" stroke-width="5" stroke-linecap="round" fill="none"/></svg><label for="x3md">Ca làm hôm nay thế nào?</label><input id="x3md" type="range" min="0" max="100" value="50"><output class="n3-md-o" for="x3md"></output><p class="n3-md-t"></p></div>`,
 js(r){
  const i=r.querySelector('input'),f=r.querySelector('svg'),m=r.querySelector('.n3-md-m'),br=r.querySelector('.n3-md-br'),E=[...r.querySelectorAll('.n3-md-e')],o=r.querySelector('output'),tx=r.querySelector('.n3-md-t');
  const LB=[[20,'Mệt lắm','Nghỉ 10 phút đi, việc vẫn ở đó chờ.'],[40,'Hơi mệt','Ăn gì ngọt ngọt chút không?'],[60,'Ổn','Ổn là tốt rồi.'],[80,'Vui','Giữ nhịp này nhé.'],[101,'Tuyệt vời','Ca này của bạn đỉnh thật 🎉']];let cat='';
  const upd=()=>{const v=+i.value,t=(v-50)/50,s=Math.max(0,-t),h=Math.max(0,t),n=x=>x.toFixed(1);
   r.style.setProperty('--v',v);m.setAttribute('d','M30 '+n(68-t*4)+' Q50 '+n(68+t*16)+' 70 '+n(68-t*4));
   br.setAttribute('d','M26 '+n(32-h*3)+' L42 '+n(32-s*7-h*3)+' M58 '+n(32-s*7-h*3)+' L74 '+n(32-h*3));E.forEach(e=>e.setAttribute('ry',n(6-h*2.6)));
   const L=LB.find(x=>v<x[0]);o.textContent=L[1];i.setAttribute('aria-valuetext',L[1]);if(L[1]!==cat){if(cat){f.classList.remove('pop');void f.getBoundingClientRect();f.classList.add('pop')}cat=L[1];tx.textContent=L[2]}};
  i.addEventListener('input',upd);upd()}
}
);
