/* 4 ── container scroll-state queries */
(window.APPX3=window.APPX3||[]).push({g:'fresh',n:'Thanh tiêu đề biết hướng cuộn · scroll-state',d:'Cuộn xuống thì thanh trên trượt đi, cuộn lên thì hiện lại. Tiêu đề ngày đổ bóng khi đang dính, chip nằm giữa hàng tự to lên khi khớp. Cả ba là truy vấn @container scroll-state, không có dòng JS nào khi trình duyệt hỗ trợ (Chrome 144). Chỗ khác JS gom sự kiện cuộn vào một khung hình.',
 b:X3FR,css:`.n3-ss-ph{width:min(320px,100%);margin:0 auto;border:8px solid #1a1210;border-radius:30px;overflow:hidden;height:380px;background:#fff}.n3-ss-v{height:100%;overflow:auto;container:n3ssv/scroll-state;overscroll-behavior:contain;scrollbar-width:thin}.n3-ss-v:focus-visible{outline:3px solid #C81E16;outline-offset:-3px}
.n3-ss-h{position:sticky;top:0;z-index:3;display:flex;justify-content:space-between;align-items:center;height:50px;padding:0 14px;background:#1a1210;color:#fff;transition:translate .28s cubic-bezier(.2,0,0,1)}
.n3-ss-s{position:sticky;top:50px;z-index:2;margin:0;container:n3sss/scroll-state}.n3-ss-s span{display:block;padding:8px 14px;background:#fff;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#7a6a64;transition:box-shadow .2s,background .2s}
@container n3ssv scroll-state(scrolled:bottom){.n3-ss-h{translate:0 -100%}.n3-ss-s{top:0}}
@container n3sss scroll-state(stuck:top){span{box-shadow:0 8px 12px -8px rgba(26,18,16,.35);background:#faf6f3}}
.n3-ss-v[data-dir=down] .n3-ss-h{translate:0 -100%}.n3-ss-v[data-dir=down] .n3-ss-s{top:0}.n3-ss-s.stuck span{box-shadow:0 8px 12px -8px rgba(26,18,16,.35);background:#faf6f3}
.n3-ss-cs{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px calc(50% - 40px);scrollbar-width:none}.n3-ss-c{flex:none;scroll-snap-align:center;container:n3ssc/scroll-state}.n3-ss-c span{display:block;width:80px;text-align:center;padding:7px 0;border-radius:999px;background:#f1e9e4;font-size:13px;font-weight:700;transition:scale .2s,background .2s,color .2s}
@container n3ssc scroll-state(snapped:x){span{scale:1.12;background:#1a1210;color:#fff}}.n3-ss-c.on span{scale:1.12;background:#1a1210;color:#fff}
.n3-ss-r{display:flex;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #f1e9e4;font-size:14px}.n3-ss-r small{color:#7a6a64}`,
 html:`<div class="px-s n3-ss" data-js="x3_scrollstate"><div class="n3-top"><b>Cuộn thử trong điện thoại</b><span class="n3-sup"></span></div><div class="n3-ss-ph"><div class="n3-ss-v" tabindex="0" aria-label="Danh sách phiếu kho, cuộn được"><header class="n3-ss-h"><b>Kho Q7</b><span aria-hidden="true">⌕</span></header><div class="n3-ss-cs" aria-label="Lọc theo khu"></div><div class="n3-ss-b"></div></div></div></div>`,
 js(r){
  const v=r.querySelector('.n3-ss-v'),cs=r.querySelector('.n3-ss-cs'),bd=r.querySelector('.n3-ss-b'),sup=r.querySelector('.n3-sup');
  cs.innerHTML=['Tất cả','Khu A','Khu B','Khu C','Kho lạnh','Hàng trả','Chờ duyệt'].map(t=>'<div class="n3-ss-c"><span>'+t+'</span></div>').join('');
  const DAY=['Hôm nay','Hôm qua','Thứ Hai'],IT=['Nhập 12 kiện Tân Phú','Xuất 4 pallet đi Bình Dương','Kiểm kê khu C','Trả hàng lỗi 2 thùng','Chuyển kho lạnh sang B','Nhập 30 thùng nước'];
  bd.innerHTML=DAY.map((d,k)=>'<section><h5 class="n3-ss-s"><span>'+d+'</span></h5>'+IT.map((t,i)=>'<div class="n3-ss-r"><span>'+t+'</span><small>'+String(7+i*2-k).padStart(2,'0')+':'+(i*7%60+10)+'</small></div>').join('')+'</section>').join('');
  const nat=!!(window.CSS&&CSS.supports&&CSS.supports('container-type','scroll-state'));
  sup.dataset.ok=nat;sup.textContent=nat?'✓ Chạy bằng CSS, không có JS cuộn':'↺ Chưa hỗ trợ, JS dự phòng';
  if(nat)return;
  const S=[...r.querySelectorAll('.n3-ss-s')];let last=0,raf=0;
  const tick=()=>{raf=0;const y=v.scrollTop,top=v.getBoundingClientRect().top,dir=y<8?'up':y>last+4?'down':y<last-4?'up':v.dataset.dir||'up';
   const off=dir==='down'?0:50,st=S.map(s=>{const b=s.getBoundingClientRect().top-top,p=s.parentElement.getBoundingClientRect();return b<=off+1&&p.bottom-top>off+s.offsetHeight});
   if(Math.abs(y-last)>4||y<8)last=y;v.dataset.dir=dir;S.forEach((s,i)=>s.classList.toggle('stuck',st[i]))};
  v.addEventListener('scroll',()=>{raf||(raf=requestAnimationFrame(tick))},{passive:true});
  if('IntersectionObserver' in window){const C=[...cs.children],io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{root:cs,rootMargin:'0px -49% 0px -49%'});C.forEach(c=>io.observe(c))}}
});
