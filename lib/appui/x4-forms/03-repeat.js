/* 3 ── Thêm một mục nữa */
(window.APPX3=window.APPX3||[]).push({g:'forms',n:'Thêm một mục nữa · danh sách người tham dự',d:'Thêm, xoá từng người trong một danh sách có giới hạn. Thêm thì focus vào ô đầu của người mới; xoá thì focus về nút Thêm và thông báo "Đã xoá người thứ 2". Số thứ tự tự đánh lại. Tối đa 5 người, đủ thì nút Thêm nói rõ vì sao không thêm được. Giữ được dữ liệu đã gõ khi thêm, xoá người khác.',
 b:X4F,css:`.f4-rp{max-width:440px;margin:auto}.f4-rp h4{margin:0 0 2px;font-size:17px}.f4-rp ol{list-style:none;margin:12px 0;padding:0;display:grid;gap:10px}
.f4-rp li{border:1.5px solid #eee3dd;border-radius:12px;padding:10px 12px 2px;animation:f4rpi .3s cubic-bezier(.2,0,0,1)}@keyframes f4rpi{from{opacity:0;transform:translateY(-6px)}}
.f4-rp fieldset{border:0;padding:0;margin:0;min-inline-size:0}.f4-rp legend{display:flex;width:100%;justify-content:space-between;align-items:center;font-weight:700;font-size:14px;padding:0;margin-bottom:6px}
.f4-rp-2{display:grid;grid-template-columns:1fr 1fr;gap:0 8px}@container (max-width:380px){.f4-rp-2{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.f4-rp li{animation:none}}`,
 html:`<div class="px-s f4-rp" data-js="x4_repeat"><h4>Ai sẽ tham quan nhà máy?</h4><p class="px-m" style="margin:0">Mỗi đoàn tối đa 5 người. Thẻ ra vào in theo tên ở đây.</p><ol></ol><div class="f4-btns"><button type="button" class="px-g f4-rp-add">+ Thêm một người</button><span class="px-m f4-rp-c"></span></div><p class="f4-live f4-sr" role="status"></p></div>`,
 js(r){
  const ol=r.querySelector('ol'),add=r.querySelector('.f4-rp-add'),cnt=r.querySelector('.f4-rp-c'),live=r.querySelector('[role=status]'),MAX=5;let uid=0;
  const row=()=>{const id='x4rp'+(uid++);const li=document.createElement('li');li.innerHTML='<fieldset><legend><span class="t"></span><button type="button" class="f4-link f4-rp-x">Xoá<span class="f4-sr"></span></button></legend><div class="f4-rp-2"><label class="f4-f"><span>Họ và tên</span><input class="px-in" autocomplete="off" id="'+id+'n"></label><label class="f4-f"><span>Số CCCD <span class="f4-opt">(để làm thẻ)</span></span><input class="px-in" inputmode="numeric" autocomplete="off" maxlength="12"></label></div></fieldset>';return li};
  const sync=()=>{const L=[...ol.children];L.forEach((li,i)=>{li.querySelector('.t').textContent='Người thứ '+(i+1);li.querySelector('.f4-rp-x .f4-sr').textContent=' người thứ '+(i+1);li.querySelector('.f4-rp-x').hidden=L.length===1});
   const full=L.length>=MAX;add.setAttribute('aria-disabled',String(full));cnt.textContent=L.length+' / '+MAX+' người'+(full?'. Đã đủ, cần thêm thì tạo đoàn mới.':'')};
  add.addEventListener('click',()=>{if(add.getAttribute('aria-disabled')==='true'){live.textContent='';setTimeout(()=>live.textContent='Đoàn đã đủ 5 người.',30);return}const li=row();ol.append(li);sync();li.querySelector('input').focus();live.textContent='Đã thêm người thứ '+ol.children.length});
  ol.addEventListener('click',e=>{const x=e.target.closest('.f4-rp-x');if(!x)return;const li=x.closest('li'),n=[...ol.children].indexOf(li)+1;li.remove();sync();add.focus();live.textContent='Đã xoá người thứ '+n+'. Còn '+ol.children.length+' người.'});
  ol.append(row());ol.append(row());sync()}
});
