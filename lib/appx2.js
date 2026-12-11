/* Application UI · bố cục, mẫu có script, bộ icon. Tự viết hết, không dùng thư viện hay mã của bộ nào khác.
   Mỗi mục giống APPX: n, d, css, html (có data-js), js(root), thêm g = 'layout' | 'script' | 'icon'. appx.js gộp APPX2 vào APPX.
   Mục bố cục có thanh kéo bề rộng khung: khung là container (container-type:inline-size), nên bố cục đổi theo bề rộng khung chứ không theo màn hình. */
const LYC=`.ly-w{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;font-size:13px;color:#7a6a64}.ly-w label{display:flex;gap:8px;align-items:center}.ly-w input[type=range]{width:min(260px,52vw);accent-color:var(--dark)}.ly-w output{font-variant-numeric:tabular-nums;color:var(--dark);font-weight:600}.ly-w select{font:inherit;border:1.5px solid #e2d8d2;border-radius:8px;padding:4px 6px;background:#fff;color:var(--dark)}.ly-fr{container-type:inline-size;width:100%;max-width:100%;margin:14px auto 0;outline:1.5px dashed #d8ccc5;outline-offset:6px;border-radius:12px}@media (prefers-reduced-motion:no-preference){.ly-fr{transition:width .18s ease-out}}`;
/* icon dựng sẵn từ bộ icon riêng (lib/icons.js) để html tĩnh mang theo khi Copy */
const dmiS=(n,s,o)=>typeof DMI!=='undefined'?DMI.svg(n,Object.assign({size:s||18,title:false},o||{})):'';
const dmiT=L=>L.map(n=>'<template data-ic="'+n+'">'+dmiS(n,18)+'</template>').join('');
/* cây thư mục mẫu cho Tree view, dựng html lúc nạp */
const TVW_DATA=['Cửa hàng Minh An',[['Bán hàng',[['Đơn hôm nay'],['Đơn chờ giao'],['Trả hàng']]],['Kho',[['Nhập kho'],['Kiểm kê'],['Hàng sắp hết']]],['Khách hàng',[['Khách thân thiết'],['Công nợ']]],['Báo cáo',[['Doanh thu tháng 11.xlsx'],['Lãi lỗ quý 4.pdf'],['Thuế',[['Tờ khai quý 4'],['Hoá đơn đầu vào']]]]],['Cài đặt']]];
function tvwHtml(node,lvl,pos,size){const [name,kids]=node,folder=!!kids,open=lvl<2;
  return '<li role="treeitem" tabindex="'+(lvl===1?0:-1)+'" aria-level="'+lvl+'" aria-setsize="'+size+'" aria-posinset="'+pos+'"'+(folder?' aria-expanded="'+open+'"':'')+'><span class="tvw-r" style="--l:'+lvl+'"><span class="tvw-c">'+(folder?dmiS('chevron-right',14):'')+'</span>'+dmiS(folder?'folder':'file',16)+'<span class="tvw-n">'+name+'</span></span>'+(folder?'<ul role="group">'+kids.map((k,i)=>tvwHtml(k,lvl+1,i+1,kids.length)).join('')+'</ul>':'')+'</li>'}

