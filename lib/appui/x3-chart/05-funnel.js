/* 5 ── Phễu chuyển đổi, so với tuần trước */
(window.APPX3=window.APPX3||[]).push({g:'dataviz',n:'Phễu chuyển đổi · so tuần trước',d:'Mỗi bước là một dòng chữ có số thật, giữa các bước ghi % đi tiếp và số người rời đi. Bước rơi nhiều nhất được đánh dấu để biết sửa chỗ nào trước. Đổi tuần thì thanh co giãn và hiện chênh lệch.',
 b:X3CH,css:`.fn ol{list-style:none;margin:0;padding:0;display:grid;gap:0}.fn li{display:grid;grid-template-columns:1fr;gap:4px}.fn-b{position:relative;height:38px;display:flex;justify-content:center}.fn-b i{display:block;height:100%;width:0;border-radius:8px;background:var(--dark);transition:width .45s cubic-bezier(.2,0,0,1),background .2s}.fn li:nth-child(n+2) .fn-b i{background:#4a3a35}.fn li:nth-child(n+3) .fn-b i{background:#6b5a54}.fn li:nth-child(n+4) .fn-b i{background:#8c7b74}.fn li:nth-child(n+5) .fn-b i{background:#a08e87}.fn-b span{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:14px;color:#fff;font-weight:700;text-shadow:0 1px 2px rgba(0,0,0,.4)}.fn-b span em{font-style:normal;font-variant-numeric:tabular-nums}.fn-d{font-size:12px;color:var(--mut);text-align:center;padding:4px 0 6px;font-variant-numeric:tabular-nums}.fn-d.worst{color:#a3271e;font-weight:700}.fn-k{display:flex;gap:18px;flex-wrap:wrap;margin-top:12px;font-size:14px}.fn-k b{font-size:20px;font-variant-numeric:tabular-nums}.fn-k small{display:block;color:var(--mut);font-size:12px}`,
 html:`<div class="px-s ch fn" data-js="x3_funnel"><div class="ch-h"><div><h4>Phễu đặt hàng online</h4><p>Số phiên truy cập</p></div><div class="ch-seg" role="radiogroup" aria-label="Chọn tuần"><button type="button" role="radio" aria-checked="true" data-w="0">Tuần này</button><button type="button" role="radio" aria-checked="false" data-w="1" tabindex="-1">Tuần trước</button></div></div><ol></ol><div class="fn-k"></div><p class="ch-sr" aria-live="polite"></p></div>`,
 js(r){
  const ST=['Vào trang','Xem sản phẩm','Thêm vào giỏ','Bắt đầu thanh toán','Đặt hàng'],WK=[[12840,3120,1180,642,498],[11920,2860,1010,590,431]];
  const f=v=>v.toLocaleString('vi-VN',{maximumFractionDigits:1}),p1=v=>f(Math.round(v*1000)/10)+'%';
  const ol=r.querySelector('ol'),kp=r.querySelector('.fn-k'),live=r.querySelector('[aria-live]'),btn=[...r.querySelectorAll('.ch-seg button')];
  ol.innerHTML=ST.map((s,i)=>'<li><div class="fn-b"><i></i><span><b>'+s+'</b><em></em></span></div>'+(i<ST.length-1?'<div class="fn-d"></div>':'')+'</li>').join('');
  const li=[...ol.children];
  function set(w){const d=WK[w],o=WK[1-w],mx=WK[0][0];let worst=0,wr=1;
   for(let i=0;i<d.length-1;i++){const k=d[i+1]/d[i];if(k<wr){wr=k;worst=i}}
   li.forEach((l,i)=>{l.querySelector('i').style.width=Math.max(18,d[i]/mx*100)+'%';l.querySelector('em').textContent=f(d[i]);
    const dd=l.querySelector('.fn-d');if(dd){const k=d[i+1]/d[i];dd.textContent='↓ '+p1(k)+' đi tiếp · '+f(d[i]-d[i+1])+' rời đi'+(i===worst?' · rơi nhiều nhất':'');dd.classList.toggle('worst',i===worst)}});
   const cr=d[4]/d[0],cro=o[4]/o[0],dp=(cr-cro)*100;
   kp.innerHTML='<div><small>Tỉ lệ chuyển đổi</small><b>'+p1(cr)+'</b> <span>'+(dp>=0?'▲ ':'▼ ')+f(Math.abs(Math.round(dp*100)/100))+' điểm so với '+(w?'tuần này':'tuần trước')+'</span></div><div><small>Đơn hàng</small><b>'+f(d[4])+'</b></div>';
   btn.forEach((b,j)=>{b.setAttribute('aria-checked',String(j===w));b.tabIndex=j===w?0:-1});
   live.textContent=btn[w].textContent+': chuyển đổi '+p1(cr)+', rơi nhiều nhất ở bước '+ST[worst]+' sang '+ST[worst+1]}
  btn.forEach((b,i)=>{b.addEventListener('click',()=>set(i));b.addEventListener('keydown',e=>{if(!/Arrow/.test(e.key))return;e.preventDefault();const n=1-i;btn[n].focus();set(n)})});
  set(0)}
});
