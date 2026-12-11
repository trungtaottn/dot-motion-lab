/* Foundations batch 3 — căn chỉnh & hệ thống: bảng, số, căn chữ, cắt leading, primitive bố cục, bố cục trang,
   triển khai component, hệ màu, bo góc lồng nhau. Quy tắc bám Modern Web Guidance (Chrome), WCAG 2.2, Material 3.
   Token CSS dùng rem, thuộc tính logic (inline/block), gap, color-mix in oklab — theo đúng các guideline đó. */
const FD3CSS=`
.f3 table{border-collapse:separate;border-spacing:0;inline-size:100%;font-size:.875rem}
.f3 caption{text-align:start;font-weight:700;padding-block-end:6px;font-size:.8125rem;color:#6b5c57}
.f3 th,.f3 td{padding:7px 10px;border-block-end:1px solid #e6dcd7;white-space:nowrap}
.f3 thead th{font-size:.75rem;font-weight:700;color:#6b5c57;border-block-end:1.5px solid #bfb3ac;vertical-align:bottom}
.f3 .n{text-align:end;font-variant-numeric:tabular-nums lining-nums}
.f3 .bad td,.f3 .bad th{text-align:center;font-variant-numeric:proportional-nums}
.f3 .tag{display:inline-block;padding:1px 7px;border-radius:99px;font-size:.75rem;font-weight:700;background:#eee6e1}
.f3 .tag.ok{background:#dcefe2;color:#1f5d36}.f3 .tag.no{background:#f8dcd8;color:#8a2a20}
.f3 .neg{color:#8a2a20}
.f3 .sw{display:flex;gap:6px;margin-block-end:10px;flex-wrap:wrap}
.f3 .sw button{min-height:36px;padding:0 12px;border-radius:8px;border:1.5px solid #bfb3ac;background:#fff;color:#1a1210;font-size:.8125rem}
.f3 .sw button[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}
.f3 .numcol{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.f3 .numcol div{border:1px solid #e6dcd7;border-radius:10px;padding:10px 12px}
.f3 .numcol small{display:block;font-size:.6875rem;color:#6b5c57;margin-block-end:4px;font-weight:700}
.f3 .numcol p{margin:0;font-size:1.25rem;font-weight:700;line-height:1.35}
.f3 .tn p{font-variant-numeric:tabular-nums}.f3 .pn p{font-variant-numeric:proportional-nums}
.f3 .ta{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.f3 .ta div{border:1px solid #e6dcd7;border-radius:10px;padding:10px 12px;font-size:.8125rem;line-height:1.55}
.f3 .ta h4{margin:0 0 6px;font-size:1.0625rem;line-height:1.25}
.f3 .ta .good h4{text-wrap:balance}.f3 .ta .good p{text-wrap:pretty;text-align:start;margin:0}
.f3 .ta .bad p{text-align:justify;margin:0}.f3 .ta .bad h4{line-height:1}
.f3 .lbl2{display:block;font-size:.6875rem;font-weight:700;margin-block-end:6px}
.f3 .lbl2.ok{color:#1f5d36}.f3 .lbl2.no{color:#8a2a20}
.f3 .tb{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
.f3 .tb .chip{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:8px;background:#1a1210;color:#fff;font-weight:700;font-size:.875rem;line-height:1.6}
.f3 .tb .chip i{inline-size:10px;block-size:10px;border-radius:50%;background:#7ddb9a;flex:none}
.f3 .tb .trim span{text-box:trim-both cap alphabetic}
.f3 .tb .chip{outline:1px dashed transparent}
.f3 .tb .guide{position:relative}
.f3 .lp{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px}
.f3 .lp figure{margin:0;border:1px solid #e6dcd7;border-radius:10px;padding:8px}
.f3 .lp figcaption{font-size:.75rem;font-weight:700;margin-block-start:6px}
.f3 .lp figcaption span{display:block;font-weight:400;color:#6b5c57}
.f3 .lp .box{block-size:70px;display:flex;gap:4px;padding:4px;background:#f6f1ee;border-radius:6px}
.f3 .lp i{background:#bfb3ac;border-radius:3px;display:block}
.f3 .lp .stack{flex-direction:column}.f3 .lp .stack i{block-size:12px}
.f3 .lp .cluster{flex-wrap:wrap;align-content:flex-start}.f3 .lp .cluster i{block-size:14px}
.f3 .lp .side i:first-child{flex:0 0 32%}.f3 .lp .side i:last-child{flex:1}
.f3 .lp .sw2 i{flex:1}.f3 .lp .cen{justify-content:center}.f3 .lp .cen i{inline-size:56%}
.f3 .lp .cov{flex-direction:column;justify-content:space-between}.f3 .lp .cov i{block-size:8px}.f3 .lp .cov i:nth-child(2){block-size:22px;inline-size:70%;align-self:center}
.f3 .lp .gr{display:grid;grid-template-columns:repeat(3,1fr)}
.f3 .lp .reel{overflow:hidden}.f3 .lp .reel i{flex:0 0 38%}
.f3 .lp .frm{display:grid;place-items:center}.f3 .lp .frm i{inline-size:80%;aspect-ratio:16/9}
.f3 .cl{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.f3 .cl figure{margin:0}.f3 .cl figcaption{font-size:.75rem;font-weight:700;margin-block-start:5px}
.f3 .cl .scr{block-size:92px;border:1.5px solid #bfb3ac;border-radius:8px;display:grid;gap:3px;padding:4px;background:#fff}
.f3 .cl .scr i{background:#eee6e1;border-radius:3px}.f3 .cl .scr i.a{background:#1a1210}
.f3 .cl .ld{grid-template-columns:38% 1fr}.f3 .cl .sp{grid-template-columns:1fr 30%}.f3 .cl .fe{grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr}
.f3 .st{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}
.f3 .st div{display:grid;gap:4px;justify-items:start}
.f3 .st small{font-size:.6875rem;color:#6b5c57;font-weight:700}
.f3 .st button{min-block-size:40px;padding-inline:14px;border-radius:8px;border:0;background:#1a1210;color:#fff;font-weight:700;font-size:.875rem;cursor:default}
.f3 .st .hv{background:#3a2c27}.f3 .st .fc{outline:3px solid #1a1210;outline-offset:3px}.f3 .st .ac{transform:scale(.97);background:#000}
.f3 .st .ds{background:#d8cfca;color:#6b5c57}.f3 .st .ld2{color:transparent;position:relative}
.f3 .st .ld2::after{content:"";position:absolute;inset:0;margin:auto;inline-size:16px;block-size:16px;border-radius:50%;border:2px solid #fff;border-inline-end-color:transparent}
.f3 .st .er{background:#8a2a20}
.f3 .tok{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-block-start:12px;font-size:.75rem}
.f3 .tok div{border:1px solid #e6dcd7;border-radius:8px;padding:6px 8px}.f3 .tok b{display:block;font-size:.6875rem;color:#6b5c57}
.f3 .cs{display:grid;grid-template-columns:repeat(9,1fr);border-radius:10px;overflow:hidden}
.f3 .cs i{block-size:44px;display:grid;place-items:end center;font-style:normal;font-size:.625rem;padding-block-end:3px;font-variant-numeric:tabular-nums}
.f3 .roles{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-block-start:10px}
.f3 .roles div{border-radius:8px;padding:8px;font-size:.75rem;font-weight:700;min-block-size:56px;display:flex;flex-direction:column;justify-content:space-between}
.f3 .roles small{font-weight:400;font-size:.625rem;opacity:.85}
.f3 .rd{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start}
.f3 .rd .o{background:#1a1210;padding:var(--p,12px);border-radius:var(--r,20px);inline-size:150px}
.f3 .rd .i{background:#f3ece7;block-size:70px}
.f3 .rd .good .i{border-radius:max(4px,calc(var(--r,20px) - var(--p,12px)))}
.f3 .rd .bad .i{border-radius:var(--r,20px)}
.f3 .rd small{display:block;font-size:.6875rem;font-weight:700;margin-block-end:6px}
.f3 .rng{display:flex;flex-wrap:wrap;gap:12px;margin-block-end:10px}.f3 .rng label{display:grid;font-size:.75rem;gap:2px;color:#6b5c57}
.f3 .sc{display:flex;gap:8px;margin-block-start:12px;flex-wrap:wrap}.f3 .sc span{display:grid;place-items:center;inline-size:52px;block-size:40px;background:#eee6e1;font-size:.6875rem;font-weight:700}
`;
function fd3Build(){const el=document.getElementById('fdBody');
 const st=document.createElement('style');st.textContent=FD3CSS;document.head.appendChild(st);
 let h='<h3 class="uxh" style="margin-top:28px;grid-column:1/-1">Căn chỉnh, hệ thống & triển khai</h3>';
 /* 1 bảng */
 h+=fdPanel('table','Căn bảng dữ liệu','Chữ căn trái (start), số căn phải (end) để hàng đơn vị thẳng cột, tiêu đề cột căn theo đúng dữ liệu bên dưới. Số trong bảng luôn dùng chữ số đều bề rộng (tabular-nums). Đơn vị đưa lên tiêu đề cột, không lặp trong từng ô.',
  '<div class="f3"><span class="lbl2 ok">Nên</span><table><caption>Sản lượng ca 2 · dây chuyền SMT</caption><thead><tr><th scope="col">Dây chuyền</th><th scope="col" class="n">Kế hoạch (pcs)</th><th scope="col" class="n">Thực tế (pcs)</th><th scope="col" class="n">Chênh lệch</th><th scope="col">Trạng thái</th></tr></thead><tbody>'+
  [['SMT-01',12000,11480],['SMT-02',9600,9912],['SMT-03',15000,13125],['SMT-04',8400,8400]].map(([n,a,b])=>{const d=(b-a)/a*100;return '<tr><th scope="row" style="font-weight:600;text-align:start">'+n+'</th><td class="n">'+a.toLocaleString('vi-VN')+'</td><td class="n">'+b.toLocaleString('vi-VN')+'</td><td class="n'+(d<0?' neg':'')+'">'+(d>0?'+':d<0?'−':'')+Math.abs(d).toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1})+'%</td><td><span class="tag '+(d<-3?'no':'ok')+'">'+(d<-3?'Chậm':'Đạt')+'</span></td></tr>'}).join('')+
  '</tbody></table><span class="lbl2 no" style="margin-top:14px">Tránh</span><table class="bad"><thead><tr><th>Dây chuyền</th><th>Kế hoạch</th><th>Thực tế</th><th>Chênh lệch</th></tr></thead><tbody><tr><td>SMT-01</td><td>12000 pcs</td><td>11480 pcs</td><td>-4.33%</td></tr><tr><td>SMT-02</td><td>9600 pcs</td><td>9912 pcs</td><td>3.25%</td></tr></tbody></table></div>',
  ['Cột số: text-align:end + font-variant-numeric:tabular-nums; cùng số chữ số thập phân trong một cột','Tiêu đề cột số cũng căn phải; tiêu đề có đơn vị: "Thực tế (pcs)"','Bảng có &lt;caption&gt;, &lt;th scope&gt;; bảng rộng bọc trong vùng cuộn có tabindex="0" và tên','Dấu âm thật (−) hoặc màu + ký hiệu; không chỉ dùng màu để báo xấu/tốt','Dòng kẻ ngang mảnh thay vì kẻ ô; tiêu đề dính (sticky) khi bảng dài'],
  ['Căn giữa cột số: hàng đơn vị lệch nhau, không so được','Lặp đơn vị trong từng ô ("12000 pcs")','Số không có dấu phân cách hàng nghìn','Kẻ khung mọi ô, nền ngựa vằn đậm','Cắt cột hẹp tới mức số xuống dòng'],
  '.table-wrap{overflow:auto;max-inline-size:100%;container-type:inline-size}\ntable{border-collapse:separate;border-spacing:0;inline-size:100%}\nth,td{padding-block:.5rem;padding-inline:.75rem;border-block-end:1px solid var(--line,#e6dcd7);white-space:nowrap;text-align:start}\nthead th{position:sticky;inset-block-start:0;z-index:1;background:var(--paper,#fff);font-size:.75rem;vertical-align:bottom}\n.num,th.num{text-align:end;font-variant-numeric:tabular-nums lining-nums}\ncaption{text-align:start;font-weight:700;padding-block-end:.5rem}');
 /* 2 số */
 h+=fdPanel('num','Định dạng & căn số','Số thay đổi (đồng hồ, giá, KPI, bộ đếm) dùng tabular-nums để không nhảy bề rộng. Định dạng bằng Intl.NumberFormat theo ngôn ngữ trang (vi-VN: 1.234.567,5 · 1.250.000 ₫), không tự nối chuỗi. Số trong câu văn có thể dùng chữ số tỉ lệ (proportional) cho đẹp.',
  '<div class="f3"><div class="sw" role="group" aria-label="Chọn kiểu chữ số"><button aria-pressed="true" data-f3num="tn">tabular-nums</button><button aria-pressed="false" data-f3num="pn">proportional</button></div><div class="numcol tn" id="f3num"><div><small>Đồng hồ ca</small><p data-f3tick>07:11:11</p></div><div><small>Giá trị đơn hàng</small><p>1.111.000 ₫</p><p>8.888.000 ₫</p></div><div><small>Sản lượng</small><p>11.111</p><p>98.765</p></div><div><small>Viết tắt (compact)</small><p>1,2 tỷ ₫ · 45,6 N</p></div></div></div>',
  ['vi-VN: dấu chấm phân cách nghìn, dấu phẩy thập phân, ₫ sau số có khoảng trắng không ngắt (&amp;nbsp;)','Intl.NumberFormat("vi-VN",{style:"currency",currency:"VND"}) và {notation:"compact"} cho số lớn','Khoảng số dùng gạch ngang (–): 10–20 pcs; phần trăm: 12,5%','Số nhấn mạnh (KPI) to, đơn vị nhỏ hơn và nhạt hơn, căn baseline','Cùng một cột/thẻ: cùng số chữ số thập phân'],
  ['Bộ đếm/đồng hồ dùng chữ số tỉ lệ: chữ rung khi số đổi','Trộn "1,234.5" kiểu Mỹ trên trang tiếng Việt','Viết tắt tự chế (1.2tr, 1t5) trong giao diện','Làm tròn khác nhau giữa bảng và biểu đồ'],
  ':root{--num-feature:tabular-nums lining-nums}\n.kpi,.price,.counter,td.num{font-variant-numeric:var(--num-feature)}\n.kpi{display:flex;align-items:baseline;gap:.25em}\n.kpi .unit{font-size:.6em;opacity:.7}\n/* JS */\n/* const vnd=new Intl.NumberFormat("vi-VN",{style:"currency",currency:"VND"}); vnd.format(1250000) -> "1.250.000 ₫" */\n/* const compact=new Intl.NumberFormat("vi-VN",{notation:"compact",maximumFractionDigits:1}); */');
 /* 3 căn chữ */
 h+=fdPanel('textalign','Căn chữ & xuống dòng (tiếng Việt)','Đoạn văn căn đầu dòng (text-align:start), không căn đều hai bên. Dòng 45–75 ký tự (tối đa khoảng 80). Tiêu đề dùng text-wrap:balance, đoạn văn dùng text-wrap:pretty để không còn một chữ mồ côi. Tiếng Việt có dấu chồng (ẩ, ễ, Ộ) nên tiêu đề cần line-height ≥ 1.2, chữ thân ≥ 1.5.',
  '<div class="f3"><div class="ta"><div class="good"><span class="lbl2 ok">Nên</span><h4>Lịch bảo trì tuần này đã sẵn sàng cho cả bốn dây chuyền</h4><p>Kỹ thuật viên nhận lịch qua ứng dụng trước ca 1. Máy nào quá hạn sẽ hiện cảnh báo vàng ở bảng tổng quan.</p></div><div class="bad"><span class="lbl2 no">Tránh</span><h4>Lịch bảo trì tuần này đã sẵn sàng cho cả bốn dây chuyền</h4><p>Kỹ thuật viên nhận lịch qua ứng dụng trước ca 1. Máy nào quá hạn sẽ hiện cảnh báo vàng ở bảng tổng quan.</p></div></div></div>',
  ['h1–h3, &lt;th&gt;: text-wrap:balance; p, blockquote: text-wrap:pretty (không áp cho *)','max-inline-size:65ch cho văn bản dài; căn giữa chỉ khi ≤ 3 dòng','Tiêu đề tiếng Việt: line-height 1.2–1.3; chữ thân 1.5–1.65','overflow-wrap:anywhere cho URL, mã lô dài','Chịu được WCAG 1.4.12: dãn dòng 1.5, chữ 0.12em vẫn không vỡ'],
  ['text-align:justify cho tiếng Việt (tạo "sông" trắng, không có tách âm tiết)','line-height:1 cho tiêu đề có dấu: dấu chạm dòng trên','Viết hoa toàn bộ để nhấn mạnh đoạn dài','balance trên phần tử có nền/viền (để trống cuối hộp)','Đặt chiều cao cố định cho khối chứa chữ'],
  'h1,h2,h3,th{text-wrap:balance}\np,li,blockquote{text-wrap:pretty}\n:root{--lh-heading:1.25;--lh-body:1.6;--measure:65ch}\nh1,h2,h3{line-height:var(--lh-heading)}\nbody{line-height:var(--lh-body)}\n.prose{max-inline-size:var(--measure);text-align:start;overflow-wrap:break-word}');
 /* 4 text-box */
 h+=fdPanel('trim','Căn giữa quang học (cắt leading)','Chữ có khoảng leading trên dưới nên nút, badge, nhãn cạnh icon trông lệch xuống dù padding đều. text-box: trim-both cap alphabetic cắt leading tới đỉnh chữ hoa và baseline, để padding đúng bằng khoảng nhìn thấy. Đây là nâng cấp dần: trình duyệt chưa hỗ trợ vẫn hiển thị bình thường.',
  '<div class="f3"><div class="tb"><div><span class="lbl2 no">Mặc định</span><span class="chip"><i></i><span>Đang chạy · 98,2%</span></span></div><div class="trim"><span class="lbl2 ok">text-box trim</span><span class="chip"><i></i><span>Đang chạy · 98,2%</span></span></div></div><p style="font-size:.75rem;color:#6b5c57;margin:10px 0 0">Nếu hai nhãn trông giống nhau, trình duyệt này chưa hỗ trợ text-box (hiện có ở Chrome và Safari mới).</p></div>',
  ['Dùng cho nút, badge, tab, nhãn cạnh icon, tiêu đề cần thẳng mép trên với ảnh','Đặt trên chính phần tử chứa chữ (text-box không kế thừa)','Luôn khai báo cả hai mép: cap alphabetic'],
  ['Áp cho chữ thân nhiều dòng','Áp cho mọi phần tử bằng *','Dùng padding lệch (top nhỏ hơn bottom) để "chữa" thay vì cắt leading'],
  '.btn>span,.badge,.tab>span{text-box:trim-both cap alphabetic}\n.with-icon{display:inline-flex;align-items:center;gap:.5rem}\n.title-flush{text-box:trim-start cap alphabetic}');
 /* 5 primitive */
 h+=fdPanel('layoutp','Primitive bố cục','Hầu hết bố cục là vài khuôn lặp lại. Chọn từ trên xuống, dừng ở khuôn đầu tiên hợp: một hàng/cột → flex; hai chiều → grid; số mục không biết trước → repeat(auto-fit, minmax()); con phải thẳng cột với lưới cha → subgrid; theo bề rộng thành phần → container query. Khoảng cách luôn bằng gap, không dùng margin con.',
  '<div class="f3"><div class="lp">'+[['stack','Stack','dọc, gap đều'],['cluster','Cluster','chip, tag tự xuống dòng'],['side','Sidebar','cột hẹp + cột giãn'],['sw2','Switcher','hàng ↔ cột theo bề rộng'],['cen','Center','khối giữa, max 65ch'],['cov','Cover','tiêu đề giữa, đầu/cuối dính mép'],['gr','Grid','auto-fit minmax'],['reel','Reel','cuộn ngang, snap'],['frm','Frame','giữ tỉ lệ khung']].map(([c,n,d])=>'<figure><div class="box '+c+'">'+'<i></i>'.repeat(c==='cluster'?7:c==='gr'?6:c==='reel'?4:c==='stack'?4:c==='cov'?3:c==='side'||c==='sw2'?2+(c==='sw2'):1)+'</div><figcaption>'+n+'<span>'+d+'</span></figcaption></figure>').join('')+'</div></div>',
  ['Stack: display:flex; flex-direction:column; gap','Cluster: flex-wrap:wrap; gap; flex-wrap:balance nếu trình duyệt có','Grid thẻ: repeat(auto-fit, minmax(min(100%, 16rem), 1fr))','Sidebar: flex-wrap:wrap; cột phụ flex-basis cố định, cột chính flex-grow 999, min-inline-size 50%','Thuộc tính logic: inline-size, margin-inline, padding-block'],
  ['Margin trên từng con để tạo khoảng (vỡ khi đổi thứ tự)','Media query cho mọi thành phần thay vì container query','order hoặc row-reverse trên nội dung bấm được (lệch thứ tự Tab)','overflow:hidden để giấu lỗi tràn','100vw cho phần tử toàn chiều ngang (gây cuộn ngang)'],
  '.stack{display:flex;flex-direction:column;gap:var(--space,1rem)}\n.cluster{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}\n.sidebar{display:flex;flex-wrap:wrap;gap:1rem}\n.sidebar>:first-child{flex-basis:16rem;flex-grow:1}\n.sidebar>:last-child{flex-basis:0;flex-grow:999;min-inline-size:50%}\n.switcher{display:flex;flex-wrap:wrap;gap:1rem}\n.switcher>*{flex-grow:1;flex-basis:calc((40rem - 100%) * 999)}\n.center{box-sizing:content-box;max-inline-size:65ch;margin-inline:auto;padding-inline:1rem}\n.cover{display:flex;flex-direction:column;min-block-size:100dvb;padding:1rem}.cover>.main{margin-block:auto}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:1rem}\n.reel{display:flex;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}.reel>*{flex:0 0 min(80%,20rem);scroll-snap-align:start}\n.frame{aspect-ratio:16/9;overflow:clip}.frame>img{inline-size:100%;block-size:100%;object-fit:cover}\n.cq{container-type:inline-size}');
 /* 6 bố cục trang */
 h+=fdPanel('compose','Bố cục màn hình & canonical layout','Màn hình ứng dụng thường thuộc một trong ba khuôn chuẩn (Material/Android): danh sách–chi tiết, nội dung + ngăn phụ, và feed. Chọn khuôn theo nhiệm vụ, đổi số cột theo bề rộng cửa sổ (compact < 600, medium 600–839, expanded ≥ 840 dp). Nhóm bằng khoảng cách: khoảng trong nhóm nhỏ hơn rõ rệt khoảng giữa các nhóm.',
  '<div class="f3"><div class="cl"><figure><div class="scr ld"><i></i><i class="a"></i></div><figcaption>Danh sách – chi tiết<br><span style="font-weight:400;color:#6b5c57">hộp thư, lệnh SX, hồ sơ máy</span></figcaption></figure><figure><div class="scr sp"><i class="a"></i><i></i></div><figcaption>Nội dung + ngăn phụ<br><span style="font-weight:400;color:#6b5c57">bản vẽ + thuộc tính, video + ghi chú</span></figcaption></figure><figure><div class="scr fe"><i></i><i></i><i></i><i></i><i class="a"></i><i></i></div><figcaption>Feed<br><span style="font-weight:400;color:#6b5c57">tin, thẻ sản phẩm, ảnh</span></figcaption></figure></div></div>',
  ['Compact: 1 cột, chi tiết mở thành màn mới; medium: 2 ngăn nếu đủ 600dp; expanded: luôn 2 ngăn','Mỗi màn có một điểm nhìn chính (tiêu đề, số lớn, ảnh) và một hành động chính','Ít đường căn: mọi khối bám vài mép trái chung','Khoảng giữa nhóm ≥ 2× khoảng trong nhóm','Đặt nội dung quan trọng theo hướng đọc: trên-trái trước'],
  ['Kéo giãn một cột chữ toàn màn hình rộng','Mọi khối cùng khoảng cách: mắt không thấy nhóm','Mỗi khối một mép căn riêng','Chi tiết mở thành modal trên màn hình rộng thay vì ngăn bên'],
  '.list-detail{display:grid;gap:1rem;grid-template-columns:1fr}\n@container (inline-size >= 600px){.list-detail{grid-template-columns:minmax(16rem,1fr) 2fr}}\n.supporting{display:grid;gap:1rem;grid-template-columns:1fr}\n@container (inline-size >= 840px){.supporting{grid-template-columns:2fr minmax(16rem,1fr)}}\n.feed{display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,15rem),1fr))}\n:root{--gap-in:.5rem;--gap-between:1.5rem}');
 /* 7 component */
 h+=fdPanel('compimpl','Triển khai component: trạng thái & token','Mỗi component bấm được cần đủ trạng thái: mặc định, hover, focus-visible, active, disabled, loading, lỗi. Kích thước bằng min-block-size và padding, không đặt height cố định. Vùng bấm tối thiểu 24×24 px (WCAG 2.5.8), 44 px cho cảm ứng. Màu đi qua 3 lớp token: gốc → ngữ nghĩa → component.',
  '<div class="f3"><div class="st">'+[['Mặc định',''],['Hover','hv'],['Focus (bàn phím)','fc'],['Đang bấm','ac'],['Vô hiệu','ds'],['Đang tải','ld2'],['Lỗi','er']].map(([n,c])=>'<div><small>'+n+'</small><button tabindex="-1" class="'+c+'"'+(c==='ds'?' aria-disabled="true"':'')+'>Lưu lệnh</button></div>').join('')+'</div><div class="tok"><div><b>Gốc</b>--red-600: #C81E16</div><div><b>Ngữ nghĩa</b>--color-danger: var(--red-600)</div><div><b>Component</b>--btn-bg-error: var(--color-danger)</div></div></div>',
  ['Dùng phần tử gốc (&lt;button&gt;, &lt;a href&gt;, &lt;dialog&gt;) trước ARIA','Focus bằng :focus-visible, outline ≥ 3:1 so với nền, outline-offset','Loading: giữ nguyên bề rộng nút, khoá bấm, báo bằng aria-busy hoặc &lt;progress&gt;','Disabled cần giữ focus → aria-disabled + chặn click trong JS','Component đọc token ngữ nghĩa, không đọc mã màu trực tiếp'],
  ['height cố định cho nút/tab/badge (chữ to hơn là tràn)','outline:none mà không thay bằng gì','Chỉ đổi màu để báo lỗi, không có chữ/biểu tượng','Thêm tabindex="0" vào &lt;button&gt;','touch-action:none cho thẻ vuốt (dùng pan-y)'],
  ':root{--red-600:#C81E16;--ink-900:#1a1210}\n:root{--color-action:var(--ink-900);--color-danger:var(--red-600);--focus-ring:3px solid var(--ink-900)}\n.btn{--btn-bg:var(--color-action);min-block-size:2.75rem;padding-inline:1rem;border-radius:.5rem;background:var(--btn-bg);color:#fff;font:600 1rem/1.2 inherit}\n.btn:hover{--btn-bg:color-mix(in oklab,var(--color-action),white 15%)}\n.btn:focus-visible{outline:var(--focus-ring);outline-offset:3px}\n.btn:active{scale:.97}\n.btn[aria-disabled=true]{opacity:.55;cursor:not-allowed}\n.btn[aria-busy=true]{color:transparent;pointer-events:none}\n.btn.error{--btn-bg:var(--color-danger)}\n@media (pointer:coarse){.btn{min-block-size:3rem}}\n@media (forced-colors:active){.btn{border:1px solid ButtonText}}');
 /* 8 hệ màu */
 h+=fdPanel('colorsys','Hệ màu: thang sáng tối & vai trò','Sinh thang tint/shade từ màu thương hiệu bằng color-mix(in oklab, …, white/black), không chỉnh riêng kênh L của oklch (trình duyệt chưa gamut-map). Mỗi màu có vai trò (nền, chữ, hành động, viền, trạng thái). Chữ đạt 4.5:1, chữ lớn và viền/biểu tượng đạt 3:1. Hỗ trợ prefers-color-scheme + color-scheme và forced-colors.',
  '<div class="f3"><div class="cs" id="f3cs"></div><div class="roles" id="f3roles"></div><p style="font-size:.75rem;color:#6b5c57;margin:8px 0 0">Thang lấy từ màu nhấn của bảng màu đang chọn; đổi bảng màu ở đầu trang để xem lại.</p></div>',
  ['--brand-50 … --brand-900 sinh bằng color-mix in oklab với white/black theo %','Đặt tên theo vai trò: --surface, --on-surface, --action, --border, --danger','Trạng thái luôn kèm chữ hoặc biểu tượng, không chỉ màu','@media (prefers-contrast:more) chỉ để đậm thêm màu đã đạt','@media (forced-colors:active): viền bằng CanvasText/ButtonText'],
  ['color-mix in oklch khi trộn với trắng/xám (ra ám hồng do hue 0°)','Đặt tên màu theo giá trị (--red2) trong component','Chữ xám nhạt trên nền trắng dưới 4.5:1','Viền/trạng thái chỉ bằng box-shadow hoặc gradient (mất khi forced-colors)'],
  ':root{color-scheme:light dark;--brand:#C81E16}\n:root{--brand-50:color-mix(in oklab,var(--brand),white 92%);--brand-100:color-mix(in oklab,var(--brand),white 80%);--brand-300:color-mix(in oklab,var(--brand),white 45%);--brand-500:var(--brand);--brand-700:color-mix(in oklab,var(--brand),black 30%);--brand-900:color-mix(in oklab,var(--brand),black 60%)}\n:root{--surface:#fff;--on-surface:#1a1210;--action:var(--brand-500);--on-action:#fff;--border:color-mix(in oklab,var(--on-surface),transparent 80%)}\n@media (prefers-color-scheme:dark){:root{--surface:#161110;--on-surface:#f3ece7;--action:var(--brand-300);--on-action:#161110}}\n@media (forced-colors:active){:root{--border:CanvasText;--action:ButtonText}}');
 /* 9 bo góc lồng */
 h+=fdPanel('radius2','Bo góc lồng nhau & thang bo góc','Góc trong = góc ngoài − khoảng đệm, nếu không hai đường cong không song song và trông "phồng". Dùng một thang bo góc nhỏ (4 · 8 · 12 · 16 · 24 · tròn), phần tử càng lớn góc càng lớn. Bo tròn hoàn toàn chỉ cho chip, nút nhỏ, avatar.',
  '<div class="f3"><div class="rng"><label>Góc ngoài <input type="range" min="8" max="36" value="22" data-f3r="r"></label><label>Đệm <input type="range" min="4" max="24" value="10" data-f3r="p"></label></div><div class="rd" id="f3rd" style="--r:22px;--p:10px"><div class="good"><small style="color:#1f5d36">Góc trong = ngoài − đệm</small><div class="o"><div class="i"></div></div></div><div class="bad"><small style="color:#8a2a20">Cùng một góc</small><div class="o"><div class="i"></div></div></div></div><div class="sc">'+[4,8,12,16,24,999].map(r=>'<span style="border-radius:'+r+'px">'+(r===999?'tròn':r)+'</span>').join('')+'</div></div>',
  ['--radius-inner: calc(var(--radius-outer) - var(--pad)), tối thiểu 2–4px','Thẻ 12–16px, nút/ô nhập 8px, chip/badge tròn, modal 16–24px','Ảnh trong thẻ có đệm: bo theo công thức; ảnh tràn mép: bo bằng thẻ và overflow:clip'],
  ['Mọi thứ cùng bo 24px bất kể kích thước','Góc trong lớn hơn hoặc bằng góc ngoài','Trộn góc vuông và tròn không có lý do trong cùng màn'],
  ':root{--r-xs:.25rem;--r-sm:.5rem;--r-md:.75rem;--r-lg:1rem;--r-xl:1.5rem;--r-full:999px}\n.card{--pad:.75rem;--r-outer:var(--r-lg);border-radius:var(--r-outer);padding:var(--pad)}\n.card>.inner{border-radius:max(var(--r-xs),calc(var(--r-outer) - var(--pad)))}');
 el.insertAdjacentHTML('beforeend',h);
 FDTOK.table=FD.find(x=>x.id==='table').tokens;['num','textalign','trim','layoutp','compose','compimpl','colorsys','radius2'].forEach(k=>FDTOK[k]=FD.find(x=>x.id===k).tokens);
 /* tương tác */
 const nb=document.getElementById('f3num');
 el.addEventListener('click',ev=>{const b=ev.target.closest('[data-f3num]');if(!b)return;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));nb.className='numcol '+b.dataset.f3num});
 const tick=nb.querySelector('[data-f3tick]');let sec=7*3600+11*60+11;
 const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(!RM){const io=new IntersectionObserver(es=>{nb._on=es[0].isIntersecting});io.observe(nb);setInterval(()=>{if(!nb._on||document.hidden)return;sec++;const p=n=>String(n).padStart(2,'0');tick.textContent=p(sec/3600|0)+':'+p(sec/60%60|0)+':'+p(sec%60)},1000)}
 const rd=document.getElementById('f3rd');el.addEventListener('input',ev=>{const r=ev.target.closest('[data-f3r]');if(r)rd.style.setProperty('--'+r.dataset.f3r,r.value+'px')});
 fd3Colors()}
function fd3Colors(){const cs=document.getElementById('f3cs'),ro=document.getElementById('f3roles');if(!cs)return;
 const steps=[['50','white 92%'],['100','white 80%'],['200','white 62%'],['300','white 45%'],['400','white 22%'],['500',''],['600','black 15%'],['700','black 30%'],['900','black 60%']];
 cs.innerHTML=steps.map(([n,m])=>'<i style="background:'+(m?'color-mix(in oklab,var(--acc),'+m+')':'var(--acc)')+';color:'+(+n>=500?'#fff':'#1a1210')+'">'+n+'</i>').join('');
 ro.innerHTML=[['Nền','surface','#fff','#1a1210'],['Hành động','action','color-mix(in oklab,var(--acc),black 30%)','#fff'],['Nhấn nhẹ','tint','color-mix(in oklab,var(--acc),white 80%)','#1a1210'],['Viền','border','#fff','#1a1210']].map(([n,k,bg,fg])=>'<div style="background:'+bg+';color:'+fg+';border:1.5px solid '+(k==='border'?'color-mix(in oklab,var(--acc),black 30%)':'transparent')+'">'+n+'<small>--'+k+'</small></div>').join('')}