const APPX2=[
/* ───────────── Bố cục ───────────── */
{g:'layout',full:1,n:'Bento · theo bề rộng khung',d:'Lưới ô to nhỏ đổi theo bề rộng khung chứa (container query): 1 cột, 2 cột rồi 4 cột với ô chính chiếm 2×2. Kéo thanh để xem. Thứ tự đọc và Tab giữ nguyên ở mọi cỡ.',
 css:LYC+`.lyb{display:grid;gap:10px;grid-template-columns:1fr;grid-template-areas:"a" "b" "c" "d" "e"}.lyb>*{background:#f6f0ec;border-radius:12px;padding:14px;min-height:92px;display:flex;flex-direction:column;justify-content:space-between;gap:8px}.lyb small{color:#7a6a64;font-size:13px}.lyb b{font-size:24px;line-height:1.1;font-variant-numeric:tabular-nums}.lyb .a{grid-area:a;background:var(--dark);color:#fff}.lyb .a small{color:#d9cbc4}.lyb .a b{font-size:30px}.lyb .b{grid-area:b}.lyb .c{grid-area:c}.lyb .d{grid-area:d}.lyb .e{grid-area:e}.lyb svg{width:100%;height:56px;display:block}.lyb .bar{height:8px;border-radius:9px;background:#e7ddd7;overflow:hidden}.lyb .bar i{display:block;height:100%;background:var(--dark);border-radius:inherit}.lyb .up{color:#2f8a4f;font-weight:600}.lyb .a .up{color:#8fe0a8}.lyb ul{margin:0;padding:0;list-style:none;font-size:14px;display:grid;gap:4px}.lyb li{display:flex;justify-content:space-between}
@container (min-width:420px){.lyb{grid-template-columns:1fr 1fr;grid-template-areas:"a a" "b c" "d e"}}
@container (min-width:660px){.lyb{grid-template-columns:repeat(4,1fr);grid-template-areas:"a a b c" "a a d d" "e e d d"}.lyb .a{min-height:200px}}`,
 html:`<div class="px-s" data-js="px_lybento"><div class="ly-w"><label>Bề rộng khung <input type="range" min="280" max="820" value="820" step="10"></label><output>820 px</output></div>
<div class="ly-fr"><div class="lyb">
<section class="a"><small>Doanh thu hôm nay</small><b>12.480.000 ₫</b><svg viewBox="0 0 200 56" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="#8fe0a8" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" points="0,46 25,40 50,43 75,30 100,33 125,22 150,26 175,12 200,8"/></svg><small><span class="up">+8%</span> so với thứ Năm tuần trước</small></section>
<section class="b"><small>Đơn mới</small><b>37</b><small><span class="up">+5</span> từ 9 giờ</small></section>
<section class="c"><small>Chờ giao</small><b>9</b><small>3 đơn quá 2 giờ</small></section>
<section class="d"><small>Sắp hết hàng</small><ul><li>Cà phê hạt 1kg<span>4 túi</span></li><li>Ly giấy 12oz<span>60 cái</span></li><li>Sữa đặc<span>7 lon</span></li><li>Ống hút giấy<span>1 hộp</span></li></ul></section>
<section class="e"><small>Khách quay lại</small><b>62%</b><div class="bar" role="img" aria-label="62 phần trăm"><i style="width:62%"></i></div></section>
</div></div></div>`,
 js(r){const w=r.querySelector('.ly-w input'),o=r.querySelector('.ly-w output'),fr=r.querySelector('.ly-fr');
  const set=()=>{fr.style.width=w.value+'px';const real=Math.round(fr.getBoundingClientRect().width)||+w.value,m=real>=660?'4 cột':real>=420?'2 cột':'1 cột';o.textContent=real+' px · '+m};
  w.addEventListener('input',set);set()}},

{g:'layout',full:1,n:'Masonry · giữ thứ tự Tab',d:'Thẻ cao thấp khác nhau xếp khít theo cột. Dùng grid hàng 4px và đo chiều cao từng thẻ; trình duyệt có masonry gốc (grid-lanes) thì để CSS tự làm. Thứ tự trong DOM giữ nguyên nên Tab và trình đọc màn hình đi đúng số thứ tự.',
 css:LYC+`.lym{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));grid-auto-rows:4px;column-gap:10px;align-items:start}.lym>article{margin-bottom:10px;background:#f6f0ec;border-radius:12px;padding:12px 12px 14px;font-size:14px;outline-offset:2px}.lym>article:focus-visible{outline:2px solid var(--dark)}.lym h4{margin:0 0 6px;font-size:15px;display:flex;gap:8px;align-items:baseline}.lym h4 span{font:600 11px/1 ui-monospace,monospace;background:#fff;border-radius:6px;padding:3px 5px;color:#7a6a64}.lym p{margin:0;color:#4a3d38}.lym .t{display:block;height:var(--h);border-radius:8px;margin:-2px 0 8px;background:linear-gradient(135deg,#e7ddd7,#d9c7bd)}
@supports (grid-template-rows:masonry){.lym{grid-template-rows:masonry;grid-auto-rows:auto;row-gap:10px}.lym>article{margin-bottom:0}}
@supports (display:grid-lanes){.lym{display:grid-lanes;grid-auto-rows:auto;row-gap:10px}.lym>article{margin-bottom:0}}`,
 html:`<div class="px-s" data-js="px_lymasonry"><div class="ly-w"><label>Bề rộng khung <input type="range" min="280" max="820" value="820" step="10"></label><output>820 px</output><button type="button" class="px-g lym-add">Thêm thẻ</button><span class="lym-mode"></span></div>
<div class="ly-fr"><div class="lym">
<article tabindex="0"><i class="t" style="--h:90px"></i><h4><span>1</span>Ca sáng</h4><p>Mở quầy 6:30, kiểm két, nhận sữa tươi.</p></article>
<article tabindex="0"><h4><span>2</span>Nhập hàng</h4><p>Cà phê hạt 20kg, ly giấy 2.000 cái. Kiểm số lượng trước khi ký phiếu, chụp ảnh thùng bị móp gửi nhà cung cấp.</p></article>
<article tabindex="0"><h4><span>3</span>Khuyến mãi</h4><p>Mua 2 tặng 1 bánh từ 14 giờ.</p></article>
<article tabindex="0"><i class="t" style="--h:130px"></i><h4><span>4</span>Menu mới</h4><p>Trà đào cam sả, giá 39.000 ₫.</p></article>
<article tabindex="0"><h4><span>5</span>Bảo trì</h4><p>Máy xay số 2 kêu to. Đã gọi thợ, hẹn thứ Bảy.</p></article>
<article tabindex="0"><i class="t" style="--h:60px"></i><h4><span>6</span>Đánh giá</h4><p>“Nhân viên dễ thương, đồ uống ra nhanh.” 5 sao.</p></article>
<article tabindex="0"><h4><span>7</span>Ca tối</h4><p>Đóng quầy 22:00, chốt két, đổ rác, tắt máy lạnh khu ngoài.</p></article>
</div></div></div>`,
 js(r){const w=r.querySelector('.ly-w input'),o=r.querySelector('.ly-w output'),fr=r.querySelector('.ly-fr'),g=r.querySelector('.lym'),md=r.querySelector('.lym-mode');
  const native=typeof CSS!=='undefined'&&CSS.supports&&(CSS.supports('grid-template-rows','masonry')||CSS.supports('display','grid-lanes'));md.className='px-m lym-mode';md.textContent=native?'Trình duyệt tự xếp (masonry gốc)':'Xếp bằng JS (đo chiều cao)';
  let raf=0;const lay=()=>{raf=0;if(native)return;const row=4,gap=10;[...g.children].forEach(a=>{a.style.setProperty('grid-row-end','auto');const h=a.getBoundingClientRect().height;a.style.setProperty('grid-row-end','span '+Math.max(1,Math.ceil((h+gap)/row)))})};
  const q=()=>{if(!raf)raf=requestAnimationFrame(lay)};
  if(typeof ResizeObserver!=='undefined'){const ro=new ResizeObserver(q);ro.observe(g);[...g.children].forEach(a=>ro.observe(a));r._ro=ro}
  const set=()=>{fr.style.width=w.value+'px';o.textContent=(Math.round(fr.getBoundingClientRect().width)||w.value)+' px';q()};w.addEventListener('input',set);
  const T=['Giao hàng','Lịch trực','Ghi chú','Kho lạnh','Thu chi'],P=['Gọi khách trước 15 phút.','Lan đổi ca với Quân ngày 14.','Hết túi giấy cỡ lớn, đặt thêm 500 cái và hỏi giá in logo lên túi.','Nhiệt độ 4°C, kiểm lúc 9 giờ và 15 giờ.','Chi 320.000 ₫ mua đá viên.'];let n=g.children.length;
  r.querySelector('.lym-add').addEventListener('click',()=>{n++;const a=document.createElement('article');a.tabIndex=0;a.innerHTML='<h4><span>'+n+'</span>'+T[n%5]+'</h4><p>'+P[n%5]+'</p>';g.appendChild(a);if(r._ro)r._ro.observe(a);q()});
  set();lay()}},

{g:'layout',full:1,n:'Breakout · cột chữ và ảnh tràn',d:'Bài viết một cột dễ đọc, nhưng ảnh có thể rộng hơn cột chữ một chút hoặc tràn hết mép. Chỉ dùng một grid với tên đường kẻ full, popout, content; không cần bọc thêm thẻ.',
 css:LYC+`.lyo{display:grid;grid-template-columns:[full-start] minmax(14px,1fr) [popout-start] minmax(0,48px) [content-start] min(54ch,100% - 28px) [content-end] minmax(0,48px) [popout-end] minmax(14px,1fr) [full-end];row-gap:12px;padding-block:16px;background:#fff;border-radius:12px;font-size:15px;line-height:1.6}.lyo>*{grid-column:content;margin:0}.lyo>.pop{grid-column:popout}.lyo>.full{grid-column:full}.lyo h4{font-size:20px;line-height:1.25}.lyo figure{margin:0}.lyo .img{aspect-ratio:16/7;border-radius:12px;background:linear-gradient(120deg,#3b2a24,#a1786a 55%,#e9c9a8)}.lyo figcaption{font-size:13px;color:#7a6a64;margin-top:6px}.lyo .full{background:var(--dark);color:#fff;padding:18px max(14px,calc((100% - 54ch)/2));font-size:17px;line-height:1.45}
.lyo.lines>*{outline:1.5px dashed #c9733f;outline-offset:2px;position:relative}.lyo.lines>*::before{content:attr(data-col);position:absolute;top:-9px;right:6px;font:600 10px/1 ui-monospace,monospace;background:#c9733f;color:#fff;padding:2px 4px;border-radius:4px}`,
 html:`<div class="px-s" data-js="px_lybreak"><div class="ly-w"><label>Bề rộng khung <input type="range" min="300" max="820" value="820" step="10"></label><output>820 px</output><label><input type="checkbox" class="lyo-l"> Hiện cột</label></div>
<div class="ly-fr"><article class="lyo">
<h4 data-col="content">Mở quán cà phê nhỏ: ba tháng đầu</h4>
<p data-col="content">Ba tháng đầu, việc khó nhất không phải pha chế mà là giữ nhịp: nhập hàng đúng lúc, chia ca hợp lý, và biết món nào thật sự bán được.</p>
<figure class="pop" data-col="popout"><div class="img" role="img" aria-label="Ảnh minh hoạ quầy pha chế"></div><figcaption>Quầy pha chế sau khi đổi bố cục, khách gọi món nhanh hơn.</figcaption></figure>
<p data-col="content">Chúng tôi ghi lại mỗi ngày ba con số: số đơn, giá trị đơn trung bình, và số món bị huỷ. Sau một tháng, menu rút từ 32 món xuống 18.</p>
<blockquote class="full" data-col="full">“Bớt món đi, quầy chạy nhanh hẳn, khách chờ chưa tới 4 phút.”</blockquote>
<p data-col="content">Bài học: đo ít nhưng đo đều, và quyết theo số chứ không theo cảm giác.</p>
</article></div></div>`,
 js(r){const w=r.querySelector('.ly-w input'),o=r.querySelector('.ly-w output'),fr=r.querySelector('.ly-fr'),a=r.querySelector('.lyo');
  const set=()=>{fr.style.width=w.value+'px';o.textContent=(Math.round(fr.getBoundingClientRect().width)||w.value)+' px'};w.addEventListener('input',set);
  r.querySelector('.lyo-l').addEventListener('change',e=>a.classList.toggle('lines',e.target.checked));set()}},

{g:'layout',full:1,n:'Sticky stack · thẻ chồng khi cuộn',d:'Các bước xếp chồng lên nhau khi cuộn: thẻ dính ở trên, thẻ sau đè lên và thẻ cũ thu nhỏ một chút. Hiệu ứng thu nhỏ tắt khi người dùng chọn giảm chuyển động; nội dung vẫn đọc được bằng bàn phím.',
 css:`.lys{height:320px;overflow:auto;border-radius:12px;background:#f6f0ec;padding:14px 14px 0;overscroll-behavior:contain;outline-offset:2px}.lys:focus-visible{outline:2px solid var(--dark)}.lys article{position:sticky;top:calc(4px + var(--i)*14px);min-height:210px;margin-bottom:28px;border-radius:16px;padding:18px 20px;color:#fff;transform-origin:50% 0;box-shadow:0 -8px 24px rgba(26,18,16,.16);display:flex;flex-direction:column;gap:8px}.lys article:nth-child(1){background:#1a1210}.lys article:nth-child(2){background:#5b3a2e}.lys article:nth-child(3){background:#8a5a3c}.lys article:nth-child(4){background:#b9774a}.lys small{opacity:.75;font-size:13px}.lys h4{margin:0;font-size:22px}.lys p{margin:0;opacity:.9;max-width:42ch}.lys .end{height:120px;display:grid;place-items:center;color:#7a6a64;font-size:13px}`,
 html:`<div class="px-s" data-js="px_lysticky"><p class="px-m" style="margin:0 0 10px">Cuộn trong khung bên dưới (hoặc bấm vào rồi dùng phím mũi tên).</p>
<div class="lys" tabindex="0" role="region" aria-label="Bốn bước mở bán online">
<article style="--i:0"><small>Bước 1 / 4</small><h4>Chụp ảnh và đăng món</h4><p>Ảnh nền sáng, một món một ảnh. Ghi giá và cỡ ly ngay dưới tên món.</p></article>
<article style="--i:1"><small>Bước 2 / 4</small><h4>Bật nhận đơn</h4><p>Đặt giờ mở bán và bán kính giao. Đơn mới báo bằng chuông ở quầy.</p></article>
<article style="--i:2"><small>Bước 3 / 4</small><h4>Chốt đơn và giao</h4><p>Xác nhận trong 3 phút, in phiếu, giao cho tài xế kèm mã đơn.</p></article>
<article style="--i:3"><small>Bước 4 / 4</small><h4>Đối soát cuối ngày</h4><p>So tiền app báo với tiền nhận được, ghi chênh lệch nếu có.</p></article>
<div class="end">Hết danh sách</div></div></div>`,
 js(r){const box=r.querySelector('.lys'),cards=[...box.querySelectorAll('article')],rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');let raf=0;
  const upd=()=>{raf=0;if(rm&&rm.matches){cards.forEach(c=>{c.style.transform='';c.style.filter=''});return}const bt=box.getBoundingClientRect().top;
   cards.forEach((c,i)=>{let cover=0;for(let k=i+1;k<cards.length;k++){const n=cards[k],stick=bt+parseFloat(getComputedStyle(n).top||0),h=c.offsetHeight||200;cover+=Math.max(0,Math.min(1,1-(n.getBoundingClientRect().top-stick)/h))}
    c.style.transform=cover?'scale('+(1-.045*cover).toFixed(4)+')':'';c.style.filter=cover?'brightness('+(1-.12*Math.min(cover,2)).toFixed(3)+')':''})};
  box.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});if(rm&&rm.addEventListener)rm.addEventListener('change',upd);upd()}},

