/* 1 ── Form nhiều bước */
(window.APPX3=window.APPX3||[]).push({g:'forms',n:'Form nhiều bước · mỗi bước một việc, có trang kiểm tra lại',d:'Bốn bước: bạn là ai, doanh nghiệp, nhu cầu, kiểm tra lại. Mỗi bước kiểm lỗi riêng, lỗi nằm ngay dưới ô và focus nhảy tới ô sai đầu tiên. Quay lại không mất dữ liệu. Ở trang kiểm tra, bấm Sửa thì sửa xong quay thẳng về trang kiểm tra, không phải đi lại từ đầu. Đổi bước thì focus về tiêu đề bước để trình đọc màn hình đọc từ đầu. Nút gửi nói rõ việc sẽ làm, bấm hai lần không gửi hai lần.',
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
});
