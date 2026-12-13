/* 2 ── Địa chỉ Việt Nam 2 cấp */
(window.APPX3=window.APPX3||[]).push({g:'forms',n:'Địa chỉ Việt Nam 2 cấp · tỉnh/thành và phường/xã',d:'Theo mô hình chính quyền 2 cấp từ 1/7/2025: 34 tỉnh, thành rồi tới phường, xã, không còn quận, huyện. Ô phường/xã là combobox gõ để lọc, gõ không dấu vẫn tìm ra ("ben thanh" ra Bến Thành), dùng được bằng mũi tên, Enter, Esc. Toà nhà, tầng, căn hộ ẩn sau một link vì ít người cần. Ô số điện thoại nói rõ vì sao cần. Autocomplete chuẩn để trình duyệt tự điền. Danh sách phường/xã ở đây chỉ là mẫu cho 3 thành phố, khi dùng thật cần nạp danh mục đầy đủ.',
 b:X4F,css:`.f4-ad{max-width:440px;margin:auto}.f4-ad h4{margin:0 0 10px;font-size:17px}.f4-ad-2{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}@container (max-width:380px){.f4-ad-2{grid-template-columns:1fr}}
.f4-cb{position:relative}.f4-cb ul{position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:5;margin:0;padding:4px;list-style:none;background:#fff;border:1.5px solid #e2d8d2;border-radius:12px;box-shadow:0 12px 28px rgba(0,0,0,.16);max-height:200px;overflow:auto}
.f4-cb li{padding:9px 10px;border-radius:8px;cursor:pointer}.f4-cb li[aria-selected=true]{background:#1a1210;color:#fff}.f4-cb li.none{color:#7a6a64;cursor:default}.f4-cb mark{background:#ffe08a;color:inherit;border-radius:3px}
.f4-ad-pv{margin-top:6px;padding:10px 12px;border-radius:10px;background:#faf6f3;font-size:13.5px}.f4-ad-pv b{display:block;font-size:12px;color:#7a6a64;font-weight:600;margin-bottom:2px}`,
 html:`<form class="px-s f4-ad" data-js="x4_address" novalidate><h4>Giao tới đâu?</h4>
<label class="f4-f"><span>Họ tên người nhận</span><input class="px-in" name="ten" autocomplete="shipping name"></label>
<label class="f4-f"><span>Số điện thoại</span><small>Shipper gọi số này khi tới nơi. Không dùng để quảng cáo.</small><input class="px-in" name="sdt" type="tel" inputmode="tel" autocomplete="shipping tel" placeholder="0901 234 567" aria-describedby="x4ad-e1"><p class="f4-er" id="x4ad-e1"></p></label>
<div class="f4-ad-2"><label class="f4-f"><span>Tỉnh, thành phố</span><select class="px-in" name="tinh" autocomplete="shipping address-level1"></select></label>
<div class="f4-f"><label class="f4-lab" for="x4ad-px">Phường, xã</label><div class="f4-cb"><input class="px-in" id="x4ad-px" role="combobox" aria-expanded="false" aria-controls="x4ad-ls" aria-autocomplete="list" autocomplete="shipping address-level2" aria-describedby="x4ad-h"><ul id="x4ad-ls" role="listbox" aria-label="Phường, xã" hidden></ul></div><small id="x4ad-h">Gõ vài chữ, không cần dấu.</small></div></div>
<label class="f4-f"><span>Số nhà, tên đường</span><input class="px-in" name="duong" autocomplete="shipping address-line1" placeholder="12 Lê Lợi"></label>
<button type="button" class="f4-link f4-ad-more" aria-expanded="false" aria-controls="x4ad-l2">+ Thêm toà nhà, tầng, căn hộ</button>
<label class="f4-f" id="x4ad-l2" hidden><span>Toà nhà, tầng, căn hộ <span class="f4-opt">(không bắt buộc)</span></span><input class="px-in" name="toa" autocomplete="shipping address-line2"></label>
<div class="f4-ad-pv" aria-live="polite"><b>Địa chỉ in trên đơn</b><span class="f4-ad-out">Chưa đủ thông tin</span></div></form>`,
 js(r){
  const P=['Hà Nội','Huế','Hải Phòng','Đà Nẵng','Hồ Chí Minh','Cần Thơ','An Giang','Bắc Ninh','Cà Mau','Cao Bằng','Đắk Lắk','Điện Biên','Đồng Nai','Đồng Tháp','Gia Lai','Hà Tĩnh','Hưng Yên','Khánh Hòa','Lai Châu','Lâm Đồng','Lạng Sơn','Lào Cai','Nghệ An','Ninh Bình','Phú Thọ','Quảng Ngãi','Quảng Ninh','Quảng Trị','Sơn La','Tây Ninh','Thái Nguyên','Thanh Hóa','Tuyên Quang','Vĩnh Long'];
  const W={'Hồ Chí Minh':['Phường Sài Gòn','Phường Bến Thành','Phường Tân Định','Phường Cầu Ông Lãnh','Phường Xuân Hòa','Phường Bàn Cờ'],'Hà Nội':['Phường Hoàn Kiếm','Phường Cửa Nam','Phường Ba Đình','Phường Ngọc Hà','Phường Giảng Võ'],'Đà Nẵng':['Phường Hải Châu','Phường Hòa Cường','Phường Thanh Khê','Phường Sơn Trà']};
  const sel=r.querySelector('[name=tinh]'),inp=r.querySelector('#x4ad-px'),ls=r.querySelector('#x4ad-ls'),hint=r.querySelector('#x4ad-h'),out=r.querySelector('.f4-ad-out'),tel=r.querySelector('[name=sdt]');
  sel.innerHTML='<option value="">Chọn tỉnh, thành</option>'+P.map(p=>'<option'+(p==='Hồ Chí Minh'?' selected':'')+'>'+p+'</option>').join('');
  const fold=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let L=[],act=-1,chosen='';
  const hl=(w,q)=>{const f=fold(w),k=f.indexOf(fold(q));if(!q||k<0)return esc(w);return esc(w.slice(0,k))+'<mark>'+esc(w.slice(k,k+q.length))+'</mark>'+esc(w.slice(k+q.length))};
  const open=o=>{ls.hidden=!o;inp.setAttribute('aria-expanded',String(o));if(!o){act=-1;inp.removeAttribute('aria-activedescendant')}};
  const draw=()=>{const q=inp.value.trim(),A=W[sel.value];if(!A){open(false);return}
   L=A.filter(w=>fold(w).includes(fold(q.replace(/^(phuong|xa|p\.?)\s+/i,''))));act=L.length?0:-1;
   ls.innerHTML=L.length?L.map((w,i)=>'<li role="option" id="x4ad-o'+i+'" aria-selected="'+(i===act)+'">'+hl(w,q.replace(/^(phường|phuong|xã|xa)\s+/i,''))+'</li>').join(''):'<li class="none" role="option" aria-disabled="true">Không thấy. Kiểm tra lại tên, hoặc phường đã đổi tên sau sáp nhập.</li>';
   if(act>=0)inp.setAttribute('aria-activedescendant','x4ad-o0');open(true)};
  const move=d=>{if(!L.length)return;act=(act+d+L.length)%L.length;ls.querySelectorAll('[role=option]').forEach((o,i)=>o.setAttribute('aria-selected',String(i===act)));inp.setAttribute('aria-activedescendant','x4ad-o'+act);const o=ls.children[act];o&&o.scrollIntoView&&o.scrollIntoView({block:'nearest'})};
  const choose=i=>{if(L[i]==null)return;chosen=inp.value=L[i];open(false);upd()};
  const mode=()=>{const has=!!W[sel.value];inp.setAttribute('role',has?'combobox':'textbox');if(!has){inp.removeAttribute('aria-expanded');open(false)}else inp.setAttribute('aria-expanded','false');hint.textContent=has?'Gõ vài chữ, không cần dấu.':'Bản mẫu chưa có danh sách cho tỉnh này, gõ tên phường, xã.'};
  inp.addEventListener('input',()=>{chosen='';if(W[sel.value])draw();upd()});inp.addEventListener('focus',()=>{if(W[sel.value]&&!chosen)draw()});
  inp.addEventListener('keydown',e=>{if(!W[sel.value])return;if(e.key==='ArrowDown'){e.preventDefault();ls.hidden?draw():move(1)}else if(e.key==='ArrowUp'){e.preventDefault();move(-1)}else if(e.key==='Enter'&&!ls.hidden){e.preventDefault();choose(act)}else if(e.key==='Escape'&&!ls.hidden){e.preventDefault();open(false)}});
  ls.addEventListener('pointerdown',e=>{const o=e.target.closest('[id^=x4ad-o]');if(o){e.preventDefault();choose(+o.id.slice(6))}});
  inp.addEventListener('blur',()=>setTimeout(()=>open(false),120));
  sel.addEventListener('change',()=>{inp.value='';chosen='';mode();upd()});
  const mb=r.querySelector('.f4-ad-more'),l2=r.querySelector('#x4ad-l2');mb.addEventListener('click',()=>{l2.hidden=false;mb.hidden=true;mb.setAttribute('aria-expanded','true');l2.querySelector('input').focus()});
  const digits=s=>s.replace(/\D/g,'');
  tel.addEventListener('blur',()=>{const d=digits(tel.value),p=r.querySelector('#x4ad-e1');let m='';if(tel.value&&!/^0\d{9}$/.test(d))m=d.length<10?'Số điện thoại thiếu '+(10-d.length)+' chữ số.':d[0]!=='0'?'Số điện thoại bắt đầu bằng số 0.':'Số điện thoại thừa '+(d.length-10)+' chữ số.';p.textContent=m;m?tel.setAttribute('aria-invalid','true'):tel.removeAttribute('aria-invalid');if(!m&&d.length===10)tel.value=d.slice(0,4)+' '+d.slice(4,7)+' '+d.slice(7)});
  const upd=()=>{const g=n=>r.querySelector('[name='+n+']').value.trim(),px=inp.value.trim();const parts=[[g('toa'),g('duong')].filter(Boolean).join(', '),px,sel.value].filter(Boolean);out.textContent=g('duong')&&px&&sel.value?parts.join(', '):'Chưa đủ thông tin'};
  r.addEventListener('input',e=>{if(e.target!==inp)upd()});r.addEventListener('submit',e=>e.preventDefault());mode()}
});
