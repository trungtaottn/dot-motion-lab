/* Motion: duration & easing tokens + DOM transition / micro-interaction demos (Web Animations API, no library) */
const EZ={standard:'cubic-bezier(.2,0,0,1)',decel:'cubic-bezier(0,0,0,1)',accel:'cubic-bezier(.3,0,1,1)',emph:'cubic-bezier(.05,.7,.1,1)',spring:'cubic-bezier(.34,1.56,.64,1)'};
const MO=[
/* ---- navigation transitions ---- */
{g:'Chuyển màn hình',id:'container',n:'Container transform',spec:'400ms · emphasized',use:'Thẻ/dòng mở thành trang chi tiết; nút nổi mở thành form.',avoid:'Hai màn không có phần tử chung.',
 html:'<div class="mg">'+[1,2,3].map(i=>'<button class="mc" data-i="'+i+'"><i></i><b>Dự án '+i+'</b><span>Bấm để mở</span></button>').join('')+'</div>',
 run(s){s.querySelectorAll('.mc').forEach(c=>c.onclick=()=>{const r=c.getBoundingClientRect(),R=s.getBoundingClientRect(),d=document.createElement('div');d.className='mdet';d.innerHTML='<i></i><b>'+c.querySelector('b').textContent+'</b><p>Phần tử chung (thẻ) biến thành trang chi tiết, nội dung đổi trong lúc biến hình.</p><button>Đóng</button>';s.appendChild(d);
   const from=[{left:r.left-R.left+'px',top:r.top-R.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'12px'},{left:'0px',top:'0px',width:R.width+'px',height:R.height+'px',borderRadius:'0px'}];
   d.animate(from,{duration:400,easing:EZ.emph,fill:'both'});d.querySelector('button').onclick=()=>{const a=d.animate(from.slice().reverse(),{duration:300,easing:EZ.standard,fill:'both'});a.onfinish=()=>d.remove()}})}},
{g:'Chuyển màn hình',id:'axisx',n:'Shared axis X',spec:'300ms · standard',use:'Các bước cùng cấp: wizard, onboarding, phân trang.',avoid:'Chuyển giữa các tab không liên quan.',
 html:'<div class="ma"><div class="mav">Bước 1</div></div><div class="mbt"><button data-d="-1">← Lùi</button><button data-d="1">Tiếp →</button></div>',
 run(s){let n=1;s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=+b.dataset.d;n=Math.max(1,n+d);const old=s.querySelector('.mav'),nw=old.cloneNode();nw.textContent='Bước '+n;old.parentNode.appendChild(nw);
   old.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX('+(-30*d)+'px)',opacity:0}],{duration:200,easing:EZ.accel,fill:'both'}).onfinish=()=>old.remove();
   nw.animate([{transform:'translateX('+(30*d)+'px)',opacity:0},{transform:'translateX(0)',opacity:1}],{duration:300,delay:90,easing:EZ.decel,fill:'both'})})}},
{g:'Chuyển màn hình',id:'axisy',n:'Shared axis Y',spec:'300ms · standard',use:'Cuộn qua nội dung theo chiều dọc: stepper dọc, câu chuyện.',avoid:'Điều hướng ngang hàng.',
 html:'<div class="ma"><div class="mav">Chương 1</div></div><div class="mbt"><button data-d="-1">↑</button><button data-d="1">↓</button></div>',
 run(s){let n=1;s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=+b.dataset.d;n=Math.max(1,n+d);const old=s.querySelector('.mav'),nw=old.cloneNode();nw.textContent='Chương '+n;old.parentNode.appendChild(nw);
   old.animate([{transform:'none',opacity:1},{transform:'translateY('+(-24*d)+'px)',opacity:0}],{duration:200,easing:EZ.accel,fill:'both'}).onfinish=()=>old.remove();
   nw.animate([{transform:'translateY('+(24*d)+'px)',opacity:0},{transform:'none',opacity:1}],{duration:300,delay:90,easing:EZ.decel,fill:'both'})})}},
{g:'Chuyển màn hình',id:'axisz',n:'Shared axis Z',spec:'300ms · standard',use:'Cha → con theo chiều sâu: mở tìm kiếm, mở cài đặt.',avoid:'Màn cùng cấp.',
 html:'<div class="ma"><div class="mav">Trang chủ</div></div><div class="mbt"><button data-d="1">Mở tìm kiếm</button><button data-d="-1">Quay lại</button></div>',
 run(s){s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=+b.dataset.d,old=s.querySelector('.mav'),nw=old.cloneNode();nw.textContent=d>0?'Tìm kiếm':'Trang chủ';old.parentNode.appendChild(nw);
   old.animate([{transform:'scale(1)',opacity:1},{transform:'scale('+(d>0?1.1:.9)+')',opacity:0}],{duration:200,easing:EZ.accel,fill:'both'}).onfinish=()=>old.remove();
   nw.animate([{transform:'scale('+(d>0?.8:1.1)+')',opacity:0},{transform:'scale(1)',opacity:1}],{duration:300,delay:60,easing:EZ.decel,fill:'both'})})}},
{g:'Chuyển màn hình',id:'fadethrough',n:'Fade through',spec:'90ms ra + 210ms vào',use:'Chuyển giữa các mục điều hướng chính không liên quan (bottom nav, tab lớn).',avoid:'Các bước tuần tự.',
 html:'<div class="mtab"><button aria-pressed="true">Tổng quan</button><button>Máy</button><button>Báo cáo</button></div><div class="ma"><div class="mav">Tổng quan</div></div>',
 run(s){s.querySelectorAll('.mtab button').forEach(b=>b.onclick=()=>{s.querySelectorAll('.mtab button').forEach(x=>x.setAttribute('aria-pressed',x===b));const v=s.querySelector('.mav');
   v.animate([{opacity:1},{opacity:0}],{duration:90,easing:EZ.accel,fill:'both'}).onfinish=()=>{v.textContent=b.textContent;v.animate([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'scale(1)'}],{duration:210,easing:EZ.decel,fill:'both'})}})}},
{g:'Chuyển màn hình',id:'push',n:'Push (iOS)',spec:'350ms · decelerate',use:'Đi sâu vào danh sách trên mobile; vuốt từ mép để quay lại.',avoid:'Web desktop có nhiều cột.',
 html:'<div class="mph"><div class="pg1">Danh sách<button>Mở chi tiết ›</button></div></div>',
 run(s){const ph=s.querySelector('.mph');ph.querySelector('button').onclick=()=>{const p1=ph.querySelector('.pg1'),p2=document.createElement('div');p2.className='pg2';p2.innerHTML='Chi tiết<button>‹ Quay lại</button>';ph.appendChild(p2);
   p1.animate([{transform:'none',filter:'brightness(1)'},{transform:'translateX(-30%)',filter:'brightness(.7)'}],{duration:350,easing:EZ.decel,fill:'both'});p2.animate([{transform:'translateX(100%)'},{transform:'none'}],{duration:350,easing:EZ.decel,fill:'both'});
   p2.querySelector('button').onclick=()=>{p1.animate([{transform:'translateX(-30%)',filter:'brightness(.7)'},{transform:'none',filter:'brightness(1)'}],{duration:300,easing:EZ.standard,fill:'both'});p2.animate([{transform:'none'},{transform:'translateX(100%)'}],{duration:300,easing:EZ.standard,fill:'both'}).onfinish=()=>p2.remove()}}}},
{g:'Chuyển màn hình',id:'sheet',n:'Bottom sheet',spec:'spring move · kéo 1:1 · vuốt nhanh để đóng',use:'Bộ lọc, hành động phụ, chi tiết trên bản đồ (mobile).',avoid:'Nội dung dài cần đọc kỹ.',ker:1,
 html:'<button class="mopen">Mở bộ lọc</button>',
 run(s){const op=s.querySelector('.mopen');op.onclick=()=>{if(s.querySelector('.msh'))return;
  const bd=document.createElement('div'),sh=document.createElement('div');
  bd.className='mbd';sh.className='msh';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label','Bộ lọc');
  sh.innerHTML='<i></i><b>Bộ lọc</b><span>Trạng thái · Ca · Dây chuyền · kéo xuống để đóng</span><button>Áp dụng</button>';
  s.append(bd,sh);
  bd.animate([{opacity:0},{opacity:1}],{duration:250,fill:'both'});
  const H=()=>sh.offsetHeight||180;
  const y=MOSYS.sp('move',180);y.t=0;
  const off=MOSYS.onFrame(()=>{sh.style.transform='translateY('+Math.max(0,y.x)+'px)'});
  let closing=false;const close2=()=>{off();MOSYS.kill(y);bd.remove();sh.remove();s.removeEventListener('keydown',esc);op.focus()};
  const go=()=>{if(closing)return;closing=true;y.t=H()+40;MOSYS.after(MOSYS.FEEL[MOSYS.current].move[0]*.75,close2)};
  const esc=e=>{if(e.key==='Escape')go()};s.addEventListener('keydown',esc);
  let drag=false,sy=0,vy=0,lt=0;
  sh.onpointerdown=e=>{if(e.target.tagName==='BUTTON')return;drag=true;sy=e.clientY;vy=0;lt=e.timeStamp;sh.setPointerCapture(e.pointerId)};
  sh.onpointermove=e=>{if(!drag)return;const dy=e.clientY-sy,dt=Math.max(1,e.timeStamp-lt);
   vy=vy*.7+(dy/dt*1000)*.3;y.t=Math.max(0,y.t+dy);y.x=y.t;sy=e.clientY;lt=e.timeStamp};
  sh.onpointerup=sh.onpointercancel=()=>{if(!drag)return;drag=false;
   if(vy>350||y.x>90){y.v=Math.max(y.v,vy);go()}else y.t=0};
  bd.onclick=go;
  const ok=sh.querySelector('button');ok.onclick=go;ok.focus({preventScroll:true})}}},
{g:'Chuyển màn hình',id:'drawer',n:'Drawer bên',spec:'spring move · kéo ngang 1:1 · vuốt nhanh để đóng',use:'Điều hướng phụ, giỏ hàng, chi tiết bản ghi trên desktop.',avoid:'Điều hướng chính trên desktop rộng.',ker:1,
 html:'<button class="mopen">Mở giỏ hàng</button>',
 run(s){const op=s.querySelector('.mopen');op.onclick=()=>{if(s.querySelector('.mdr'))return;
  const bd=document.createElement('div'),dr=document.createElement('div');
  bd.className='mbd';dr.className='mdr';dr.setAttribute('role','dialog');dr.setAttribute('aria-modal','true');dr.setAttribute('aria-label','Giỏ hàng');
  dr.innerHTML='<b>Giỏ hàng (2)</b><span>Đèn LED · 2</span><span>Cảm biến · 1</span><span style="opacity:.5;font-size:11px">kéo sang phải để đóng</span><button>Thanh toán</button>';
  s.append(bd,dr);
  bd.animate([{opacity:0},{opacity:1}],{duration:250,fill:'both'});
  const x=MOSYS.sp('move',240);x.t=0;
  const off=MOSYS.onFrame(()=>{dr.style.transform='translateX('+Math.max(0,x.x)+'px)'});
  let closing=false;const close2=()=>{off();MOSYS.kill(x);bd.remove();dr.remove();s.removeEventListener('keydown',esc);op.focus()};
  const go=()=>{if(closing)return;closing=true;x.t=(dr.offsetWidth||240)+40;MOSYS.after(MOSYS.FEEL[MOSYS.current].move[0]*.75,close2)};
  const esc=e=>{if(e.key==='Escape')go()};s.addEventListener('keydown',esc);
  let drag=false,sx=0,vx=0,lt=0;
  dr.onpointerdown=e=>{if(e.target.tagName==='BUTTON')return;drag=true;sx=e.clientX;vx=0;lt=e.timeStamp;dr.setPointerCapture(e.pointerId)};
  dr.onpointermove=e=>{if(!drag)return;const dx=e.clientX-sx,dt=Math.max(1,e.timeStamp-lt);
   vx=vx*.7+(dx/dt*1000)*.3;x.t=Math.max(0,x.t+dx);x.x=x.t;sx=e.clientX;lt=e.timeStamp};
  dr.onpointerup=dr.onpointercancel=()=>{if(!drag)return;drag=false;
   if(vx>350||x.x>80){x.v=Math.max(x.v,vx);go()}else x.t=0};
  bd.onclick=go;
  const ok=dr.querySelector('button');ok.onclick=go;ok.focus({preventScroll:true})}}},
{g:'Chuyển màn hình',id:'morph',n:'Shared element morph',spec:'450ms · emphasized',use:'Ảnh nhỏ → ảnh lớn ở trang chi tiết (gallery, sản phẩm).',avoid:'Khi phần tử thay đổi tỉ lệ quá mạnh.',
 html:'<div class="mthumbs">'+[1,2,3,4].map(i=>'<button class="mt" style="--h:'+(i*70)+'" aria-label="Mở ảnh '+i+'"></button>').join('')+'</div>',
 run(s){s.querySelectorAll('.mt').forEach(t=>t.onclick=()=>{const r=t.getBoundingClientRect(),R=s.getBoundingClientRect(),big=t.cloneNode();big.className='mbig';big.style.cssText=t.style.cssText;s.appendChild(big);
   const k=[{left:r.left-R.left+'px',top:r.top-R.top+'px',width:r.width+'px',height:r.height+'px'},{left:'10%',top:'8%',width:'80%',height:'84%'}];big.animate(k,{duration:450,easing:EZ.emph,fill:'both'});
   big.onclick=()=>big.animate(k.slice().reverse(),{duration:350,easing:EZ.standard,fill:'both'}).onfinish=()=>big.remove()})}},
{g:'Chuyển màn hình',id:'modal',n:'Modal zoom + fade',spec:'250ms vào · 200ms ra',use:'Xác nhận, form ngắn.',avoid:'Nội dung dài, nhiều bước.',
 html:'<button class="mopen">Mở hộp thoại</button>',
 run(s){s.querySelector('.mopen').onclick=()=>{const bd=document.createElement('div'),m=document.createElement('div');bd.className='mbd';m.className='mmod';m.innerHTML='<b>Xoá báo cáo?</b><span>Không thể hoàn tác.</span><button>Huỷ</button>';s.append(bd,m);
   bd.animate([{opacity:0},{opacity:1}],{duration:200,fill:'both'});m.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.9)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{duration:250,easing:EZ.decel,fill:'both'});
   const c=()=>{bd.remove();m.animate([{opacity:1},{opacity:0,transform:'translate(-50%,-50%) scale(.96)'}],{duration:150,fill:'both'}).onfinish=()=>m.remove()};bd.onclick=c;m.querySelector('button').onclick=c}}},