{g:'layout',full:1,n:'Auto-grid · có trần số cột',d:'Lưới tự xuống dòng như auto-fill, nhưng không bao giờ quá N cột kể cả khi khung rất rộng. Một dòng CSS với min() và max(), chỉnh bằng hai biến --min và --cols.',
 css:LYC+`.lya{--min:140px;--cols:4;--gap:10px;display:grid;gap:var(--gap);grid-template-columns:repeat(auto-fill,minmax(max(var(--min),(100% - (var(--cols) - 1)*var(--gap))/var(--cols)),1fr))}.lya>div{background:#f6f0ec;border-radius:12px;min-height:74px;display:grid;place-items:center;font:600 15px/1 ui-monospace,monospace;color:#7a6a64}.lya-code{margin:10px 0 0;font:12px/1.5 ui-monospace,monospace;background:#f6f0ec;border-radius:10px;padding:10px 12px;white-space:pre-wrap;color:#4a3d38}`,
 html:`<div class="px-s" data-js="px_lyauto"><div class="ly-w"><label>Bề rộng khung <input type="range" class="lya-w" min="280" max="820" value="820" step="10"></label><label>Tối thiểu <input type="range" class="lya-m" min="90" max="260" value="140" step="10"></label><label>Trần cột <select class="lya-c"><option>2</option><option>3</option><option selected>4</option><option>5</option><option>6</option></select></label><output aria-live="polite">4 cột</output></div>
<div class="ly-fr"><div class="lya"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div><div>7</div><div>8</div></div></div>
<pre class="lya-code">grid-template-columns: repeat(auto-fill, minmax(max(var(--min), (100% - (var(--cols) - 1) * var(--gap)) / var(--cols)), 1fr));</pre></div>`,
 js(r){const W=r.querySelector('.lya-w'),M=r.querySelector('.lya-m'),Cc=r.querySelector('.lya-c'),o=r.querySelector('.ly-w output'),fr=r.querySelector('.ly-fr'),g=r.querySelector('.lya');
  const set=()=>{fr.style.width=W.value+'px';g.style.setProperty('--min',M.value+'px');g.style.setProperty('--cols',Cc.value);
   const real=fr.getBoundingClientRect().width||+W.value,gap=10,cols=Math.max(1,Math.min(+Cc.value,Math.floor((real+gap)/(+M.value+gap))));o.textContent=cols+' cột · tối thiểu '+M.value+' px · khung '+Math.round(real)+' px'};
  [W,M].forEach(x=>x.addEventListener('input',set));Cc.addEventListener('change',set);set()}},

