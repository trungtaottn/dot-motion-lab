/* 04 ── Mục lục chỉ bằng CSS: scroll-target-group và :target-current tự đánh dấu mục đang xem */
(window.APPX3=window.APPX3||[]).push({g:'css26',
 n:'Mục lục chỉ bằng CSS · scroll-target-group tự đánh dấu mục đang xem',d:'Thanh chương mục kiểu "đang ở mục nào" mà không cần một dòng JS theo dõi cuộn: đặt scroll-target-group: auto lên danh sách link, trình duyệt tự tìm link có đích đang hiện trong khung cuộn và cho nó khớp :target-current để tô. Có từ Chrome 140. Trình duyệt chưa có thì JS theo dõi cuộn bằng requestAnimationFrame và gắn class giống hệt, cùng một khối CSS tô màu. Link vẫn là thẻ a thật nên mở được tab mới và đọc được bằng trình đọc màn hình; ở đây bấm link thì cuộn trong khung thay vì đổi địa chỉ trang. Đường CSS thuần chỉ tô màu, chưa báo được mục hiện tại cho trình đọc màn hình; cần thì gắn thêm aria-current bằng JS như bản dự phòng.',b:X5NW,
 css:`.nw5-ss{display:grid;gap:10px}.nw5-ss .wrap{display:grid;grid-template-rows:auto 1fr;border:1px solid #e8dfd8;border-radius:14px;overflow:hidden;background:#fff}
.nw5-ss nav ol{list-style:none;margin:0;padding:6px;display:flex;gap:4px;overflow-x:auto;scroll-target-group:auto;background:#faf7f4;border-bottom:1px solid #e8dfd8}
.nw5-ss nav a{display:block;white-space:nowrap;padding:6px 12px;border-radius:999px;font:600 13px system-ui,sans-serif;color:#5c524a;text-decoration:none;transition:background .2s,color .2s}
.nw5-ss nav a:target-current,.nw5-ss nav a.cur{background:#1a1210;color:#fff}.nw5-ss nav a:focus-visible{outline:3px solid #2f6fe0;outline-offset:1px}
.nw5-ss.fb nav a:target-current:not(.cur){background:none;color:#5c524a}
.nw5-ss .sc{height:260px;overflow:auto;padding:4px 16px 180px;font:14.5px/1.6 system-ui,sans-serif}.nw5-ss .sc h4{margin:16px 0 4px;font-size:16px}.nw5-ss .sc p{margin:0 0 8px;color:#3a322e}
@media (prefers-reduced-motion:reduce){.nw5-ss nav a{transition:none}}`,
 html:`<div class="px-s nw5-ss" data-js="x5_scrollspy"><div class="nw5-bar"><span class="nw5-mode"></span><button type="button" class="nw5-chip fbk" aria-pressed="false">Ép bản dự phòng</button></div><div class="wrap"><nav aria-label="Các mục của báo cáo ca"><ol></ol></nav><div class="sc" tabindex="0" aria-label="Báo cáo ca"></div></div><pre class="nw5-code">nav ol { scroll-target-group: auto; }
nav a:target-current { background: #1a1210; color: #fff; }</pre></div>`,
 js(r){
  const S=[['tom-tat','Tóm tắt','Ca sáng đạt 104% kế hoạch, không có sự cố an toàn.'],['san-luong','Sản lượng','12.480 bo đạt, 61 bo lỗi; tỉ lệ đạt lần đầu 99,5%.'],['dung-may','Dừng máy','3 lần dừng, tổng 42 phút, lâu nhất là thay cuộn linh kiện ở máy gắn chip 2.'],['chat-luong','Chất lượng','Lỗi hàn thiếu thiếc tăng nhẹ ở line 3, đã chỉnh áp lực dao gạt.'],['nhan-su','Nhân sự','2 người nghỉ phép, 1 người tăng ca hỗ trợ line 1.'],['ban-giao','Bàn giao','Ca chiều cần kiểm lại nhiệt lò hàn vùng 5 trước khi chạy mã hàng mới.']];
  const ok=window.CSS&&CSS.supports&&CSS.supports('scroll-target-group','auto'),ol=r.querySelector('ol'),sc=r.querySelector('.sc'),mode=r.querySelector('.nw5-mode'),fb=r.querySelector('.fbk');
  ol.innerHTML=S.map(([id,t])=>'<li><a href="#nw5ss-'+id+'">'+t+'</a></li>').join('');sc.innerHTML=S.map(([id,t,p])=>'<h4 id="nw5ss-'+id+'" tabindex="-1">'+t+'</h4><p>'+p+'</p><p>'+p+'</p>').join('');
  const as=[...ol.querySelectorAll('a')],hs=[...sc.querySelectorAll('h4')];let raf=0,cur=-1;
  /* Dự phòng: mục cuối cùng có tiêu đề đã qua 30% chiều cao khung */
  const spy=()=>{raf=0;if(!r.classList.contains('fb'))return;const top=sc.getBoundingClientRect().top;let i=0;hs.forEach((h,k)=>{if(h.getBoundingClientRect().top-top<=sc.clientHeight*.3)i=k});if(sc.scrollTop+sc.clientHeight>=sc.scrollHeight-2)i=hs.length-1;mark(i)};
  const mark=i=>{if(i===cur)return;cur=i;as.forEach((a,k)=>{a.classList.toggle('cur',k===i);k===i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current')});const a=as[i];a&&a.scrollIntoView&&ol.scrollWidth>ol.clientWidth&&a.scrollIntoView({block:'nearest',inline:'nearest'})};
  sc.addEventListener('scroll',()=>{raf||(raf=requestAnimationFrame(spy))},{passive:true});
  ol.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const h=sc.querySelector(a.getAttribute('href'));
   sc.scrollTo?sc.scrollTo({top:h.offsetTop-8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}):(sc.scrollTop=h.offsetTop-8);h.focus({preventScroll:true});if(r.classList.contains('fb'))mark(as.indexOf(a))});
  const sync=()=>{const f=!ok||r.classList.contains('fb');r.classList.toggle('fb',f);mode.dataset.m=f?'fallback':'native';mode.textContent=f?(ok?'Đang ép bản dự phòng (JS theo dõi cuộn)':'Trình duyệt chưa có scroll-target-group, đang dùng JS theo dõi cuộn'):'Đang chạy scroll-target-group gốc, không có JS theo dõi cuộn';
   if(f){cur=-1;spy()}else{cur=-1;as.forEach(a=>{a.classList.remove('cur');a.removeAttribute('aria-current')})}};
  fb.disabled=!ok;fb.addEventListener('click',()=>{const on=fb.getAttribute('aria-pressed')!=='true';fb.setAttribute('aria-pressed',on);r.classList.toggle('fb',on);sync()});
  sync();r.__cur=()=>cur;r.__ok=ok}});
