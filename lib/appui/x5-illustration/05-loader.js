/* 05 ── Màn chờ có minh hoạ: chuyền SMT nhỏ chở bo mạch, tiến độ thật nếu có, câu chữ đổi theo bước */
(window.APPX3=window.APPX3||[]).push({g:'illustration',full:1,
 n:'Màn chờ hình chuyền SMT · bo mạch chạy qua máy, tiến độ thật, câu chữ theo bước',d:'Thay vòng quay vô hồn bằng một chuyền SMT thu nhỏ: bo mạch chạy trên băng tải, qua máy in kem, máy gắp (đầu gắp nhấp xuống), lò hàn (đỏ dần), AOI (tia quét). Vòng lặp chỉ dùng CSS, mỗi chu kỳ 3,2 giây. Bên dưới là tiến độ thật (thanh progress có giá trị) và câu chữ đổi theo bước đang làm, đọc qua vùng thông báo mỗi khi đổi bước. Chạy quá 8 giây thì hiện thêm lời trấn an và nút Huỷ. Xong thì dừng hoạt ảnh. Dùng khi chờ dài như xuất báo cáo, đồng bộ dữ liệu MES; dưới 1 giây thì đừng hiện gì.',b:X5IL,
 css:`.il5-ld{display:grid;gap:10px}.il5-ld svg{width:100%;height:auto;background:var(--il-soft);border-radius:14px}
.il5-ld .belt{stroke:#7a6a64;stroke-width:3;stroke-dasharray:8 6;animation:il5belt .6s linear infinite}@keyframes il5belt{to{stroke-dashoffset:-14}}
.il5-ld .pcb{animation:il5pcb 3.2s linear infinite}@keyframes il5pcb{from{transform:translateX(0)}to{transform:translateX(330px)}}
.il5-ld .pcb .c{opacity:0;animation:il5comp 3.2s linear infinite}@keyframes il5comp{0%,44%{opacity:0}46%,100%{opacity:1}}
.il5-ld .pcb .pa{opacity:0;animation:il5paste 3.2s linear infinite}@keyframes il5paste{0%,22%{opacity:0}24%,100%{opacity:1}}
.il5-ld .head{animation:il5head .8s ease-in-out infinite}@keyframes il5head{50%{transform:translateY(7px)}}
.il5-ld .oven{animation:il5oven 3.2s ease-in-out infinite}@keyframes il5oven{0%,55%{fill:#e9b49a}70%{fill:#e0662f}90%,100%{fill:#e9b49a}}
.il5-ld .scan{animation:il5scan 1s ease-in-out infinite alternate}@keyframes il5scan{from{transform:translateX(-10px)}to{transform:translateX(10px)}}
.il5-ld .head,.il5-ld .scan{transform-box:fill-box}.il5-ld.stop *{animation-play-state:paused!important}
.il5-ld .msg{display:flex;justify-content:space-between;gap:10px;font-size:13.5px;flex-wrap:wrap}.il5-ld progress{width:100%;height:10px;accent-color:var(--il-acc)}
.il5-ld .slow{font-size:12.5px;color:#5c524a;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.il5-ld [hidden]{display:none!important}`,
 html:`<div class="px-s il5 il5-ld" data-js="x5_loader"><svg viewBox="0 0 400 120" aria-hidden="true" focusable="false">
<line class="belt" x1="20" y1="92" x2="380" y2="92"/>
<g><rect x="70" y="40" width="50" height="40" rx="6" fill="#d8cfc4"/><rect x="80" y="74" width="30" height="4" fill="#7a6a64"/><text x="95" y="34" text-anchor="middle" font-size="9" fill="#5c524a">In kem</text></g>
<g><rect x="150" y="30" width="56" height="50" rx="6" fill="#d8cfc4"/><g class="head"><rect x="174" y="58" width="8" height="18" fill="#1a1210"/></g><text x="178" y="24" text-anchor="middle" font-size="9" fill="#5c524a">Gắp</text></g>
<g><rect class="oven" x="232" y="38" width="64" height="42" rx="6" fill="#e9b49a"/><text x="264" y="32" text-anchor="middle" font-size="9" fill="#5c524a">Lò hàn</text></g>
<g><rect x="316" y="40" width="44" height="40" rx="6" fill="#d8cfc4"/><g class="scan"><path d="M338 70l-8 16h16z" fill="#2f5fb3" opacity=".55"/></g><text x="338" y="34" text-anchor="middle" font-size="9" fill="#5c524a">AOI</text></g>
<g class="pcb"><rect x="22" y="82" width="34" height="8" rx="1.5" fill="#1f8a4c"/><g class="pa" fill="#b8b8b8"><rect x="27" y="80" width="5" height="2"/><rect x="37" y="80" width="5" height="2"/><rect x="47" y="80" width="5" height="2"/></g><g class="c" fill="#1a1210"><rect x="27" y="77" width="5" height="5"/><rect x="37" y="76" width="7" height="6"/><rect x="47" y="78" width="4" height="4"/></g></g></svg>
<div class="msg"><b class="x5ld-t">Đang lấy dữ liệu chuyền</b><span class="x5ld-p" style="font-variant-numeric:tabular-nums">0%</span></div>
<progress max="100" value="0" aria-label="Tiến độ xuất báo cáo"></progress><p class="slow" hidden>Báo cáo tháng hơi lớn, thường mất khoảng 20 giây. Bạn có thể rời trang, file sẽ gửi vào hộp thư. <button type="button" class="px-g x5ld-x">Huỷ</button></p>
<div class="il5-bar"><button type="button" class="px-b x5ld-go">Xuất báo cáo OEE tháng 12</button></div><p class="il5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const ST=[[0,'Đang lấy dữ liệu chuyền'],[25,'Đang tính OEE từng máy'],[55,'Đang vẽ biểu đồ'],[85,'Đang đóng gói file Excel'],[100,'Xong. File đã tải về.']];
  const t=r.querySelector('.x5ld-t'),p=r.querySelector('.x5ld-p'),pr=r.querySelector('progress'),slow=r.querySelector('.slow'),go=r.querySelector('.x5ld-go'),live=r.querySelector('[role=status]');
  let v=0,iv=0,t0=0,last='';
  const set=x=>{v=Math.min(100,x);pr.value=v;p.textContent=Math.round(v)+'%';const s=ST.filter(q=>q[0]<=v).pop()[1];t.textContent=s;if(s!==last){last=s;live.textContent=s}
   if(Date.now()-t0>8000&&v<100)slow.hidden=false;if(v>=100){clearInterval(iv);iv=0;r.classList.add('stop');slow.hidden=true;go.disabled=false;go.textContent='Xuất lại'}};
  const start=()=>{clearInterval(iv);t0=Date.now();last='';set(0);r.classList.remove('stop');go.disabled=true;slow.hidden=true;iv=setInterval(()=>set(v+(v<50?6:v<85?3:1.5)),400)};
  go.addEventListener('click',start);
  r.querySelector('.x5ld-x').addEventListener('click',()=>{clearInterval(iv);iv=0;r.classList.add('stop');slow.hidden=true;t.textContent='Đã huỷ xuất báo cáo';live.textContent='Đã huỷ xuất báo cáo';go.disabled=false;go.textContent='Xuất lại';go.focus()});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>r.classList.toggle('stop',!iv||!es[0].isIntersecting)).observe(r);
  r.classList.add('stop');r.__set=x=>{t0=Date.now()-9000;set(x)};r.__start=start}});