/* ───────────── Mẫu có script ───────────── */
{g:'script',n:'Command palette đầy đủ · tìm mờ, Ctrl/⌘ K',d:'Bản đầy đủ của bảng lệnh (mẫu Command palette ở phần dashboard chỉ lọc chữ). Tìm mờ: gõ “tdh” ra “Tạo đơn hàng”, không cần dấu. Có nhóm, lệnh gần đây, phím ↑ ↓ Enter Esc, trả focus về nút khi đóng. Đúng mẫu combobox + listbox cho trình đọc màn hình.',
 css:`.cpl{position:relative;min-height:330px;width:min(460px,100%)}.cpl kbd{font:600 11px/1 ui-monospace,monospace;border:1px solid #e2d8d2;border-bottom-width:2px;border-radius:5px;padding:2px 5px;background:#fff;color:#7a6a64}.cpl-open{display:flex;align-items:center;gap:8px;width:100%;justify-content:flex-start;color:#7a6a64}.cpl-open kbd{margin-left:auto}.cpl-open svg,.cpl-f svg{flex:none}.cpl-st{min-height:20px;margin:10px 0 0}.cpl-dlg{position:absolute;inset:0;background:rgba(26,18,16,.32);border-radius:14px;display:flex;align-items:flex-start;justify-content:center;padding:14px}.cpl-dlg[hidden]{display:none}.cpl-box{width:100%;background:#fff;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.28);overflow:hidden;display:flex;flex-direction:column;max-height:100%}.cpl-f{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1.5px solid #efe7e2;color:#7a6a64}.cpl-f input{flex:1;border:0;outline:0;font:inherit;min-height:32px;color:var(--dark);background:none;min-width:0}.cpl-l{overflow:auto;padding:6px;max-height:228px;overscroll-behavior:contain}.cpl-g{font-size:12px;font-weight:600;color:#7a6a64;padding:8px 8px 4px}.cpl-o{display:flex;align-items:center;gap:10px;padding:8px;border-radius:9px;cursor:pointer;color:var(--dark)}.cpl-o svg{flex:none;color:#7a6a64}.cpl-o[aria-selected=true]{background:#f1e9e4}.cpl-o[aria-selected=true] svg{color:var(--dark)}.cpl-o .t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cpl-o mark{background:none;color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:2px}.cpl-o small{color:#9a8a84;font-size:12px}.cpl-e{padding:22px 10px;text-align:center;color:#7a6a64}.cpl-ft{display:flex;gap:14px;padding:8px 12px;border-top:1.5px solid #efe7e2;font-size:12px;flex-wrap:wrap}
@media (prefers-reduced-motion:no-preference){.cpl-box{animation:cplIn .16s ease-out}@keyframes cplIn{from{transform:translateY(-6px) scale(.98);opacity:0}}}`,
 html:`<div class="px-s cpl" data-js="px_cpalette"><p class="px-m" style="margin:0 0 10px">Bấm nút, hoặc nhấn <kbd>Ctrl</kbd> <kbd>K</kbd> (<kbd>⌘</kbd> <kbd>K</kbd> trên Mac) khi chuột đang ở trong khung này.</p>
<button type="button" class="px-g cpl-open" aria-haspopup="dialog">${dmiS('search',18)}Tìm lệnh hoặc trang…<kbd>Ctrl K</kbd></button><p class="cpl-st px-m" role="status"></p>
<div class="cpl-dlg" role="dialog" aria-modal="true" aria-label="Bảng lệnh" hidden><div class="cpl-box">
<div class="cpl-f">${dmiS('search',18)}<input role="combobox" aria-expanded="true" aria-controls="cpl-list" aria-autocomplete="list" aria-label="Tìm lệnh" placeholder="Gõ lệnh, ví dụ: tạo đơn" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
<div class="cpl-l" id="cpl-list" role="listbox" aria-label="Lệnh"></div>
<div class="cpl-ft px-m"><span><kbd>↑</kbd> <kbd>↓</kbd> chọn</span><span><kbd>Enter</kbd> chạy</span><span><kbd>Esc</kbd> đóng</span></div></div></div>
${dmiT(['home','receipt','box','users','plus','tag','download','user','moon','lock','settings','command','chat','clock'])}</div>`,
 js(r){const C=[['Điều hướng','Mở bảng điều khiển','home','G D','dashboard tong quan'],['Điều hướng','Đơn hàng hôm nay','receipt','G O','orders'],['Điều hướng','Kho hàng','box','G K','inventory ton kho'],['Điều hướng','Khách hàng','users','G C','customers'],
   ['Tạo mới','Tạo đơn hàng','plus','N','new order ban hang'],['Tạo mới','Thêm sản phẩm','tag','','product mon'],['Tạo mới','Lập phiếu nhập kho','download','','nhap hang'],['Tạo mới','Mời nhân viên','user','','invite staff'],
   ['Cài đặt','Đổi giao diện sáng / tối','moon','⇧ D','theme dark'],['Cài đặt','Phân quyền nhân viên','lock','','roles permission'],['Cài đặt','Máy in hoá đơn','settings','','printer'],['Trợ giúp','Phím tắt','command','?','shortcuts'],['Trợ giúp','Liên hệ hỗ trợ','chat','','help support']].map((c,i)=>({id:i,g:c[0],t:c[1],i:c[2],k:c[3],kw:c[4]}));
  const $=s=>r.querySelector(s),openB=$('.cpl-open'),dlg=$('.cpl-dlg'),inp=$('.cpl-f input'),list=$('.cpl-l'),st=$('.cpl-st'),KEY='dml-cpl-recent';
  dlg.hidden=true;st.textContent='';list.innerHTML='';
  const ic=n=>{const t=r.querySelector('template[data-ic="'+n+'"]');return t?t.innerHTML:''};
  const nz=s=>[...s].map(c=>{if(c==='đ'||c==='Đ')return 'd';const n=c.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();return n[0]||c}).join('');
  const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
  /* tìm mờ: các ký tự của truy vấn phải xuất hiện theo thứ tự; cộng điểm khi liền nhau hoặc ở đầu từ */
  const fz=(q,t)=>{let ti=0,s=0,last=-2;const pos=[];for(const ch of q){const i=t.indexOf(ch,ti);if(i<0)return null;s+=1+(i===last+1?3:0)+(i===0||t[i-1]===' '||t[i-1]==='/'?2:0);pos.push(i);last=i;ti=i+1}return {s:s-pos[0]*.05-t.length*.01,pos}};
  let recent=[];try{recent=JSON.parse(localStorage.getItem(KEY)||'[]').filter(i=>C[i])}catch(e){}
  let rows=[],act=0,last=null;
  const hl=(t,pos)=>{if(!pos)return esc(t);const P=new Set(pos);return [...t].map((c,i)=>P.has(i)?'<mark>'+esc(c)+'</mark>':esc(c)).join('')};
  const opt=(c,pos,meta)=>'<div class="cpl-o" role="option" id="cpl-o'+c.id+'" data-id="'+c.id+'" aria-selected="false">'+ic(c.i)+'<span class="t">'+hl(c.t,pos)+'</span>'+(meta?'<small>'+esc(meta)+'</small>':'')+(c.k?'<kbd>'+esc(c.k)+'</kbd>':'')+'</div>';
  const grp=(name,inner,n)=>'<div role="group" aria-labelledby="cpl-g'+n+'"><div class="cpl-g" id="cpl-g'+n+'" role="presentation">'+name+'</div>'+inner+'</div>';
  const render=()=>{const raw=inp.value.trim(),q=nz(raw).replace(/\s+/g,'');let h='';rows=[];
   if(!q){let n=0;if(recent.length){h+=grp('Gần đây',recent.map(i=>{rows.push(C[i]);return opt(C[i],null,C[i].g)}).join(''),n++)}
    [...new Set(C.map(c=>c.g))].forEach(g=>{const L=C.filter(c=>c.g===g);L.forEach(c=>rows.push(c));h+=grp(g,L.map(c=>opt(c)).join(''),n++)})}
   else{const R=C.map(c=>{const m=fz(q,nz(c.t));if(m)return {c,m};const k=fz(q,nz(c.kw));return k?{c,m:{s:k.s-2,pos:null}}:null}).filter(Boolean).sort((a,b)=>b.m.s-a.m.s);
    R.forEach(x=>rows.push(x.c));h=R.length?grp('Kết quả',R.map(x=>opt(x.c,x.m.pos,x.c.g)).join(''),0):'<div class="cpl-e" role="presentation">Không thấy lệnh nào khớp “'+esc(raw)+'”</div>'}
   list.innerHTML=h;act=rows.length?0:-1;mark()};
  const mark=()=>{list.querySelectorAll('.cpl-o').forEach(o=>o.setAttribute('aria-selected','false'));const c=rows[act];if(!c){inp.removeAttribute('aria-activedescendant');return}
   const el=list.querySelector('#cpl-o'+c.id);el.setAttribute('aria-selected','true');inp.setAttribute('aria-activedescendant',el.id);if(el.scrollIntoView)el.scrollIntoView({block:'nearest'})};
  const open=()=>{if(!dlg.hidden)return;last=document.activeElement;dlg.hidden=false;inp.value='';render();inp.focus()};
  const close=()=>{if(dlg.hidden)return;dlg.hidden=true;(last&&last!==document.body&&last.focus&&r.contains(last)?last:openB).focus()};
  const run=c=>{recent=[c.id,...recent.filter(i=>i!==c.id)].slice(0,3);try{localStorage.setItem(KEY,JSON.stringify(recent))}catch(e){}close();st.textContent='Đã chạy: '+c.t;r.dispatchEvent(new CustomEvent('command',{bubbles:true,detail:{id:c.id,title:c.t}}))};
  inp.addEventListener('input',render);
  inp.addEventListener('keydown',e=>{const n=rows.length;if(e.key==='ArrowDown'){e.preventDefault();if(n){act=(act+1)%n;mark()}}else if(e.key==='ArrowUp'){e.preventDefault();if(n){act=(act-1+n)%n;mark()}}
   else if(e.key==='Enter'){e.preventDefault();if(rows[act])run(rows[act])}else if(e.key==='Escape'){e.preventDefault();if(inp.value){inp.value='';render()}else close()}else if(e.key==='Tab'){e.preventDefault()}});
  list.addEventListener('mousemove',e=>{const o=e.target.closest('.cpl-o');if(!o)return;const i=rows.findIndex(c=>c.id===+o.dataset.id);if(i!==act){act=i;mark()}});
  list.addEventListener('mousedown',e=>e.preventDefault());list.addEventListener('click',e=>{const o=e.target.closest('.cpl-o');if(o)run(C[+o.dataset.id])});
  dlg.addEventListener('mousedown',e=>{if(e.target===dlg)close()});openB.addEventListener('click',open);
  /* trong thư viện: phím tắt chỉ chạy khi chuột hoặc focus ở trong khung; dán ra trang riêng thì chạy toàn trang */
  const scoped=!!r.closest('.blk');document.addEventListener('keydown',e=>{if(!r.isConnected)return;if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.key==='k'||e.key==='K')){if(scoped&&!r.contains(document.activeElement)&&!r.matches(':hover'))return;e.preventDefault();dlg.hidden?open():close()}})}},

