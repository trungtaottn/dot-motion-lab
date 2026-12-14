/* 5 ── Bản dịch giả để kiểm tra giao diện */
(window.APPX3=window.APPX3||[]).push({g:'i18n',full:1,n:'Bản dịch giả · tìm chỗ vỡ chữ trước khi dịch thật',d:'Bật bản dịch giả: mọi chữ trên giao diện mẫu được thêm dấu lạ và kéo dài thêm khoảng 40% như tiếng Đức hay tiếng Phần Lan, có ngoặc hai đầu để thấy chữ nào bị cắt mất. Phần tử nào bị tràn chữ được viền đỏ và đếm ra. Bật "Từ dài" để thử ngắt dòng có gạch nối với lang="de". Cuối cùng là ô chữ cố định chiều rộng nên vỡ thật, để thấy cách sửa.',
 b:X4I,css:`.i4-ps .ui{border:1.5px solid #eee3dd;border-radius:14px;padding:12px;display:grid;gap:10px;margin-top:10px}.i4-ps nav{display:flex;gap:6px;flex-wrap:wrap}.i4-ps nav a{padding:6px 10px;border-radius:8px;background:#f4eeea;color:#1a1210;text-decoration:none;font-size:13.5px;white-space:nowrap}
.i4-ps .btns{display:flex;gap:8px}.i4-ps .fixw{width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.i4-ps .tag{display:inline-block;max-width:140px;padding:3px 8px;border-radius:99px;background:#e8f3ec;font-size:12.5px;white-space:nowrap;overflow:hidden}
.i4-ps .ovf{outline:2px solid #C81E16;outline-offset:1px}.i4-ps .lw{hyphens:auto;overflow-wrap:break-word;max-width:220px;font-size:14px;margin:0}.i4-ps .row{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
.i4-ps .row label{display:flex;gap:6px;align-items:center;font-size:13px}.i4-ps .row input{accent-color:#1a1210;width:17px;height:17px;margin:0}.i4-ps .cnt{font-weight:700;font-size:13px}`,
 html:`<div class="px-s i4-ps" data-js="x4_pseudo"><div class="row"><label><input type="checkbox" class="x4ps-on">Bản dịch giả (+40%)</label><label><input type="checkbox" class="x4ps-lw">Từ dài tiếng Đức</label><span class="cnt" role="status"></span></div>
<div class="ui"><nav aria-label="Menu mẫu"><a href="#" data-t>Tổng quan</a><a href="#" data-t>Đơn hàng</a><a href="#" data-t>Khách hàng</a><a href="#" data-t>Cài đặt</a></nav>
<p class="lw" data-t data-de="Die Qualitätssicherungsabteilung hat die Produktionsplanungssoftware überprüft.">Phòng đảm bảo chất lượng đã kiểm tra phần mềm lập kế hoạch sản xuất.</p>
<div class="row"><span class="tag" data-t>Đã thanh toán</span><span class="tag" data-t>Chờ xác nhận</span></div><div class="btns"><button type="button" class="px-b fixw" data-t>Lưu thay đổi</button><button type="button" class="px-g" data-t>Huỷ</button></div></div></div>`,
 js(r){
  const MAP={a:'à',e:'é',i:'î',o:'ô',u:'ü',y:'ý',c:'ç',n:'ñ',s:'š',z:'ž',g:'ĝ',h:'ĥ',A:'Å',E:'Ë',O:'Ö',U:'Û',C:'Ç',D:'Ð',T:'Ŧ',K:'Ķ',L:'Ļ'};
  const pseudo=s=>{const t=[...s].map(c=>MAP[c]||c).join(''),pad=Math.ceil(s.length*.4);return '['+t+' '+'·'.repeat(Math.max(1,pad-2))+']'};r.__pseudo=pseudo;
  const els=[...r.querySelectorAll('[data-t]')];els.forEach(e=>e.dataset.src=e.textContent);const on=r.querySelector('.x4ps-on'),lw=r.querySelector('.x4ps-lw'),cnt=r.querySelector('.cnt');
  const check=()=>{let n=0;els.forEach(e=>{const o=e.scrollWidth>e.clientWidth+1;e.classList.toggle('ovf',o);if(o)n++});cnt.textContent=n?n+' chỗ bị tràn chữ':'Không chỗ nào tràn chữ'};
  const draw=()=>{els.forEach(e=>{const de=lw.checked&&e.dataset.de;e.lang=de?'de':'';e.textContent=de?e.dataset.de:on.checked?pseudo(e.dataset.src):e.dataset.src});requestAnimationFrame(check)};
  on.addEventListener('change',draw);lw.addEventListener('change',draw);r.querySelector('nav').addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
  if('ResizeObserver' in window)new ResizeObserver(()=>requestAnimationFrame(check)).observe(r.querySelector('.ui'));draw()}
});
