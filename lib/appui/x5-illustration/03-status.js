/* 03 ── Hoạt ảnh kết quả: thành công, lỗi, cảnh báo, đang chờ duyệt; vẽ nét theo nhịp, một lần, có chữ đi kèm */
(window.APPX3=window.APPX3||[]).push({g:'illustration',
 n:'Hoạt ảnh kết quả · thành công, lỗi, cảnh báo, chờ duyệt',d:'Bốn kết quả sau khi gửi một phiếu: vòng tròn vẽ dần rồi dấu tích, dấu nhân lắc nhẹ, tam giác cảnh báo nhấp một lần, đồng hồ cát cho việc chờ duyệt. Mỗi hoạt ảnh chạy một lần, dưới 1 giây, không lặp, để không gây rối khi màn hình mở lâu (kiosk, màn chuyền). Màu chỉ là phụ: hình dạng khác nhau và có chữ nói kết quả, đọc qua vùng thông báo. Nút "Gửi lại" chạy lại hoạt ảnh. Dùng cho màn xác nhận, kết quả quét mã, kiosk chấm công.',b:X5IL,
 css:`.il5-st{display:grid;gap:12px}.il5-st .stage{display:grid;justify-items:center;gap:8px;padding:20px 12px;min-height:220px;align-content:center;text-align:center}
.il5-st svg{width:96px;height:96px}.il5-st .rg{fill:none;stroke-width:5;stroke-linecap:round;stroke-dasharray:252;stroke-dashoffset:252;transform:rotate(-90deg);transform-origin:50% 50%;animation:il5ring .55s cubic-bezier(.65,0,.35,1) forwards}
.il5-st .mk{fill:none;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:var(--l,60);stroke-dashoffset:var(--l,60);animation:il5ring .35s .45s cubic-bezier(.65,0,.35,1) forwards}
@keyframes il5ring{to{stroke-dashoffset:0}}.il5-st .ok{stroke:var(--il-ok);color:var(--il-ok)}.il5-st .bad{stroke:var(--il-bad);color:var(--il-bad)}.il5-st .warn{stroke:var(--il-warn);color:var(--il-warn)}.il5-st .wait{stroke:#2f5fb3;color:#2f5fb3}
.il5-st .shake{animation:il5shk .4s .8s}@keyframes il5shk{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
.il5-st .bump{transform-origin:50% 60%;animation:il5bmp .5s .8s}@keyframes il5bmp{40%{transform:scale(1.12)}}
.il5-st .flip{transform-origin:50% 50%;animation:il5flp .6s .8s cubic-bezier(.6,0,.3,1)}@keyframes il5flp{to{transform:rotate(180deg)}}
.il5-st h5{margin:4px 0 0;font-size:18px}.il5-st p{margin:0;color:#5c524a;font-size:13.5px;max-width:36ch}.il5-st .tip{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}`,
 html:`<div class="px-s il5 il5-st" data-js="x5_status"><div class="il5-bar" role="group" aria-label="Chọn kết quả"><button type="button" class="il5-chip" data-k="ok" aria-pressed="true">Thành công</button><button type="button" class="il5-chip" data-k="bad" aria-pressed="false">Lỗi</button><button type="button" class="il5-chip" data-k="warn" aria-pressed="false">Cảnh báo</button><button type="button" class="il5-chip" data-k="wait" aria-pressed="false">Chờ duyệt</button></div>
<div class="stage"></div><p class="il5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const K={ok:['Đã nhập kho 240 cuộn linh kiện','Phiếu NK-118 lưu lúc {t}. Tem đã in.','M30 51l14 14 26-28',''],
   bad:['Chưa gửi được phiếu','Máy chủ không phản hồi. Dữ liệu vẫn giữ nguyên, bạn gửi lại là được.','M36 36l28 28M64 36L36 64','shake'],
   warn:['Đã nhập, nhưng lệch số lượng','Phiếu ghi 240 cuộn, quét được 236. Kho sẽ đối chiếu trước 17:00.','M50 30v26M50 68v.5','bump'],
   wait:['Đã gửi, chờ quản lý duyệt','Thường được duyệt trong 30 phút. Bạn sẽ nhận thông báo khi xong.','M36 28h28M36 72h28M38 28c0 14 24 18 24 22s-24 8-24 22M62 28c0 14-24 18-24 22s24 8 24 22','flip']};
  const stage=r.querySelector('.stage'),live=r.querySelector('[role=status]');let cur='ok';
  const show=k=>{cur=k;const[h,p,d,an]=K[k],t=new Intl.DateTimeFormat('vi-VN',{hour:'2-digit',minute:'2-digit'}).format(new Date());
   stage.innerHTML='<svg viewBox="0 0 100 100" class="'+k+'" aria-hidden="true" focusable="false"><g class="'+an+'"><circle class="rg" cx="50" cy="50" r="40"/><path class="mk" d="'+d+'"/></g></svg><h5>'+h+'</h5><p>'+p.replace('{t}',t)+'</p><div class="tip"><button type="button" class="px-g">'+(k==='bad'?'Gửi lại':'Làm lại hoạt ảnh')+'</button></div>';
   const mk=stage.querySelector('.mk');let l=60;try{l=Math.ceil(mk.getTotalLength())+2}catch(e){}mk.style.setProperty('--l',l);
   live.textContent=h+'. '+p.replace('{t}',t);r.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k))};
  r.querySelector('.il5-bar').addEventListener('click',e=>{const c=e.target.closest('[data-k]');if(c)show(c.dataset.k)});
  stage.addEventListener('click',e=>{if(e.target.closest('.px-g')){show(cur);stage.querySelector('.px-g').focus()}});
  show(cur);r.__show=show}});