{g:'script',n:'Tree view · cây thư mục',d:'Cây mở đóng bằng bàn phím đúng chuẩn: ↑ ↓ đi, → mở hoặc vào con, ← đóng hoặc về cha, Home End, * mở cả nhóm, Enter chọn. Gõ chữ cái đầu để nhảy tới (không cần dấu). Chỉ một mục nhận Tab.',
 css:`.tvw{width:min(420px,100%)}.tvw ul{list-style:none;margin:0;padding:0}.tvw [role=tree]{border:1.5px solid #e2d8d2;border-radius:12px;padding:6px;max-height:300px;overflow:auto;background:#fff}.tvw li{outline:0}.tvw-r{display:flex;align-items:center;gap:6px;padding:6px 8px 6px calc(8px + (var(--l) - 1)*18px);border-radius:8px;cursor:pointer;user-select:none;color:var(--dark)}.tvw-r svg{flex:none;color:#7a6a64}.tvw-c{width:14px;height:14px;display:inline-grid;place-items:center;flex:none}.tvw-c svg{color:#9a8a84}.tvw-r:hover{background:#f6f0ec}.tvw li[aria-selected=true]>.tvw-r{background:#f1e9e4;font-weight:600}.tvw li:focus-visible>.tvw-r{outline:2px solid var(--dark);outline-offset:-2px}.tvw li[aria-expanded=false]>ul{display:none}.tvw li[aria-expanded=true]>.tvw-r .tvw-c svg{transform:rotate(90deg)}.tvw-p{margin:10px 0 0;min-height:20px}
@media (prefers-reduced-motion:no-preference){.tvw-c svg{transition:transform .15s ease-out}}`,
 html:`<div class="px-s tvw" data-js="px_tree"><ul role="tree" aria-label="Tài liệu cửa hàng">${tvwHtml(TVW_DATA,1,1,1)}</ul><p class="tvw-p px-m" aria-live="polite">Chọn một mục để mở.</p></div>`,
 js(r){const tree=r.querySelector('[role=tree]'),out=r.querySelector('.tvw-p');let buf='',bt=0;
  const nz=s=>[...s].map(c=>{if(c==='đ'||c==='Đ')return 'd';const n=c.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();return n[0]||c}).join('');
  const items=()=>[...tree.querySelectorAll('[role=treeitem]')].filter(li=>!li.parentElement.closest('[aria-expanded="false"]'));
  const name=li=>li.querySelector('.tvw-n').textContent,isF=li=>li.hasAttribute('aria-expanded'),parent=li=>li.parentElement.closest('[role=treeitem]');
  const focus=li=>{if(!li)return;tree.querySelectorAll('[role=treeitem]').forEach(x=>x.tabIndex=-1);li.tabIndex=0;li.focus()};
  const tog=(li,v)=>{if(isF(li))li.setAttribute('aria-expanded',String(v==null?li.getAttribute('aria-expanded')!=='true':v))};
  const pick=li=>{tree.querySelectorAll('[aria-selected]').forEach(x=>x.removeAttribute('aria-selected'));li.setAttribute('aria-selected','true');const path=[];for(let p=li;p;p=parent(p))path.unshift(name(p));out.textContent='Đang mở: '+path.join(' / ');r.dispatchEvent(new CustomEvent('select',{bubbles:true,detail:{path}}))};
  tree.addEventListener('click',e=>{const row=e.target.closest('.tvw-r');if(!row)return;const li=row.parentElement;focus(li);if(isF(li))tog(li);else pick(li)});
  tree.addEventListener('keydown',e=>{const li=e.target.closest('[role=treeitem]');if(!li)return;const L=items(),i=L.indexOf(li),k=e.key;let done=true;
   if(k==='ArrowDown')focus(L[i+1]);else if(k==='ArrowUp')focus(L[i-1]);else if(k==='Home')focus(L[0]);else if(k==='End')focus(L[L.length-1]);
   else if(k==='ArrowRight'){if(isF(li)){if(li.getAttribute('aria-expanded')==='true')focus(li.querySelector('[role=treeitem]'));else tog(li,true)}}
   else if(k==='ArrowLeft'){if(isF(li)&&li.getAttribute('aria-expanded')==='true')tog(li,false);else focus(parent(li))}
   else if(k==='Enter'||k===' '){if(isF(li)&&k===' ')tog(li);else pick(li)}
   else if(k==='*'){[...li.parentElement.children].forEach(s=>tog(s,true))}
   else if(k.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const now=Date.now();buf=(now-bt>600?'':buf)+nz(k);bt=now;
    const one=buf.split('').every(c=>c===buf[0]),q=one?buf[0]:buf,from=one?i+1:i,ord=L.slice(from).concat(L.slice(0,from)),hit=ord.find(x=>nz(name(x)).startsWith(q));if(hit)focus(hit)}
   else done=false;if(done)e.preventDefault()})}},

