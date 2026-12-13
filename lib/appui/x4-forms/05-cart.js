/* 5 ── Giỏ hàng */
(window.APPX3=window.APPX3||[]).push({g:'checkout',n:'Giỏ hàng · tăng giảm số lượng, xoá có hoàn tác, tiến độ miễn phí giao',d:'Nút trừ, ô số và nút cộng cho từng món; gõ thẳng số cũng được. Xoá một món thì hiện "Hoàn tác" trong 5 giây thay vì hỏi "bạn chắc chưa". Thanh tiến độ cho biết còn thiếu bao nhiêu để được miễn phí giao. Mã giảm giá ẩn sau một link nhỏ để ai không có mã khỏi đi tìm; mã sai thì nói rõ vì sao (hết hạn, chưa đủ giá trị đơn, gõ nhầm). Hiện ngày giao dự kiến theo giờ chốt đơn chứ không chỉ "giao nhanh". Tổng tiền đọc lên cho trình đọc màn hình sau khi ngừng bấm.',
 b:X4F,css:`.f4-ct{max-width:460px;margin:auto}.f4-ct h4{margin:0 0 10px;font-size:17px}.f4-ct ul{list-style:none;margin:0;padding:0}
.f4-ct-it{display:grid;grid-template-columns:44px 1fr auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid #eee3dd}
.f4-ct-im{width:44px;height:44px;border-radius:10px;background:var(--c,#e9ddd6);display:grid;place-items:center;font-weight:800;color:#fff}
.f4-ct-it b{display:block;font-size:14px}.f4-ct-it small{color:#7a6a64}.f4-ct-r{display:grid;justify-items:end;gap:4px}
.f4-qty{display:inline-flex;border:1.5px solid #e2d8d2;border-radius:10px;overflow:hidden}.f4-qty button{width:32px;height:32px;border:0;background:#faf6f3;font-size:17px;cursor:pointer;color:#1a1210}.f4-qty button:disabled{opacity:.35;cursor:default}
.f4-qty input{width:38px;border:0;text-align:center;font:600 14px/1 inherit;font-variant-numeric:tabular-nums;-moz-appearance:textfield}.f4-qty input::-webkit-inner-spin-button{-webkit-appearance:none}
.f4-qty button:focus-visible,.f4-qty input:focus-visible{outline:2px solid #C81E16;outline-offset:-2px}
.f4-ct-undo{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;margin:6px 0;border-radius:10px;background:#1a1210;color:#fff;font-size:13.5px}.f4-ct-undo .f4-link{color:#fff}
.f4-ct-fs{margin:12px 0}.f4-ct-fs p{margin:0 0 6px;font-size:13.5px}.f4-ct-fs div{height:6px;border-radius:3px;background:#efe6e1;overflow:hidden}.f4-ct-fs i{display:block;height:100%;background:#2e6b3f;transform-origin:0 50%;transform:scaleX(var(--p,0));transition:transform .4s cubic-bezier(.2,0,0,1)}
.f4-ct dl{display:grid;grid-template-columns:1fr auto;gap:6px 10px;margin:10px 0}.f4-ct dt{color:#6b5c56}.f4-ct dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}.f4-ct dt.tt,.f4-ct dd.tt{font-weight:800;font-size:16px;color:#1a1210;padding-top:6px;border-top:1px solid #eee3dd}
.f4-ct-cp{display:flex;gap:8px;margin-top:6px}.f4-ct-cp .px-in{flex:1;text-transform:uppercase}.f4-ct-em{text-align:center;padding:20px 0}
@media (prefers-reduced-motion:reduce){.f4-ct-fs i{transition:none}}`,
 html:`<div class="px-s f4-ct" data-js="x4_cart"><h4>Giỏ hàng <span class="px-m f4-ct-n" style="font-weight:500"></span></h4><ul></ul><div class="f4-ct-uw"></div>
<div class="f4-ct-fs"><p class="f4-ct-fsm"></p><div aria-hidden="true"><i></i></div></div>
<button type="button" class="f4-link f4-ct-cpo" aria-expanded="false" aria-controls="x4ct-cp">Có mã giảm giá?</button>
<div id="x4ct-cp" hidden><div class="f4-ct-cp"><label class="f4-sr" for="x4ct-cpi">Mã giảm giá</label><input class="px-in" id="x4ct-cpi" autocomplete="off" aria-describedby="x4ct-cpe" placeholder="VD: DOT26"><button type="button" class="px-g f4-ct-cpb">Áp dụng</button></div><p class="f4-er" id="x4ct-cpe"></p></div>
<dl></dl><p class="px-m f4-ct-dl" style="margin:0 0 10px;font-size:13.5px"></p><button type="button" class="px-b f4-ct-go" style="width:100%">Đặt hàng</button><p class="f4-sr" aria-live="polite"></p></div>`,
 js(r){
  const vnd=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+'đ',FREE=500000,SHIP=30000;
  let I=[{id:1,n:'Bình giữ nhiệt Dot 500ml',v:'Màu đỏ đô',p:189000,q:1,c:'#C81E16'},{id:2,n:'Sổ tay chấm A5',v:'Bìa cứng',p:65000,q:2,c:'#3d6b8a'},{id:3,n:'Bút gel 0.5',v:'Hộp 10 cây',p:45000,q:1,c:'#2e6b3f'}],cp=null,undo=null,ut=0,lt=0;
  const ul=r.querySelector('ul'),uw=r.querySelector('.f4-ct-uw'),dl=r.querySelector('dl'),live=r.querySelector('[aria-live]'),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const totals=()=>{const sub=I.reduce((s,x)=>s+x.p*x.q,0),dis=cp?Math.min(Math.round(sub*.1),50000):0,ship=sub-dis>=FREE||!sub?0:SHIP;return {sub,dis,ship,tot:sub-dis+ship}};
  const day=()=>{const d=new Date(),late=d.getHours()>=16;d.setDate(d.getDate()+(late?3:2));if(d.getDay()===0)d.setDate(d.getDate()+1);return {late,t:['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][d.getDay()]+', '+d.getDate()+'/'+(d.getMonth()+1)}};
  const row=x=>'<li class="f4-ct-it" data-id="'+x.id+'"><span class="f4-ct-im" style="--c:'+x.c+'" aria-hidden="true">'+esc(x.n[0])+'</span><span><b>'+esc(x.n)+'</b><small>'+esc(x.v)+' · '+vnd(x.p)+'</small><br><button type="button" class="f4-link f4-ct-rm">Xoá<span class="f4-sr"> '+esc(x.n)+'</span></button></span><span class="f4-ct-r"><span class="f4-qty" role="group" aria-label="Số lượng '+esc(x.n)+'"><button type="button" data-d="-1" aria-label="Giảm một"'+(x.q<=1?' disabled':'')+'>−</button><input inputmode="numeric" value="'+x.q+'" aria-label="Số lượng"><button type="button" data-d="1" aria-label="Thêm một"'+(x.q>=10?' disabled':'')+'>+</button></span><b class="f4-num">'+vnd(x.p*x.q)+'</b></span></li>';
  const sums=()=>{const t=totals(),n=I.reduce((s,x)=>s+x.q,0);r.querySelector('.f4-ct-n').textContent=n?'('+n+' món)':'';
   dl.innerHTML=I.length?'<dt>Tạm tính</dt><dd>'+vnd(t.sub)+'</dd>'+(t.dis?'<dt>Mã DOT26 <button type="button" class="f4-link f4-ct-cpx">Bỏ<span class="f4-sr"> mã giảm giá</span></button></dt><dd>−'+vnd(t.dis)+'</dd>':'')+'<dt>Phí giao</dt><dd>'+(t.ship?vnd(t.ship):'Miễn phí')+'</dd><dt class="tt">Tổng</dt><dd class="tt">'+vnd(t.tot)+'</dd>':'';
   const left=FREE-(t.sub-t.dis),fs=r.querySelector('.f4-ct-fs');fs.hidden=!I.length;fs.querySelector('p').textContent=left>0?'Mua thêm '+vnd(left)+' để được miễn phí giao.':'Đơn của bạn được miễn phí giao.';fs.querySelector('i').style.setProperty('--p',Math.min(1,(t.sub-t.dis)/FREE).toFixed(3));
   const d=day();r.querySelector('.f4-ct-dl').textContent=I.length?'Giao dự kiến '+d.t+(d.late?' (đặt sau 16 giờ nên tính từ mai).':' nếu đặt trước 16 giờ hôm nay.'):'';
   r.querySelector('.f4-ct-go').hidden=!I.length;r.querySelector('.f4-ct-cpo').hidden=!I.length||!!cp;
   clearTimeout(lt);lt=setTimeout(()=>{live.textContent=I.length?'Tổng '+vnd(t.tot):''},700)};
  const draw=()=>{ul.innerHTML=I.length?I.map(row).join(''):'<li class="f4-ct-em px-m">Giỏ hàng đang trống.</li>';sums()};
  const setQ=(li,q,focusSel)=>{const x=I.find(y=>y.id==li.dataset.id);x.q=Math.max(1,Math.min(10,q|0||1));const k=[...ul.children].indexOf(li);draw();const nl=ul.children[k];nl&&focusSel&&nl.querySelector(focusSel).focus()};
  ul.addEventListener('click',e=>{const li=e.target.closest('li[data-id]');if(!li)return;const b=e.target.closest('[data-d]');
   if(b){const x=I.find(y=>y.id==li.dataset.id),q=x.q+ +b.dataset.d,sel='[data-d="'+b.dataset.d+'"]';setQ(li,q,(q<=1||q>=10)?'input':sel);return}
   if(e.target.closest('.f4-ct-rm')){const k=I.findIndex(y=>y.id==li.dataset.id);undo={x:I[k],k};I.splice(k,1);draw();clearTimeout(ut);
    uw.innerHTML='<div class="f4-ct-undo" role="status"><span>Đã xoá '+esc(undo.x.n)+'.</span><button type="button" class="f4-link f4-ct-un">Hoàn tác</button></div>';uw.querySelector('.f4-ct-un').focus();
    ut=setTimeout(()=>{undo=null;const f=uw.contains(document.activeElement);uw.innerHTML='';if(f)(ul.querySelector('button')||r.querySelector('h4')).focus()},5000)}});
  uw.addEventListener('click',e=>{if(!e.target.closest('.f4-ct-un')||!undo)return;I.splice(undo.k,0,undo.x);const id=undo.x.id;undo=null;clearTimeout(ut);uw.innerHTML='';draw();ul.querySelector('[data-id="'+id+'"] .f4-ct-rm').focus()});
  ul.addEventListener('change',e=>{if(e.target.matches('.f4-qty input'))setQ(e.target.closest('li'),parseInt(e.target.value.replace(/\D/g,''),10),'input')});
  ul.addEventListener('keydown',e=>{if(e.target.matches('.f4-qty input')&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();const li=e.target.closest('li'),x=I.find(y=>y.id==li.dataset.id);setQ(li,x.q+(e.key==='ArrowUp'?1:-1),'input')}});
  const cpo=r.querySelector('.f4-ct-cpo'),cpw=r.querySelector('#x4ct-cp'),cpi=r.querySelector('#x4ct-cpi'),cpe=r.querySelector('#x4ct-cpe');
  cpo.addEventListener('click',()=>{cpw.hidden=false;cpo.setAttribute('aria-expanded','true');cpi.focus()});
  const apply=()=>{const c=cpi.value.trim().toUpperCase().replace(/\s/g,''),sub=totals().sub;let m='';
   if(!c)m='Nhập mã giảm giá.';else if(c==='DOT25')m='Mã DOT25 đã hết hạn ngày 31/12/2025.';else if(c==='DOT26'&&sub<150000)m='Mã DOT26 dùng cho đơn từ 150.000đ, đơn của bạn còn thiếu '+vnd(150000-sub)+'.';else if(c!=='DOT26')m='Không tìm thấy mã "'+c+'". Kiểm tra lại chữ O và số 0.';
   cpe.textContent=m;if(m){cpi.setAttribute('aria-invalid','true');cpi.focus();return}cpi.removeAttribute('aria-invalid');cp=c;cpw.hidden=true;cpi.value='';sums();live.textContent='Đã áp mã DOT26, giảm '+vnd(totals().dis)};
  r.querySelector('.f4-ct-cpb').addEventListener('click',apply);cpi.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();apply()}});
  dl.addEventListener('click',e=>{if(e.target.closest('.f4-ct-cpx')){cp=null;sums();cpo.focus();live.textContent='Đã bỏ mã giảm giá'}});
  r.querySelector('.f4-ct-go').addEventListener('click',()=>{live.textContent='Bản mẫu: bước tiếp theo là trang thanh toán.'});
  draw()}
});
