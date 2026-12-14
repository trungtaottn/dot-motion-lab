/* 01 ── Hàm if() của CSS: một biến --tone quyết định cả màu nền, viền, biểu tượng; không cần thêm class */
(window.APPX3=window.APPX3||[]).push({g:'css26',
 n:'Hàm if() trong CSS · một biến quyết định nhiều thuộc tính, khỏi thêm class',d:'Thẻ trạng thái máy chỉ nhận một biến --tone (ok, warn, bad, off). Màu nền, màu viền, biểu tượng và chữ phụ đều chọn bằng if(style(--tone: …): …; else: …) ngay trong khai báo, nên đổi trạng thái chỉ là đổi một biến, kể cả từ style inline do máy chủ trả về. Kích thước chữ cũng dùng if(media(width < 420px): …) để gọn lại trên khung hẹp mà không cần khối @media riêng. if() có từ Chrome 137; trình duyệt chưa có thì JS đọc --tone và gắn data-tone, CSS dự phòng theo thuộc tính đó. Nút "Ép bản dự phòng" để so hai đường.',b:X5NW,
 css:`.nw5-if{display:grid;gap:10px}.nw5-if .row{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.nw5-if .m{--tone:ok;border:2px solid;border-radius:14px;padding:10px 12px;display:grid;gap:2px;font:600 14px system-ui,sans-serif}
.nw5-if .m b::before{margin-right:6px}.nw5-if .m small{font-weight:500;font-size:12px}
@supports (color:if(style(--x:1):red;else:blue)){.nw5-if:not(.fb) .m{
 background:if(style(--tone:ok):#e3f5ea;style(--tone:warn):#fff1d6;style(--tone:bad):#fde8e8;else:#f1ece8);
 border-color:if(style(--tone:ok):#1f9a57;style(--tone:warn):#c77700;style(--tone:bad):#c62828;else:#a89b93);
 color:if(style(--tone:off):#6d625b;else:#1a1210);font-size:if(media(width < 420px):13px;else:14px)}
 .nw5-if:not(.fb) .m b::before{content:if(style(--tone:ok):'✓';style(--tone:warn):'!';style(--tone:bad):'✕';else:'–')}
 .nw5-if:not(.fb) .m small::after{content:if(style(--tone:ok):'Đang chạy';style(--tone:warn):'Sắp hết vật tư';style(--tone:bad):'Dừng do lỗi';else:'Tắt máy')}}
.nw5-if [data-tone]{background:#f1ece8;border-color:#a89b93}.nw5-if [data-tone] small::after{content:'Tắt máy'}.nw5-if [data-tone] b::before{content:'–'}
.nw5-if [data-tone=ok]{background:#e3f5ea;border-color:#1f9a57}.nw5-if [data-tone=ok] b::before{content:'✓'}.nw5-if [data-tone=ok] small::after{content:'Đang chạy'}
.nw5-if [data-tone=warn]{background:#fff1d6;border-color:#c77700}.nw5-if [data-tone=warn] b::before{content:'!'}.nw5-if [data-tone=warn] small::after{content:'Sắp hết vật tư'}
.nw5-if [data-tone=bad]{background:#fde8e8;border-color:#c62828}.nw5-if [data-tone=bad] b::before{content:'✕'}.nw5-if [data-tone=bad] small::after{content:'Dừng do lỗi'}
.nw5-if [data-tone=off]{color:#6d625b}`,
 html:`<div class="px-s nw5-if" data-js="x5_ifcss"><div class="nw5-bar"><span class="nw5-mode"></span><button type="button" class="nw5-chip fbk" aria-pressed="false">Ép bản dự phòng</button><button type="button" class="nw5-chip rnd">Đổi trạng thái ngẫu nhiên</button></div><div class="row" role="list"></div><pre class="nw5-code" aria-label="Khai báo chính">background: if(style(--tone: ok): #e3f5ea;
                style(--tone: warn): #fff1d6;
                style(--tone: bad): #fde8e8;
                else: #f1ece8);</pre><p class="nw5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const T=['ok','warn','bad','off'],TX={ok:'đang chạy',warn:'sắp hết vật tư',bad:'dừng do lỗi',off:'tắt máy'},M=[['Máy gắn chip 1','ok'],['Máy gắn chip 2','warn'],['Lò hàn','ok'],['Máy in kem','bad'],['Máy soi AOI','off']];
  const row=r.querySelector('.row'),mode=r.querySelector('.nw5-mode'),fb=r.querySelector('.fbk'),live=r.querySelector('[role=status]');
  const ok=window.CSS&&CSS.supports&&CSS.supports('color','if(style(--x:1):red;else:blue)');
  row.innerHTML=M.map(([n,t],i)=>'<div class="m" role="listitem" data-i="'+i+'" style="--tone:'+t+'"><b>'+n+'</b><small></small><span class="nw5-sr"></span></div>').join('');
  /* Đường dự phòng: đọc --tone đã đặt và gắn data-tone; chữ cho trình đọc màn hình đọc thẳng từ biến */
  const sync=()=>{const useFb=!ok||r.classList.contains('fb');mode.dataset.m=useFb?'fallback':'native';mode.textContent=useFb?(ok?'Đang ép bản dự phòng (data-tone)':'Trình duyệt chưa có if(), đang chạy bản dự phòng'):'Đang chạy if() gốc của trình duyệt';
   row.querySelectorAll('.m').forEach(m=>{const t=m.style.getPropertyValue('--tone').trim();useFb?m.dataset.tone=t:m.removeAttribute('data-tone');m.querySelector('.nw5-sr').textContent=', '+TX[t]})};
  fb.disabled=!ok;fb.title=ok?'':'Trình duyệt này chỉ có bản dự phòng';
  fb.addEventListener('click',()=>{const on=!r.classList.contains('fb');r.classList.toggle('fb',on);fb.setAttribute('aria-pressed',on);sync()});
  r.querySelector('.rnd').addEventListener('click',()=>{const m=row.children[Math.floor(Math.random()*M.length)],cur=m.style.getPropertyValue('--tone').trim(),nx=T[(T.indexOf(cur)+1+Math.floor(Math.random()*3))%4];
   m.style.setProperty('--tone',nx);sync();live.textContent=M[+m.dataset.i][0]+': '+TX[nx]});
  sync();r.__set=(i,t)=>{row.children[i].style.setProperty('--tone',t);sync()};r.__ok=ok}});