{g:'script',full:1,n:'Splitter · chia khung kéo được',d:'Thanh chia kéo bằng chuột, chạm hoặc bàn phím: mũi tên đổi 2% (Shift 10%), Home End tới giới hạn, Enter thu gọn và mở lại, nhấp đúp để về mặc định. Lồng được: dọc trong ngang. Có role separator và giá trị cho trình đọc màn hình.',
 css:`.spl-w{display:flex;height:320px;border:1.5px solid #e2d8d2;border-radius:12px;overflow:hidden;background:#fff;font-size:14px}.spl-a{flex:0 0 var(--p,28%);min-width:0;overflow:auto;background:#faf6f3}.spl-b{flex:1;display:flex;flex-direction:column;min-width:0}.spl-c{flex:0 0 var(--p,62%);min-height:0;overflow:auto}.spl-d{flex:1;min-height:0;overflow:auto;background:#1a1210;color:#e9dcd4;font:12.5px/1.6 ui-monospace,monospace}.spl-a,.spl-c,.spl-d{padding:12px 14px}.spl-x{padding:0!important;overflow:hidden!important}.spl-s{flex:none;position:relative;background:#efe7e2;touch-action:none;outline:0}.spl-s[aria-orientation=vertical]{width:6px;cursor:col-resize}.spl-s[aria-orientation=horizontal]{height:6px;cursor:row-resize}.spl-s::after{content:"";position:absolute;inset:-5px}.spl-s:hover,.spl-s.on{background:#d9c7bd}.spl-s:focus-visible{background:var(--dark)}.spl-s::before{content:"";position:absolute;left:50%;top:50%;width:2px;height:24px;transform:translate(-50%,-50%);border-radius:2px;background:#b9a59b}.spl-s[aria-orientation=horizontal]::before{width:24px;height:2px}.spl-a h5,.spl-c h5{margin:0 0 8px;font-size:12px;color:#7a6a64;font-weight:600;text-transform:uppercase;letter-spacing:.04em}.spl-a ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}.spl-a li{padding:5px 8px;border-radius:7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.spl-a li.on{background:#f1e9e4;font-weight:600}.spl-c pre{margin:0;font:13px/1.6 ui-monospace,monospace;white-space:pre-wrap;color:#3b2f2b}.spl-h{margin:10px 0 0}`,
 html:`<div class="px-s spl" data-js="px_splitter"><div class="spl-w">
<div class="spl-a" id="spl-side"><h5>Tệp</h5><ul><li>index.html</li><li class="on">lib/appx2.js</li><li>lib/icons.js</li><li>README.md</li><li>docs/AGENT.md</li></ul></div>
<div class="spl-s" role="separator" tabindex="0" aria-orientation="vertical" aria-controls="spl-side" aria-label="Bề rộng thanh tệp" aria-valuemin="12" aria-valuemax="55" aria-valuenow="28" data-def="28"></div>
<div class="spl-b"><div class="spl-c" id="spl-edit"><h5>lib/appx2.js</h5><pre>const APPX2 = [
  { g: 'layout', n: 'Bento', … },
  { g: 'script', n: 'Splitter', … },
];</pre></div>
<div class="spl-s" role="separator" tabindex="0" aria-orientation="horizontal" aria-controls="spl-edit" aria-label="Chiều cao khung soạn" aria-valuemin="20" aria-valuemax="85" aria-valuenow="62" data-def="62"></div>
<div class="spl-d">$ node test.js<br>✓ 10 mục mới, 0 lỗi</div></div>
</div><p class="spl-h px-m" aria-live="polite">Kéo hai thanh xám, hoặc bấm Tab tới thanh rồi dùng phím mũi tên.</p></div>`,
 js(r){const hint=r.querySelector('.spl-h');
  r.querySelectorAll('.spl-s').forEach(s=>{const pane=s.previousElementSibling,box=s.parentElement,X=s.getAttribute('aria-orientation')==='vertical',min=+s.getAttribute('aria-valuemin'),max=+s.getAttribute('aria-valuemax'),def=+s.dataset.def,lab=s.getAttribute('aria-label');
   let cur=def,keep=def,shut=false,drag=false;
   const show=()=>{s.setAttribute('aria-valuenow',shut?0:Math.round(cur));s.setAttribute('aria-valuetext',shut?'Đã thu gọn':Math.round(cur)+'%');pane.classList.toggle('spl-x',shut);pane.style.setProperty('--p',(shut?0:cur)+'%')};
   const set=v=>{cur=Math.max(min,Math.min(max,v));shut=false;show()};
   const fold=()=>{if(shut){shut=false;cur=keep}else{keep=cur;shut=true}show();hint.textContent=lab+(shut?': đã thu gọn, Enter để mở lại':': '+Math.round(cur)+'%')};
   s.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();drag=true;s.classList.add('on');s.focus();if(s.setPointerCapture)s.setPointerCapture(e.pointerId)});
   s.addEventListener('pointermove',e=>{if(!drag)return;const b=box.getBoundingClientRect(),v=X?(e.clientX-b.left)/b.width*100:(e.clientY-b.top)/b.height*100;if(isFinite(v))set(v)});
   const end=e=>{if(!drag)return;drag=false;s.classList.remove('on');if(s.releasePointerCapture&&e.pointerId!=null)try{s.releasePointerCapture(e.pointerId)}catch(_){};hint.textContent=lab+': '+Math.round(cur)+'%'};
   s.addEventListener('pointerup',end);s.addEventListener('pointercancel',end);
   s.addEventListener('dblclick',()=>{set(def);hint.textContent=lab+': về mặc định '+def+'%'});
   s.addEventListener('keydown',e=>{const st=e.shiftKey?10:2,k=e.key,base=shut?0:cur;let v=null;
    if(k===(X?'ArrowLeft':'ArrowUp'))v=base-st;else if(k===(X?'ArrowRight':'ArrowDown'))v=base+st;else if(k==='Home')v=min;else if(k==='End')v=max;
    else if(k==='Enter'){e.preventDefault();fold();return}else return;e.preventDefault();set(v);hint.textContent=lab+': '+Math.round(cur)+'%'});
   show()})}},

