/* 04 ── Vòng tiến độ: Sản lượng, OEE, An toàn; quá 100% thì chạy vòng thứ hai */
(window.APPX3=window.APPX3||[]).push({g:'widget',
 n:'Vòng tiến độ ngày · Sản lượng, OEE, An toàn, vượt chỉ tiêu chạy vòng hai',d:'Ba vòng đồng tâm cho chỉ tiêu trong ngày của một line: sản lượng so với kế hoạch, OEE so với mục tiêu 85%, số giờ không sự cố so với 24 giờ. Vòng lấp dần khi số liệu đến; vượt 100% thì vẽ tiếp vòng hai đậm hơn, có bóng ở đầu để thấy chồng lên. Bên cạnh là bảng số có chữ đầy đủ, nên trình đọc màn hình không cần đoán hình. Khi cả ba vòng đủ 100% thì có hiệu ứng mừng một lần. Nút "Cập nhật ca" thêm số liệu giả để xem chuyển động; người chọn giảm chuyển động thì vòng nhảy thẳng tới giá trị.',b:X5WG,
 css:`.wg5-rg{display:grid;gap:10px}.wg5-rg .wg5-card{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center}@container (max-width:340px){.wg5-rg .wg5-card{grid-template-columns:1fr;justify-items:center}}
.wg5-rg svg{width:150px;height:150px;transform:rotate(-90deg)}.wg5-rg .tr{fill:none;stroke-width:14;opacity:.18}.wg5-rg .ar{fill:none;stroke-width:14;stroke-linecap:round}.wg5-rg .lap{fill:none;stroke-width:14;stroke-linecap:round;filter:brightness(.78) drop-shadow(0 0 2px #0006)}
.wg5-rg [data-k=out]{stroke:#e0662f}.wg5-rg [data-k=oee]{stroke:#2f7de0}.wg5-rg [data-k=safe]{stroke:#1f9a57}.wg5-rg dl{margin:0;display:grid;gap:8px}.wg5-rg dl div{display:grid;grid-template-columns:12px 1fr auto;gap:8px;align-items:center}
.wg5-rg dt{font:600 13px system-ui,sans-serif;color:#5c524a}.wg5-rg dd{margin:0;font:800 15px system-ui,sans-serif}.wg5-rg dl i{width:12px;height:12px;border-radius:50%;background:var(--c)}.wg5-rg small{display:block;font-weight:500;color:#7a6a64;font-size:11.5px}
.wg5-rg.win svg{animation:wg5pop .7s cubic-bezier(.3,1.6,.5,1)}@keyframes wg5pop{50%{transform:rotate(-90deg) scale(1.08)}}@media (prefers-reduced-motion:reduce){.wg5-rg.win svg{animation:none}}`,
 html:`<div class="px-s wg5-rg" data-js="x5_rings"><div class="wg5-card"><svg viewBox="0 0 150 150" aria-hidden="true"></svg><dl></dl></div><div class="wg5-bar"><button type="button" class="wg5-chip x5rg-u">Cập nhật ca</button><button type="button" class="wg5-chip x5rg-z">Đầu ngày</button></div><p class="wg5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const R=[['out','Sản lượng','#e0662f',12000,v=>Math.round(v).toLocaleString('vi-VN')+' / 12.000 cái'],['oee','OEE','#2f7de0',85,v=>v.toFixed(1)+'% / mục tiêu 85%'],['safe','An toàn','#1f9a57',24,v=>Math.round(v)+' / 24 giờ không sự cố']];
  const svg=r.querySelector('svg'),dl=r.querySelector('dl'),live=r.querySelector('[role=status]'),red=matchMedia('(prefers-reduced-motion: reduce)');
  const START={out:2100,oee:61,safe:7},val=Object.assign({},START),cur={out:0,oee:0,safe:0};let won=false,raf=0;
  svg.innerHTML=R.map(([k],i)=>{const rad=64-i*17;return '<circle class="tr" data-k="'+k+'" cx="75" cy="75" r="'+rad+'"/><circle class="ar" data-k="'+k+'" cx="75" cy="75" r="'+rad+'"/><circle class="lap" data-k="'+k+'" cx="75" cy="75" r="'+rad+'"/>'}).join('');
  dl.innerHTML=R.map(([k,n,c])=>'<div><i style="--c:'+c+'"></i><dt>'+n+'<small></small></dt><dd class="wg5-n" data-k="'+k+'"></dd></div>').join('');
  const paint=()=>{R.forEach(([k,,,goal,fmt],i)=>{const rad=64-i*17,C=2*Math.PI*rad,p=cur[k]/goal,a=svg.querySelector('.ar[data-k='+k+']'),l=svg.querySelector('.lap[data-k='+k+']');
    a.setAttribute('stroke-dasharray',(Math.min(p,1)*C)+' '+C);a.style.opacity=p>0?1:0;const o=Math.max(0,Math.min(p-1,1));l.setAttribute('stroke-dasharray',(o*C)+' '+C);l.style.opacity=o>0?1:0;
    const dd=dl.querySelector('dd[data-k='+k+']');dd.textContent=Math.round(p*100)+'%';dd.previousElementSibling.querySelector('small').textContent=fmt(cur[k])})};
  const go=()=>{cancelAnimationFrame(raf);const from=Object.assign({},cur),t0=performance.now(),D=red.matches?0:900;
   const step=now=>{const q=D?Math.min(1,(now-t0)/D):1,e=1-Math.pow(1-q,3);for(const k in val)cur[k]=from[k]+(val[k]-from[k])*e;paint();if(q<1)raf=requestAnimationFrame(step);else done()};raf=requestAnimationFrame(step)};
  const done=()=>{const all=R.every(([k,,,g])=>val[k]>=g);if(all&&!won){won=true;r.classList.add('win');live.textContent='Cả ba chỉ tiêu hôm nay đã đạt.'}};
  r.querySelector('.x5rg-u').addEventListener('click',()=>{val.out+=3400;val.oee=Math.min(99,val.oee+9.5);val.safe=Math.min(24,val.safe+8);
   live.textContent=R.map(([k,n,,g])=>n+' '+Math.round(val[k]/g*100)+'%').join(', ');go()});
  r.querySelector('.x5rg-z').addEventListener('click',()=>{Object.assign(val,START);won=false;r.classList.remove('win');live.textContent='Về số liệu đầu ngày.';go()});
  paint();go();r.__val=()=>Object.assign({},cur)}});
