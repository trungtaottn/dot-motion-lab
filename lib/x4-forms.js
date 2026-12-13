/* Application UI · Form nhiều bước & checkout. Tự viết, không thư viện.
   Nguyên tắc (tham khảo nghiên cứu checkout của Baymard và mẫu "mỗi trang một câu hỏi", "kiểm tra lại câu trả lời" của GOV.UK,
   chỉ lấy ý tưởng): đánh dấu cả ô bắt buộc lẫn ô không bắt buộc; lỗi nói đúng chỗ sai và cách sửa; giải thích vì sao cần số điện thoại;
   khách vãng lai đặt được hàng, gợi ý tạo tài khoản để sau cùng; hiện ngày giao chứ không chỉ "giao nhanh";
   ẩn ô ít dùng sau một link; nút chính nói rõ việc sẽ làm. Địa chỉ Việt Nam theo mô hình 2 cấp (tỉnh/thành → phường/xã) từ 1/7/2025. */
const X4F=`.f4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.f4-f{display:grid;gap:5px;margin:0 0 12px}.f4-f>span,.f4-lab{font-size:13.5px;font-weight:700}.f4-f small,.f4-hint{color:#7a6a64;font-size:12.5px;font-weight:400}.f4-opt{font-weight:500;color:#7a6a64}
.f4-er{color:#b3261e;font-size:13px;margin:0}.f4-er:empty{display:none}.f4-er::before{content:"! ";font-weight:800}
.px-in[aria-invalid=true]{border-color:#C81E16;background:#fff8f7}
.f4-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.f4-btns{display:flex;gap:8px;justify-content:space-between;align-items:center;margin-top:8px;flex-wrap:wrap}
.f4-link{background:none;border:0;padding:0;color:#1a1210;text-decoration:underline;text-underline-offset:3px;font-weight:600;cursor:pointer;min-height:32px}
.f4-card{border:1.5px solid #eee3dd;border-radius:12px;padding:12px}.f4-num{font-variant-numeric:tabular-nums}
.f4-rad{display:grid;gap:8px;border:0;padding:0;margin:0 0 12px;min-inline-size:0}.f4-rad legend{font-size:13.5px;font-weight:700;margin-bottom:6px;padding:0}
.f4-rad label{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;border:1.5px solid #e2d8d2;border-radius:12px;padding:10px 12px;cursor:pointer;background:#fff}
.f4-rad label:has(input:checked){border-color:#1a1210;box-shadow:inset 0 0 0 1px #1a1210}
.f4-rad input{accent-color:#1a1210;width:18px;height:18px;margin:0}.f4-rad small{display:block;color:#7a6a64;font-size:12.5px}
.f4-ok{color:#2e6b3f}.f4-live{min-height:18px;margin:6px 0 0;font-size:13px;color:#6b5c56}`;

