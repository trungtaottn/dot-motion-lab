/* 2 ── Lịch tuần */
(window.APPX3=window.APPX3||[]).push({g:'calendar',full:1,n:'Lịch tuần · sự kiện chồng giờ tự chia cột, vạch giờ hiện tại',d:'Năm ngày làm việc từ 7 giờ tới 19 giờ, mở ra là cuộn sẵn tới 8 giờ. Sự kiện trùng giờ tự chia cột cạnh nhau thay vì đè lên nhau. Vạch đỏ chỉ giờ hiện tại, chỉ cập nhật khi lịch đang hiện trên màn hình. Mỗi sự kiện là một nút đọc đủ giờ, tên, chỗ; đi giữa các sự kiện bằng mũi tên (trái/phải đổi ngày, lên/xuống đổi giờ). Chọn một sự kiện thì chi tiết hiện ngay dưới lịch.',
 b:X4C,css:`.c4-wk-sc{height:380px;overflow:auto;border:1px solid #eee3dd;border-radius:12px;position:relative;overscroll-behavior:contain}
.c4-wk-hd,.c4-wk-bd{display:grid;grid-template-columns:44px repeat(5,minmax(96px,1fr))}.c4-wk-hd{position:sticky;top:0;z-index:3;background:#fff;border-bottom:1px solid #eee3dd}
.c4-wk-hd div{padding:6px 4px;text-align:center;font-size:12px;color:#7a6a64}.c4-wk-hd b{display:block;font-size:17px;color:#1a1210}.c4-wk-hd .td b{color:#C81E16}
.c4-wk-tm{position:relative}.c4-wk-tm span{position:absolute;right:6px;font-size:10.5px;color:#7a6a64;translate:0 -50%;font-variant-numeric:tabular-nums}
.c4-wk-col{position:relative;border-left:1px solid #eee3dd;background:repeating-linear-gradient(#fff 0 47px,#f1e9e4 47px 48px)}.c4-wk-col.td{background-color:#fffaf8}
.c4-wk-bd button.c4-ev{position:absolute;border:0;border-left:3px solid var(--h);cursor:pointer;overflow:hidden;font:inherit;font-size:11.5px;padding:3px 5px;box-shadow:0 0 0 1px #fff}
.c4-wk-bd button.c4-ev b{display:block;font-size:12px}.c4-wk-bd button.c4-ev:focus-visible{outline:2px solid #1a1210;outline-offset:1px;z-index:2}.c4-wk-bd button[aria-pressed=true]{background:var(--h);color:#fff}
.c4-wk-now{position:absolute;left:0;right:0;height:2px;background:#C81E16;z-index:2;pointer-events:none}.c4-wk-now::before{content:"";position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:#C81E16}
.c4-wk-dt{margin-top:10px;min-height:44px;font-size:14px}`,
 html:`<div class="px-s" data-js="x4_week"><div class="c4-hd"><h4 class="c4-wk-t"></h4><span class="px-m" style="font-size:13px">Mũi tên để đi giữa các lịch</span></div><div class="c4-wk-sc" tabindex="-1"><div class="c4-wk-hd"></div><div class="c4-wk-bd" role="group" aria-label="Lịch tuần"></div></div><div class="c4-wk-dt" aria-live="polite"></div></div>`,
 js(r){
  const H0=7,H1=19,PX=48,W=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu'],t0=new Date();t0.setHours(0,0,0,0);const mon=new Date(t0);mon.setDate(t0.getDate()-((t0.getDay()+6)%7)+(t0.getDay()%6===0?7:0));
  const E=[[0,8,9,'Giao ban','Phòng A','b'],[0,9.5,11,'Rà KPI tháng','Phòng B','r'],[0,10,10.5,'Gọi nhà cung cấp','Điện thoại','g'],[0,10.25,12,'Họp line SMT','Xưởng 2','a'],[1,13,14.5,'Demo MES cho khách','Online','r'],[1,13.5,15,'Chuẩn bị báo giá','Bàn làm việc','p'],[2,8,8.5,'Đứng ca','Xưởng','b'],[2,15,17,'Đào tạo an toàn','Hội trường','a'],[3,11,12,'Phỏng vấn','Phòng C','g'],[3,11,11.5,'Ký hợp đồng','Phòng giám đốc','r'],[3,11.5,13,'Ăn trưa với đối tác','Nhà hàng','p'],[4,16,18,'Tổng kết tuần','Phòng A','b']]
   .map(([d,s,e,t,p,c],i)=>({i,d,s,e,t,p,c}));
  const hm=h=>String(Math.floor(h)).padStart(2,'0')+':'+String(Math.round(h%1*60)).padStart(2,'0'),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // chia cột: gom thành cụm chồng nhau, mỗi sự kiện lấy cột trống đầu tiên
  for(let d=0;d<5;d++){const L=E.filter(e=>e.d===d).sort((a,b)=>a.s-b.s||b.e-a.e);let cl=[],end=-1;const flush=()=>{const n=Math.max(...cl.map(e=>e.col))+1;cl.forEach(e=>e.n=n);cl=[]};
   L.forEach(e=>{if(e.s>=end&&cl.length)flush();const used=cl.filter(x=>x.e>e.s).map(x=>x.col);let c=0;while(used.includes(c))c++;e.col=c;cl.push(e);end=Math.max(end,e.e)});if(cl.length)flush()}
  const days=[...Array(5)].map((_,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);return d});
  r.querySelector('.c4-wk-t').textContent='Tuần '+days[0].getDate()+'/'+(days[0].getMonth()+1)+' – '+days[4].getDate()+'/'+(days[4].getMonth()+1);
  const isT=d=>d.getTime()===t0.getTime();
  r.querySelector('.c4-wk-hd').innerHTML='<div></div>'+days.map((d,i)=>'<div class="'+(isT(d)?'td':'')+'">'+W[i].replace('Thứ ','T')+'<b>'+d.getDate()+'</b></div>').join('');
  const bd=r.querySelector('.c4-wk-bd');bd.style.height=(H1-H0)*PX+'px';
  bd.innerHTML='<div class="c4-wk-tm">'+[...Array(H1-H0)].map((_,i)=>i?'<span style="top:'+i*PX+'px">'+(H0+i)+':00</span>':'').join('')+'</div>'+days.map((d,i)=>'<div class="c4-wk-col'+(isT(d)?' td':'')+'" data-day="'+i+'">'+E.filter(e=>e.d===i).map(e=>'<button type="button" class="c4-ev" data-c="'+e.c+'" data-i="'+e.i+'" aria-pressed="false" tabindex="-1" style="top:'+((e.s-H0)*PX+1)+'px;height:'+((e.e-e.s)*PX-2)+'px;left:calc('+(e.col/e.n*100)+'% + 2px);width:calc('+(100/e.n)+'% - 4px)" aria-label="'+W[i]+', '+hm(e.s)+' tới '+hm(e.e)+', '+esc(e.t)+', '+esc(e.p)+(e.n>1?', trùng giờ với '+(e.n-1)+' lịch khác':'')+'"><b>'+esc(e.t)+'</b>'+hm(e.s)+'–'+hm(e.e)+'</button>').join('')+'</div>').join('');
  const B=[...bd.querySelectorAll('button')];if(B[0])B[0].tabIndex=0;
  const sc=r.querySelector('.c4-wk-sc');sc.scrollTop=(8-H0)*PX;
  const pick=b=>{B.forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.tabIndex=x===b?0:-1});const e=E[+b.dataset.i],o=E.filter(x=>x.d===e.d&&x!==e&&x.s<e.e&&x.e>e.s);
   r.querySelector('.c4-wk-dt').innerHTML='<b>'+esc(e.t)+'</b> · '+W[e.d]+' '+hm(e.s)+'–'+hm(e.e)+' · '+esc(e.p)+(o.length?'<br><span style="color:#b3261e">Trùng giờ với: '+o.map(x=>esc(x.t)).join(', ')+'</span>':'')};
  const near=(cur,dd)=>{const e=E[+cur.dataset.i],L=E.filter(x=>x.d===e.d+dd);if(!L.length)return null;L.sort((a,b)=>Math.abs(a.s-e.s)-Math.abs(b.s-e.s));return bd.querySelector('[data-i="'+L[0].i+'"]')};
  const vert=(cur,dir)=>{const e=E[+cur.dataset.i],L=E.filter(x=>x.d===e.d).sort((a,b)=>a.s-b.s||a.col-b.col),k=L.indexOf(e)+dir;return L[k]?bd.querySelector('[data-i="'+L[k].i+'"]'):null};
  bd.addEventListener('keydown',e=>{const c=e.target.closest('button');if(!c)return;let n=null;if(e.key==='ArrowRight')for(let d=1;d<5&&!n;d++)n=near(c,d);if(e.key==='ArrowLeft')for(let d=-1;d>-5&&!n;d--)n=near(c,d);if(e.key==='ArrowDown')n=vert(c,1);if(e.key==='ArrowUp')n=vert(c,-1);
   if(e.key.startsWith('Arrow')){e.preventDefault();if(n){B.forEach(x=>x.tabIndex=x===n?0:-1);n.focus();n.scrollIntoView&&n.scrollIntoView({block:'nearest'})}}});
  bd.addEventListener('click',e=>{const b=e.target.closest('button');b&&pick(b)});
  const now=document.createElement('div');now.className='c4-wk-now';now.setAttribute('aria-hidden','true');let iv=0;
  const place=()=>{const n=new Date(),k=days.findIndex(isT),h=n.getHours()+n.getMinutes()/60;if(k<0||h<H0||h>H1){now.remove();return}bd.querySelectorAll('.c4-wk-col')[k].append(now);now.style.top=(h-H0)*PX+'px'};
  const on=v=>{clearInterval(iv);iv=0;if(v&&!document.hidden){place();iv=setInterval(place,60000)}};
  if('IntersectionObserver' in window)new IntersectionObserver(es=>on(es[es.length-1].isIntersecting)).observe(r);else on(true);
  document.addEventListener('visibilitychange',()=>on(!document.hidden))}
});
