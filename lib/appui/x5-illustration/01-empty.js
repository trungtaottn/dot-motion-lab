/* 01 ── Trạng thái trống có minh hoạ: nét vẽ dần, một chi tiết chuyển động nhẹ, lời nói rõ và một việc để làm */
(window.APPX3=window.APPX3||[]).push({g:'illustration',full:1,
 n:'Trạng thái trống có minh hoạ · nét vẽ dần, một việc để làm tiếp',d:'Bốn trường hợp hay gặp: chưa có dữ liệu, không tìm thấy, mất mạng, đã xong hết việc. Minh hoạ vẽ bằng nét SVG, hiện ra bằng cách vẽ dần nét (stroke-dashoffset) rồi chỉ còn một chi tiết chuyển động nhẹ. Mỗi trường hợp có tiêu đề nói điều đang xảy ra, một câu nói vì sao, và đúng một nút làm tiếp. Minh hoạ chỉ để trang trí nên ẩn với trình đọc màn hình, chữ mới là nội dung. Đổi màu bằng biến CSS. Tránh dùng minh hoạ to cho bảng nhỏ trong dashboard: ở đó một dòng chữ là đủ.',b:X5IL,
 css:`.il5-em{display:grid;gap:12px}.il5-em .box{display:grid;justify-items:center;text-align:center;gap:6px;padding:18px 12px 20px;border:1.5px dashed #e2d8d2;border-radius:16px;min-height:280px;align-content:center}
.il5-em svg{width:180px;height:auto}.il5-em h5{margin:6px 0 0;font-size:17px}.il5-em p{margin:0;max-width:34ch;color:#5c524a;font-size:13.5px}.il5-em .px-b{margin-top:8px}
.il5-em .draw .ln{stroke-dasharray:var(--l,400);stroke-dashoffset:var(--l,400);animation:il5draw 1.1s cubic-bezier(.6,0,.2,1) forwards;animation-delay:calc(var(--i,0)*90ms)}
.il5-em .draw .fade{opacity:0;animation:il5fade .5s .7s forwards}@keyframes il5draw{to{stroke-dashoffset:0}}@keyframes il5fade{to{opacity:1}}
.il5-em .bob{animation:il5bob 2.6s ease-in-out 1.3s infinite}@keyframes il5bob{50%{transform:translateY(-5px)}}
.il5-em .wig{transform-origin:50% 90%;animation:il5wig 2.2s ease-in-out 1.3s infinite}@keyframes il5wig{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-8deg)}85%{transform:rotate(6deg)}}
.il5-em .blink{animation:il5blink 1.6s steps(2) 1.3s infinite}@keyframes il5blink{50%{opacity:.15}}
.il5-em .bob,.il5-em .wig{transform-box:fill-box}.il5-em .paused *{animation-play-state:paused!important}`,
 html:`<div class="px-s il5 il5-em" data-js="x5_empty"><div class="il5-bar" role="group" aria-label="Chọn trường hợp"><button type="button" class="il5-chip" data-k="none" aria-pressed="true">Chưa có dữ liệu</button><button type="button" class="il5-chip" data-k="search" aria-pressed="false">Không tìm thấy</button><button type="button" class="il5-chip" data-k="offline" aria-pressed="false">Mất mạng</button><button type="button" class="il5-chip" data-k="done" aria-pressed="false">Xong hết việc</button></div>
<div class="box" aria-live="polite"></div></div>`,
 js(r){
  const S={
   none:['Chưa có đơn hàng nào','Khi có đơn đầu tiên, danh sách sẽ hiện ở đây cùng trạng thái giao.','Tạo đơn đầu tiên',
    '<path class="so fade" d="M40 118h120v10H40z"/><path class="ln" d="M52 118V62l48-24 48 24v56"/><path class="ln" d="M52 62l48 24 48-24M100 86v32"/><g class="bob"><path class="ln" d="M84 30l16-8 16 8-16 8z"/><path class="ac fade" d="M96 20h8v-8h-8z"/></g>'],
   search:['Không thấy "SAC306"','Thử bỏ bớt bộ lọc, hoặc kiểm tra lại mã. Mã gần giống: SAC305.','Xoá bộ lọc',
    '<path class="so fade" d="M30 120h140v8H30z"/><circle class="ln" cx="88" cy="68" r="34"/><path class="ln" d="M112 92l30 30"/><g class="wig"><path class="ln" d="M76 60q12-10 24 0M80 80h16"/></g><circle class="ac fade" cx="150" cy="40" r="5"/>'],
   offline:['Đang mất mạng','Thay đổi của bạn vẫn được lưu trên máy và sẽ gửi khi có mạng lại.','Thử kết nối lại',
    '<path class="so fade" d="M30 120h140v8H30z"/><path class="ln" d="M46 70a76 76 0 0 1 108 0M62 86a52 52 0 0 1 76 0M80 102a26 26 0 0 1 40 0"/><circle class="ac blink" cx="100" cy="114" r="5"/><path class="ln" d="M60 40l80 80"/>'],
   done:['Không còn việc nào chờ','Bạn đã duyệt hết 14 phiếu hôm nay. Việc mới sẽ hiện ở đây.','Xem việc đã xong',
    '<path class="so fade" d="M30 120h140v8H30z"/><rect class="ln" x="58" y="34" width="84" height="84" rx="10"/><path class="ln" d="M76 78l16 16 32-34"/><g class="bob"><path class="ac fade" d="M150 26l4 8 8 4-8 4-4 8-4-8-8-4 8-4z"/></g>']};
  const box=r.querySelector('.box');let cur='none';
  const show=k=>{cur=k;const[h,p,b,svg]=S[k];box.innerHTML='<svg viewBox="0 0 200 140" class="draw" aria-hidden="true" focusable="false">'+svg+'</svg><h5>'+h+'</h5><p>'+p+'</p><button type="button" class="px-b">'+b+'</button>';
   box.querySelectorAll('.ln').forEach((el,i)=>{let l=400;try{l=Math.ceil(el.getTotalLength())+2}catch(e){}el.style.setProperty('--l',l);el.style.setProperty('--i',i)});
   r.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k))};
  r.querySelector('.il5-bar').addEventListener('click',e=>{const c=e.target.closest('[data-k]');if(c)show(c.dataset.k)});
  box.addEventListener('click',e=>{if(e.target.closest('.px-b'))box.querySelector('p').textContent='Bản mẫu: nút này mở việc tiếp theo trong app thật.'});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>box.classList.toggle('paused',!es[0].isIntersecting)).observe(r);
  show(cur);r.__show=show}});
