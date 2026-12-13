/* 7 ── Chuyển khoản QR */
(window.APPX3=window.APPX3||[]).push({g:'checkout',n:'Chuyển khoản bằng mã QR · đếm ngược, chép từng dòng',d:'Màn hình chờ chuyển khoản: mã QR (ở đây là hình minh hoạ, không quét được), rồi ngân hàng, số tài khoản, số tiền và nội dung chuyển khoản, mỗi dòng có nút Chép và báo "Đã chép" tại chỗ. Đồng hồ 15 phút tính theo giờ thật nên chuyển tab rồi quay lại vẫn đúng, và chỉ chạy khi thẻ đang hiện trên màn hình. Có ba trạng thái: đang chờ, đã nhận tiền (giả lập bằng nút), hết hạn kèm nút tạo mã mới. Người dùng trình đọc màn hình được báo khi trạng thái đổi, không bị đọc từng giây.',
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
});
