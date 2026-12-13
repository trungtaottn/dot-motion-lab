/* 01 ── Hộp thông báo trong app: lọc, gom theo ngày, gom việc giống nhau, đã đọc có hoàn tác, tạm ẩn */
(window.APPX3=window.APPX3||[]).push({g:'email',full:1,
 n:'Hộp thông báo trong app · gom theo ngày, gom việc giống nhau, tạm ẩn, hoàn tác',d:'Chuông có số chưa đọc, ba bộ lọc (tất cả, chưa đọc, nhắc tới bạn), thông báo xếp theo Hôm nay, Hôm qua, Trước đó. Nhiều người cùng bình luận một việc thì gom thành một dòng, bấm để mở. Bấm một dòng là đã đọc; "Đã đọc hết" và "Tạm ẩn 1 giờ" đều có Hoàn tác. Thông báo mới đến khi khung đang hiện thì chèn lên đầu, không cướp tiêu điểm, có đọc cho trình đọc màn hình. Dùng cho app SME, ERP, MES; tránh dùng thay email cho việc cần lưu vết.',b:X5EM,
 css:`.em5-ib{position:relative;display:grid;gap:10px;overflow:hidden}.em5-ib .hd{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.em5-ib .hd h5{margin:0;font-size:16px;flex:1}
.em5-ib .bell{position:relative;border:1.5px solid #e2d8d2;background:#fff;border-radius:12px;width:44px;height:44px;display:grid;place-items:center;cursor:pointer}.em5-ib .bell .em5-badge{position:absolute;top:-6px;right:-6px}
.em5-ib .bell:focus-visible{outline:3px solid #1a1210;outline-offset:2px}.em5-ib .bell.ring svg{animation:em5ring .6s ease 2}
@keyframes em5ring{25%{transform:rotate(14deg)}50%{transform:rotate(-12deg)}75%{transform:rotate(6deg)}}
.em5-ib h6{margin:8px 0 2px;font:700 11.5px system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#7a6a64}
.em5-ib ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}.em5-ib li{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:start;padding:10px;border-radius:12px;background:#fff;border:1.5px solid #efe8e2}
.em5-ib li.new{animation:em5in .35s ease}@keyframes em5in{from{opacity:0;transform:translateY(-6px)}}
.em5-ib li.un{background:#fbf7f2;border-color:#e4d8cc}.em5-ib li.un .tx b::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#2f5fb3;margin-right:6px;vertical-align:1px}
.em5-ib .av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:700 13px system-ui,sans-serif;color:#fff}
.em5-ib .tx{border:0;background:none;text-align:left;padding:0;color:inherit;cursor:pointer;display:grid;gap:2px;font-size:13.5px;line-height:1.4}.em5-ib .tx:focus-visible{outline:3px solid #1a1210;outline-offset:3px;border-radius:6px}
.em5-ib .tx small{color:#7a6a64;font-size:12px}.em5-ib .ac{display:flex;gap:2px}.em5-ib .sub{grid-column:2/-1;margin:4px 0 0;padding-left:12px;border-left:2px solid #e4d8cc;font-size:12.5px;color:#5c524a;display:grid;gap:3px}
.em5-ib .empty{padding:26px 10px;text-align:center;color:#7a6a64;font-size:13.5px;border:1.5px dashed #e2d8d2;border-radius:12px}
@media (prefers-reduced-motion:reduce){.em5-ib li.new,.em5-ib .bell.ring svg{animation:none}}`,
 html:`<div class="px-s em5-ib" data-js="x5_inbox"><div class="hd"><button type="button" class="bell" aria-label="Thông báo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a1210" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><span class="em5-badge em5-n"></span></button><h5>Thông báo</h5><button type="button" class="em5-x x5ib-all">Đã đọc hết</button></div>
<div class="em5-bar" role="group" aria-label="Lọc thông báo"><button type="button" class="em5-chip" data-f="all" aria-pressed="true">Tất cả</button><button type="button" class="em5-chip" data-f="un" aria-pressed="false">Chưa đọc</button><button type="button" class="em5-chip" data-f="me" aria-pressed="false">Nhắc tới bạn</button></div>
<div class="x5ib-list"></div><p class="em5-sr" role="status" aria-live="polite"></p><div class="em5-toast" role="status"><span></span><button type="button">Hoàn tác</button></div></div>`,
 js(r){
  const H=3600e3,now=Date.now(),C={don:'#b45309',may:'#c62828',ca:'#2f5fb3',bl:'#6d28d9',he:'#1f8a4c'};
  let id=0;const mk=(t,ago,who,txt,o)=>Object.assign({id:++id,t,at:now-ago*60000,who,txt,un:true,me:false,snz:0},o||{});
  let N=[mk('may',6,'MES','Máy Gắp 2 chuyền SMT-1 dừng 12 phút, chờ kỹ thuật.',{me:true}),
   mk('bl',25,'Lan','Lan nhắc bạn trong "Kế hoạch tuần 51": cần chốt số lượng PCB trước 15:00.',{me:true}),
   mk('bl',41,'Quân','Quân và 3 người khác bình luận ở đơn ĐH-2419.',{grp:['Quân: Khách đổi địa chỉ giao.','Hà: Đã cập nhật phiếu xuất.','Minh: Xe đi lúc 14:30.','Thảo: Đã gọi khách xác nhận.']}),
   mk('don',95,'Bán hàng','Đơn ĐH-2423 đã thanh toán 3.450.000 ₫.'),
   mk('ca',60*20,'Nhân sự','Lịch ca tuần sau đã có. Bạn làm ca sáng thứ Hai đến thứ Tư.',{un:false}),
   mk('he',60*26,'Hệ thống','Bản sao lưu dữ liệu lúc 02:00 hoàn tất.',{un:false}),
   mk('don',60*52,'Kho','Tồn kho kem hàn SAC305 dưới mức an toàn (8 hũ).')];
  const NEW=[['may','MES','AOI chuyền SMT-2 báo tỉ lệ lỗi 2,4%, vượt ngưỡng 2%.',true],['don','Bán hàng','Đơn ĐH-2431 mới, 12 sản phẩm.',false],['bl','Hà','Hà nhắc bạn: phiếu nhập NK-118 cần duyệt.',true]];
  const list=r.querySelector('.x5ib-list'),badge=r.querySelector('.em5-badge'),bell=r.querySelector('.bell'),live=r.querySelector('p[role=status]'),toast=r.querySelector('.em5-toast'),tmsg=toast.querySelector('span'),tbtn=toast.querySelector('button');
  let f='all',undo=null,tt=0,open=new Set();
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
  const ago=t=>{const m=Math.max(1,Math.round((Date.now()-t)/60000));return m<60?m+' phút trước':m<1440?Math.floor(m/60)+' giờ trước':new Intl.DateTimeFormat('vi-VN',{weekday:'long',hour:'2-digit',minute:'2-digit'}).format(t)};
  const day=t=>{const a=new Date(t),b=new Date();a.setHours(0,0,0,0);b.setHours(0,0,0,0);const d=Math.round((b-a)/864e5);return d<=0?'Hôm nay':d===1?'Hôm qua':'Trước đó'};
  const vis=()=>N.filter(n=>n.snz<Date.now()&&(f==='all'||(f==='un'&&n.un)||(f==='me'&&n.me)));
  const say=t=>{live.textContent='';setTimeout(()=>live.textContent=t,40)};
  const toastShow=(t,fn)=>{undo=fn;tmsg.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{toast.classList.remove('on');undo=null},6000)};
  tbtn.addEventListener('click',()=>{if(undo){undo();undo=null;toast.classList.remove('on');draw();say('Đã hoàn tác')}});
  const draw=fresh=>{const L=vis(),u=N.filter(n=>n.un&&n.snz<Date.now()).length;badge.textContent=u>99?'99+':u;badge.hidden=!u;bell.setAttribute('aria-label','Thông báo, '+(u?u+' chưa đọc':'không có thông báo mới'));
   r.querySelector('.x5ib-all').disabled=!u;
   if(!L.length){list.innerHTML='<p class="empty">'+(f==='un'?'Bạn đã đọc hết. Không còn gì chờ.':f==='me'?'Chưa ai nhắc tới bạn.':'Chưa có thông báo nào.')+'</p>';return}
   let g='',h='';L.sort((a,b)=>b.at-a.at).forEach(n=>{const d=day(n.at);if(d!==g){h+=(g?'</ul>':'')+'<h6>'+d+'</h6><ul>';g=d}
    h+='<li data-id="'+n.id+'" class="'+(n.un?'un':'')+(fresh===n.id?' new':'')+'"><span class="av" style="background:'+C[n.t]+'" aria-hidden="true">'+esc(n.who[0])+'</span>'
     +'<button type="button" class="tx"'+(n.grp?' aria-expanded="'+open.has(n.id)+'"':'')+'><b>'+esc(n.who)+'</b><span>'+esc(n.txt)+'</span><small>'+ago(n.at)+(n.un?'<span class="em5-sr">, chưa đọc</span>':'')+'</small></button>'
     +'<span class="ac"><button type="button" class="em5-x" data-a="rd">'+(n.un?'Đã đọc':'Chưa đọc')+'</button><button type="button" class="em5-x" data-a="sz" aria-label="Tạm ẩn 1 giờ: '+esc(n.txt.slice(0,40))+'">Ẩn 1 giờ</button></span>'
     +(n.grp&&open.has(n.id)?'<div class="sub">'+n.grp.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'')+'</li>'});
   list.innerHTML=h+'</ul>'};
  r.querySelector('.em5-bar').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;f=b.dataset.f;r.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  list.addEventListener('click',e=>{const li=e.target.closest('li');if(!li)return;const n=N.find(x=>x.id===+li.dataset.id);if(!n)return;const a=e.target.closest('[data-a]');
   if(a&&a.dataset.a==='rd'){n.un=!n.un;draw();say(n.un?'Đã đánh dấu chưa đọc':'Đã đánh dấu đã đọc');const q=list.querySelector('li[data-id="'+n.id+'"] [data-a=rd]');q&&q.focus();return}
   if(a&&a.dataset.a==='sz'){n.snz=Date.now()+H;draw();toastShow('Đã ẩn đến '+new Intl.DateTimeFormat('vi-VN',{hour:'2-digit',minute:'2-digit'}).format(n.snz)+'.',()=>{n.snz=0});return}
   if(e.target.closest('.tx')){n.un=false;if(n.grp)open.has(n.id)?open.delete(n.id):open.add(n.id);draw();const q=list.querySelector('li[data-id="'+n.id+'"] .tx');q&&q.focus()}});
  r.querySelector('.x5ib-all').addEventListener('click',()=>{const was=N.filter(n=>n.un);was.forEach(n=>n.un=false);draw();toastShow('Đã đọc '+was.length+' thông báo.',()=>was.forEach(n=>n.un=true));bell.focus()});
  bell.addEventListener('click',()=>{f='un';r.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f==='un'));draw()});
  let k=0,iv=0;const arrive=()=>{if(k>=NEW.length){clearInterval(iv);return}const[t,w,x,me]=NEW[k++];const n=mk(t,0,w,x,{me});n.at=Date.now();N.unshift(n);draw(n.id);
   bell.classList.remove('ring');void bell.offsetWidth;bell.classList.add('ring');say('Thông báo mới từ '+w+': '+x)};
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{clearInterval(iv);if(es[0].isIntersecting&&k<NEW.length)iv=setInterval(arrive,9000)}).observe(r);
  draw();r.__N=N;r.__arrive=arrive;r.__filter=v=>{f=v;draw()}}});
