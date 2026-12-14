/* 02 ── Icon đổi trạng thái: menu ↔ đóng, phát ↔ dừng, thêm ↔ đã thêm, chuông ↔ tắt tiếng, tim; nhãn và aria đổi theo */
(window.APPX3=window.APPX3||[]).push({g:'illustration',
 n:'Icon đổi trạng thái · menu thành dấu đóng, phát thành dừng, thêm thành đã thêm',d:'Năm nút icon tự vẽ, mỗi nút có hai trạng thái và chuyển giữa hai trạng thái bằng cách xoay, dời từng nét SVG (transform) thay vì đổi hình đột ngột, nên chạy mượt trên mọi trình duyệt. Mỗi nút là button có aria-pressed hoặc aria-expanded, và aria-label đổi theo trạng thái để trình đọc màn hình nói đúng việc sẽ xảy ra. Cỡ chạm 44 px. Giảm chuyển động thì đổi ngay không có hoạt ảnh. Dùng cho thanh công cụ, trình phát, nút yêu thích.',b:X5IL,
 css:`.il5-mo{display:grid;gap:12px}.il5-mo .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;padding:18px 0}
.il5-mo .ib{width:56px;height:56px;border-radius:16px;border:1.5px solid #e2d8d2;background:#fff;display:grid;place-items:center;cursor:pointer;color:var(--il-ink);transition:background .2s,border-color .2s}
.il5-mo .ib:hover{border-color:var(--il-ink)}.il5-mo .ib:focus-visible{outline:3px solid var(--il-ink);outline-offset:2px}.il5-mo .ib:active{transform:scale(.94)}
.il5-mo svg{width:26px;height:26px;overflow:visible}.il5-mo svg *{transition:transform .32s cubic-bezier(.5,1.6,.4,1),opacity .2s,fill .2s;transform-box:view-box;transform-origin:12px 12px}
.il5-mo .s{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.il5-mo [data-i=menu][aria-expanded=true] .a{transform:translateY(6px) rotate(45deg)}.il5-mo [data-i=menu][aria-expanded=true] .b{opacity:0;transform:scaleX(0)}.il5-mo [data-i=menu][aria-expanded=true] .c{transform:translateY(-6px) rotate(-45deg)}
.il5-mo [data-i=play] .pl{fill:currentColor}.il5-mo [data-i=play] .pa{fill:currentColor;opacity:0;transform:scale(.4)}.il5-mo [data-i=play][aria-pressed=true] .pl{opacity:0;transform:scale(.4) rotate(90deg)}.il5-mo [data-i=play][aria-pressed=true] .pa{opacity:1;transform:none}
.il5-mo [data-i=add] .v{transform-origin:12px 12px}.il5-mo [data-i=add][aria-pressed=true]{background:var(--il-ok);border-color:var(--il-ok);color:#fff}.il5-mo [data-i=add][aria-pressed=true] .h{opacity:0;transform:rotate(90deg) scale(.3)}
.il5-mo [data-i=add] .ck{stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .3s .1s}.il5-mo [data-i=add][aria-pressed=true] .ck{stroke-dashoffset:0}.il5-mo [data-i=add][aria-pressed=true] .v{opacity:0}
.il5-mo [data-i=bell] .sl{stroke-dasharray:26;stroke-dashoffset:26;transition:stroke-dashoffset .3s}.il5-mo [data-i=bell][aria-pressed=true] .sl{stroke-dashoffset:0}.il5-mo [data-i=bell][aria-pressed=true] .bd{opacity:.45}
.il5-mo [data-i=heart] .hf{fill:transparent}.il5-mo [data-i=heart][aria-pressed=true] .hf{fill:var(--il-bad);stroke:var(--il-bad);animation:il5pop .45s cubic-bezier(.5,1.8,.4,1)}@keyframes il5pop{40%{transform:scale(1.3)}}
.il5-mo [data-i=heart] .sp{stroke:var(--il-acc);opacity:0}.il5-mo [data-i=heart][aria-pressed=true] .sp{animation:il5sp .5s ease-out}@keyframes il5sp{0%{opacity:1;transform:scale(.6)}100%{opacity:0;transform:scale(1.5)}}
.il5-mo p{margin:0;text-align:center;font-size:13px;color:#5c524a;min-height:1.4em}`,
 html:`<div class="px-s il5 il5-mo" data-js="x5_morph"><div class="row">
<button type="button" class="ib" data-i="menu" aria-expanded="false" aria-label="Mở menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="s a" d="M4 6h16"/><path class="s b" d="M4 12h16"/><path class="s c" d="M4 18h16"/></svg></button>
<button type="button" class="ib" data-i="play" aria-pressed="false" aria-label="Phát"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="M8 5.5v13l11-6.5z"/><g class="pa"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></g></svg></button>
<button type="button" class="ib" data-i="add" aria-pressed="false" aria-label="Thêm vào danh sách"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="s h" d="M12 5v14"/><path class="s v" d="M5 12h14"/><path class="s ck" d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>
<button type="button" class="ib" data-i="bell" aria-pressed="false" aria-label="Tắt tiếng thông báo"><svg viewBox="0 0 24 24" aria-hidden="true"><g class="bd"><path class="s" d="M6 9a6 6 0 0 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9"/><path class="s" d="M10.3 20a1.94 1.94 0 0 0 3.4 0"/></g><path class="s sl" d="M3 3l18 18"/></svg></button>
<button type="button" class="ib" data-i="heart" aria-pressed="false" aria-label="Thích"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="s hf" d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/><g class="sp s"><path d="M12 1.5v2M4 4l1.4 1.4M20 4l-1.4 1.4M1.5 12h2M20.5 12h2"/></g></svg></button></div>
<p role="status"></p></div>`,
 js(r){
  const L={menu:['Mở menu','Đóng menu','Đã mở menu','Đã đóng menu'],play:['Phát','Tạm dừng','Đang phát','Đã tạm dừng'],add:['Thêm vào danh sách','Bỏ khỏi danh sách','Đã thêm vào danh sách','Đã bỏ khỏi danh sách'],
   bell:['Tắt tiếng thông báo','Bật tiếng thông báo','Đã tắt tiếng thông báo','Đã bật tiếng thông báo'],heart:['Thích','Bỏ thích','Đã thích','Đã bỏ thích']};
  const st=r.querySelector('[role=status]');
  r.querySelector('.row').addEventListener('click',e=>{const b=e.target.closest('.ib');if(!b)return;const k=b.dataset.i,a=k==='menu'?'aria-expanded':'aria-pressed',on=b.getAttribute(a)!=='true';
   b.setAttribute(a,on);b.setAttribute('aria-label',L[k][on?1:0]);st.textContent=L[k][on?2:3]});
  r.__labels=L}});
