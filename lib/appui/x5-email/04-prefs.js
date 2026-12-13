/* 04 ── Trung tâm tuỳ chọn thông báo: bảng loại × kênh, giờ yên lặng, tóm tắt hằng ngày, huỷ một chạm có hoàn tác */
(window.APPX3=window.APPX3||[]).push({g:'email',full:1,
 n:'Tuỳ chọn thông báo · loại × kênh, giờ yên lặng, gom thành bản tóm tắt',d:'Bảng chọn theo loại thông báo (đơn hàng, nhắc tới bạn, cảnh báo máy, khuyến mãi, bảo mật) và kênh (trong app, email, đẩy). Thông báo bảo mật luôn gửi, ô khoá lại và nói lý do. Giờ yên lặng theo giờ địa phương, cảnh báo khẩn vẫn qua nếu bật "Cho phép khẩn". Email có thể gom thành bản tóm tắt mỗi ngày vào giờ chọn. Câu tóm tắt ở trên cập nhật theo lựa chọn, ví dụ "Bạn nhận khoảng 6 thông báo đẩy mỗi ngày". "Tắt hết email khuyến mãi" là một chạm, có Hoàn tác. Dùng cho trang cài đặt; link huỷ trong email nên mở thẳng tới đây với mục đó đã tắt sẵn.',b:X5EM,
 css:`.em5-pf{position:relative;display:grid;gap:12px;overflow:hidden;padding-bottom:58px}.em5-pf .sum{background:#f1ece6;border-radius:12px;padding:10px 12px;font-size:13.5px}
.em5-pf .tbl{overflow-x:auto}.em5-pf table{border-collapse:collapse;width:100%;min-width:420px;font-size:13.5px}.em5-pf th,.em5-pf td{padding:8px 6px;border-bottom:1px solid #efe8e2;text-align:center}
.em5-pf th[scope=row],.em5-pf thead th:first-child{text-align:left}.em5-pf th[scope=row] small{display:block;font-weight:400;color:#7a6a64;font-size:12px}
.em5-pf .lock{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;color:#7a6a64}.em5-pf td .em5-sw{justify-content:center}
.em5-pf fieldset{border:1.5px solid #e2d8d2;border-radius:12px;padding:10px 12px;margin:0;display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:13px}.em5-pf legend{font-weight:700;padding:0 4px}
.em5-pf select{font:inherit;font-size:13px;padding:6px 8px;border-radius:8px;border:1.5px solid #cfc6bc;background:#fff}.em5-pf fieldset[disabled]{opacity:.55}`,
 html:`<div class="px-s em5-pf" data-js="x5_prefs"><p class="sum" aria-live="polite"></p><button type="button" class="px-g x5pf-off" style="justify-self:start">Tắt hết email khuyến mãi</button>
<div class="tbl"><table><caption class="em5-sr">Chọn kênh nhận cho từng loại thông báo</caption><thead><tr><th scope="col">Loại</th><th scope="col">Trong app</th><th scope="col">Email</th><th scope="col">Đẩy</th></tr></thead><tbody></tbody></table></div>
<fieldset class="x5pf-q"><legend><label class="em5-sw"><input type="checkbox" class="x5pf-qon" checked><i></i>Giờ yên lặng</label></legend>
<label>Từ <select class="x5pf-a"></select></label><label>đến <select class="x5pf-b"></select></label><label class="em5-sw"><input type="checkbox" class="x5pf-urg" checked><i></i>Cho phép cảnh báo khẩn</label></fieldset>
<fieldset><legend>Email</legend><label class="em5-sw"><input type="checkbox" class="x5pf-dg" checked><i></i>Gom thành bản tóm tắt mỗi ngày</label><label>lúc <select class="x5pf-dt"></select></label></fieldset>
<div class="em5-toast" role="status"><span></span><button type="button">Hoàn tác</button></div></div>`,
 js(r){
  const T=[['order','Đơn hàng','Đặt, thanh toán, giao',3,[1,1,1]],['me','Nhắc tới bạn','Bình luận, giao việc',4,[1,1,0]],['alarm','Cảnh báo máy','Dừng chuyền, vượt ngưỡng · khẩn',2,[1,0,1]],['promo','Khuyến mãi','Ưu đãi, sản phẩm mới',1,[0,1,0]],['sec','Bảo mật','Đăng nhập lạ, đổi mật khẩu',.1,[1,1,1]]];
  const CH=['app','mail','push'],CHN=['Trong app','Email','Đẩy'],S={};T.forEach(t=>S[t[0]]=t[4].slice());
  const tb=r.querySelector('tbody'),sum=r.querySelector('.sum'),toast=r.querySelector('.em5-toast'),tm=toast.querySelector('span');let undo=null,tt=0;
  const hrs=sel=>{sel.innerHTML=Array.from({length:24},(_,h)=>'<option value="'+h+'">'+String(h).padStart(2,'0')+':00</option>').join('')};
  const qa=r.querySelector('.x5pf-a'),qb=r.querySelector('.x5pf-b'),dt=r.querySelector('.x5pf-dt');[qa,qb,dt].forEach(hrs);qa.value='22';qb.value='7';dt.value='8';
  tb.innerHTML=T.map(([k,n,d])=>'<tr><th scope="row">'+n+'<small>'+d+'</small></th>'+CH.map((c,i)=>'<td>'+(k==='sec'?'<span class="lock" title="Luôn gửi để bảo vệ tài khoản"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>Luôn gửi</span>':'<label class="em5-sw"><input type="checkbox" data-k="'+k+'" data-c="'+i+'"><i></i><span class="em5-sr">'+n+', '+CHN[i]+'</span></label>')+'</td>').join('')+'</tr>').join('');
  const sync=()=>tb.querySelectorAll('input').forEach(x=>x.checked=!!S[x.dataset.k][+x.dataset.c]);
  const quiet=()=>{const on=r.querySelector('.x5pf-qon').checked,a=+qa.value,b=+qb.value;return on?(a<=b?b-a:24-a+b):0};
  const draw=()=>{const q=quiet(),pd=T.reduce((s,t)=>s+(S[t[0]][2]?t[3]:0),0)*(24-q)/24,dg=r.querySelector('.x5pf-dg').checked,md=T.filter(t=>S[t[0]][1]).length;
   r.querySelector('.x5pf-q').querySelectorAll('select,.x5pf-urg').forEach(x=>x.disabled=!r.querySelector('.x5pf-qon').checked);dt.disabled=!dg;
   sum.textContent='Bạn nhận khoảng '+Math.max(0,Math.round(pd))+' thông báo đẩy mỗi ngày'+(q?', không có gì từ '+qa.value.padStart(2,'0')+':00 đến '+qb.value.padStart(2,'0')+':00'+(r.querySelector('.x5pf-urg').checked?' trừ cảnh báo khẩn':''):'')+'. '+(dg?'Email gom thành 1 bản tóm tắt lúc '+dt.value.padStart(2,'0')+':00.':'Email gửi ngay, '+md+' loại.')+' Bảo mật luôn gửi.';
   r.querySelector('.x5pf-off').disabled=!S.promo[1]};
  tb.addEventListener('change',e=>{const x=e.target;if(!x.dataset.k)return;S[x.dataset.k][+x.dataset.c]=x.checked?1:0;draw()});
  r.addEventListener('change',e=>{if(!e.target.dataset.k)draw()});
  r.querySelector('.x5pf-off').addEventListener('click',()=>{S.promo[1]=0;sync();draw();undo=()=>{S.promo[1]=1;sync();draw()};tm.textContent='Đã tắt email khuyến mãi.';toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{toast.classList.remove('on');undo=null},6000);toast.querySelector('button').focus()});
  toast.querySelector('button').addEventListener('click',()=>{if(undo)undo();undo=null;toast.classList.remove('on');r.querySelector('.x5pf-off').focus()});
  sync();draw();r.__S=S;r.__quiet=quiet}});
