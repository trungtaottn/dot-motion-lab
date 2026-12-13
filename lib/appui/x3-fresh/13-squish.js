/* 13 ── Nút dẻo biết than */
(window.APPX3=window.APPX3||[]).push({g:'fresh',n:'Nút Lưu dẻo biết than thở',d:'Bấm là nút bẹp xuống rồi nảy lại bằng easing linear() tự vẽ đường lò xo. Bấm liên tục thì nút bắt đầu than, đổi màu, lắc, cuối cùng chảy xệ và nghỉ 3 giây. Bài học thật bên trong: bấm 17 lần vẫn chỉ lưu một lần, và câu báo chỉ đổi ở các mốc nên trình đọc màn hình không bị dội.',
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
});
