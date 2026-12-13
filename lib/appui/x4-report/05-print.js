/* 5 ── Báo cáo in A4 */
(window.APPX3=window.APPX3||[]).push({g:'print',full:1,n:'Báo cáo in A4 · lặp tiêu đề bảng, số trang, chỉ in đúng tài liệu',d:'Xem trước trên khổ giấy A4 thu nhỏ. Bấm "In hoặc lưu PDF" thì báo cáo được dựng trong một khung riêng nên máy in chỉ in tài liệu này, không in cả trang web. Khi in: lề 14mm, tiêu đề bảng lặp lại đầu mỗi trang, không cắt đôi một dòng, chân trang có "Trang x / y", nền màu được giữ. Chọn hướng giấy dọc hoặc ngang và bật tắt cột ghi chú trước khi in.',
 b:X4R,css:`.r4-pr-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.r4-pr-st{background:#ece6e2;border-radius:12px;padding:16px;overflow:auto;max-height:460px}
.r4-paper{background:#fff;margin:auto;box-shadow:0 2px 10px rgba(0,0,0,.12);padding:28px 30px;width:595px;font-size:11px;color:#1a1210;transform-origin:top center}.r4-paper.land{width:842px}
.r4-doc h1{font-size:16px;margin:0}.r4-doc .meta{display:flex;justify-content:space-between;border-bottom:2px solid #1a1210;padding-bottom:8px;margin-bottom:10px;gap:10px}.r4-doc .meta p{margin:2px 0;color:#6b5c56}
.r4-doc table{width:100%;border-collapse:collapse}.r4-doc th,.r4-doc td{border-bottom:1px solid #e2d8d2;padding:4px 6px;text-align:left}.r4-doc th{background:#f4eeea;font-size:10px;text-transform:uppercase;letter-spacing:.03em}.r4-doc td.n{text-align:right;font-variant-numeric:tabular-nums}
.r4-doc .ng{color:#b3261e;font-weight:700}.r4-doc .sig{display:flex;justify-content:space-around;margin-top:18px;text-align:center}.r4-doc .sig p{margin:0 0 40px;font-weight:700}`,
 html:`<div class="px-s" data-js="x4_print"><div class="r4-pr-bar"><div class="r4-seg" role="group" aria-label="Hướng giấy"><button type="button" data-o="p" aria-pressed="true">Dọc</button><button type="button" data-o="l" aria-pressed="false">Ngang</button></div><label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" class="r4-pr-note" checked style="accent-color:#1a1210;width:17px;height:17px;margin:0">Cột ghi chú</label><span class="px-m r4-pr-pg" style="font-size:13px"></span><button type="button" class="px-b r4-pr-go" style="margin-left:auto">In hoặc lưu PDF</button></div>
<div class="r4-pr-st" tabindex="0" role="region" aria-label="Xem trước bản in"><div class="r4-paper"><div class="r4-doc"></div></div></div><p class="r4-sr" role="status"></p></div>`,
 js(r){
  const doc=r.querySelector('.r4-doc'),paper=r.querySelector('.r4-paper'),live=r.querySelector('[role=status]');let land=false,note=true;
  let s=3;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const L=['SMT 1','SMT 2','SMT 3'],P=['PCB-A12','PCB-B07','PCB-C33','PCB-D19'];
  const rows=[...Array(46)].map((_,i)=>{const q=Math.round(800+rnd()*1600),ng=Math.round(q*rnd()*.02);return {d:(1+Math.floor(i/3))+'/12',ca:['Sáng','Chiều','Đêm'][i%3],l:L[i%3],p:P[Math.floor(rnd()*4)],q,ng,nt:ng/q>.015?'Kiểm lại máy gắp':''}});
  const vnf=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  const html=()=>{const tq=rows.reduce((a,x)=>a+x.q,0),tn=rows.reduce((a,x)=>a+x.ng,0);
   return '<div class="meta"><div><h1>Báo cáo sản xuất theo ca</h1><p>Nhà máy Bắc Ninh · 1/12 – 16/12</p></div><div style="text-align:right"><p>Mã: BC-SX-2612</p><p>Lập ngày '+new Date().toLocaleDateString('vi-VN')+'</p></div></div>'+
    '<table><thead><tr><th>Ngày</th><th>Ca</th><th>Dây chuyền</th><th>Mã hàng</th><th style="text-align:right">Sản lượng</th><th style="text-align:right">Lỗi</th><th style="text-align:right">Tỷ lệ</th>'+(note?'<th>Ghi chú</th>':'')+'</tr></thead><tbody>'+
    rows.map(x=>{const p=x.ng/x.q*100;return '<tr><td>'+x.d+'</td><td>'+x.ca+'</td><td>'+x.l+'</td><td>'+x.p+'</td><td class="n">'+vnf(x.q)+'</td><td class="n">'+x.ng+'</td><td class="n'+(p>1.5?' ng':'')+'">'+p.toFixed(2).replace('.',',')+'%'+(p>1.5?' ▲':'')+'</td>'+(note?'<td>'+x.nt+'</td>':'')+'</tr>'}).join('')+
    '</tbody><tfoot><tr><th colspan="4">Tổng</th><th class="n" style="text-align:right">'+vnf(tq)+'</th><th style="text-align:right">'+tn+'</th><th style="text-align:right">'+(tn/tq*100).toFixed(2).replace('.',',')+'%</th>'+(note?'<th></th>':'')+'</tr></tfoot></table>'+
    '<div class="sig"><div><p>Người lập</p>Trưởng ca</div><div><p>Duyệt</p>Quản đốc</div></div>'};
  const fit=()=>{const st=r.querySelector('.r4-pr-st'),w=(st.clientWidth||600)-32,pw=land?842:595;paper.style.transform=w<pw?'scale('+(w/pw).toFixed(3)+')':'';paper.style.marginBottom=w<pw?(-(1-w/pw)*(paper.offsetHeight||0))+'px':''};
  const draw=()=>{doc.innerHTML=html();paper.classList.toggle('land',land);const per=land?18:30;r.querySelector('.r4-pr-pg').textContent='Khoảng '+Math.ceil((rows.length+6)/per)+' trang A4 '+(land?'ngang':'dọc');fit()};
  const PRINT=`@page{size:A4 ORI;margin:14mm 12mm 16mm;@bottom-right{content:"Trang " counter(page) " / " counter(pages);font:9pt sans-serif;color:#6b5c56}@bottom-left{content:"BC-SX-2612 · Dot Motion Lab";font:9pt sans-serif;color:#6b5c56}}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:10pt/1.4 system-ui,sans-serif;color:#1a1210}thead{display:table-header-group}tfoot{display:table-row-group}tr,.sig{break-inside:avoid}h1{break-after:avoid}`;
  r.querySelector('.r4-pr-go').addEventListener('click',()=>{const css=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n').match(/\.r4-doc[^{}]*\{[^}]*\}/g)||[];
   const f=document.createElement('iframe');f.title='Bản in';f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.append(f);
   const d=f.contentDocument;d.open();d.write('<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Báo cáo sản xuất theo ca</title><style>'+PRINT.replace('ORI',land?'landscape':'portrait')+css.join('')+'</style></head><body><div class="r4-doc">'+html()+'</div></body></html>');d.close();
   r.__printDoc=d.documentElement.outerHTML;live.textContent='Đang mở hộp thoại in. Chọn "Lưu dưới dạng PDF" nếu muốn có tệp PDF.';
   setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(_){}setTimeout(()=>f.remove(),1500)},50)});
  r.querySelector('.r4-seg').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;land=b.dataset.o==='l';r.querySelectorAll('[data-o]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw()});
  r.querySelector('.r4-pr-note').addEventListener('change',e=>{note=e.target.checked;draw()});
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(r.querySelector('.r4-pr-st'));draw()}
});