(window.APPX3=window.APPX3||[]).push(

/* 1 ── Form nhiều bước */
{g:'forms',n:'Form nhiều bước · mỗi bước một việc, có trang kiểm tra lại',d:'Bốn bước: bạn là ai, doanh nghiệp, nhu cầu, kiểm tra lại. Mỗi bước kiểm lỗi riêng, lỗi nằm ngay dưới ô và focus nhảy tới ô sai đầu tiên. Quay lại không mất dữ liệu. Ở trang kiểm tra, bấm Sửa thì sửa xong quay thẳng về trang kiểm tra, không phải đi lại từ đầu. Đổi bước thì focus về tiêu đề bước để trình đọc màn hình đọc từ đầu. Nút gửi nói rõ việc sẽ làm, bấm hai lần không gửi hai lần.',
 b:X4F,css:`.f4-wz{max-width:460px;margin:auto}.f4-wz-top{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px}.f4-wz-top b{font-size:13px;color:#7a6a64;font-weight:600}
.f4-wz-bar{height:6px;border-radius:3px;background:#efe6e1;overflow:hidden;margin-bottom:14px}.f4-wz-bar i{display:block;height:100%;background:#1a1210;transform-origin:0 50%;transform:scaleX(var(--p,.25));transition:transform .4s cubic-bezier(.2,0,0,1)}
.f4-wz h4{margin:0 0 4px;font-size:19px}.f4-wz h4:focus{outline:none}.f4-wz h4:focus-visible{outline:2px solid #C81E16;outline-offset:3px;border-radius:4px}.f4-wz section>p{margin:0 0 12px}
.f4-wz-ck{display:grid;gap:6px;border:0;padding:0;margin:0 0 6px}.f4-wz-ck legend{font-size:13.5px;font-weight:700;padding:0;margin-bottom:4px}.f4-wz-ck label{display:flex;gap:8px;align-items:center;min-height:32px}.f4-wz-ck input{accent-color:#1a1210;width:17px;height:17px;margin:0}
.f4-wz dl{margin:0 0 10px;display:grid;gap:0}.f4-wz dl>div{display:grid;grid-template-columns:110px 1fr auto;gap:8px;padding:9px 0;border-bottom:1px solid #eee3dd;align-items:start}.f4-wz dt{color:#7a6a64;font-size:13px}.f4-wz dd{margin:0;font-weight:600;overflow-wrap:anywhere}.f4-wz dd.no{color:#7a6a64;font-weight:400}
.f4-wz-done{text-align:center;padding:16px 0}.f4-wz-done .ic{display:inline-grid;place-items:center;width:54px;height:54px;border-radius:50%;background:#e4f1e7;color:#2e6b3f;font-size:26px;margin-bottom:8px}
.f4-wz [aria-busy=true]{opacity:.6;pointer-events:none}
@container (max-width:360px){.f4-wz dl>div{grid-template-columns:1fr auto}.f4-wz dt{grid-column:1/-1}}`,
 html:`<form class="px-s f4-wz" data-js="x4_wizard" novalidate><div class="f4-wz-top"><span class="f4-lab">Đăng ký dùng thử</span><b class="f4-wz-n" aria-live="polite">Bước 1 trên 4</b></div><div class="f4-wz-bar" aria-hidden="true"><i></i></div>
<section data-s="0"><h4 tabindex="-1">Bạn là ai?</h4><p class="px-m">Để chúng tôi biết gọi bạn thế nào.</p><label class="f4-f"><span>Họ và tên</span><input class="px-in" name="ten" autocomplete="name" aria-describedby="x4wz-e0"><p class="f4-er" id="x4wz-e0"></p></label><label class="f4-f"><span>Email công việc</span><small>Gửi link đăng nhập và hướng dẫn tới email này.</small><input class="px-in" name="email" type="email" autocomplete="email" inputmode="email" aria-describedby="x4wz-e1"><p class="f4-er" id="x4wz-e1"></p></label></section>
<section data-s="1" hidden><h4 tabindex="-1">Doanh nghiệp của bạn</h4><label class="f4-f"><span>Tên công ty <span class="f4-opt">(không bắt buộc)</span></span><input class="px-in" name="cty" autocomplete="organization"></label><fieldset class="f4-rad" aria-describedby="x4wz-e2"><legend>Số người sẽ dùng</legend><label><input type="radio" name="quymo" value="1–10 người"><span>1–10 người</span></label><label><input type="radio" name="quymo" value="11–50 người"><span>11–50 người</span></label><label><input type="radio" name="quymo" value="Trên 50 người"><span>Trên 50 người</span></label><p class="f4-er" id="x4wz-e2"></p></fieldset></section>
<section data-s="2" hidden><h4 tabindex="-1">Bạn cần quản lý gì?</h4><fieldset class="f4-wz-ck" aria-describedby="x4wz-e3"><legend>Chọn ít nhất một</legend><label><input type="checkbox" name="can" value="Đơn hàng">Đơn hàng</label><label><input type="checkbox" name="can" value="Kho">Kho</label><label><input type="checkbox" name="can" value="Sản xuất">Sản xuất</label><label><input type="checkbox" name="can" value="Nhân sự & ca">Nhân sự & ca</label><p class="f4-er" id="x4wz-e3"></p></fieldset></section>
<section data-s="3" hidden><h4 tabindex="-1">Kiểm tra lại trước khi gửi</h4><p class="px-m">Bạn chưa đăng ký cho tới khi bấm nút cuối trang.</p><dl></dl></section>
<div class="f4-wz-done" hidden><span class="ic" aria-hidden="true">✓</span><h4 tabindex="-1">Đã gửi đăng ký</h4><p class="px-m">Mã đăng ký <b class="f4-wz-code"></b>. Link đăng nhập sẽ tới email của bạn trong vài phút.</p><button type="button" class="px-g f4-wz-again">Làm lại từ đầu</button></div>
<div class="f4-btns"><button type="button" class="px-g f4-wz-back" hidden>Quay lại</button><span></span><button class="px-b f4-wz-next">Tiếp tục</button></div></form>`,
 js(r){
  const S=[...r.querySelectorAll('section')],nb=r.querySelector('.f4-wz-next'),bb=r.querySelector('.f4-wz-back'),cnt=r.querySelector('.f4-wz-n'),bar=r.querySelector('.f4-wz-bar i'),dn=r.querySelector('.f4-wz-done'),bt=r.querySelector('.f4-btns');
  const T=['Bạn là ai?','Doanh nghiệp của bạn','Bạn cần quản lý gì?','Kiểm tra lại'];let cur=0,back=false,sent=false;
  const F=n=>r.querySelector('[name="'+n+'"]'),val=n=>(F(n)||{}).value||'',pick=n=>[...r.querySelectorAll('[name="'+n+'"]:checked')].map(i=>i.value);
  const err=(id,el,msg)=>{const p=r.querySelector('#'+id);p.textContent=msg||'';if(el)msg?el.setAttribute('aria-invalid','true'):el.removeAttribute('aria-invalid');return !msg};
  const check=s=>{let ok=true,first=null;const mark=(c,el)=>{if(!c){ok=false;first=first||el}};
   if(s===0){const t=val('ten').trim(),e=val('email').trim();
    mark(err('x4wz-e0',F('ten'),!t?'Nhập họ và tên của bạn.':t.length<2?'Tên quá ngắn, nhập đầy đủ họ và tên.':''),F('ten'));
    mark(err('x4wz-e1',F('email'),!e?'Nhập email để nhận link đăng nhập.':!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)?(e.includes('@')?'Email thiếu phần sau dấu chấm, ví dụ ten@congty.vn.':'Email cần có dấu @, ví dụ ten@congty.vn.'):''),F('email'))}
   if(s===1)mark(err('x4wz-e2',null,pick('quymo').length?'':'Chọn số người sẽ dùng.'),r.querySelector('[name=quymo]'));
   if(s===2)mark(err('x4wz-e3',null,pick('can').length?'':'Chọn ít nhất một việc cần quản lý.'),r.querySelector('[name=can]'));
   if(first)first.focus();return ok};
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const sum=()=>{const R=[['Họ và tên',val('ten'),0],['Email',val('email'),0],['Công ty',val('cty'),1],['Số người dùng',pick('quymo')[0],1],['Cần quản lý',pick('can').join(', '),2]];
   r.querySelector('dl').innerHTML=R.map(([k,v,s])=>'<div><dt>'+k+'</dt><dd'+(v?'':' class="no"')+'>'+(v?esc(v):'Không điền')+'</dd><button type="button" class="f4-link" data-go="'+s+'">Sửa<span class="f4-sr"> '+k.toLowerCase()+'</span></button></div>').join('')};
  const show=(s,focus)=>{cur=s;S.forEach((x,i)=>x.hidden=i!==s);bb.hidden=s===0||back;cnt.textContent=s<3?'Bước '+(s+1)+' trên 4':'Bước cuối';bar.style.setProperty('--p',((s+1)/4).toFixed(2));
   nb.textContent=s===3?'Gửi đăng ký':back?'Lưu và quay lại kiểm tra':'Tiếp tục';if(s===3)sum();if(focus!==false)S[s].querySelector('h4').focus()};
  r.addEventListener('submit',e=>{e.preventDefault();if(sent)return;
   if(cur<3){if(!check(cur))return;if(back){back=false;return show(3)}return show(cur+1)}
   sent=true;nb.setAttribute('aria-busy','true');nb.textContent='Đang gửi…';
   setTimeout(()=>{S.forEach(x=>x.hidden=true);bt.hidden=true;dn.hidden=false;cnt.textContent='Đã xong';bar.style.setProperty('--p',1);r.querySelector('.f4-wz-code').textContent='DT-'+(4000+Math.floor(Math.random()*5000));nb.removeAttribute('aria-busy');dn.querySelector('h4').focus()},700)});
  bb.addEventListener('click',()=>show(cur-1));
  r.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){back=true;show(+g.dataset.go)}});
  r.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')check(cur)&&0});
  r.querySelector('.f4-wz-again').addEventListener('click',()=>{r.reset();sent=false;back=false;dn.hidden=true;bt.hidden=false;r.querySelectorAll('.f4-er').forEach(p=>p.textContent='');r.querySelectorAll('[aria-invalid]').forEach(i=>i.removeAttribute('aria-invalid'));show(0)});
  show(0,false)}
},

