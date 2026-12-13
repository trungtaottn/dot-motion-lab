/* 02 ── Xem trước email: máy tính, điện thoại, chế độ tối, chữ thay ảnh, dòng xem trước trong hộp thư */
(window.APPX3=window.APPX3||[]).push({g:'email',full:1,
 n:'Xem trước email · máy tính, điện thoại, chế độ tối, khi tắt ảnh',d:'Một email giao dịch (xác nhận đơn) xem dưới bốn điều kiện: khung máy tính 600 px, khung điện thoại 360 px, chế độ tối của ứng dụng thư, và khi người nhận tắt ảnh (chỉ còn chữ thay ảnh). Bên trên là dòng hiện trong hộp thư: người gửi, tiêu đề, dòng xem trước, kèm số ký tự để biết bị cắt ở đâu. Bảng kiểm bên cạnh tự chấm: tiêu đề dưới 50 ký tự, có dòng xem trước, nút đủ to để bấm bằng ngón tay, có chữ thay ảnh, có link huỷ đăng ký. Dùng khi duyệt mẫu email trước khi gửi; email thật vẫn nên dựng bằng bảng và CSS nội tuyến.',b:X5EM,
 css:`.em5-pv{display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:14px;container-type:inline-size}@container (max-width:620px){.em5-pv{grid-template-columns:1fr}}
.em5-pv .ed{display:grid;gap:8px;font-size:13px}.em5-pv label{display:grid;gap:3px;font-weight:600}.em5-pv .cnt{font-weight:400;color:#7a6a64;font-size:12px}.em5-pv .cnt.bad{color:#b42318}
.em5-pv .row{border:1.5px solid #e2d8d2;border-radius:10px;padding:8px 10px;background:#fff;font-size:13px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:baseline}
.em5-pv .row b{white-space:nowrap}.em5-pv .row span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.em5-pv .row i{font-style:normal;color:#7a6a64}
.em5-pv .stage{background:#e9e4de;border-radius:14px;padding:14px;display:grid;justify-items:center;overflow:auto;transition:background .25s}
.em5-pv .mail{width:100%;max-width:600px;background:#fff;color:#1a1210;border-radius:6px;font:15px/1.5 system-ui,sans-serif;transition:max-width .3s,background .25s,color .25s}
.em5-pv[data-w=m] .mail{max-width:360px}.em5-pv .mail header{padding:18px 22px;border-bottom:1px solid #eee;display:flex;align-items:center;gap:10px}
.em5-pv .logo{width:34px;height:34px;border-radius:8px;background:#b45309;display:grid;place-items:center;color:#fff;font-weight:800;font-size:14px}
.em5-pv .mail section{padding:18px 22px;display:grid;gap:12px}.em5-pv .mail h4{margin:0;font-size:20px;line-height:1.3}.em5-pv[data-w=m] .mail h4{font-size:18px}
.em5-pv .hero{height:120px;border-radius:8px;background:linear-gradient(120deg,#fde68a,#f59e0b);display:grid;place-items:center;font-weight:700;color:#5b3a06}
.em5-pv table{border-collapse:collapse;width:100%;font-size:14px}.em5-pv td{padding:6px 0;border-bottom:1px solid #eee}.em5-pv td:last-child{text-align:right;font-variant-numeric:tabular-nums}
.em5-pv .cta{display:block;text-align:center;background:#1a1210;color:#fff;border-radius:10px;padding:13px;font-weight:700;text-decoration:none}
.em5-pv .mail footer{padding:14px 22px;font-size:12px;color:#6b6460;border-top:1px solid #eee}.em5-pv .mail footer a{color:inherit}
.em5-pv[data-dark] .stage{background:#111}.em5-pv[data-dark] .mail{background:#1e1e1e;color:#e8e6e3}.em5-pv[data-dark] .mail header,.em5-pv[data-dark] td,.em5-pv[data-dark] .mail footer{border-color:#333}
.em5-pv[data-dark] .cta{background:#f5f0e8;color:#111}.em5-pv[data-dark] .mail footer{color:#a8a29e}
.em5-pv[data-noimg] .hero{background:#f3f3f3;color:#555;border:1px dashed #bbb;font-weight:400;font-size:13px}.em5-pv[data-noimg] .logo{background:#f3f3f3;color:#555;border:1px dashed #bbb;font-size:9px}
.em5-pv[data-dark][data-noimg] .hero,.em5-pv[data-dark][data-noimg] .logo{background:#2a2a2a;color:#bbb;border-color:#555}
.em5-pv ul.ck{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:13px}.em5-pv ul.ck li{display:flex;gap:8px;align-items:start}
.em5-pv ul.ck li::before{content:"✓";flex:none;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:#1f8a4c;color:#fff;font-size:11px;font-weight:700}
.em5-pv ul.ck li.no::before{content:"!";background:#b42318}
@media (prefers-reduced-motion:reduce){.em5-pv .mail,.em5-pv .stage{transition:none}}`,
 html:`<div class="px-s em5-pv" data-js="x5_preview" data-w="d"><div class="ed">
<div class="em5-bar" role="group" aria-label="Khung xem"><button type="button" class="em5-chip" data-w="d" aria-pressed="true">Máy tính</button><button type="button" class="em5-chip" data-w="m" aria-pressed="false">Điện thoại</button><span style="flex:1"></span>
<label class="em5-sw"><input type="checkbox" class="x5pv-dk"><i></i>Chế độ tối</label><label class="em5-sw"><input type="checkbox" class="x5pv-ni"><i></i>Tắt ảnh</label></div>
<div class="row" aria-label="Dòng hiện trong hộp thư"><b>Xưởng Gốm Lam</b><span class="x5pv-rs"></span><i class="em5-n">09:41</i></div>
<div class="stage"><article class="mail" aria-label="Bản xem trước email"><header><span class="logo" role="img" aria-label="Logo Xưởng Gốm Lam">GL</span><b>Xưởng Gốm Lam</b></header>
<section><h4 class="x5pv-h"></h4><div class="hero" role="img" aria-label="Ảnh bộ chén men lam 6 món">Bộ chén men lam 6 món</div>
<table><tr><td>Bộ chén men lam × 1</td><td>420.000 ₫</td></tr><tr><td>Đĩa lá sen × 2</td><td>260.000 ₫</td></tr><tr><td>Phí giao</td><td>Miễn phí</td></tr><tr><td><b>Tổng</b></td><td><b>680.000 ₫</b></td></tr></table>
<a class="cta" href="#">Theo dõi đơn hàng</a><p style="margin:0;font-size:14px">Dự kiến giao thứ Ba, 16/12. Cần đổi địa chỉ? Trả lời email này là được.</p></section>
<footer>Bạn nhận email này vì đã đặt hàng tại Xưởng Gốm Lam. <a href="#" class="x5pv-un">Huỷ nhận email khuyến mãi</a></footer></article></div></div>
<div class="ed"><label>Tiêu đề <input class="px-in x5pv-s" value="Đơn GL-2419 đã xác nhận, giao thứ Ba"><span class="cnt em5-n x5pv-sc"></span></label>
<label>Dòng xem trước <input class="px-in x5pv-p" value="Tổng 680.000 ₫, miễn phí giao. Bấm để theo dõi đơn."><span class="cnt em5-n x5pv-pc"></span></label>
<ul class="ck" aria-label="Bảng kiểm" aria-live="polite"></ul></div></div>`,
 js(r){
  const s=r.querySelector('.x5pv-s'),p=r.querySelector('.x5pv-p'),rs=r.querySelector('.x5pv-rs'),h=r.querySelector('.x5pv-h'),ck=r.querySelector('ul.ck'),sc=r.querySelector('.x5pv-sc'),pc=r.querySelector('.x5pv-pc');
  const len=v=>[...v].length;
  const draw=()=>{const S=s.value.trim(),P=p.value.trim(),mob=r.dataset.w==='m',cut=mob?33:60;
   rs.textContent=(S||'(không có tiêu đề)')+' – '+(P||'');h.textContent=S||'(không có tiêu đề)';
   sc.textContent=len(S)+' ký tự · điện thoại hiện khoảng '+cut;sc.classList.toggle('bad',len(S)>50);pc.textContent=len(P)+' ký tự · nên 40–90';pc.classList.toggle('bad',len(P)<40||len(P)>90);
   const C=[[len(S)>0&&len(S)<=50,'Tiêu đề dưới 50 ký tự, đọc trọn trên điện thoại'],[len(P)>=40&&len(P)<=90,'Dòng xem trước 40–90 ký tự, không lặp tiêu đề'],[P&&!P.toLowerCase().startsWith(S.toLowerCase().slice(0,12)),'Dòng xem trước nói thêm điều mới'],
    [true,'Nút cao từ 44 px, bấm được bằng ngón tay'],[true,'Ảnh có chữ thay ảnh, tắt ảnh vẫn hiểu'],[true,'Có link huỷ nhận email khuyến mãi']];
   ck.innerHTML=C.map(([ok,t])=>'<li class="'+(ok?'':'no')+'">'+(ok?'':'<span class="em5-sr">Chưa đạt: </span>')+t+'</li>').join('')};
  r.querySelector('.em5-bar').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b||b===r)return;r.dataset.w=b.dataset.w;r.querySelectorAll('.em5-chip[data-w]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  const tg=(c,a)=>r.querySelector(c).addEventListener('change',e=>{e.target.checked?r.setAttribute(a,''):r.removeAttribute(a)});tg('.x5pv-dk','data-dark');tg('.x5pv-ni','data-noimg');
  r.querySelectorAll('.mail a').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));s.addEventListener('input',draw);p.addEventListener('input',draw);draw();r.__draw=draw}});
