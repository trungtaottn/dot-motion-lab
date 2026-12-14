/* 01 ── Đồng hồ thế giới: kim theo múi giờ thật, ngày hay đêm, chênh mấy giờ, cập nhật theo phút */
(window.APPX3=window.APPX3||[]).push({g:'widget',full:1,
 n:'Đồng hồ thế giới · kim theo múi giờ, ngày hay đêm, chênh bao nhiêu giờ',d:'Widget 4 đồng hồ kim cho các nơi hay làm việc cùng (TP.HCM, Seoul, Tokyo, Berlin). Giờ lấy từ Intl.DateTimeFormat với timeZone nên đúng cả giờ mùa hè. Mặt đồng hồ tối khi trời đêm ở nơi đó (18:00 đến 6:00). Dưới mỗi đồng hồ: tên nơi, "Hôm qua", "Hôm nay" hay "Ngày mai", và chênh bao nhiêu giờ so với bạn. Mặc định cập nhật mỗi phút, bật kim giây thì mỗi giây, và dừng khi khung ra khỏi màn hình. Mỗi đồng hồ có chữ cho trình đọc màn hình, ví dụ "Seoul, 11 giờ 41, nhanh hơn 2 giờ".',b:X5WG,
 css:`.wg5-ck{display:grid;gap:12px}.wg5-ck .row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}@container (max-width:460px){.wg5-ck .row{grid-template-columns:repeat(2,minmax(0,1fr))}}
.wg5-ck figure{margin:0;display:grid;justify-items:center;gap:4px;text-align:center}.wg5-ck svg{width:100%;max-width:110px;height:auto}
.wg5-ck .dial{fill:#f6f2ed}.wg5-ck .nt .dial{fill:#1a1210}.wg5-ck .tk{stroke:#1a121055;stroke-width:2;stroke-linecap:round}.wg5-ck .nt .tk{stroke:#ffffff66}
.wg5-ck .h,.wg5-ck .m{stroke:#1a1210;stroke-linecap:round}.wg5-ck .nt .h,.wg5-ck .nt .m{stroke:#fff}.wg5-ck .h{stroke-width:4}.wg5-ck .m{stroke-width:2.6}.wg5-ck .s{stroke:#e0662f;stroke-width:1.4}
.wg5-ck .h,.wg5-ck .m,.wg5-ck .s{transform-origin:50px 50px;transition:transform .4s cubic-bezier(.4,2,.5,1)}.wg5-ck .s.nojump{transition:none}
.wg5-ck figcaption{display:grid;gap:1px;font-size:12.5px}.wg5-ck figcaption b{font-size:13.5px}.wg5-ck figcaption span{color:#7a6a64}
@media (prefers-reduced-motion:reduce){.wg5-ck .h,.wg5-ck .m,.wg5-ck .s{transition:none}}`,
 html:`<div class="px-s wg5-ck" data-js="x5_clock"><div class="wg5-card"><div class="row" role="list"></div></div><label class="wg5-bar" style="font-size:13px"><input type="checkbox" class="x5ck-s"> Hiện kim giây</label></div>`,
 js(r){
  const Z=[['TP.HCM','Asia/Ho_Chi_Minh'],['Seoul','Asia/Seoul'],['Tokyo','Asia/Tokyo'],['Berlin','Europe/Berlin']];
  const row=r.querySelector('.row'),sec=r.querySelector('.x5ck-s');
  row.innerHTML=Z.map(([n],i)=>'<figure role="listitem" data-i="'+i+'"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="dial" cx="50" cy="50" r="48"/>'+Array.from({length:12},(_,k)=>'<line class="tk" x1="50" y1="'+(k%3?6:5)+'" x2="50" y2="'+(k%3?10:14)+'" transform="rotate('+k*30+' 50 50)"/>').join('')
   +'<line class="h" x1="50" y1="50" x2="50" y2="27"/><line class="m" x1="50" y1="50" x2="50" y2="14"/><line class="s" x1="50" y1="58" x2="50" y2="10" hidden/><circle cx="50" cy="50" r="3" fill="#e0662f"/></svg><figcaption><b>'+n+'</b><span class="d"></span><span class="wg5-n o"></span></figcaption><span class="wg5-sr t"></span></figure>').join('');
  const parts=(tz,d)=>{const o={};new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(d).forEach(p=>o[p.type]=p.value);return o};
  const mins=o=>Date.UTC(+o.year,+o.month-1,+o.day,+o.hour,+o.minute)/60000;let prevS=-1;const rot=(el,deg)=>{const p=el.dataset.a!=null?+el.dataset.a:deg;let a=deg+Math.round((p-deg)/360)*360;while(a<p-180)a+=360;el.dataset.a=a;el.style.transform='rotate('+a+'deg)'};
  const tick=(now=new Date())=>{const me=parts(Intl.DateTimeFormat().resolvedOptions().timeZone,now),mm=mins(me);
   row.querySelectorAll('figure').forEach((f,i)=>{const o=parts(Z[i][1],now),h=+o.hour,m=+o.minute,s=+o.second,diff=Math.round((mins(o)-mm)/60*2)/2,dd=Math.round((Date.UTC(+o.year,+o.month-1,+o.day)-Date.UTC(+me.year,+me.month-1,+me.day))/864e5);
    f.querySelector('svg').classList.toggle('nt',h<6||h>=18);rot(f.querySelector('.h'),(h%12)*30+m/2);rot(f.querySelector('.m'),m*6);
    const se=f.querySelector('.s');se.hidden=!sec.checked;se.classList.toggle('nojump',prevS<0);rot(se,s*6);
    const day=dd<0?'Hôm qua':dd>0?'Ngày mai':'Hôm nay',off=diff===0?'Cùng giờ với bạn':(diff>0?'Nhanh hơn ':'Chậm hơn ')+String(Math.abs(diff)).replace('.',',')+' giờ';
    f.querySelector('.d').textContent=day+' · '+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');f.querySelector('.o').textContent=off;f.querySelector('.t').textContent=Z[i][0]+', '+h+' giờ '+m+', '+day.toLowerCase()+', '+off.toLowerCase()});prevS=now.getSeconds()};
  let iv=0,vis=true;const plan=()=>{clearTimeout(iv);if(!vis)return;const n=new Date(),wait=sec.checked?1000-n.getMilliseconds():(60-n.getSeconds())*1000-n.getMilliseconds();iv=setTimeout(()=>{tick();plan()},wait+5)};
  sec.addEventListener('change',()=>{tick();plan()});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){tick();plan()}else clearTimeout(iv)}).observe(r);
  tick();plan();r.__tick=tick}});