/* 2 ── Địa chỉ Việt Nam 2 cấp */
{g:'forms',n:'Địa chỉ Việt Nam 2 cấp · tỉnh/thành và phường/xã',d:'Theo mô hình chính quyền 2 cấp từ 1/7/2025: 34 tỉnh, thành rồi tới phường, xã, không còn quận, huyện. Ô phường/xã là combobox gõ để lọc, gõ không dấu vẫn tìm ra ("ben thanh" ra Bến Thành), dùng được bằng mũi tên, Enter, Esc. Toà nhà, tầng, căn hộ ẩn sau một link vì ít người cần. Ô số điện thoại nói rõ vì sao cần. Autocomplete chuẩn để trình duyệt tự điền. Danh sách phường/xã ở đây chỉ là mẫu cho 3 thành phố, khi dùng thật cần nạp danh mục đầy đủ.',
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
},

/* 3 ── Thêm một mục nữa */
{g:'forms',n:'Thêm một mục nữa · danh sách người tham dự',d:'Thêm, xoá từng người trong một danh sách có giới hạn. Thêm thì focus vào ô đầu của người mới; xoá thì focus về nút Thêm và thông báo "Đã xoá người thứ 2". Số thứ tự tự đánh lại. Tối đa 5 người, đủ thì nút Thêm nói rõ vì sao không thêm được. Giữ được dữ liệu đã gõ khi thêm, xoá người khác.',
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
},

/* 4 ── Ô nhập tự định dạng */
{g:'forms',n:'Ô nhập tự định dạng · tiền, số điện thoại, thẻ, ngày',d:'Gõ tới đâu định dạng tới đó mà con trỏ không nhảy về cuối: số tiền thêm dấu chấm hàng nghìn, số điện thoại tách 4-3-3, số thẻ tách nhóm 4 và nhận ra Visa, Mastercard, JCB, NAPAS, ngày tự thêm dấu gạch chéo. Lỗi nói đúng chỗ sai: "thiếu 2 chữ số", "số thẻ sai, kiểm tra lại các số đã gõ", "tháng chỉ từ 01 tới 12". Số thẻ kiểm bằng thuật toán Luhn ngay trên máy, không gửi đi đâu.',
 b:X4F,css:`.f4-sm{max-width:420px;margin:auto}.f4-sm-w{position:relative}.f4-sm-w .px-in{font-variant-numeric:tabular-nums;letter-spacing:.02em}.f4-sm-u{position:absolute;right:12px;top:50%;translate:0 -50%;color:#7a6a64;font-weight:700;pointer-events:none}
.f4-sm-br{position:absolute;right:8px;top:50%;translate:0 -50%;font:800 11px/1 Archivo,sans-serif;letter-spacing:.04em;padding:5px 7px;border-radius:6px;background:#1a1210;color:#fff;opacity:0;transition:opacity .2s}.f4-sm-br.on{opacity:1}
.f4-sm .f4-hint.f4-ok::before{content:"✓ "}`,
 html:`<form class="px-s f4-sm" data-js="x4_smart" novalidate>
<label class="f4-f"><span>Số tiền chuyển</span><span class="f4-sm-w"><input class="px-in" data-t="money" inputmode="numeric" autocomplete="off" aria-describedby="x4sm-h0" style="padding-right:34px"><span class="f4-sm-u" aria-hidden="true">đ</span></span><small class="f4-hint" id="x4sm-h0">Tối đa 500.000.000đ mỗi lần.</small></label>
<label class="f4-f"><span>Số điện thoại</span><input class="px-in" data-t="tel" type="tel" inputmode="tel" autocomplete="tel" aria-describedby="x4sm-h1"><small class="f4-hint" id="x4sm-h1">10 chữ số, bắt đầu bằng 0.</small></label>
<label class="f4-f"><span>Số thẻ</span><span class="f4-sm-w"><input class="px-in" data-t="card" inputmode="numeric" autocomplete="cc-number" aria-describedby="x4sm-h2" style="padding-right:96px"><span class="f4-sm-br" aria-hidden="true"></span></span><small class="f4-hint" id="x4sm-h2">16 chữ số in trên mặt thẻ.</small></label>
<label class="f4-f"><span>Ngày sinh</span><input class="px-in" data-t="date" inputmode="numeric" autocomplete="bday" placeholder="dd/mm/yyyy" aria-describedby="x4sm-h3"><small class="f4-hint" id="x4sm-h3">Ví dụ 07/03/1994.</small></label></form>`,
 js(r){
  const H={money:'Tối đa 500.000.000đ mỗi lần.',tel:'10 chữ số, bắt đầu bằng 0.',card:'16 chữ số in trên mặt thẻ.',date:'Ví dụ 07/03/1994.'};
  const fmt={money:d=>d.replace(/^0+(?=\d)/,'').slice(0,9).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),tel:d=>{d=d.slice(0,10);return [d.slice(0,4),d.slice(4,7),d.slice(7)].filter(Boolean).join(' ')},card:d=>d.slice(0,19).replace(/(\d{4})(?=\d)/g,'$1 '),date:d=>{d=d.slice(0,8);return [d.slice(0,2),d.slice(2,4),d.slice(4)].filter(Boolean).join('/')}};
  const brand=d=>/^4/.test(d)?'VISA':/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(d)?'MASTERCARD':/^35(2[89]|[3-8]\d)/.test(d)?'JCB':/^9704/.test(d)?'NAPAS':'';
  const luhn=d=>{let s=0;for(let i=0;i<d.length;i++){let n=+d[d.length-1-i];if(i%2){n*=2;if(n>9)n-=9}s+=n}return s%10===0};
  const check={money:d=>!d?'':+d>500000000?'Vượt hạn mức 500.000.000đ.':+d<1000?'Tối thiểu 1.000đ.':'',
   tel:d=>!d?'':d[0]!=='0'?'Số điện thoại bắt đầu bằng 0.':d.length<10?'Còn thiếu '+(10-d.length)+' chữ số.':'',
   card:d=>!d?'':d.length<16?'Còn thiếu '+(16-d.length)+' chữ số.':!luhn(d)?'Số thẻ không đúng, kiểm tra lại các số đã gõ.':'',
   date:d=>{if(!d)return'';if(d.length<8)return'Nhập đủ ngày, tháng, năm (dd/mm/yyyy).';const D=+d.slice(0,2),M=+d.slice(2,4),Y=+d.slice(4);if(M<1||M>12)return'Tháng chỉ từ 01 tới 12.';const max=new Date(Y,M,0).getDate();if(D<1||D>max)return'Tháng '+M+'/'+Y+' chỉ có '+max+' ngày.';const now=new Date();if(Y<1900||new Date(Y,M-1,D)>now)return'Năm sinh không hợp lệ.';return''}};
  r.addEventListener('input',e=>{const el=e.target,t=el.dataset.t;if(!t)return;const pos=el.selectionStart==null?el.value.length:el.selectionStart,before=el.value.slice(0,pos).replace(/\D/g,'').length;
   const d=el.value.replace(/\D/g,''),v=fmt[t](d);el.value=v;let k=0,n=0;while(k<v.length&&n<before){if(/\d/.test(v[k]))n++;k++}try{el.setSelectionRange(k,k)}catch(_){}
   if(t==='card'){const b=r.querySelector('.f4-sm-br'),x=brand(d);b.textContent=x;b.classList.toggle('on',!!x)}
   if(el.getAttribute('aria-invalid')==='true')judge(el,true)});
  const judge=(el,quiet)=>{const t=el.dataset.t,d=el.value.replace(/\D/g,''),m=check[t](d),h=r.querySelector('#'+el.getAttribute('aria-describedby'));
   if(m){el.setAttribute('aria-invalid','true');h.textContent=m;h.className='f4-er'}else{el.removeAttribute('aria-invalid');h.className='f4-hint'+(d&&!quiet?' f4-ok':'');h.textContent=d?(t==='card'?'Số thẻ hợp lệ'+(brand(d)?' · '+brand(d):'')+'.':t==='money'?'Đã ghi '+el.value+'đ.':'Đúng định dạng.'):H[t]}};
  r.addEventListener('focusout',e=>{if(e.target.dataset.t)judge(e.target)});r.addEventListener('submit',e=>e.preventDefault())}
}

