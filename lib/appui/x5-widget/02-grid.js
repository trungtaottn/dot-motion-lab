/* 02 ── Lưới widget nhiều cỡ: cùng một dữ liệu, cỡ nhỏ bớt chi tiết; đổi cỡ, dời chỗ bằng phím */
(window.APPX3=window.APPX3||[]).push({g:'widget',full:1,
 n:'Lưới widget nhiều cỡ · nhỏ, vừa, lớn cho cùng dữ liệu, dời chỗ bằng phím',d:'Màn hình chính kiểu điện thoại với 4 widget: sản lượng hôm nay, đơn chờ giao, thời tiết xưởng, việc tiếp theo. Mỗi widget có 3 cỡ (2×2, 4×2, 4×4 ô). Dùng container query: cỡ nhỏ chỉ còn con số chính, cỡ vừa thêm so sánh, cỡ lớn thêm biểu đồ hoặc danh sách; chữ không bị thu nhỏ. Bấm "Sửa" để vào chế độ sắp xếp: mỗi widget có nút đổi cỡ và dời trái, phải; dùng được bằng bàn phím, có thông báo vị trí mới. Bố cục lưu vào localStorage. Dùng cho dashboard cá nhân của app SME.',b:X5WG,
 css:`.wg5-gr{display:grid;gap:10px}.wg5-gr .home{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:78px;grid-auto-flow:dense;gap:10px;padding:12px;border-radius:24px;background:linear-gradient(160deg,#f3e7dc,#e9d6c4)}
.wg5-gr .wg5-card{position:relative;padding:12px;display:grid;align-content:start;gap:4px;border-radius:20px}.wg5-gr [data-s=s]{grid-column:span 2;grid-row:span 2}.wg5-gr [data-s=m]{grid-column:span 4;grid-row:span 2}.wg5-gr [data-s=l]{grid-column:span 4;grid-row:span 4}
.wg5-gr .k{font:600 11.5px system-ui,sans-serif;color:#7a6a64;text-transform:uppercase;letter-spacing:.04em}.wg5-gr .v{font:800 28px/1.05 system-ui,sans-serif}.wg5-gr .x,.wg5-gr .more{display:none;font-size:12.5px;color:#5c524a}
.wg5-gr .up{color:#1f8a4c;font-weight:700}.wg5-gr .dn{color:#c62828;font-weight:700}
@container (min-width:260px){.wg5-gr .x{display:block}}@container (min-width:260px) and (min-height:260px){.wg5-gr .more{display:grid;gap:4px;margin-top:6px}}
.wg5-gr .wg5-card{container-type:size}.wg5-gr .spark{display:flex;align-items:end;gap:3px;height:70px}.wg5-gr .spark i{flex:1;background:#e0662f;border-radius:3px 3px 0 0;height:var(--h)}
.wg5-gr ul{margin:0;padding-left:16px}.wg5-gr .ed{position:absolute;right:8px;top:8px;display:none;gap:4px}.wg5-gr.edit .ed{display:flex}.wg5-gr.edit .wg5-card{animation:wg5jig .3s ease-in-out infinite alternate}
@keyframes wg5jig{from{transform:rotate(-.6deg)}to{transform:rotate(.6deg)}}.wg5-gr .ed button{width:30px;height:30px;border-radius:50%;border:0;background:#1a1210;color:#fff;font:700 12px system-ui,sans-serif;cursor:pointer}
.wg5-gr .ed button:focus-visible{outline:3px solid #e0662f;outline-offset:1px}.wg5-gr .ed button:disabled{opacity:.3}
@media (prefers-reduced-motion:reduce){.wg5-gr.edit .wg5-card{animation:none;outline:2px dashed #1a121055}}`,
 html:`<div class="px-s wg5-gr" data-js="x5_grid"><div class="wg5-bar"><button type="button" class="wg5-chip x5gr-e" aria-pressed="false">Sửa</button><button type="button" class="wg5-chip x5gr-r">Về mặc định</button></div><div class="home" role="list" aria-label="Widget"></div><p class="wg5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const W={out:['Sản lượng hôm nay','12.480','<span class="up">▲ 6%</span> so với hôm qua','<div class="spark" aria-hidden="true">'+[40,55,48,62,70,66,80,88].map(h=>'<i style="--h:'+h+'%"></i>').join('')+'</div><span>Ca sáng 6.210 · ca chiều 6.270</span>'],
   ship:['Đơn chờ giao','27','<span class="dn">5 đơn trễ hẹn</span>','<ul><li>ĐH-2419 · Gốm Lam · 14:30</li><li>ĐH-2423 · Minh Phát · 15:00</li><li>ĐH-2431 · An Khang · 16:15</li></ul>'],
   wx:['Thời tiết xưởng','31°','Độ ẩm 78%, kem hàn cần bảo quản lạnh','<span>Chiều nay có mưa rào lúc 15:00. Xe giao hàng nên che bạt.</span>'],
   next:['Việc tiếp theo','14:00','Họp review OEE tuần 51','<ul><li>15:30 · Duyệt phiếu nhập NK-118</li><li>16:00 · Gọi nhà cung cấp kem hàn</li></ul>']};
  const DEF=[['out','m'],['ship','s'],['wx','s'],['next','l']],KEY='wg5-grid';let L;try{L=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!Array.isArray(L)||L.length!==4)L=DEF.map(x=>x.slice());
  const home=r.querySelector('.home'),live=r.querySelector('[role=status]'),SZ={s:'nhỏ',m:'vừa',l:'lớn'},NEXT={s:'m',m:'l',l:'s'};
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}};
  const draw=(focus)=>{home.innerHTML=L.map(([k,s],i)=>{const[t,v,x,m]=W[k];return '<div class="wg5-card" role="listitem" data-k="'+k+'" data-s="'+s+'" aria-label="'+t+', cỡ '+SZ[s]+'"><span class="k">'+t+'</span><span class="v wg5-n">'+v+'</span><span class="x">'+x+'</span><div class="more">'+m+'</div>'
    +'<span class="ed"><button type="button" data-a="l" aria-label="Dời '+t+' sang trái"'+(i?'':' disabled')+'>‹</button><button type="button" data-a="z" aria-label="Đổi cỡ '+t+', đang '+SZ[s]+'">'+s.toUpperCase()+'</button><button type="button" data-a="r" aria-label="Dời '+t+' sang phải"'+(i<L.length-1?'':' disabled')+'>›</button></span></div>'}).join('');
   if(focus){const b=home.querySelector('[data-k='+focus[0]+'] [data-a='+focus[1]+']');(b&&!b.disabled?b:home.querySelector('[data-k='+focus[0]+'] [data-a=z]')).focus()}};
  home.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const k=b.closest('[data-k]').dataset.k,i=L.findIndex(x=>x[0]===k),t=W[k][0];
   if(b.dataset.a==='z'){L[i][1]=NEXT[L[i][1]];live.textContent=t+': cỡ '+SZ[L[i][1]]}else{const j=i+(b.dataset.a==='l'?-1:1);[L[i],L[j]]=[L[j],L[i]];live.textContent=t+': vị trí '+(j+1)+' trên '+L.length}save();draw([k,b.dataset.a])});
  const ed=r.querySelector('.x5gr-e');ed.addEventListener('click',()=>{const on=ed.getAttribute('aria-pressed')!=='true';ed.setAttribute('aria-pressed',on);ed.textContent=on?'Xong':'Sửa';r.classList.toggle('edit',on);live.textContent=on?'Đang sửa bố cục. Dùng nút trên mỗi widget để đổi cỡ hoặc dời chỗ.':'Đã lưu bố cục.'});
  r.querySelector('.x5gr-r').addEventListener('click',()=>{L=DEF.map(x=>x.slice());save();draw();live.textContent='Đã về bố cục mặc định.'});
  draw();r.__L=()=>L}});