{g:'script',full:1,n:'Toast queue · hàng đợi thông báo',d:'Tối đa 3 thông báo cùng lúc, còn lại xếp hàng. Thông báo chồng gọn, rê chuột hoặc Tab vào thì xoè ra và dừng đếm giờ; chuyển tab cũng dừng. Vuốt ngang để bỏ, có Hoàn tác. Lỗi không tự tắt và được đọc ngay cho trình đọc màn hình.',
 css:`.tsq{position:relative;min-height:360px;overflow:hidden}.tsq-btns{display:flex;flex-wrap:wrap;gap:8px}.tsq-orders{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:6px;max-width:300px}.tsq-orders li{display:flex;justify-content:space-between;background:#f6f0ec;border-radius:10px;padding:9px 12px;font-size:14px}.tsq-orders li[hidden]{display:none}.tsq-reg{position:absolute;right:14px;bottom:14px;width:min(330px,calc(100% - 28px))}.tsq-ol{list-style:none;margin:0;padding:0;display:grid}.tsq-t{grid-area:1/1;align-self:end;display:flex;gap:10px;align-items:flex-start;background:var(--dark);color:#fff;border-radius:12px;padding:12px 12px 14px;box-shadow:0 10px 28px rgba(0,0,0,.25);position:relative;overflow:hidden;touch-action:pan-y;transform:translate(var(--dx,0px),calc(var(--i)*-12px)) scale(calc(1 - var(--i)*.05));z-index:calc(10 - var(--i));opacity:calc(1 - var(--i)*.15)}.tsq-reg.open .tsq-t{transform:translate(var(--dx,0px),calc(var(--off)*-1px));opacity:1}.tsq-t:focus-visible{outline:2px solid #fff;outline-offset:-4px}.tsq-t[data-k=err]{background:#7a1f1f}.tsq-t[data-k=ok] .ic{color:#8fe0a8}.tsq-t .ic{flex:none;margin-top:1px}.tsq-t .tx{flex:1;min-width:0;font-size:14px}.tsq-t b{display:block;font-size:14.5px}.tsq-t span.m{opacity:.8}.tsq-t button{background:none;border:0;color:inherit;cursor:pointer;font:inherit}.tsq-t .ac{font-weight:700;text-decoration:underline;text-underline-offset:3px;padding:2px 4px}.tsq-t .x{opacity:.7;padding:0 2px;line-height:0}.tsq-t .x:hover{opacity:1}.tsq-t .p{position:absolute;left:0;bottom:0;height:3px;width:100%;background:rgba(255,255,255,.55);transform-origin:0 50%}.tsq-t.out{opacity:0!important}.tsq-more{margin:8px 2px 0;text-align:right;font-size:12px;color:#7a6a64;min-height:16px}.tsq-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion:no-preference){.tsq-t{transition:transform .22s cubic-bezier(.2,.8,.2,1),opacity .22s}.tsq-t.drag{transition:none}.tsq-t.new{animation:tsqIn .25s cubic-bezier(.2,.8,.2,1)}@keyframes tsqIn{from{transform:translateY(24px);opacity:0}}}`,
 html:`<div class="px-s tsq" data-js="px_toastq"><div class="tsq-btns"><button type="button" class="px-b" data-t="ok">Lưu thay đổi</button><button type="button" class="px-g" data-t="del">Xoá đơn #1042</button><button type="button" class="px-g" data-t="err">Mất kết nối</button><button type="button" class="px-g" data-t="burst">Đẩy 5 thông báo</button></div>
<ul class="tsq-orders" aria-label="Đơn hàng"><li data-id="1042">Đơn #1042<span>350.000 ₫</span></li><li>Đơn #1043<span>120.000 ₫</span></li><li>Đơn #1044<span>87.000 ₫</span></li></ul>
<section class="tsq-reg" aria-label="Thông báo, Alt+T để tới"><ol class="tsq-ol"></ol><p class="tsq-more"></p></section>
<div class="tsq-sr" aria-live="polite"></div><div class="tsq-sr" role="alert"></div>
${dmiT(['check-circle','x-circle','info','close','trash'])}</div>`,
 js(r){const $=s=>r.querySelector(s),reg=$('.tsq-reg'),ol=$('.tsq-ol'),more=$('.tsq-more'),[polite,alert]=r.querySelectorAll('.tsq-sr'),MAX=3,DUR=5000;
  const ic=n=>{const t=r.querySelector('template[data-ic="'+n+'"]');return t?t.innerHTML:''};let vis=[],wait=[],seq=0,hover=false,raf=0,lastT=0;ol.innerHTML='';more.textContent='';reg.classList.remove('open');r.querySelectorAll('.tsq-orders [hidden]').forEach(x=>x.hidden=false);
  const say=(t,urgent)=>{const el=urgent?alert:polite;el.textContent='';setTimeout(()=>{el.textContent=t},30)};
  const layout=()=>{let off=0;vis.forEach((t,i)=>{t.el.style.setProperty('--i',i);t.el.style.setProperty('--off',off);off+=(t.el.offsetHeight||64)+8});
   const open=hover||reg.contains(document.activeElement);reg.classList.toggle('open',open&&vis.length>1);more.textContent=wait.length?'+'+wait.length+' đang chờ':''};
  const paused=()=>hover||reg.contains(document.activeElement)||document.hidden;
  const tick=now=>{const dt=lastT?now-lastT:0;lastT=now;if(!paused())vis.slice().forEach(t=>{if(t.sticky)return;t.left-=dt;if(t.bar)t.bar.style.transform='scaleX('+Math.max(0,t.left/t.dur)+')';if(t.left<=0)drop(t)});
   raf=vis.some(t=>!t.sticky)?requestAnimationFrame(tick):0;if(!raf)lastT=0};
  const go=()=>{if(!raf){lastT=0;raf=requestAnimationFrame(tick)}};
  const mount=t=>{const el=document.createElement('li');el.className='tsq-t new';el.dataset.k=t.k;el.tabIndex=0;
   el.innerHTML='<span class="ic">'+ic(t.k==='err'?'x-circle':t.k==='ok'?'check-circle':t.k==='del'?'trash':'info')+'</span><div class="tx"><b></b><span class="m"></span></div>'+(t.act?'<button type="button" class="ac"></button>':'')+'<button type="button" class="x" aria-label="Đóng thông báo">'+ic('close')+'</button>'+(t.sticky?'':'<i class="p"></i>');
   el.querySelector('b').textContent=t.title;el.querySelector('.m').textContent=t.msg||'';if(t.act)el.querySelector('.ac').textContent=t.act[0];
   t.el=el;t.bar=el.querySelector('.p');ol.prepend(el);vis.unshift(t);setTimeout(()=>el.classList.remove('new'),300);
   el.addEventListener('click',e=>{if(e.target.closest('.x'))drop(t,true);else if(e.target.closest('.ac')){t.act[1]();drop(t,true)}});
   el.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Delete'){e.preventDefault();drop(t,true)}});
   let x0=null,dx=0;el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;x0=e.clientX;dx=0;el.classList.add('drag');if(el.setPointerCapture)el.setPointerCapture(e.pointerId)});
   el.addEventListener('pointermove',e=>{if(x0==null)return;dx=e.clientX-x0;el.style.setProperty('--dx',dx+'px');el.style.opacity=String(Math.max(.2,1-Math.abs(dx)/220))});
   const up=()=>{if(x0==null)return;x0=null;el.classList.remove('drag');if(Math.abs(dx)>90){el.style.setProperty('--dx',(dx>0?400:-400)+'px');drop(t,true)}else{el.style.setProperty('--dx','0px');el.style.opacity=''}};
   el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
   say((t.k==='err'?'Lỗi: ':'')+t.title+(t.msg?'. '+t.msg:''),t.k==='err');layout();if(!t.sticky)go()};
  const drop=(t,byUser)=>{const i=vis.indexOf(t);if(i<0)return;vis.splice(i,1);const hadFocus=t.el.contains(document.activeElement);t.el.classList.add('out');setTimeout(()=>t.el.remove(),230);
   if(wait.length)mount(wait.shift());layout();if(hadFocus)(vis[0]?vis[0].el:r.querySelector('.tsq-btns button')).focus()};
  const push=o=>{const t=Object.assign({id:++seq,dur:DUR,left:DUR},o);if(vis.length>=MAX){wait.push(t);layout()}else mount(t)};
  const orders=r.querySelector('.tsq-orders'),row=orders.querySelector('[data-id="1042"]');
  r.querySelector('.tsq-btns').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;const k=b.dataset.t;
   if(k==='ok')push({k:'ok',title:'Đã lưu thay đổi',msg:'Giá mới áp dụng từ đơn tiếp theo.'});
   else if(k==='del'){if(row.hidden){push({k:'info',title:'Đơn #1042 đã xoá rồi'});return}row.hidden=true;push({k:'del',title:'Đã xoá đơn #1042',msg:'350.000 ₫',dur:8000,left:8000,act:['Hoàn tác',()=>{row.hidden=false;say('Đã khôi phục đơn #1042')}]})}
   else if(k==='err')push({k:'err',sticky:true,title:'Mất kết nối',msg:'Đơn mới vẫn lưu trên máy, sẽ gửi khi có mạng.',act:['Thử lại',()=>push({k:'ok',title:'Đã kết nối lại'})]});
   else for(let i=1;i<=5;i++)push({k:'info',title:'Đơn mới #'+(1050+i),msg:'Bàn '+(i+2)+' · '+(i*45)+'.000 ₫'})});
  reg.addEventListener('pointerenter',()=>{hover=true;layout()});reg.addEventListener('pointerleave',()=>{hover=false;layout()});
  reg.addEventListener('focusin',layout);reg.addEventListener('focusout',()=>setTimeout(layout,0));
  document.addEventListener('visibilitychange',()=>{lastT=0});
  const scoped=!!r.closest('.blk');document.addEventListener('keydown',e=>{if(!r.isConnected||!e.altKey||(e.key!=='t'&&e.key!=='T'&&e.code!=='KeyT'))return;if(scoped&&!r.contains(document.activeElement))return;if(vis[0]){e.preventDefault();vis[0].el.focus()}})}},