,
/* 5 ── Giỏ hàng */
{g:'checkout',n:'Giỏ hàng · tăng giảm số lượng, xoá có hoàn tác, tiến độ miễn phí giao',d:'Nút trừ, ô số và nút cộng cho từng món; gõ thẳng số cũng được. Xoá một món thì hiện "Hoàn tác" trong 5 giây thay vì hỏi "bạn chắc chưa". Thanh tiến độ cho biết còn thiếu bao nhiêu để được miễn phí giao. Mã giảm giá ẩn sau một link nhỏ để ai không có mã khỏi đi tìm; mã sai thì nói rõ vì sao (hết hạn, chưa đủ giá trị đơn, gõ nhầm). Hiện ngày giao dự kiến theo giờ chốt đơn chứ không chỉ "giao nhanh". Tổng tiền đọc lên cho trình đọc màn hình sau khi ngừng bấm.',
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
},

/* 6 ── Thanh toán một trang */
{g:'checkout',n:'Thanh toán một trang · khách vãng lai, ngày giao rõ ràng',d:'Một trang, không bắt tạo tài khoản. Số điện thoại bắt buộc và nói rõ để làm gì; email không bắt buộc, chỉ để gửi hoá đơn. Mỗi cách giao kèm ngày giao cụ thể và phí. Thanh toán khi nhận, chuyển khoản QR, thẻ, ví. Cần hoá đơn công ty thì tick một ô mới hiện mã số thuế. Bấm đặt hàng mà còn thiếu thì hiện hộp lỗi ở đầu form, mỗi lỗi là một link nhảy tới ô sai. Nút đặt hàng ghi luôn số tiền, bấm hai lần không đặt hai đơn. Khung đủ rộng thì tóm tắt đơn nằm bên phải, hẹp thì gập lại ở trên.',
 b:X4F,css:`.f4-co{container-type:inline-size}.f4-co-g{display:grid;gap:16px}@container (min-width:640px){.f4-co-g{grid-template-columns:1fr 240px;align-items:start}.f4-co-sm{position:sticky;top:12px;order:2}}
.f4-co h4{margin:0 0 10px;font-size:15px;display:flex;gap:8px;align-items:center}.f4-co h4 span{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#1a1210;color:#fff;font-size:12px}
.f4-co section{margin-bottom:14px}.f4-co-sum{border:2px solid #C81E16;border-radius:12px;padding:12px 14px;margin-bottom:14px;background:#fff8f7}.f4-co-sum:focus{outline:none}.f4-co-sum:focus-visible{outline:2px solid #1a1210;outline-offset:2px}.f4-co-sum b{display:block;margin-bottom:4px}.f4-co-sum ul{margin:0;padding-left:18px}.f4-co-sum a{color:#b3261e;font-weight:600}
.f4-co-sm details{border:1.5px solid #eee3dd;border-radius:12px;padding:10px 12px;background:#faf6f3}.f4-co-sm summary{display:flex;justify-content:space-between;cursor:pointer;font-weight:700;list-style:none}.f4-co-sm summary::-webkit-details-marker{display:none}.f4-co-sm summary::after{content:"▾";margin-left:6px}.f4-co-sm details[open] summary::after{content:"▴"}
.f4-co-sm dl{display:grid;grid-template-columns:1fr auto;gap:5px 8px;margin:10px 0 0;font-size:13.5px}.f4-co-sm dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}.f4-co-sm .tt{font-weight:800;border-top:1px solid #e2d8d2;padding-top:6px}
.f4-co-ck{display:flex;gap:8px;align-items:center;margin:0 0 10px;min-height:32px}.f4-co-ck input{accent-color:#1a1210;width:18px;height:18px;margin:0}
.f4-co-ok{text-align:center;padding:24px 8px}.f4-co-ok h4{justify-content:center;font-size:19px}.f4-co-ok h4:focus{outline:none}
.f4-co-go{width:100%;min-height:46px;font-size:15px}.f4-co-go[aria-busy=true]{opacity:.65}`,
 html:`<form class="px-s f4-co" data-js="x4_checkout" novalidate><div class="f4-co-sum" tabindex="-1" role="alert" hidden></div><div class="f4-co-g"><aside class="f4-co-sm"><details open><summary><span>Đơn hàng (3 món)</span><span class="f4-num f4-co-st"></span></summary><dl></dl></details></aside><div class="f4-co-main">
<section><h4><span aria-hidden="true">1</span>Liên hệ</h4><p class="px-m" style="margin:-4px 0 10px;font-size:13px">Không cần tạo tài khoản.</p><label class="f4-f"><span>Họ và tên</span><input class="px-in" name="ten" autocomplete="name" aria-describedby="x4co-e-ten"><p class="f4-er" id="x4co-e-ten"></p></label><label class="f4-f"><span>Số điện thoại</span><small>Shipper gọi số này khi giao. Không dùng để quảng cáo.</small><input class="px-in" name="sdt" type="tel" inputmode="tel" autocomplete="tel" aria-describedby="x4co-e-sdt"><p class="f4-er" id="x4co-e-sdt"></p></label><label class="f4-f"><span>Email <span class="f4-opt">(không bắt buộc)</span></span><small>Chỉ để gửi hoá đơn điện tử.</small><input class="px-in" name="email" type="email" inputmode="email" autocomplete="email" aria-describedby="x4co-e-email"><p class="f4-er" id="x4co-e-email"></p></label><label class="f4-f"><span>Địa chỉ giao</span><input class="px-in" name="dc" autocomplete="street-address" placeholder="Số nhà, đường, phường/xã, tỉnh/thành" aria-describedby="x4co-e-dc"><p class="f4-er" id="x4co-e-dc"></p></label></section>
<section><h4><span aria-hidden="true">2</span>Giao hàng</h4><fieldset class="f4-rad"><legend class="f4-sr">Cách giao</legend><label><input type="radio" name="giao" value="0" checked><span>Tiêu chuẩn<small class="x4co-d0"></small></span><b>Miễn phí</b></label><label><input type="radio" name="giao" value="35000"><span>Hoả tốc 2 giờ<small>Nội thành, đặt trước 18 giờ</small></span><b>35.000đ</b></label><label><input type="radio" name="giao" value="-1"><span>Nhận tại cửa hàng<small>Sẵn sàng sau 2 giờ, giữ hàng 3 ngày</small></span><b>Miễn phí</b></label></fieldset></section>
<section><h4><span aria-hidden="true">3</span>Thanh toán</h4><fieldset class="f4-rad"><legend class="f4-sr">Cách thanh toán</legend><label><input type="radio" name="tt" value="cod" checked><span>Tiền mặt khi nhận hàng</span><span></span></label><label><input type="radio" name="tt" value="qr"><span>Chuyển khoản bằng mã QR<small>Mã hiện ở bước sau, quét bằng app ngân hàng</small></span><span></span></label><label><input type="radio" name="tt" value="the"><span>Thẻ ATM, Visa, Mastercard</span><span></span></label><label><input type="radio" name="tt" value="vi"><span>Ví điện tử</span><span></span></label></fieldset>
<label class="f4-co-ck"><input type="checkbox" name="hd" aria-controls="x4co-hd" aria-expanded="false">Xuất hoá đơn cho công ty</label><div id="x4co-hd" hidden><label class="f4-f"><span>Mã số thuế</span><input class="px-in" name="mst" inputmode="numeric" autocomplete="off" aria-describedby="x4co-e-mst"><p class="f4-er" id="x4co-e-mst"></p></label><label class="f4-f"><span>Tên công ty</span><input class="px-in" name="cty" autocomplete="organization" aria-describedby="x4co-e-cty"><p class="f4-er" id="x4co-e-cty"></p></label></div></section>
<button class="px-b f4-co-go">Đặt hàng</button><p class="px-m" style="font-size:12.5px;margin:8px 0 0;text-align:center">Bấm đặt hàng là đồng ý với chính sách đổi trả 7 ngày của cửa hàng.</p></div></div>
<div class="f4-co-ok" hidden><h4 tabindex="-1">Đặt hàng thành công</h4><p class="px-m">Mã đơn <b class="f4-co-code"></b>. Shipper sẽ gọi trước khi giao.</p></div></form>`,
 js(r){
  const vnd=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+'đ',SUB=364000;let sent=false;
  const F=n=>r.querySelector('[name="'+n+'"]'),pick=n=>(r.querySelector('[name="'+n+'"]:checked')||{}).value;
  const fee=()=>{const v=+pick('giao');return v>0?v:0},tot=()=>SUB+fee();
  const dd=k=>{const d=new Date();d.setDate(d.getDate()+k);return ['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)};
  r.querySelector('.x4co-d0').textContent='Nhận '+dd(2)+' – '+dd(4);
  const draw=()=>{const f=fee();r.querySelector('.f4-co-st').textContent=vnd(tot());
   r.querySelector('.f4-co-sm dl').innerHTML='<dt>Bình giữ nhiệt ×1</dt><dd>189.000đ</dd><dt>Sổ tay chấm ×2</dt><dd>130.000đ</dd><dt>Bút gel ×1</dt><dd>45.000đ</dd><dt>Phí giao</dt><dd>'+(f?vnd(f):'Miễn phí')+'</dd><dt class="tt">Tổng</dt><dd class="tt">'+vnd(tot())+'</dd>';
   r.querySelector('.f4-co-go').textContent='Đặt hàng · '+vnd(tot());const pk=pick('giao')==='-1',dc=F('dc');dc.closest('.f4-f').hidden=pk;if(pk){dc.removeAttribute('aria-invalid');r.querySelector('#x4co-e-dc').textContent=''}};
  const hd=F('hd'),hw=r.querySelector('#x4co-hd');hd.addEventListener('change',()=>{hw.hidden=!hd.checked;hd.setAttribute('aria-expanded',String(hd.checked));if(hd.checked)F('mst').focus()});
  const rules={ten:v=>v.trim().length<2?'Nhập họ và tên người nhận.':'',sdt:v=>{const d=v.replace(/\D/g,'');return !d?'Nhập số điện thoại để shipper liên hệ.':!/^0\d{9}$/.test(d)?(d.length<10?'Số điện thoại thiếu '+(10-d.length)+' chữ số.':'Số điện thoại có 10 chữ số, bắt đầu bằng 0.'):''},
   email:v=>v.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'Email chưa đúng, ví dụ ten@gmail.com. Bỏ trống nếu không cần hoá đơn điện tử.':'',
   dc:v=>pick('giao')!=='-1'&&v.trim().length<8?'Nhập địa chỉ giao, có phường/xã và tỉnh/thành.':'',
   mst:v=>{if(!hd.checked)return'';const d=v.replace(/[^\d]/g,'');return !d?'Nhập mã số thuế để xuất hoá đơn.':(d.length!==10&&d.length!==13)?'Mã số thuế có 10 chữ số, hoặc 13 với chi nhánh.':''},cty:v=>hd.checked&&!v.trim()?'Nhập tên công ty in trên hoá đơn.':''};
  const L={ten:'Họ và tên',sdt:'Số điện thoại',email:'Email',dc:'Địa chỉ giao',mst:'Mã số thuế',cty:'Tên công ty'};
  const one=n=>{const el=F(n),m=rules[n](el.value);r.querySelector('#x4co-e-'+n).textContent=m;m?el.setAttribute('aria-invalid','true'):el.removeAttribute('aria-invalid');return m};
  r.addEventListener('focusout',e=>{const n=e.target.name;if(rules[n]&&(e.target.value||e.target.getAttribute('aria-invalid')))one(n)});
  r.addEventListener('input',e=>{const n=e.target.name;if(rules[n]&&e.target.getAttribute('aria-invalid')==='true'&&!rules[n](e.target.value))one(n)});
  r.addEventListener('change',e=>{if(e.target.name==='giao')draw()});
  const sum=r.querySelector('.f4-co-sum');
  sum.addEventListener('click',e=>{const a=e.target.closest('a[data-f]');if(a){e.preventDefault();F(a.dataset.f).focus()}});
  r.addEventListener('submit',e=>{e.preventDefault();if(sent)return;const bad=Object.keys(rules).map(n=>[n,one(n)]).filter(x=>x[1]);
   if(bad.length){sum.hidden=false;sum.innerHTML='<b>Còn '+bad.length+' chỗ cần sửa</b><ul>'+bad.map(([n,m])=>'<li><a href="#" data-f="'+n+'">'+L[n]+': '+m+'</a></li>').join('')+'</ul>';sum.focus();return}
   sum.hidden=true;sent=true;const b=r.querySelector('.f4-co-go');b.setAttribute('aria-busy','true');b.textContent='Đang đặt hàng…';
   setTimeout(()=>{r.querySelector('.f4-co-g').hidden=true;const ok=r.querySelector('.f4-co-ok');ok.hidden=false;r.querySelector('.f4-co-code').textContent='DML-'+(26000+Math.floor(Math.random()*9000));ok.querySelector('h4').focus()},800)});
  draw()}
},

/* 7 ── Chuyển khoản QR */
{g:'checkout',n:'Chuyển khoản bằng mã QR · đếm ngược, chép từng dòng',d:'Màn hình chờ chuyển khoản: mã QR (ở đây là hình minh hoạ, không quét được), rồi ngân hàng, số tài khoản, số tiền và nội dung chuyển khoản, mỗi dòng có nút Chép và báo "Đã chép" tại chỗ. Đồng hồ 15 phút tính theo giờ thật nên chuyển tab rồi quay lại vẫn đúng, và chỉ chạy khi thẻ đang hiện trên màn hình. Có ba trạng thái: đang chờ, đã nhận tiền (giả lập bằng nút), hết hạn kèm nút tạo mã mới. Người dùng trình đọc màn hình được báo khi trạng thái đổi, không bị đọc từng giây.',
 b:X4F,css:`.f4-qr{max-width:400px;margin:auto;text-align:center}.f4-qr h4{margin:0 0 4px;font-size:17px}.f4-qr-c{display:inline-block;padding:10px;border-radius:14px;background:#fff;border:1.5px solid #eee3dd;margin:10px 0 4px;position:relative}
.f4-qr-c svg{display:block;width:168px;height:168px}.f4-qr-c.off svg{opacity:.15;filter:grayscale(1)}.f4-qr-cap{font-size:11.5px;color:#7a6a64;margin:0 0 10px}
.f4-qr-t{display:inline-flex;gap:6px;align-items:center;font-variant-numeric:tabular-nums;font-weight:700;padding:5px 12px;border-radius:99px;background:#faf6f3}.f4-qr-t.warn{background:#fff1d6;color:#7a4b00}
.f4-qr dl{text-align:left;margin:12px 0;display:grid;gap:0}.f4-qr dl>div{display:grid;grid-template-columns:1fr auto;gap:2px 8px;padding:8px 0;border-bottom:1px solid #eee3dd;align-items:center}.f4-qr dt{grid-column:1;font-size:12.5px;color:#7a6a64}.f4-qr dd{grid-column:1;margin:0;font-weight:700;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.f4-qr dl button{grid-column:2;grid-row:1/3}
.f4-qr-cp[data-ok]{background:#e4f1e7;border-color:#2e6b3f;color:#2e6b3f}.f4-qr-st{font-size:14px;margin:8px 0}.f4-qr-st.ok{color:#2e6b3f;font-weight:700}`,
 html:`<div class="px-s f4-qr" data-js="x4_payqr"><h4>Quét mã để chuyển khoản</h4><p class="px-m" style="margin:0">Mở app ngân hàng, chọn Quét QR.</p>
<div class="f4-qr-c"><svg viewBox="0 0 29 29" aria-hidden="true" shape-rendering="crispEdges"></svg></div><p class="f4-qr-cap">Hình minh hoạ, không quét được</p>
<span class="f4-qr-t" aria-hidden="true">⏱ <span class="f4-qr-tt">15:00</span></span><p class="f4-qr-st" role="status">Đang chờ chuyển khoản. Mã có hiệu lực 15 phút.</p>
<dl><div><dt>Ngân hàng</dt><dd>Ngân hàng Mẫu (DML Bank)</dd><button type="button" class="px-g f4-qr-cp" data-v="Ngân hàng Mẫu">Chép<span class="f4-sr"> tên ngân hàng</span></button></div><div><dt>Số tài khoản</dt><dd>0123 4567 8910</dd><button type="button" class="px-g f4-qr-cp" data-v="012345678910">Chép<span class="f4-sr"> số tài khoản</span></button></div><div><dt>Số tiền</dt><dd>364.000đ</dd><button type="button" class="px-g f4-qr-cp" data-v="364000">Chép<span class="f4-sr"> số tiền</span></button></div><div><dt>Nội dung (ghi đúng để đơn tự xác nhận)</dt><dd class="f4-qr-ref">DML 26A7F</dd><button type="button" class="px-g f4-qr-cp" data-v="DML 26A7F">Chép<span class="f4-sr"> nội dung chuyển khoản</span></button></div></dl>
<div class="f4-row" style="justify-content:center"><button type="button" class="px-b f4-qr-sim">Giả lập: đã nhận tiền</button><button type="button" class="px-g f4-qr-new" hidden>Tạo mã mới</button></div></div>`,
 js(r){
  const svg=r.querySelector('svg'),tt=r.querySelector('.f4-qr-tt'),tb=r.querySelector('.f4-qr-t'),st=r.querySelector('.f4-qr-st'),box=r.querySelector('.f4-qr-c'),sim=r.querySelector('.f4-qr-sim'),nw=r.querySelector('.f4-qr-new'),ref=r.querySelector('.f4-qr-ref');
  const DUR=15*60e3;let end=0,iv=0,vis=true,state='wait',warned=false;
  const draw=seed=>{let s=seed>>>0||1;const rnd=()=>(s=(s*1103515245+12345)>>>0)/4294967296,P=[];const fin=(x,y)=>{P.push('M'+x+' '+y+'h7v7h-7zM'+(x+1)+' '+(y+1)+'v5h5v-5zM'+(x+2)+' '+(y+2)+'h3v3h-3z')};
   fin(0,0);fin(22,0);fin(0,22);for(let y=0;y<29;y++)for(let x=0;x<29;x++){if((x<8&&y<8)||(x>20&&y<8)||(x<8&&y>20))continue;if(rnd()<.5)P.push('M'+x+' '+y+'h1v1h-1z')}
   svg.innerHTML='<path fill="#1a1210" fill-rule="evenodd" d="'+P.join('')+'"/>'};
  const fmt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
  const tick=()=>{if(state!=='wait')return stop();const left=end-Date.now();tt.textContent=fmt(left);tb.classList.toggle('warn',left<120e3);
   if(left<120e3&&!warned){warned=true;st.textContent='Còn dưới 2 phút để chuyển khoản.'}if(left<=0)expire()};
  const run=()=>{if(!iv&&vis&&state==='wait'&&!document.hidden){tick();iv=setInterval(tick,1000)}},stop=()=>{clearInterval(iv);iv=0};
  const expire=()=>{state='exp';stop();box.classList.add('off');tt.textContent='00:00';st.className='f4-qr-st';st.textContent='Mã đã hết hạn. Nếu bạn đã chuyển, tiền sẽ được hoàn trong 24 giờ. Chưa chuyển thì tạo mã mới.';sim.hidden=true;nw.hidden=false;nw.focus()};
  const start=()=>{state='wait';warned=false;end=Date.now()+DUR;const c='DML '+(Math.random().toString(36).slice(2,7).toUpperCase());ref.textContent=c;ref.nextElementSibling.dataset.v=c;draw(Date.now());box.classList.remove('off');st.className='f4-qr-st';st.textContent='Đang chờ chuyển khoản. Mã có hiệu lực 15 phút.';sim.hidden=false;nw.hidden=true;stop();run()};
  sim.addEventListener('click',()=>{state='paid';stop();st.className='f4-qr-st ok';st.textContent='✓ Đã nhận 364.000đ. Đơn hàng đã được xác nhận.';sim.hidden=true;tb.classList.remove('warn')});
  nw.addEventListener('click',()=>{start();sim.focus()});
  r.addEventListener('click',e=>{const b=e.target.closest('.f4-qr-cp');if(!b)return;const v=b.dataset.v,done=()=>{const t=b.firstChild;b.dataset.ok='';t.textContent='Đã chép';clearTimeout(b._t);b._t=setTimeout(()=>{delete b.dataset.ok;t.textContent='Chép'},1600)};
   try{navigator.clipboard.writeText(v).then(done,done)}catch(_){done()}});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;vis?run():stop()}).observe(r);
  document.addEventListener('visibilitychange',()=>{document.hidden?stop():run()});
  start()}
},

