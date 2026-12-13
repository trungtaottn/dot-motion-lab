/* 6 ── Hoá đơn GTGT */
(window.APPX3=window.APPX3||[]).push({g:'print',full:1,n:'Hoá đơn GTGT · thuế suất từng dòng, số tiền bằng chữ',d:'Bố cục hoá đơn giá trị gia tăng: bên bán, bên mua, bảng hàng hoá có thuế suất riêng từng dòng (8% hoặc 10%), cộng tiền theo từng mức thuế, tổng thanh toán và dòng "Số tiền viết bằng chữ" tự sinh đúng cách đọc tiếng Việt (mốt, lăm, linh, không trăm). Sửa số lượng là mọi con số tính lại. Ô thử bên dưới để đọc bất kỳ số nào. In ra khổ A4 giống mẫu báo cáo. Đây là bố cục minh hoạ, không phải hoá đơn điện tử có mã của cơ quan thuế.',
 b:X4R,css:`.r4-iv-doc{border:1.5px solid #e2d8d2;border-radius:12px;padding:18px;font-size:13px;background:#fff}.r4-iv-doc h1{text-align:center;font-size:18px;margin:0;letter-spacing:.02em}.r4-iv-doc .sub{text-align:center;margin:2px 0 12px;color:#6b5c56;font-size:12px}
.r4-iv-doc .pt{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}.r4-iv-doc .pt p{margin:2px 0}.r4-iv-doc .pt b{display:block;font-size:12px;color:#6b5c56;margin-bottom:2px;text-transform:uppercase;letter-spacing:.03em}
.r4-iv-doc table{width:100%;border-collapse:collapse;font-size:12.5px}.r4-iv-doc th,.r4-iv-doc td{border:1px solid #e2d8d2;padding:5px 6px}.r4-iv-doc th{background:#f4eeea;font-size:11.5px}.r4-iv-doc td.n{text-align:right;font-variant-numeric:tabular-nums}
.r4-iv-doc input{width:56px;text-align:right;border:1px solid #e2d8d2;border-radius:6px;padding:3px 4px;font:inherit}.r4-iv-doc .sum td{font-weight:700}.r4-iv-doc .wd{margin:10px 0 0;padding:8px 10px;background:#faf6f3;border-radius:8px}.r4-iv-doc .wd i{font-style:italic}
@container (max-width:520px){.r4-iv-doc .pt{grid-template-columns:1fr}}.r4-iv-try{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:12px}.r4-iv-try output{font-style:italic;font-size:13.5px;flex-basis:100%}`,
 html:`<div class="px-s r4-iv" data-js="x4_invoice"><div class="r4-hd"><h4>Hoá đơn giá trị gia tăng</h4><button type="button" class="px-b r4-iv-go">In hoặc lưu PDF</button></div><div class="r4-iv-doc"></div>
<div class="r4-iv-try"><label for="x4iv-n" style="font-weight:700;font-size:13px">Thử đọc số</label><input class="px-in" id="x4iv-n" inputmode="numeric" value="1005021" style="width:160px"><output for="x4iv-n" aria-live="polite"></output></div><p class="r4-sr" role="status"></p></div>`,
 js(r){
  const U=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'],G=['','nghìn','triệu','tỷ','nghìn tỷ','triệu tỷ'];
  const three=(n,full)=>{const h=Math.floor(n/100),t=Math.floor(n%100/10),o=n%10,w=[];if(h||full)w.push(U[h],'trăm');
   if(t===0){if(o&&(h||full))w.push('linh')}else if(t===1)w.push('mười');else w.push(U[t],'mươi');
   if(o){if(o===1&&t>1)w.push('mốt');else if(o===5&&t>0)w.push('lăm');else if(o===4&&t>1)w.push('tư');else w.push(U[o])}return w.join(' ')};
  const words=n=>{n=Math.floor(Math.abs(n));if(!n)return 'Không đồng';const g=[];while(n>0){g.push(n%1000);n=Math.floor(n/1000)}const out=[];
   for(let i=g.length-1;i>=0;i--){if(!g[i])continue;out.push(three(g[i],i<g.length-1)+(G[i]?' '+G[i]:''))}const s=out.join(' ').replace(/\s+/g,' ').trim();return s[0].toUpperCase()+s.slice(1)+' đồng'};
  r.__words=words;
  const IT=[{n:'Bo mạch điều khiển PCB-A12',u:'Cái',q:120,p:185000,v:8},{n:'Dịch vụ lắp ráp SMT theo lô',u:'Lô',q:2,p:4500000,v:10},{n:'Kem hàn không chì 500g',u:'Hộp',q:15,p:1260000,v:8},{n:'Phí vận chuyển',u:'Chuyến',q:1,p:350000,v:10}];
  const vnf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),doc=r.querySelector('.r4-iv-doc'),live=r.querySelector('[role=status]');
  const body=(print)=>{const by={};IT.forEach(x=>{const a=x.q*x.p;by[x.v]=by[x.v]||{a:0,t:0};by[x.v].a+=a;by[x.v].t+=Math.round(a*x.v/100)});const sub=Object.values(by).reduce((s,x)=>s+x.a,0),tax=Object.values(by).reduce((s,x)=>s+x.t,0),tot=sub+tax;
   return '<h1>HOÁ ĐƠN GIÁ TRỊ GIA TĂNG</h1><p class="sub">Bản minh hoạ · Ngày '+new Date().getDate()+' tháng '+(new Date().getMonth()+1)+' năm '+new Date().getFullYear()+' · Ký hiệu 1C26TDM · Số 0000128</p>'+
    '<div class="pt"><div><b>Đơn vị bán</b><p><strong>Công ty TNHH Dot Motion Lab</strong></p><p>Mã số thuế: 0109 999 999</p><p>KCN Quế Võ, Bắc Ninh</p></div><div><b>Người mua</b><p><strong>Công ty CP Điện tử Mẫu</strong></p><p>Mã số thuế: 0312 345 678</p><p>Hình thức thanh toán: Chuyển khoản</p></div></div>'+
    '<table><thead><tr><th>STT</th><th>Tên hàng hoá, dịch vụ</th><th>ĐVT</th><th>Số lượng</th><th>Đơn giá</th><th>Thuế suất</th><th>Thành tiền</th></tr></thead><tbody>'+
    IT.map((x,i)=>'<tr><td class="n">'+(i+1)+'</td><td>'+x.n+'</td><td>'+x.u+'</td><td class="n">'+(print?vnf(x.q):'<input type="number" min="0" max="99999" value="'+x.q+'" data-i="'+i+'" aria-label="Số lượng '+x.n+'">')+'</td><td class="n">'+vnf(x.p)+'</td><td class="n">'+x.v+'%</td><td class="n">'+vnf(x.q*x.p)+'</td></tr>').join('')+'</tbody><tbody class="sum">'+
    Object.keys(by).sort((a,b)=>a-b).map(v=>'<tr><td colspan="6">Cộng tiền hàng chịu thuế '+v+'% · Tiền thuế GTGT '+v+'%: '+vnf(by[v].t)+'</td><td class="n">'+vnf(by[v].a)+'</td></tr>').join('')+
    '<tr><td colspan="6">Tổng tiền thuế GTGT</td><td class="n">'+vnf(tax)+'</td></tr><tr><td colspan="6">Tổng tiền thanh toán</td><td class="n">'+vnf(tot)+'</td></tr></tbody></table><p class="wd">Số tiền viết bằng chữ: <i>'+words(tot)+'.</i></p>'};
  const draw=()=>{doc.innerHTML=body(false)};
  doc.addEventListener('change',e=>{const i=e.target.closest('[data-i]');if(!i)return;IT[+i.dataset.i].q=Math.max(0,Math.min(99999,parseInt(i.value,10)||0));draw();doc.querySelector('[data-i="'+i.dataset.i+'"]').focus();live.textContent='Tổng mới: '+doc.querySelector('.wd i').textContent});
  const ti=r.querySelector('#x4iv-n'),to=r.querySelector('output');const tr=()=>{const d=ti.value.replace(/\D/g,'').slice(0,18);to.textContent=d?words(+d):''};ti.addEventListener('input',tr);
  r.querySelector('.r4-iv-go').addEventListener('click',()=>{const css=([...document.querySelectorAll('style')].map(s=>s.textContent).join('\n').match(/\.r4-iv-doc[^{}]*\{[^}]*\}/g)||[]).join('');
   const f=document.createElement('iframe');f.title='Bản in';f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.append(f);const d=f.contentDocument;
   d.open();d.write('<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Hoá đơn 0000128</title><style>@page{size:A4;margin:14mm}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:10.5pt/1.45 system-ui,sans-serif}tr{break-inside:avoid}'+css+'.r4-iv-doc{border:0;padding:0}</style></head><body><div class="r4-iv-doc">'+body(true)+'</div></body></html>');d.close();
   r.__printDoc=d.documentElement.outerHTML;live.textContent='Đang mở hộp thoại in.';setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(_){}setTimeout(()=>f.remove(),1500)},50)});
  draw();tr()}
});