/* ───────────── Bộ icon ───────────── */
{g:'icon',full:1,n:'Bộ icon Dot Motion · 86 icon tự vẽ',d:'Bộ icon riêng của kho, vẽ tay trên lưới 24. Ba kiểu góc (vuông, bo nhẹ, bo tròn) và nét tự đổi theo cỡ: icon nhỏ nét dày hơn tương đối để vẫn rõ, icon lớn nét mảnh lại. Bấm một icon để copy SVG, hoặc copy cả bộ (một hàm, không thư viện).',
 css:`.dmi-bar{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:flex-end}.dmi-q{flex:1 1 220px;display:grid;gap:4px}.dmi fieldset{border:0;margin:0;padding:0;display:grid;gap:4px}.dmi legend{padding:0;margin-bottom:4px}.dmi-seg{display:flex;border:1.5px solid #e2d8d2;border-radius:10px;overflow:hidden;background:#fff}.dmi-seg label{position:relative}.dmi-seg input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}.dmi-seg span{display:block;padding:8px 11px;font-size:13px;font-weight:600;color:#7a6a64}.dmi-seg label+label span{border-left:1.5px solid #efe7e2}.dmi-seg input:checked+span{background:var(--dark);color:#fff}.dmi-seg input:focus-visible+span{outline:2px solid var(--dark);outline-offset:-4px;box-shadow:inset 0 0 0 4px #fff}.dmi-wt{display:grid;gap:4px;font-size:13px;color:#7a6a64}.dmi-wt input{accent-color:var(--dark);width:130px}.dmi-info{margin:12px 0 8px;min-height:20px}.dmi-g{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px;max-height:420px;overflow:auto;padding:2px}.dmi-g button{width:100%;display:grid;justify-items:center;gap:6px;padding:14px 6px 10px;border:1.5px solid transparent;border-radius:12px;background:#faf6f3;color:var(--dark);cursor:pointer;font:inherit}.dmi-g button:hover{border-color:#e2d8d2;background:#fff}.dmi-g button:focus-visible{outline:2px solid var(--dark);outline-offset:1px}.dmi-g .nm{font:500 11px/1.2 ui-monospace,monospace;color:#4a3d38;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dmi-g .vn{font-size:11px;color:#9a8a84;line-height:1.2}.dmi-g .ok{border-color:#2f8a4f;background:#eef8f1}.dmi-e{padding:24px;text-align:center;color:#7a6a64;grid-column:1/-1}`,
 html:`<div class="px-s dmi" data-js="px_icons"><div class="dmi-bar">
<label class="dmi-q"><span class="px-m">Tìm theo tên hoặc nghĩa</span><input class="px-in" type="search" placeholder="giỏ, cart, lịch, kho…" autocomplete="off"></label>
<fieldset><legend class="px-m">Cỡ</legend><div class="dmi-seg" data-k="size">${[16,20,24,32,48].map(v=>'<label><input type="radio" name="dmi-size" value="'+v+'"'+(v===24?' checked':'')+'><span>'+v+'</span></label>').join('')}</div></fieldset>
<fieldset><legend class="px-m">Góc</legend><div class="dmi-seg" data-k="corner">${[['sharp','Vuông'],['soft','Bo nhẹ'],['rounded','Bo tròn']].map(([v,t])=>'<label><input type="radio" name="dmi-corner" value="'+v+'"'+(v==='soft'?' checked':'')+'><span>'+t+'</span></label>').join('')}</div></fieldset>
<label class="dmi-wt">Độ dày nét <input type="range" min="0.75" max="1.5" step="0.05" value="1"></label>
<button type="button" class="px-b dmi-all">Copy bộ icon</button></div>
<p class="dmi-info px-m" aria-live="polite"></p><ul class="dmi-g" aria-label="Icon"></ul></div>`,
 js:null}
];
/* mục icon cần mang theo cả bộ khi Copy: ghép hàm dmIconKit vào hàm js của mục */
function dmiShowcase(r,K){const $=s=>r.querySelector(s),q=$('.dmi-q input'),wt=$('.dmi-wt input'),info=$('.dmi-info'),grid=$('.dmi-g');
  const nz=s=>[...s].map(c=>{if(c==='đ'||c==='Đ')return 'd';const n=c.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();return n[0]||c}).join('');
  const opt=()=>({size:+(r.querySelector('[name=dmi-size]:checked')||{value:24}).value,corner:(r.querySelector('[name=dmi-corner]:checked')||{value:'soft'}).value,weight:+wt.value});
  const px=o=>(K.stroke(o.size,o.weight)*o.size/24).toFixed(2).replace(/0$/,'').replace('.',',');
  const copy=(t,done)=>{const fb=()=>{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();done(ok)};
   try{navigator.clipboard.writeText(t).then(()=>done(true),fb)}catch(e){fb()}};
  let shown=[];
  const render=()=>{const o=opt(),k=nz(q.value.trim());shown=K.names.filter(n=>!k||nz(n+' '+K.label(n)).includes(k));
   grid.innerHTML=shown.length?shown.map(n=>'<li><button type="button" data-n="'+n+'" title="'+K.label(n)+' — bấm để copy SVG">'+K.svg(n,Object.assign({title:false},o))+'<span class="nm">'+n+'</span><span class="vn">'+K.label(n)+'</span></button></li>').join(''):'<li class="dmi-e">Không có icon nào khớp “'+q.value.replace(/[<&]/g,'')+'”.</li>';
   info.textContent=shown.length+' / '+K.names.length+' icon · cỡ '+o.size+' px · nét '+px(o)+' px'};
  grid.addEventListener('click',e=>{const b=e.target.closest('button[data-n]');if(!b)return;const n=b.dataset.n,o=opt();
   copy(K.svg(n,Object.assign({title:false},o)),ok=>{info.textContent=ok?'Đã copy SVG “'+n+'” (cỡ '+o.size+', '+o.corner+'). Icon đứng một mình thì thêm aria-label.':'Trình duyệt chặn copy, hãy thử lại.';if(ok){b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),900)}})});
  $('.dmi-all').addEventListener('click',()=>copy('/* Bộ icon Dot Motion Lab: '+K.names.length+' icon tự vẽ, không thư viện.\n   DMI.svg(tên, {size: 24, corner: "sharp" | "soft" | "rounded", weight: 1, title: "Nhãn" hoặc false})\n   DMI.names: danh sách tên · DMI.label(tên): nghĩa tiếng Việt */\n'+String(dmIconKit)+'\nconst DMI = dmIconKit();\n',ok=>{info.textContent=ok?'Đã copy cả bộ: dán vào file JS rồi gọi DMI.svg("cart").':'Trình duyệt chặn copy, hãy thử lại.'}));
  q.addEventListener('input',render);wt.addEventListener('input',render);r.querySelectorAll('.dmi-seg input').forEach(x=>x.addEventListener('change',render));render()}
APPX2[APPX2.length-1].js=(0,eval)('(function(r){'+String(dmIconKit)+'\n('+String(dmiShowcase)+')(r,dmIconKit())})');