/* 8 ── Đặt hàng xong */
{g:'checkout',n:'Đặt hàng xong · mã đơn, tiến trình, gợi ý lưu thông tin để sau',d:'Trang cảm ơn có việc để làm: mã đơn có nút chép, tiến trình bốn chặng (đã đặt, đang chuẩn bị, đang giao, đã nhận) dạng danh sách có thứ tự để trình đọc màn hình đọc đúng chặng hiện tại, ngày giao dự kiến và tóm tắt. Chỉ tới đây mới mời lưu thông tin cho lần sau, và chỉ cần đặt mật khẩu vì tên, số điện thoại đã có. Mỗi mục có thể gập lại.',
 b:X4F,css:`.f4-dn{max-width:440px;margin:auto}.f4-dn-hd{text-align:center;padding:4px 0 10px}.f4-dn-hd .ic{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#e4f1e7;color:#2e6b3f;font-size:24px}.f4-dn-hd h4{margin:8px 0 2px;font-size:19px}
.f4-dn-code{display:inline-flex;gap:8px;align-items:center;font-weight:800;font-variant-numeric:tabular-nums;padding:6px 6px 6px 12px;border-radius:10px;background:#faf6f3;margin-top:6px}
.f4-dn ol{list-style:none;margin:14px 0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);position:relative}.f4-dn ol::before{content:"";position:absolute;left:12.5%;right:12.5%;top:11px;height:3px;background:linear-gradient(90deg,#2e6b3f var(--p),#e2d8d2 var(--p))}
.f4-dn li{display:grid;justify-items:center;gap:4px;text-align:center;font-size:12px;color:#7a6a64;position:relative}.f4-dn li i{width:24px;height:24px;border-radius:50%;background:#fff;border:3px solid #e2d8d2;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:800}
.f4-dn li.ok{color:#1a1210}.f4-dn li.ok i{background:#2e6b3f;border-color:#2e6b3f;color:#fff}.f4-dn li[aria-current] i{border-color:#2e6b3f;box-shadow:0 0 0 4px #e4f1e7}.f4-dn li[aria-current]{color:#1a1210;font-weight:700}
.f4-dn-acc{margin-top:12px;padding:12px;border-radius:12px;border:1.5px dashed #d5c7bf}.f4-dn-acc p{margin:0 0 8px;font-size:13.5px}.f4-dn-pw{display:flex;gap:8px}.f4-dn-pw .px-in{flex:1}`,
 html:`<div class="px-s f4-dn" data-js="x4_done"><div class="f4-dn-hd"><span class="ic" aria-hidden="true">✓</span><h4>Cảm ơn, đơn đã được đặt</h4><p class="px-m" style="margin:0">Xác nhận đã gửi qua tin nhắn tới 0901 •••• 67.</p><span class="f4-dn-code"><span>Mã đơn <span class="f4-dn-c">DML-26481</span></span><button type="button" class="px-g f4-dn-cp">Chép<span class="f4-sr"> mã đơn</span></button></span></div>
<ol aria-label="Tiến trình đơn hàng" style="--p:33%"><li class="ok"><i aria-hidden="true">✓</i>Đã đặt<span class="f4-sr">, xong</span></li><li aria-current="step"><i aria-hidden="true">2</i>Đang chuẩn bị<span class="f4-sr">, đang ở chặng này</span></li><li><i aria-hidden="true">3</i>Đang giao</li><li><i aria-hidden="true">4</i>Đã nhận</li></ol>
<div class="f4-card"><div class="f4-row" style="justify-content:space-between"><span class="px-m">Giao dự kiến</span><b class="f4-dn-d"></b></div><details style="margin-top:8px"><summary style="cursor:pointer;font-weight:600">Xem 3 món · 364.000đ</summary><ul style="margin:8px 0 0;padding-left:18px;font-size:13.5px"><li>Bình giữ nhiệt Dot 500ml ×1</li><li>Sổ tay chấm A5 ×2</li><li>Bút gel 0.5 ×1</li></ul></details></div>
<div class="f4-dn-acc"><p><b>Lưu thông tin cho lần sau?</b> Lần tới khỏi gõ lại địa chỉ, và xem được đơn này. Chỉ cần đặt mật khẩu.</p><div class="f4-dn-pw"><label class="f4-sr" for="x4dn-pw">Mật khẩu mới</label><input class="px-in" id="x4dn-pw" type="password" autocomplete="new-password" aria-describedby="x4dn-pe"><button type="button" class="px-b f4-dn-sv">Lưu</button></div><p class="f4-hint" id="x4dn-pe" style="margin:6px 0 0">Ít nhất 8 ký tự.</p><button type="button" class="f4-link f4-dn-no">Không, cảm ơn</button></div>
<div class="f4-btns"><button type="button" class="px-g f4-dn-ag">Đặt lại đơn này</button><button type="button" class="px-b f4-dn-tr">Theo dõi đơn</button></div><p class="f4-sr" role="status"></p></div>`,
 js(r){
  const live=r.querySelector('[role=status]'),d=new Date();d.setDate(d.getDate()+2);r.querySelector('.f4-dn-d').textContent=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][d.getDay()]+', '+d.getDate()+'/'+(d.getMonth()+1);
  const cp=r.querySelector('.f4-dn-cp');cp.addEventListener('click',()=>{const ok=()=>{cp.firstChild.textContent='Đã chép';clearTimeout(cp._t);cp._t=setTimeout(()=>cp.firstChild.textContent='Chép',1600)};try{navigator.clipboard.writeText(r.querySelector('.f4-dn-c').textContent).then(ok,ok)}catch(_){ok()}});
  const acc=r.querySelector('.f4-dn-acc'),pw=r.querySelector('#x4dn-pw'),pe=r.querySelector('#x4dn-pe');
  const save=()=>{const v=pw.value;if(v.length<8){pe.className='f4-er';pe.textContent='Mật khẩu cần ít nhất 8 ký tự, còn thiếu '+(8-v.length)+'.';pw.setAttribute('aria-invalid','true');pw.focus();return}
   acc.innerHTML='<p class="f4-ok" style="margin:0"><b>✓ Đã lưu.</b> Lần sau đăng nhập bằng số điện thoại của bạn.</p>';live.textContent='Đã lưu thông tin cho lần sau'};
  r.querySelector('.f4-dn-sv').addEventListener('click',save);pw.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();save()}});
  pw.addEventListener('input',()=>{if(pw.value.length>=8&&pw.getAttribute('aria-invalid')){pw.removeAttribute('aria-invalid');pe.className='f4-hint';pe.textContent='Ít nhất 8 ký tự.'}});
  r.querySelector('.f4-dn-no').addEventListener('click',()=>{acc.remove();r.querySelector('.f4-dn-tr').focus()});
  r.querySelector('.f4-dn-ag').addEventListener('click',()=>{live.textContent='Đã thêm 3 món vào giỏ hàng'});
  r.querySelector('.f4-dn-tr').addEventListener('click',()=>{const L=[...r.querySelectorAll('ol li')],k=L.findIndex(l=>l.hasAttribute('aria-current'));if(k<0||k>=3){live.textContent='Đơn đã giao xong';return}
   L[k].removeAttribute('aria-current');L[k].className='ok';L[k].querySelector('i').textContent='✓';L[k].querySelector('.f4-sr')&&(L[k].querySelector('.f4-sr').textContent=', xong');
   const n=L[k+1];n.setAttribute('aria-current','step');if(!n.querySelector('.f4-sr'))n.insertAdjacentHTML('beforeend','<span class="f4-sr">, đang ở chặng này</span>');r.querySelector('ol').style.setProperty('--p',((k+1)/3*100).toFixed(0)+'%');live.textContent='Bản mẫu: chuyển sang chặng '+n.firstChild.nextSibling.textContent})}
}
);