/* ---- micro-interactions ---- */
{g:'Micro-interaction',id:'stagger',n:'Stagger danh sách',spec:'40ms giữa các mục · 300ms',use:'Danh sách/thẻ xuất hiện lần đầu.',avoid:'Mỗi lần lọc lại danh sách dài (gây chậm).',
 html:'<div class="mls"></div><button class="mopen">Chạy lại</button>',
 run(s){const go=()=>{const l=s.querySelector('.mls');l.innerHTML=[1,2,3,4,5].map(i=>'<div>Mục '+i+'</div>').join('');[...l.children].forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:300,delay:i*40,easing:EZ.decel,fill:'both'}))};s.querySelector('.mopen').onclick=go;go()}},
{g:'Micro-interaction',id:'skeleton',n:'Skeleton → nội dung',spec:'crossfade 200ms',use:'Tải nội dung 300ms–3s.',avoid:'Tải < 300ms (gây nháy).',
 html:'<div class="msk"></div><button class="mopen">Tải lại</button>',
 run(s){const go=()=>{const k=s.querySelector('.msk');k.innerHTML='<i></i><i></i><i style="width:60%"></i>';k.classList.add('ld');setTimeout(()=>{k.classList.remove('ld');k.innerHTML='<b>Báo cáo ca 2</b><span>Sản lượng 12.480 · OEE 81,6%</span>';k.animate([{opacity:0},{opacity:1}],{duration:200,fill:'both'})},1200)};s.querySelector('.mopen').onclick=go;go()}},
{g:'Micro-interaction',id:'accordion',n:'Accordion',spec:'250ms · standard',use:'FAQ, nhóm cài đặt.',avoid:'Nội dung chính bị giấu.',
 html:'<div class="mac"><button>Có cần thay PLC không? <i>+</i></button><div><p>Không, gateway đọc trực tiếp qua OPC UA hoặc Modbus.</p></div></div>',
 run(s){const b=s.querySelector('.mac button'),p=s.querySelector('.mac div');let o=false;b.onclick=()=>{o=!o;const h=p.scrollHeight;p.animate([{height:o?'0px':h+'px'},{height:o?h+'px':'0px'}],{duration:250,easing:EZ.standard,fill:'both'});b.querySelector('i').animate([{transform:'rotate('+(o?0:45)+'deg)'},{transform:'rotate('+(o?45:0)+'deg)'}],{duration:250,fill:'both'})}}},
{g:'Micro-interaction',id:'tabind',n:'Tab indicator trượt',spec:'300ms · spring nhẹ',use:'Segmented control, tab.',avoid:'—',
 html:'<div class="mti"><span></span><button>Ngày</button><button>Tuần</button><button>Tháng</button></div>',
 run(s){const ind=s.querySelector('.mti span'),bs=[...s.querySelectorAll('.mti button')];const set=(b,an)=>{const k={transform:'translateX('+b.offsetLeft+'px)',width:b.offsetWidth+'px'};if(an)ind.animate([{transform:ind.style.transform,width:ind.style.width},k],{duration:300,easing:EZ.spring});Object.assign(ind.style,k)};bs.forEach(b=>b.onclick=()=>set(b,1));setTimeout(()=>set(bs[0]),50)}},
{g:'Micro-interaction',id:'toast',n:'Toast vào/ra',spec:'250ms vào · tự ẩn 3s',use:'Xác nhận hành động nhẹ, có Hoàn tác.',avoid:'Lỗi cần người dùng xử lý.',
 html:'<button class="mopen">Lưu</button><div class="mtoasts"></div>',
 run(s){s.querySelector('.mopen').onclick=()=>{const t=document.createElement('div');t.className='mtoast';t.innerHTML='Đã lưu <u>Hoàn tác</u>';s.querySelector('.mtoasts').appendChild(t);
   t.animate([{opacity:0,transform:'translateY(16px) scale(.96)'},{opacity:1,transform:'none'}],{duration:250,easing:EZ.decel,fill:'both'});setTimeout(()=>t.animate([{opacity:1},{opacity:0,transform:'translateX(24px)'}],{duration:200,fill:'both'}).onfinish=()=>t.remove(),3000)}}},
{g:'Micro-interaction',id:'press',n:'Nhấn nút + ripple',spec:'100ms nhấn · 450ms ripple',use:'Phản hồi chạm trên mọi nút.',avoid:'Ripple trên nền rất nhỏ.',
 html:'<button class="mpress">Nhấn thử</button>',
 run(s){const b=s.querySelector('.mpress');b.onpointerdown=e=>{b.animate([{transform:'scale(1)'},{transform:'scale(.96)'},{transform:'scale(1)'}],{duration:220,easing:EZ.standard});const r=b.getBoundingClientRect(),c=document.createElement('i');c.style.left=e.clientX-r.left+'px';c.style.top=e.clientY-r.top+'px';b.appendChild(c);
   c.animate([{transform:'translate(-50%,-50%) scale(0)',opacity:.45},{transform:'translate(-50%,-50%) scale(14)',opacity:0}],{duration:450,easing:EZ.decel}).onfinish=()=>c.remove()}}},
{g:'Micro-interaction',id:'like',n:'Like burst',spec:'spring 400ms · đổi ngay, lưu sau',use:'Thả tim, lưu, hoàn thành mục tiêu. Đổi hình ngay khi bấm rồi mới gửi đi; gửi hỏng thì trả về như cũ và nói rõ.',avoid:'Hành động nghiêm túc (thanh toán, xoá).',
 html:'<button class="mlike" aria-pressed="false" aria-label="Thích">♥</button><p class="mlst" role="status"></p><label class="mlof"><input type="checkbox"> Thử khi mất mạng</label>',
 run(s){const b=s.querySelector('.mlike'),say=s.querySelector('.mlst'),off=s.querySelector('.mlof input');
  /* save: thay bằng lệnh gọi máy chủ thật, trả về Promise. kept là trạng thái máy chủ đã nhận; bấm liên tiếp thì chỉ gửi lần cuối. */
  const save=on=>new Promise((ok,no)=>setTimeout(()=>off.checked?no():ok(),700));let kept=false,busy=false;
  const now=()=>b.getAttribute('aria-pressed')==='true',show=on=>b.setAttribute('aria-pressed',String(on));
  const sync=()=>{if(busy||now()===kept)return;const on=now();busy=true;save(on).then(()=>{kept=on;busy=false;sync()},()=>{busy=false;show(kept);say.textContent=on?'Chưa thích được, thử lại nhé':'Chưa bỏ thích được, thử lại nhé'})};
  b.onclick=()=>{const on=!now();show(on);say.textContent='';sync();if(!on||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches))return;b.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:400,easing:EZ.spring});
   for(let i=0;i<10;i++){const d=document.createElement('i'),a=i/10*6.283;d.className='mpart';b.appendChild(d);d.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate('+(Math.cos(a)*40-3)+'px,'+(Math.sin(a)*40-3)+'px) scale(.3)',opacity:0}],{duration:500,easing:EZ.decel}).onfinish=()=>d.remove()}}}},
{g:'Micro-interaction',id:'switch',n:'Switch lò xo',spec:'250ms · spring',use:'Bật/tắt có hiệu lực ngay.',avoid:'Thay đổi cần bấm Lưu (dùng checkbox).',
 html:'<button class="msw" role="switch" aria-checked="false" aria-label="Bật thông báo"><i></i></button>',
 run(s){const b=s.querySelector('.msw');b.onclick=()=>{const on=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',on);b.firstChild.animate([{transform:'translateX('+(on?0:24)+'px) scaleX(1)'},{transform:'translateX('+(on?14:10)+'px) scaleX(1.3)'},{transform:'translateX('+(on?24:0)+'px) scaleX(1)'}],{duration:260,easing:EZ.spring,fill:'both'})}}},
{g:'Micro-interaction',id:'count',n:'Đếm số',spec:'900ms · decelerate',use:'KPI xuất hiện, kết quả tính toán.',avoid:'Số cập nhật liên tục mỗi giây.',
 html:'<div class="mcount">0</div><button class="mopen">Chạy</button>',
 run(s){const go=()=>{const el=s.querySelector('.mcount'),to=12480,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/900),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e).toLocaleString('vi-VN');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};s.querySelector('.mopen').onclick=go;go()}},
{g:'Micro-interaction',id:'shake',n:'Rung khi lỗi',spec:'400ms',use:'Sai mật khẩu, mã OTP sai.',avoid:'Lỗi validation từng trường thông thường.',
 html:'<input class="mshake" value="sai-mat-khau" aria-label="Mật khẩu"><button class="mopen">Gửi</button>',
 run(s){s.querySelector('.mopen').onclick=()=>s.querySelector('.mshake').animate([0,-8,8,-6,6,-3,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:400,easing:'ease-out'})}},
{g:'Micro-interaction',id:'hover',n:'Hover nổi thẻ',spec:'200ms · standard',use:'Thẻ bấm được trên desktop.',avoid:'Thẻ không bấm được (gây hiểu nhầm).',
 html:'<div class="mhov"><div>Rê chuột vào thẻ</div></div>',run(){}},
/* ---- scroll ---- */
{g:'Cuộn trang',id:'reveal',n:'Reveal khi cuộn',spec:'500ms · decelerate · IntersectionObserver',use:'Section xuất hiện lần đầu trên landing page.',avoid:'App làm việc, nội dung lặp lại nhiều.',
 html:'<div class="msc">'+[1,2,3,4,5,6].map(i=>'<div class="mrv">Khối '+i+'</div>').join('')+'</div>',
 run(s){const sc=s.querySelector('.msc');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:500,easing:EZ.decel,fill:'both'});io.unobserve(e.target)}}),{root:sc,threshold:.3});sc.querySelectorAll('.mrv').forEach(x=>io.observe(x))}},
{g:'Cuộn trang',id:'sticky',n:'Header thu gọn khi cuộn',spec:'200ms',use:'Header marketing cao, cần giữ CTA.',avoid:'Header đã gọn sẵn.',
 html:'<div class="msc mstk"><header>Logo · Menu · <b>CTA</b></header>'+[1,2,3,4,5].map(i=>'<p>Nội dung '+i+'</p>').join('')+'</div>',
 run(s){const sc=s.querySelector('.mstk'),h=sc.querySelector('header');sc.onscroll=()=>h.classList.toggle('sm',sc.scrollTop>20)}},
{g:'Cuộn trang',id:'parallax',n:'Parallax nhiều lớp',spec:'theo cuộn',use:'Hero kể chuyện, trang thương hiệu.',avoid:'Trang nhiều chữ; người dùng bật giảm chuyển động.',
 html:'<div class="msc mpx"><div class="pl l1"></div><div class="pl l2"></div><div class="pl l3">Cuộn trong khung</div><div style="height:420px"></div></div>',
 run(s){const sc=s.querySelector('.mpx');sc.onscroll=()=>{const y=sc.scrollTop;sc.querySelector('.l1').style.transform='translateY('+y*.8+'px)';sc.querySelector('.l2').style.transform='translateY('+y*.5+'px)';sc.querySelector('.l3').style.transform='translateY('+y*.2+'px)'}}},
{g:'Cuộn trang',id:'progress',n:'Thanh tiến độ đọc',spec:'theo cuộn',use:'Bài viết dài, tài liệu.',avoid:'Trang ngắn.',
 html:'<div class="msc mpr"><i></i>'+[1,2,3,4,5,6,7].map(i=>'<p>Đoạn '+i+' của bài viết dài.</p>').join('')+'</div>',
 run(s){const sc=s.querySelector('.mpr'),bar=sc.querySelector('i');sc.onscroll=()=>bar.style.width=(sc.scrollTop/(sc.scrollHeight-sc.clientHeight)*100)+'%'}}
];
/* Gom CSS cho snippet copy: chỉ lấy rule mà mọi class trong selector đều xuất hiện trong html/run của item,
   kèm @keyframes được dùng, @media bọc ngoài và biến màu :root. .mst (khung demo) đổi thành .stage. */
