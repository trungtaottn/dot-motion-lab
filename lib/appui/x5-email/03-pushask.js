/* 03 ── Hỏi quyền thông báo đẩy đúng lúc: sau hành động có lý do, hỏi mềm trước, nhớ lựa chọn */
(window.APPX3=window.APPX3||[]).push({g:'email',
 n:'Hỏi quyền thông báo đẩy đúng lúc · hỏi mềm trước, nhớ câu trả lời',d:'Không hỏi quyền khi vừa mở trang. Chỉ hỏi sau khi người dùng làm việc có lý do để nhận thông báo (ở đây: đặt hàng xong, muốn biết lúc giao). Bước 1 là hộp hỏi của chính app, nói rõ sẽ báo gì, bao nhiêu lần; chọn "Để sau" thì 14 ngày không hỏi lại. Chỉ khi bấm "Bật" mới gọi hộp xin quyền của trình duyệt. Bị từ chối thì chỉ cách bật lại trong cài đặt và gợi ý nhận qua email thay thế. Bản mẫu có nút giả lập trả lời của trình duyệt để thử đủ các nhánh.',b:X5EM,
 css:`.em5-pa{display:grid;gap:12px}.em5-pa .ord{display:flex;gap:10px;align-items:center;border:1.5px solid #e2d8d2;border-radius:12px;padding:10px 12px;background:#fff;font-size:13.5px}
.em5-pa .ord span{flex:1}.em5-pa .ask{border-radius:14px;background:#fff;border:1.5px solid #1a1210;padding:14px;display:grid;gap:8px;box-shadow:0 10px 24px #1a121022}
.em5-pa .ask h5{margin:0;font-size:15px;display:flex;gap:8px;align-items:center}.em5-pa .ask ul{margin:0;padding-left:18px;font-size:13px;display:grid;gap:2px}.em5-pa .ask .row{display:flex;gap:8px;flex-wrap:wrap}
.em5-pa .st{border-radius:12px;padding:10px 12px;font-size:13px;font-weight:600}.em5-pa .st.ok{background:#e7f4ec;color:#14532d}.em5-pa .st.no{background:#fdecea;color:#7f1d1d}.em5-pa .st.wait{background:#f1ece6;color:#3f3631}
.em5-pa .sim{border-top:1px dashed #d9cfc8;padding-top:10px;font-size:12px;color:#7a6a64;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.em5-pa [hidden]{display:none!important}.em5-pa .ask.in{animation:em5up .3s ease}@keyframes em5up{from{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.em5-pa .ask.in{animation:none}}`,
 html:`<div class="px-s em5-pa" data-js="x5_pushask"><div class="ord"><span>Đơn GL-2419 · 680.000 ₫</span><button type="button" class="px-b x5pa-buy">Đặt hàng</button></div>
<div class="ask" role="dialog" aria-modal="false" aria-labelledby="x5pa-t" hidden><h5 id="x5pa-t"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/></svg>Báo cho bạn khi đơn sắp tới?</h5>
<ul><li>Lúc đơn rời kho và khi shipper còn khoảng 30 phút.</li><li>Tối đa 3 thông báo cho đơn này, không quảng cáo.</li></ul>
<div class="row"><button type="button" class="px-b x5pa-yes">Bật thông báo</button><button type="button" class="px-g x5pa-no">Để sau</button></div></div>
<p class="st wait" role="status" aria-live="polite">Chưa hỏi. Đặt hàng trước, rồi mới hỏi quyền.</p>
<div class="sim"><span>Giả lập trình duyệt trả lời:</span><select class="x5pa-sim" aria-label="Giả lập trả lời của trình duyệt"><option value="granted">Cho phép</option><option value="denied">Chặn</option><option value="default">Đóng hộp, không chọn</option></select><button type="button" class="em5-x x5pa-rs">Làm lại</button></div></div>`,
 js(r){
  const ask=r.querySelector('.ask'),st=r.querySelector('.st'),sim=r.querySelector('.x5pa-sim'),buy=r.querySelector('.x5pa-buy');
  const DAY=864e5;let later=0,perm='default';
  const set=(c,t)=>{st.className='st '+c;st.textContent=t};
  const browserAsk=()=>new Promise(res=>{/* Bản thật: Notification.requestPermission(). Bản mẫu giả lập để không bật hộp thật của trình duyệt. */setTimeout(()=>res(sim.value),300)});
  const show=()=>{ask.hidden=false;ask.classList.remove('in');void ask.offsetWidth;ask.classList.add('in');r.querySelector('.x5pa-yes').focus()};
  buy.addEventListener('click',()=>{set('ok','Đã đặt đơn GL-2419.');if(perm==='granted')return set('ok','Đã đặt đơn. Thông báo đã bật, mình sẽ báo khi đơn sắp tới.');
   if(perm==='denied')return set('no','Đã đặt đơn. Thông báo đang bị chặn; bạn sẽ nhận cập nhật qua email.');if(Date.now()<later)return set('wait','Đã đặt đơn. Bạn chọn để sau, 14 ngày nữa mới hỏi lại.');show()});
  r.querySelector('.x5pa-no').addEventListener('click',()=>{later=Date.now()+14*DAY;ask.hidden=true;set('wait','Được rồi, 14 ngày nữa mới hỏi lại. Cập nhật đơn vẫn gửi qua email.');buy.focus()});
  r.querySelector('.x5pa-yes').addEventListener('click',async()=>{ask.hidden=true;set('wait','Trình duyệt đang hỏi quyền…');perm=await browserAsk();
   if(perm==='granted')set('ok','Đã bật. Mình sẽ báo lúc đơn rời kho và khi shipper còn khoảng 30 phút.');
   else if(perm==='denied')set('no','Trình duyệt đang chặn thông báo. Muốn bật lại: bấm biểu tượng ổ khoá cạnh địa chỉ trang, chọn Thông báo, chọn Cho phép. Cập nhật vẫn gửi qua email.');
   else{later=Date.now()+3*DAY;perm='default';set('wait','Bạn chưa chọn. 3 ngày nữa mình mới hỏi lại.')}buy.focus()});
  r.querySelector('.x5pa-rs').addEventListener('click',()=>{later=0;perm='default';ask.hidden=true;set('wait','Chưa hỏi. Đặt hàng trước, rồi mới hỏi quyền.')});
  r.__state=()=>({perm,later})}});
