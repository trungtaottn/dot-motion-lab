/* 05 ── Soạn thông báo đẩy: xem trước trên màn khoá iOS/Android, đếm ký tự bị cắt, nhóm nhận, giờ gửi theo múi giờ người nhận */
(window.APPX3=window.APPX3||[]).push({g:'email',full:1,
 n:'Soạn thông báo đẩy · xem trước màn khoá, chỗ bị cắt, gửi theo giờ người nhận',d:'Ô tiêu đề và nội dung, bên cạnh là bản xem trước trên màn khoá kiểu iOS và kiểu Android, cắt đúng chỗ thường bị cắt (tiêu đề khoảng 40 ký tự, nội dung 2 dòng hay khoảng 110 ký tự) và tô đỏ phần bị khuất. Chọn nhóm nhận thì hiện số người, giờ gửi thì gửi theo giờ địa phương của người nhận và tránh giờ yên lặng. Nút gửi đổi chữ theo lựa chọn ("Lên lịch cho 1.240 người lúc 09:00") và hỏi xác nhận trước khi gửi cho nhiều người. Dùng cho trang quản trị của app SME.',b:X5EM,
 css:`.em5-cp{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:14px;container-type:inline-size}@container (max-width:620px){.em5-cp{grid-template-columns:1fr}}
.em5-cp .ed{display:grid;gap:10px;font-size:13px;align-content:start}.em5-cp label{display:grid;gap:3px;font-weight:600}.em5-cp textarea.px-in{min-height:72px;padding:8px 12px;resize:vertical}
.em5-cp .cnt{font-weight:400;color:#7a6a64;font-size:12px}.em5-cp .cnt.bad{color:#b42318}.em5-cp select{font:inherit;font-size:13px;padding:7px 8px;border-radius:8px;border:1.5px solid #cfc6bc;background:#fff}
.em5-cp .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.em5-cp .ph{border-radius:26px;padding:16px 10px 20px;background:linear-gradient(160deg,#334155,#0f172a);color:#fff;display:grid;gap:10px;align-content:start;min-height:300px}
.em5-cp .clk{text-align:center;font:300 40px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums}.em5-cp .dte{text-align:center;font-size:12px;opacity:.8;margin-top:-6px}
.em5-cp .nt{border-radius:16px;padding:10px 12px;background:#ffffffd9;color:#111;display:grid;gap:2px;font-size:13px}.em5-cp .nt.and{border-radius:12px;background:#f1f5f9}
.em5-cp .nt .ap{display:flex;gap:6px;align-items:center;font-size:11.5px;color:#555}.em5-cp .nt .ap i{width:16px;height:16px;border-radius:4px;background:#b45309;flex:none}
.em5-cp .nt b,.em5-cp .nt p{margin:0;overflow-wrap:anywhere}.em5-cp .nt mark{background:#fecaca;color:#7f1d1d;border-radius:3px}
.em5-cp .em5-bar{margin-bottom:-2px}.em5-cp .go{min-height:44px}.em5-cp .cf{border:1.5px solid #b45309;background:#fff7ed;border-radius:12px;padding:10px 12px;display:grid;gap:8px;font-size:13px}`,
 html:`<div class="px-s em5-cp" data-js="x5_compose"><div class="ed">
<label>Tiêu đề <input class="px-in x5cp-t" value="Kem hàn SAC305 sắp hết"><span class="cnt em5-n x5cp-tc"></span></label>
<label>Nội dung <textarea class="px-in x5cp-b">Kho còn 8 hũ, đủ cho khoảng 1,5 ca. Bấm để tạo phiếu đặt thêm từ nhà cung cấp quen, giao trong 24 giờ.</textarea><span class="cnt em5-n x5cp-bc"></span></label>
<div class="two"><label>Gửi cho <select class="x5cp-a"><option value="18">Quản lý kho (18)</option><option value="64">Trưởng ca (64)</option><option value="1240">Tất cả nhân viên (1.240)</option></select></label>
<label>Lúc <select class="x5cp-w"><option value="now">Ngay bây giờ</option><option value="9">09:00 giờ của người nhận</option><option value="14">14:00 giờ của người nhận</option></select></label></div>
<p class="cnt x5cp-n" aria-live="polite"></p><button type="button" class="px-b go x5cp-go">Gửi</button><div class="cf" role="alertdialog" aria-labelledby="x5cp-cq" hidden><b id="x5cp-cq"></b><div class="em5-bar"><button type="button" class="px-b x5cp-ok">Gửi</button><button type="button" class="px-g x5cp-no">Xem lại</button></div></div>
<p class="em5-sr" role="status"></p></div>
<div><div class="em5-bar" role="group" aria-label="Kiểu điện thoại"><button type="button" class="em5-chip" data-os="ios" aria-pressed="true">iOS</button><button type="button" class="em5-chip" data-os="and" aria-pressed="false">Android</button></div>
<div class="ph" aria-label="Xem trước trên màn khoá"><div class="clk">09:41</div><div class="dte">Thứ Bảy, 13 tháng 12</div><div class="nt x5cp-pv"><span class="ap"><i></i>KHO SFV · bây giờ</span><b></b><p></p></div></div></div></div>`,
 js(r){
  const t=r.querySelector('.x5cp-t'),b=r.querySelector('.x5cp-b'),a=r.querySelector('.x5cp-a'),w=r.querySelector('.x5cp-w'),pv=r.querySelector('.x5cp-pv'),go=r.querySelector('.x5cp-go'),cf=r.querySelector('.cf'),live=r.querySelector('.ed>[role=status]');
  let os='ios';const LIM={ios:[40,110],and:[38,90]};
  const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
  const cut=(s,n)=>{const c=[...s];return c.length<=n?esc(s):esc(c.slice(0,n).join(''))+'<mark title="Bị cắt trên màn khoá">'+esc(c.slice(n).join(''))+'</mark>'};
  const fmt=n=>(+n).toLocaleString('vi-VN');
  const draw=()=>{const[lt,lb]=LIM[os],T=t.value.trim(),B=b.value.trim(),nt=[...T].length,nb=[...B].length;
   pv.className='nt x5cp-pv'+(os==='and'?' and':'');pv.querySelector('b').innerHTML=cut(T||'(chưa có tiêu đề)',lt);pv.querySelector('p').innerHTML=cut(B,lb);
   const tc=r.querySelector('.x5cp-tc'),bc=r.querySelector('.x5cp-bc');tc.textContent=nt+' / '+lt+' ký tự hiện trên màn khoá';tc.classList.toggle('bad',nt>lt);bc.textContent=nb+' / '+lb+' ký tự hiện đủ';bc.classList.toggle('bad',nb>lb);
   const n=a.value,when=w.value==='now'?'ngay':'lúc '+w.value.padStart(2,'0')+':00';
   r.querySelector('.x5cp-n').textContent=w.value==='now'?'Người đang trong giờ yên lặng sẽ nhận khi hết giờ yên lặng.':'Mỗi người nhận lúc '+w.value.padStart(2,'0')+':00 theo giờ ở nơi họ đang ở.';
   go.textContent=(w.value==='now'?'Gửi cho ':'Lên lịch cho ')+fmt(n)+' người '+when;go.disabled=!T||!B;cf.hidden=true};
  [t,b].forEach(x=>x.addEventListener('input',draw));[a,w].forEach(x=>x.addEventListener('change',draw));
  r.querySelector('[role=group]').addEventListener('click',e=>{const c=e.target.closest('[data-os]');if(!c)return;os=c.dataset.os;r.querySelectorAll('[data-os]').forEach(x=>x.setAttribute('aria-pressed',x===c));draw()});
  const send=()=>{cf.hidden=true;live.textContent=(w.value==='now'?'Đã gửi cho ':'Đã lên lịch cho ')+fmt(a.value)+' người.';go.textContent=live.textContent;go.disabled=true;setTimeout(draw,2500)};
  go.addEventListener('click',()=>{if(+a.value>100){r.querySelector('#x5cp-cq').textContent=(w.value==='now'?'Gửi ngay':'Lên lịch')+' cho '+fmt(a.value)+' người? Thông báo đẩy không thu hồi được.';cf.hidden=false;r.querySelector('.x5cp-no').focus()}else send()});
  r.querySelector('.x5cp-ok').addEventListener('click',()=>{send();go.focus()});r.querySelector('.x5cp-no').addEventListener('click',()=>{cf.hidden=true;go.focus()});
  draw();r.__cut=cut;r.__os=v=>{os=v;draw()}}});