function moClasses(m){
 const src=m.html+'\n'+m.run.toString(),cls=new Set(['mst']);
 const add=t=>t.split(/[\s.,>+~:()\[\]#]+/).forEach(c=>{if(/^[a-z][\w-]*$/i.test(c))cls.add(c)});
 for(const re of [/class="([^"]+)"/g,/className\s*=\s*['"]([^'"]+)['"]/g,/classList\.(?:add|toggle|remove)\(\s*['"]([^'"]+)['"]/g])for(const x of src.matchAll(re))add(x[1]);
 for(const x of src.matchAll(/querySelector(?:All)?\(\s*['"]([^'"]+)['"]/g))(x[1].match(/\.[\w-]+/g)||[]).forEach(c=>cls.add(c.slice(1)));
 return one=>{const cs=one.match(/\.[\w-]+/g);return !!cs&&!/#/.test(one)&&cs.every(c=>cls.has(c.slice(1)))}}
function moCss(m){
 const keep=moClasses(m),ok=sel=>sel.split(',').some(keep);
 const out=[],anim=new Set(),kf={};
 const walk=(rules,wrap)=>{for(const r of rules){
  if(r.type===7){kf[r.name]=r.cssText;continue}
  if(r.type===4){walk(r.cssRules,r.conditionText||r.media.mediaText);continue}
  if(r.type!==1||!ok(r.selectorText))continue;
  const sel=r.selectorText.split(',').filter(keep).join(',');
  let txt=sel.replace(/\.mst\b/g,'.stage')+'{'+r.style.cssText+'}';
  (r.style.animationName||r.style.animation||'').split(/[\s,]+/).forEach(a=>a&&anim.add(a));
  out.push(wrap?'@media '+wrap+'{'+txt+'}':txt)}};
 for(const sh of document.styleSheets){try{walk(sh.cssRules,'')}catch(e){}}
 const ks=Object.keys(kf).filter(k=>anim.has(k)).map(k=>kf[k]);
 const rs=getComputedStyle(document.documentElement),vars=['--bg','--ink','--acc','--paper','--dark','--txt'].map(v=>v+':'+(rs.getPropertyValue(v).trim()||'initial')).join(';');
 return ':root{'+vars+'}\n'+out.concat(ks).join('\n')+'\n'}
/* Code chạy độc lập của một mục motion: nút Copy và scripts/build.mjs (data/code/motion) dùng chung. */
function moCode(m,css){const K=m.ker&&typeof MOSYS!=='undefined';
 return '<!-- '+m.n+' · '+m.spec+(K?' · cảm giác '+MOSYS.current:'')+' -->\n<style>\n'+(K?MOSYS.css()+'\n':'')+'*{box-sizing:border-box;min-width:0}\n'+css+'</style>\n<div class="stage">'+m.html+'</div>\n<script>\nconst EZ='+JSON.stringify(EZ)+';\n'+(m.ker&&window.MOSYS_SRC?window.MOSYS_SRC+'\n':'')+'('+m.run.toString().replace(/^run/,'function')+')(document.querySelector(".stage"));\n<\/script>\n'}
function moBuild(){
  const curves=Object.entries(EZ).map(([k,v])=>{const p=v.match(/[\d.]+/g).map(Number);return '<div class="ez"><svg viewBox="0 0 100 100"><path d="M0 100 C'+p[0]*100+' '+(100-p[1]*100)+' '+p[2]*100+' '+(100-p[3]*100)+' 100 0" fill="none" stroke="currentColor" stroke-width="3"/></svg><b>'+k+'</b><code>'+v+'</code><button data-ez="'+v+'" aria-label="Xem chuyển động '+k+'"><i></i></button></div>'}).join('');
  let h='<div class="mtok"><div><h3>Thời lượng</h3><table><tr><td>Micro (nhấn, hover)</td><td class="num">100–150ms</td></tr><tr><td>Nhỏ (toggle, tooltip)</td><td class="num">200–250ms</td></tr><tr><td>Vừa (sheet, dialog, chuyển màn)</td><td class="num">300–400ms</td></tr><tr><td>Lớn (container transform, toàn màn)</td><td class="num">400–500ms</td></tr><tr><td>Ra luôn nhanh hơn vào</td><td class="num">≈ 70%</td></tr></table><p class="note2">Mobile nhanh hơn desktop; khoảng cách di chuyển càng xa thì thời lượng càng dài. Luôn tôn trọng prefers-reduced-motion.</p></div><div><h3>Easing · bấm để xem</h3><div class="ezs">'+curves+'</div></div></div>';
  const groups=[...new Set(MO.map(m=>m.g))];
  h+=groups.map(g=>'<h3 class="uxh">'+g+' <span>'+MO.filter(m=>m.g===g).length+'</span></h3><div class="mog">'+MO.filter(m=>m.g===g).map(m=>'<article class="mo"><div class="mst" data-mo="'+m.id+'">'+m.html+'</div><div class="ux-b"><div class="ux-tg"><span>'+m.spec+'</span></div><h3>'+m.n+'</h3><p><b>Dùng khi:</b> '+m.use+'</p><p><b>Tránh:</b> '+m.avoid+'</p><button class="ux-cp" data-mocopy="'+m.id+'">Copy code</button></div></article>').join('')+'</div>').join('');
  document.getElementById('moBody').innerHTML=h;
  MO.forEach(m=>{const s=document.querySelector('[data-mo="'+m.id+'"]');if(s)m.run(s)});
  document.getElementById('motion').addEventListener('click',ev=>{const e=ev.target.closest('[data-ez]');if(e){e.querySelector('i').animate([{left:'4px'},{left:'calc(100% - 20px)'}],{duration:700,easing:e.dataset.ez,fill:'both'})}
    const c=ev.target.closest('[data-mocopy]');if(c){const m=MO.find(x=>x.id===c.dataset.mocopy);copy(moCode(m,moCss(m)),m.n)}})}
