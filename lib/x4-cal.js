/* Application UI · Lịch & đặt chỗ. Tự viết, không thư viện.
   Bổ sung cho nhóm "Đặt lịch" của bộ doanh nghiệp nhỏ: ở đây là lịch cho ứng dụng (tháng, tuần, tìm giờ họp, đặt phòng/máy, lặp lại, lịch trong ngày).
   Âm lịch tính bằng thuật toán thiên văn công khai (trăng mới, kinh độ mặt trời, múi giờ +7), viết lại từ công thức. */
const X4C=`.c4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.c4-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}.c4-hd h4{margin:0;font-size:17px}.c4-nav{display:flex;gap:4px}
.c4-ib{width:34px;height:34px;border-radius:10px;border:1.5px solid #e2d8d2;background:#fff;cursor:pointer;font-size:16px;color:#1a1210;display:grid;place-items:center}.c4-ib:hover{background:#faf6f3}
.c4-ev{--h:#3d6b8a;background:color-mix(in srgb,var(--h) 14%,#fff);border-left:3px solid var(--h);color:#1a1210;border-radius:6px;font-size:12px;line-height:1.3;padding:2px 6px;text-align:left}
.c4-ev[data-c=r]{--h:#C81E16}.c4-ev[data-c=g]{--h:#2e6b3f}.c4-ev[data-c=a]{--h:#b0700a}.c4-ev[data-c=p]{--h:#6b4aa0}
.c4-pill{display:inline-block;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:99px;background:#faf6f3}.c4-pill.on{background:#C81E16;color:#fff}
.c4-tabs{display:flex;gap:4px}.c4-tabs button{border:1.5px solid #e2d8d2;background:#fff;border-radius:99px;padding:5px 12px;font:600 13px/1 inherit;cursor:pointer;color:#1a1210}.c4-tabs [aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}`;

(window.APPX3=window.APPX3||[]).push(

/* 1 ── Lịch tháng có âm lịch */
{g:'calendar',full:1,n:'Lịch tháng · có âm lịch, đi bằng phím mũi tên',d:'Lưới tháng với ngày âm lịch nhỏ dưới mỗi ngày (mùng 1 và ngày rằm in đậm), tên năm can chi ở tiêu đề. Mỗi ô hiện tối đa hai sự kiện, còn lại gộp thành "+2". Một điểm dừng Tab cho cả lưới: mũi tên đi ngày, Home/End về đầu/cuối tuần, PageUp/PageDown sang tháng, Enter chọn ngày. Mỗi ngày được đọc đủ: thứ, ngày, số sự kiện và ngày âm. Chọn ngày thì danh sách bên dưới đổi theo. Âm lịch tính bằng công thức thiên văn theo giờ Việt Nam, không cần bảng tra.',
 b:X4C,css:`.c4-mo{container-type:inline-size}.c4-mo table{width:100%;border-collapse:collapse;table-layout:fixed}.c4-mo th{font-size:12px;color:#7a6a64;font-weight:600;padding:4px 0}
.c4-mo td{border:1px solid #eee3dd;vertical-align:top;height:86px;padding:0}.c4-mo td>button{width:100%;height:100%;display:flex;flex-direction:column;align-items:stretch;gap:2px;border:0;background:#fff;padding:4px;cursor:pointer;text-align:left;font:inherit;color:#1a1210}
.c4-mo td>button:hover{background:#fcf9f7}.c4-mo td>button:focus-visible{outline:2px solid #C81E16;outline-offset:-2px}.c4-mo .out button{color:#b3a59e;background:#fcfaf9}
.c4-mo .dn{display:flex;justify-content:space-between;align-items:baseline;font-weight:700;font-size:13px}.c4-mo .dn small{font-weight:500;font-size:10.5px;color:#7a6a64}.c4-mo .dn small.k{color:#C81E16;font-weight:800}
.c4-mo .td .dn>span{background:#C81E16;color:#fff;border-radius:99px;min-width:22px;text-align:center;padding:1px 4px}.c4-mo [aria-selected=true]>button{box-shadow:inset 0 0 0 2px #1a1210}
.c4-mo .c4-ev{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11px}.c4-mo .more{font-size:11px;color:#6b5c56;font-weight:700}
.c4-mo-ag{margin-top:12px}.c4-mo-ag h5{margin:0 0 6px;font-size:14px}.c4-mo-ag ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}.c4-mo-ag li{display:grid;grid-template-columns:88px 1fr;gap:8px;align-items:center}.c4-mo-ag time{font-variant-numeric:tabular-nums;color:#6b5c56;font-size:13px}
@container (max-width:520px){.c4-mo td{height:54px}.c4-mo .c4-ev{display:none}.c4-mo .more{display:none}.c4-mo td.has button{background-image:radial-gradient(circle,#C81E16 2.5px,transparent 3px);background-size:8px 8px;background-position:50% 88%;background-repeat:no-repeat}}`,
 html:`<div class="px-s c4-mo" data-js="x4_month"><div class="c4-hd"><h4 aria-live="polite"><span class="c4-mo-t"></span> <span class="c4-pill c4-mo-cc"></span></h4><div class="c4-nav"><button type="button" class="c4-ib" data-m="-1" aria-label="Tháng trước">‹</button><button type="button" class="px-g c4-mo-today" style="min-height:34px">Hôm nay</button><button type="button" class="c4-ib" data-m="1" aria-label="Tháng sau">›</button></div></div>
<table role="grid" aria-labelledby="x4mo-cap"><caption id="x4mo-cap" class="c4-sr"></caption><thead><tr></tr></thead><tbody></tbody></table>
<div class="c4-mo-ag"><h5 aria-live="polite"></h5><ul></ul></div></div>`,
 js(r){
  const I=Math.floor,PI=Math.PI,dr=PI/180,TZ=7;
  const jd=(d,m,y)=>{const a=I((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+I((153*mm+2)/5)+365*yy+I(yy/4)-I(yy/100)+I(yy/400)-32045};
  const nm=k=>{const T=k/1236.85,T2=T*T,T3=T2*T,s=Math.sin;let J=2415020.75933+29.53058868*k+.0001178*T2-1.55e-7*T3+.00033*s((166.56+132.87*T-.009173*T2)*dr);
   const M=359.2242+29.10535608*k-.0000333*T2-3.47e-6*T3,P=306.0253+385.81691806*k+.0107306*T2+1.236e-5*T3,F=21.2964+390.67050646*k-.0016528*T2-2.39e-6*T3;
   let C=(.1734-.000393*T)*s(M*dr)+.0021*s(2*dr*M)-.4068*s(P*dr)+.0161*s(dr*2*P)-.0004*s(dr*3*P)+.0104*s(dr*2*F)-.0051*s(dr*(M+P))-.0074*s(dr*(M-P))+.0004*s(dr*(2*F+M))-.0004*s(dr*(2*F-M))-.0006*s(dr*(2*F+P))+.001*s(dr*(2*F-P))+.0005*s(dr*(2*P+M));
   const dt=T<-11?.001+.000839*T+.0002261*T2-8.45e-6*T3-8.1e-8*T*T3:-.000278+.000265*T+.000262*T2;return J+C-dt};
  const nmd=k=>I(nm(k)+.5+TZ/24);
  const sun=j=>{const T=(j-2451545)/36525,T2=T*T,M=357.5291+35999.0503*T-.0001559*T2-4.8e-7*T*T2,L0=280.46645+36000.76983*T+.0003032*T2;
   let L=(L0+(1.9146-.004817*T-1.4e-5*T2)*Math.sin(dr*M)+(.019993-.000101*T)*Math.sin(dr*2*M)+.00029*Math.sin(dr*3*M))*dr;return L-2*PI*I(L/(2*PI))};
  const sl=d=>I(sun(d-.5-TZ/24)/PI*6);
  const m11=y=>{const k=I((jd(31,12,y)-2415021)/29.530588853);let n=nmd(k);if(sl(n)>=9)n=nmd(k-1);return n};
  const leap=a=>{const k=I((a-2415021.076998695)/29.530588853+.5);let i=1,arc=sl(nmd(k+i)),last;do{last=arc;i++;arc=sl(nmd(k+i))}while(arc!==last&&i<14);return i-1};
  const lunar=(d,m,y)=>{const n=jd(d,m,y),k=I((n-2415021.076998695)/29.530588853);let ms=nmd(k+1);if(ms>n)ms=nmd(k);let a=m11(y),b=a,ly;
   if(a>=ms){ly=y;a=m11(y-1)}else{ly=y+1;b=m11(y+1)}const ld=n-ms+1,df=I((ms-a)/29);let lm=df+11,lp=0;if(b-a>365){const L=leap(a);if(df>=L){lm=df+10;if(df===L)lp=1}}
   if(lm>12)lm-=12;if(lm>=11&&df<4)ly-=1;return [ld,lm,ly,lp]};
  const CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'],CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
  const W=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ Nhật'],WS=['T2','T3','T4','T5','T6','T7','CN'];
  const t0=new Date();t0.setHours(0,0,0,0);const off=(n,h,mi)=>{const d=new Date(t0);d.setDate(d.getDate()+n);d.setHours(h,mi||0);return d};
  const EV=[[0,9,'Giao ban sản xuất','b'],[0,14,'Duyệt deck MES','r'],[0,16,'Gọi nhà cung cấp','g'],[1,10,'Audit line SMT 2','a'],[3,8,'Đào tạo ca mới','p'],[3,13,'Họp khách hàng','r'],[6,9,'Bảo trì định kỳ','a'],[-2,15,'Review sprint','b'],[9,9,'Kiểm kê kho','g'],[12,10,'Demo MOM','r']].map(([n,h,t,c])=>({d:off(n,h),t,c}));
  const key=d=>d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate(),byDay={};EV.forEach(e=>(byDay[key(e.d)]=byDay[key(e.d)]||[]).push(e));Object.values(byDay).forEach(L=>L.sort((a,b)=>a.d-b.d));
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const hm=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  let view=new Date(t0.getFullYear(),t0.getMonth(),1),sel=new Date(t0),foc=new Date(t0);
  r.querySelector('thead tr').innerHTML=WS.map((w,i)=>'<th scope="col"><abbr title="'+W[i]+'" style="text-decoration:none">'+w+'</abbr></th>').join('');
  const tb=r.querySelector('tbody');
  const same=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
  const draw=(moveFocus)=>{const y=view.getFullYear(),m=view.getMonth(),L=lunar(15,m+1,y);
   r.querySelector('.c4-mo-t').textContent='Tháng '+(m+1)+', '+y;r.querySelector('.c4-mo-cc').textContent='Năm '+CAN[(L[2]+6)%10]+' '+CHI[(L[2]+8)%12];r.querySelector('caption').textContent='Tháng '+(m+1)+' năm '+y;
   const start=new Date(y,m,1);start.setDate(1-((start.getDay()+6)%7));let h='';
   for(let w=0;w<6;w++){h+='<tr>';for(let i=0;i<7;i++){const d=new Date(start);d.setDate(start.getDate()+w*7+i);const l=lunar(d.getDate(),d.getMonth()+1,d.getFullYear()),E=byDay[key(d)]||[];
     const lt=l[0]===1?l[0]+'/'+l[1]+(l[3]?' nhuận':''):String(l[0]),lab=W[i]+', '+d.getDate()+' tháng '+(d.getMonth()+1)+(same(d,t0)?', hôm nay':'')+', '+(E.length?E.length+' sự kiện':'không có sự kiện')+', âm lịch '+(l[0]===1?'mùng 1':l[0]===15?'rằm':'ngày '+l[0])+' tháng '+l[1]+(l[3]?' nhuận':'');
     h+='<td role="gridcell" class="'+(d.getMonth()!==m?'out ':'')+(same(d,t0)?'td ':'')+(E.length?'has':'')+'" aria-selected="'+same(d,sel)+'"><button type="button" tabindex="'+(same(d,foc)?0:-1)+'" data-d="'+d.getTime()+'" aria-label="'+lab+'"><span class="dn" aria-hidden="true"><span>'+d.getDate()+'</span><small'+(l[0]===1||l[0]===15?' class="k"':'')+'>'+lt+'</small></span>'+E.slice(0,2).map(e=>'<span class="c4-ev" data-c="'+e.c+'" aria-hidden="true">'+hm(e.d)+' '+esc(e.t)+'</span>').join('')+(E.length>2?'<span class="more" aria-hidden="true">+'+(E.length-2)+'</span>':'')+'</button></td>'}h+='</tr>'}
   tb.innerHTML=h;agenda();if(moveFocus){const b=tb.querySelector('[tabindex="0"]');b&&b.focus()}};
  const agenda=()=>{const E=byDay[key(sel)]||[],l=lunar(sel.getDate(),sel.getMonth()+1,sel.getFullYear());
   r.querySelector('.c4-mo-ag h5').textContent=(same(sel,t0)?'Hôm nay, ':'')+W[(sel.getDay()+6)%7]+' '+sel.getDate()+'/'+(sel.getMonth()+1)+' · âm '+l[0]+'/'+l[1];
   r.querySelector('.c4-mo-ag ul').innerHTML=E.length?E.map(e=>'<li><time>'+hm(e.d)+'</time><span class="c4-ev" data-c="'+e.c+'">'+esc(e.t)+'</span></li>').join(''):'<li class="px-m" style="display:block">Không có lịch. Ngày trống.</li>'};
  const go=(d,focus)=>{foc=d;if(d.getMonth()!==view.getMonth()||d.getFullYear()!==view.getFullYear()){view=new Date(d.getFullYear(),d.getMonth(),1);draw(focus)}else{tb.querySelectorAll('button').forEach(b=>b.tabIndex=+b.dataset.d===d.getTime()?0:-1);focus&&tb.querySelector('[tabindex="0"]').focus()}};
  const addD=(n)=>{const d=new Date(foc);d.setDate(d.getDate()+n);return d},addM=n=>{const d=new Date(foc),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return d};
  tb.addEventListener('keydown',e=>{const k=e.key,dow=(foc.getDay()+6)%7;const m={ArrowLeft:()=>addD(-1),ArrowRight:()=>addD(1),ArrowUp:()=>addD(-7),ArrowDown:()=>addD(7),Home:()=>addD(-dow),End:()=>addD(6-dow),PageUp:()=>addM(e.shiftKey?-12:-1),PageDown:()=>addM(e.shiftKey?12:1)}[k];
   if(m){e.preventDefault();go(m(),true)}});
  tb.addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b)return;sel=new Date(+b.dataset.d);foc=new Date(sel);if(sel.getMonth()!==view.getMonth()){view=new Date(sel.getFullYear(),sel.getMonth(),1);draw(true)}else{tb.querySelectorAll('td').forEach(td=>td.setAttribute('aria-selected',String(td.firstChild===b)));go(sel,false);agenda()}});
  r.querySelectorAll('[data-m]').forEach(b=>b.addEventListener('click',()=>{view=new Date(view.getFullYear(),view.getMonth()+ +b.dataset.m,1);foc=new Date(view);draw(false)}));
  r.querySelector('.c4-mo-today').addEventListener('click',()=>{sel=new Date(t0);foc=new Date(t0);view=new Date(t0.getFullYear(),t0.getMonth(),1);draw(true)});
  r.__lunar=lunar;draw(false)}
},

/* 2 ── Lịch tuần */
{g:'calendar',full:1,n:'Lịch tuần · sự kiện chồng giờ tự chia cột, vạch giờ hiện tại',d:'Năm ngày làm việc từ 7 giờ tới 19 giờ, mở ra là cuộn sẵn tới 8 giờ. Sự kiện trùng giờ tự chia cột cạnh nhau thay vì đè lên nhau. Vạch đỏ chỉ giờ hiện tại, chỉ cập nhật khi lịch đang hiện trên màn hình. Mỗi sự kiện là một nút đọc đủ giờ, tên, chỗ; đi giữa các sự kiện bằng mũi tên (trái/phải đổi ngày, lên/xuống đổi giờ). Chọn một sự kiện thì chi tiết hiện ngay dưới lịch.',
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
},

/* 3 ── Tìm giờ họp nhiều múi giờ */
{g:'calendar',n:'Tìm giờ họp · nhiều người, nhiều múi giờ',d:'Ba người ở TP.HCM, Tokyo và Berlin. Mỗi hàng là giờ làm việc của từng người quy về giờ của bạn, khoảng bận gạch chéo. Máy tự tìm các khung mọi người đều rảnh trong giờ làm, mỗi gợi ý ghi giờ địa phương của từng người. Đổi ngày thì tính lại múi giờ, kể cả lúc Berlin đổi giờ mùa hè. Đổi thời lượng 30 hoặc 60 phút thì gợi ý đổi theo.',
 b:X4C,css:`.c4-ft-ax,.c4-ft-row{display:grid;grid-template-columns:92px 1fr;gap:8px;align-items:center}.c4-ft-ax div{position:relative;height:16px}.c4-ft-ax span{position:absolute;translate:-50% 0;font-size:10.5px;color:#7a6a64;font-variant-numeric:tabular-nums}
.c4-ft-row{margin:6px 0}.c4-ft-row>b{font-size:13px;line-height:1.2}.c4-ft-row>b small{display:block;font-weight:500;color:#7a6a64;font-size:11.5px}.c4-ft-tr{position:relative;height:26px;border-radius:7px;background:#f4eeea;overflow:hidden}
.c4-ft-tr i{position:absolute;top:0;bottom:0;background:#d9ebdf}.c4-ft-tr s{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(135deg,#c9b8ae 0 3px,#efe6e1 3px 7px);text-decoration:none}
.c4-ft-tr u{position:absolute;top:0;bottom:0;border:2px solid #C81E16;border-radius:5px;text-decoration:none}
.c4-ft ol{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}.c4-ft ol button{width:100%;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;border:1.5px solid #e2d8d2;background:#fff;border-radius:10px;padding:9px 12px;cursor:pointer;font:inherit;color:#1a1210;text-align:left}
.c4-ft ol button[aria-pressed=true]{border-color:#1a1210;box-shadow:inset 0 0 0 1px #1a1210}.c4-ft ol small{color:#6b5c56;font-size:12.5px}`,
 html:`<div class="px-s c4-ft" data-js="x4_findtime"><div class="c4-hd"><h4>Tìm giờ họp chung</h4><div class="f4-row" style="display:flex;gap:8px;align-items:center"><label class="c4-sr" for="x4ft-d">Ngày</label><input class="px-in" type="date" id="x4ft-d" style="width:auto"><div class="c4-tabs" role="group" aria-label="Thời lượng"><button type="button" data-l="30" aria-pressed="true">30 phút</button><button type="button" data-l="60" aria-pressed="false">60 phút</button></div></div></div>
<div class="c4-ft-ax" aria-hidden="true"><span></span><div></div></div><div class="c4-ft-rows"></div><p class="px-m c4-ft-n" style="margin:10px 0 0;font-size:13px" aria-live="polite"></p><ol></ol></div>`,
 js(r){
  const ME='Asia/Ho_Chi_Minh',P=[{n:'Bạn',c:'TP.HCM',tz:ME,busy:[[9,10.5],[13,14]]},{n:'Kenji',c:'Tokyo',tz:'Asia/Tokyo',busy:[[10,11],[16,17]]},{n:'Lena',c:'Berlin',tz:'Europe/Berlin',busy:[[9,9.5]]}];
  const offMin=(tz,d)=>{try{const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(d).reduce((o,x)=>(o[x.type]=x.value,o),{});
   return (Date.UTC(+p.year,p.month-1,+p.day,+p.hour%24,+p.minute)-d.getTime())/60000}catch(_){return {'Asia/Tokyo':540,'Europe/Berlin':60}[tz]||420}};
  const di=r.querySelector('#x4ft-d'),rows=r.querySelector('.c4-ft-rows'),ol=r.querySelector('ol');let len=30,pick=-1;
  const today=new Date();di.value=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
  const A=6,Z=24,pct=h=>((h-A)/(Z-A)*100).toFixed(2)+'%',hm=h=>{h=((h%24)+24)%24;return String(Math.floor(h)).padStart(2,'0')+':'+String(Math.round(h%1*60)).padStart(2,'0')};
  r.querySelector('.c4-ft-ax div').innerHTML=[6,9,12,15,18,21].map(h=>'<span style="left:'+pct(h)+'">'+h+'h</span>').join('');
  const calc=()=>{const [y,m,d]=di.value.split('-').map(Number),noon=new Date(Date.UTC(y,(m||1)-1,d||1,5)),me=offMin(ME,noon);
   P.forEach(p=>{p.sh=(me-offMin(p.tz,noon))/60;p.work=[9+p.sh,18+p.sh];p.b=p.busy.map(([a,b])=>[a+p.sh,b+p.sh])});
   const S=[];for(let h=A;h+len/60<=Z;h+=.5){const e=h+len/60;if(P.every(p=>h>=p.work[0]&&e<=p.work[1]&&!p.b.some(([a,b])=>h<b&&e>a)))S.push(h)}return S};
  const draw=()=>{const S=calc();pick=Math.min(pick,S.length-1);
   rows.innerHTML=P.map(p=>'<div class="c4-ft-row"><b>'+p.n+'<small>'+p.c+' · '+(p.sh===0?'giờ của bạn':(p.sh<0?'+':'−')+Math.abs(p.sh)+' giờ')+'</small></b><div class="c4-ft-tr" role="img" aria-label="'+p.n+' làm việc '+hm(9)+' tới '+hm(18)+' giờ '+p.c+', tức '+hm(p.work[0])+' tới '+hm(p.work[1])+' giờ của bạn'+(p.b.length?', bận '+p.b.map(([a,b])=>hm(a)+' tới '+hm(b)).join(' và '):'')+'"><i style="left:'+pct(Math.max(A,p.work[0]))+';width:calc('+pct(Math.min(Z,p.work[1]))+' - '+pct(Math.max(A,p.work[0]))+')"></i>'+p.b.map(([a,b])=>'<s style="left:'+pct(a)+';width:calc('+pct(b)+' - '+pct(a)+')"></s>').join('')+(pick>=0?'<u style="left:'+pct(S[pick])+';width:calc('+pct(S[pick]+len/60)+' - '+pct(S[pick])+')"></u>':'')+'</div></div>').join('');
   r.querySelector('.c4-ft-n').textContent=S.length?'Có '+S.length+' khung '+len+' phút mọi người đều rảnh, tính theo giờ của bạn.':'Không có khung '+len+' phút nào cả ba cùng rảnh trong giờ làm. Thử 30 phút, hoặc ngày khác.';
   ol.innerHTML=S.slice(0,5).map((h,i)=>'<li><button type="button" data-k="'+i+'" aria-pressed="'+(i===pick)+'"><b>'+hm(h)+'–'+hm(h+len/60)+'</b><small>'+P.slice(1).map(p=>p.n+' '+hm(h-p.sh)).join(' · ')+'</small></button></li>').join('')};
  r.querySelector('.c4-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;len=+b.dataset.l;r.querySelectorAll('[data-l]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));pick=-1;draw()});
  ol.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;pick=+b.dataset.k;draw();ol.querySelector('[data-k="'+pick+'"]').focus()});
  di.addEventListener('change',()=>{pick=-1;draw()});draw()}
},

/* 4 ── Đặt phòng / máy theo dải giờ */
{g:'calendar',full:1,n:'Đặt phòng, máy theo dải giờ · chọn bằng chuột hoặc phím',d:'Mỗi hàng là một phòng họp hoặc một máy, cột là nửa giờ từ 8 tới 18 giờ. Bấm ô trống để chọn, bấm ô khác cùng hàng để kéo dài; hoặc dùng phím: một điểm dừng Tab cho cả bảng, mũi tên để đi, Space chọn, Shift + mũi tên để kéo dài. Chọn trúng giờ đã có người đặt thì báo rõ trùng với lịch nào. Phòng không đủ chỗ cho số người họp thì mờ đi và ghi lý do.',
 b:X4C,css:`.c4-rs-w{overflow-x:auto;border:1px solid #eee3dd;border-radius:12px}.c4-rs table{border-collapse:separate;border-spacing:0;min-width:640px;width:100%}
.c4-rs th{font-size:11.5px;font-weight:600;color:#7a6a64;padding:4px 0;text-align:left}.c4-rs thead th{position:relative}.c4-rs thead th span{position:absolute;translate:-50% 0}
.c4-rs tbody th{position:sticky;left:0;background:#fff;z-index:1;padding:6px 10px;font-size:13px;color:#1a1210;white-space:nowrap;border-right:1px solid #eee3dd;min-width:120px}.c4-rs tbody th small{display:block;color:#7a6a64;font-weight:500}
.c4-rs td{height:40px;padding:0;border-left:1px solid #f4eeea;border-top:1px solid #f4eeea;position:relative}.c4-rs td:nth-child(odd){border-left-color:#e6dad3}
.c4-rs td>button{position:absolute;inset:3px 1px;border:0;border-radius:4px;background:transparent;cursor:pointer;padding:0}.c4-rs td>button:hover{background:#faf1ec}.c4-rs td>button:focus-visible{outline:2px solid #1a1210;outline-offset:0;z-index:2}
.c4-rs td.bk>button{background:repeating-linear-gradient(135deg,#d8c9c0 0 3px,#efe6e1 3px 7px);cursor:not-allowed}.c4-rs td.bk>button[data-first]::after{content:attr(data-first);position:absolute;left:4px;top:50%;translate:0 -50%;font-size:10.5px;font-weight:700;white-space:nowrap;color:#4a3d38;background:#fff;border-radius:4px;padding:1px 4px;z-index:1}
.c4-rs td.sel>button{background:#1a1210}.c4-rs td.bad>button{background:#C81E16}.c4-rs tr.no th,.c4-rs tr.no td{opacity:.45}
.c4-rs-ft{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px}.c4-rs-msg{font-size:14px;margin:0}.c4-rs-msg.er{color:#b3261e}`,
 html:`<div class="px-s c4-rs" data-js="x4_rooms"><div class="c4-hd"><h4>Đặt phòng và máy hôm nay</h4><label style="display:flex;gap:6px;align-items:center;font-size:13px;font-weight:600">Số người <input class="px-in" type="number" min="1" max="30" value="6" style="width:70px" aria-describedby="x4rs-h"></label></div><p class="c4-sr" id="x4rs-h">Phòng ít chỗ hơn số người sẽ bị mờ.</p>
<div class="c4-rs-w"><table role="grid" aria-label="Lịch đặt phòng, cột là nửa giờ từ 8 tới 18 giờ"><thead><tr><th></th></tr></thead><tbody></tbody></table></div>
<div class="c4-rs-ft"><p class="c4-rs-msg" aria-live="polite">Chọn một ô trống để bắt đầu.</p><button type="button" class="px-b c4-rs-go" disabled>Đặt</button></div></div>`,
 js(r){
  const R=[{n:'Phòng họp A',c:12,b:[[2,4,'Giao ban'],[12,15,'Đào tạo']]},{n:'Phòng họp B',c:6,b:[[4,6,'Phỏng vấn'],[10,11,'1-1']]},{n:'Phòng nhỏ C',c:3,b:[[0,2,'Gọi khách']]},{n:'Line SMT 2',c:0,u:'máy',b:[[6,10,'Chạy lô 2612'],[16,18,'Bảo trì']]}];
  const N=20,lbl=k=>{const h=8+k/2;return String(Math.floor(h)).padStart(2,'0')+':'+(k%2?'30':'00')};
  const tb=r.querySelector('tbody'),msg=r.querySelector('.c4-rs-msg'),go=r.querySelector('.c4-rs-go'),ppl=r.querySelector('input[type=number]');
  r.querySelector('thead tr').innerHTML+=[...Array(N)].map((_,k)=>'<th scope="col">'+(k%2?'':'<span>'+(8+k/2)+'h</span>')+'<span class="c4-sr">'+lbl(k)+'</span></th>').join('');
  const owner=(ri,k)=>R[ri].b.find(([a,b])=>k>=a&&k<b);
  tb.innerHTML=R.map((x,ri)=>'<tr data-r="'+ri+'"><th scope="row">'+x.n+'<small>'+(x.u?'Máy':x.c+' chỗ')+'</small></th>'+[...Array(N)].map((_,k)=>{const o=owner(ri,k);return '<td role="gridcell" class="'+(o?'bk':'')+'"><button type="button" tabindex="-1" data-k="'+k+'"'+(o&&o[0]===k?' data-first="'+o[2]+'"':'')+' aria-label="'+x.n+', '+lbl(k)+' tới '+lbl(k+1)+(o?', đã đặt: '+o[2]:', trống')+'"></button></td>'}).join('')+'</tr>').join('');
  let cur=[0,0],sel=null;const cell=(ri,k)=>tb.querySelector('tr[data-r="'+ri+'"] [data-k="'+k+'"]');cell(0,0).tabIndex=0;
  const fit=ri=>R[ri].u||R[ri].c>=+ppl.value;
  const paint=()=>{tb.querySelectorAll('td').forEach(td=>td.classList.remove('sel','bad'));if(!sel){go.disabled=true;return}const [ri,a,b]=sel,clash=R[ri].b.find(([x,y])=>a<y&&b>x);
   for(let k=a;k<b;k++)cell(ri,k).parentNode.classList.add(clash?'bad':'sel');
   if(clash){msg.className='c4-rs-msg er';msg.textContent='Trùng với "'+clash[2]+'" '+lbl(clash[0])+'–'+lbl(clash[1])+' ở '+R[ri].n+'. Chọn giờ khác.';go.disabled=true;return}
   if(!fit(ri)){msg.className='c4-rs-msg er';msg.textContent=R[ri].n+' chỉ có '+R[ri].c+' chỗ, ít hơn '+ppl.value+' người.';go.disabled=true;return}
   msg.className='c4-rs-msg';msg.textContent=R[ri].n+', '+lbl(a)+'–'+lbl(b)+' ('+((b-a)*30)+' phút).';go.disabled=false;go.textContent='Đặt '+R[ri].n+' '+lbl(a)+'–'+lbl(b)};
  const move=(ri,k,focus)=>{ri=Math.max(0,Math.min(R.length-1,ri));k=Math.max(0,Math.min(N-1,k));cell(...cur).tabIndex=-1;cur=[ri,k];const c=cell(ri,k);c.tabIndex=0;focus&&c.focus()};
  const choose=(ri,k,extend)=>{if(extend&&sel&&sel[0]===ri){const anchor=sel[3];sel=[ri,Math.min(anchor,k),Math.max(anchor,k)+1,anchor]}else{if(owner(ri,k)){msg.className='c4-rs-msg er';msg.textContent='Giờ này đã có lịch "'+owner(ri,k)[2]+'".';sel=null;paint();return}sel=[ri,k,k+1,k]}paint()};
  tb.addEventListener('focusin',e=>{const b=e.target.closest('[data-k]');if(b){const ri=+b.closest('tr').dataset.r,k=+b.dataset.k;if(ri!==cur[0]||k!==cur[1]){cell(...cur).tabIndex=-1;cur=[ri,k];b.tabIndex=0}}});
  tb.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const ri=+b.closest('tr').dataset.r,k=+b.dataset.k;move(ri,k,false);choose(ri,k,!!sel&&sel[0]===ri&&!e.altKey)});
  tb.addEventListener('keydown',e=>{const [ri,k]=cur,M={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0],Home:[0,-k],End:[0,N-1-k]}[e.key];
   if(M){e.preventDefault();move(ri+M[0],k+M[1],true);if(e.shiftKey&&M[0]===0)choose(cur[0],cur[1],true)}else if(e.key===' '||e.key==='Enter'){e.preventDefault();choose(ri,k,false)}else if(e.key==='Escape'){sel=null;paint();msg.className='c4-rs-msg';msg.textContent='Đã bỏ chọn.'}});
  const fitRows=()=>tb.querySelectorAll('tr').forEach((tr,ri)=>{tr.classList.toggle('no',!fit(ri));tr.querySelector('th small').textContent=R[ri].u?'Máy':R[ri].c+' chỗ'+(fit(ri)?'':' · không đủ')});
  ppl.addEventListener('input',()=>{fitRows();paint()});
  go.addEventListener('click',()=>{if(!sel)return;const [ri,a,b]=sel;R[ri].b.push([a,b,'Bạn đặt']);for(let k=a;k<b;k++){const c=cell(ri,k);c.parentNode.classList.add('bk');c.setAttribute('aria-label',R[ri].n+', '+lbl(k)+' tới '+lbl(k+1)+', đã đặt: Bạn đặt');if(k===a)c.dataset.first='Bạn đặt'}
   sel=null;paint();msg.className='c4-rs-msg';msg.textContent='✓ Đã đặt '+R[ri].n+' '+lbl(a)+'–'+lbl(b)+'.';go.textContent='Đặt'});
  fitRows()}
},

/* 5 ── Lặp lại sự kiện */
{g:'calendar',n:'Lặp lại sự kiện · câu tóm tắt dễ hiểu và 6 lần tới',d:'Chọn hằng ngày, hằng tuần hoặc hằng tháng; cách mấy tuần một lần; những thứ nào trong tuần; tháng thì theo ngày 31 hay theo "thứ Năm tuần thứ ba". Kết thúc: không bao giờ, sau mấy lần, hoặc tới ngày nào. Bên dưới là câu tóm tắt đọc như người nói ("Cách 2 tuần, vào Thứ Hai và Thứ Tư, 10 lần") và 6 lần tới tính sẵn. Tháng không có ngày 31 thì nói rõ là bỏ qua tháng đó, không tự dời.',
 b:X4C,css:`.c4-rr{max-width:460px;margin:auto}.c4-rr .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px}.c4-rr .row>span{font-weight:700;font-size:13.5px}
.c4-rr-wd{display:flex;gap:4px;border:0;padding:0;margin:0 0 12px}.c4-rr-wd legend{font-weight:700;font-size:13.5px;margin-bottom:6px;padding:0}.c4-rr-wd label{position:relative}.c4-rr-wd input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.c4-rr-wd span{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;border:1.5px solid #e2d8d2;font-weight:700;font-size:12.5px;background:#fff}.c4-rr-wd input:checked+span{background:#1a1210;color:#fff;border-color:#1a1210}.c4-rr-wd input:focus-visible+span{outline:2px solid #C81E16;outline-offset:2px}
.c4-rr-en{border:0;padding:0;margin:0 0 12px;display:grid;gap:6px}.c4-rr-en legend{font-weight:700;font-size:13.5px;padding:0;margin-bottom:4px}.c4-rr-en label{display:flex;gap:8px;align-items:center;min-height:36px}.c4-rr-en input[type=radio]{accent-color:#1a1210;width:17px;height:17px;margin:0}
.c4-rr-out{border-radius:12px;background:#faf6f3;padding:12px}.c4-rr-out p{margin:0 0 6px;font-weight:700}.c4-rr-out ol{margin:0;padding-left:20px;font-size:13.5px;font-variant-numeric:tabular-nums}.c4-rr-out .w{color:#7a4b00;font-size:12.5px;margin-top:6px}`,
 html:`<form class="px-s c4-rr" data-js="x4_rrule"><h4 style="margin:0 0 10px;font-size:17px">Lặp lại lịch "Giao ban sản xuất"</h4>
<div class="row"><span>Bắt đầu</span><label class="c4-sr" for="x4rr-s">Ngày bắt đầu</label><input class="px-in" type="date" id="x4rr-s" style="width:auto"></div>
<div class="row"><span id="x4rr-el">Lặp</span><label class="c4-sr" for="x4rr-n">Cách mấy</label><input class="px-in" type="number" id="x4rr-n" min="1" max="30" value="1" style="width:70px" aria-describedby="x4rr-el"><label class="c4-sr" for="x4rr-f">Đơn vị</label><select class="px-in" id="x4rr-f" style="width:auto"><option value="d">ngày</option><option value="w" selected>tuần</option><option value="m">tháng</option></select><span style="font-weight:500">một lần</span></div>
<fieldset class="c4-rr-wd"><legend>Vào các thứ</legend></fieldset>
<div class="row c4-rr-mo" hidden><label class="c4-sr" for="x4rr-mm">Trong tháng</label><select class="px-in" id="x4rr-mm" style="width:auto"></select></div>
<fieldset class="c4-rr-en"><legend>Kết thúc</legend><label><input type="radio" name="x4rr-e" value="n" checked>Không bao giờ</label><label><input type="radio" name="x4rr-e" value="c">Sau <input class="px-in" type="number" id="x4rr-c" min="1" max="99" value="10" style="width:64px" aria-label="Số lần"> lần</label><label><input type="radio" name="x4rr-e" value="u">Tới ngày <input class="px-in" type="date" id="x4rr-u" style="width:auto" aria-label="Ngày kết thúc"></label></fieldset>
<div class="c4-rr-out" aria-live="polite"><p></p><ol></ol><div class="w"></div></div></form>`,
 js(r){
  const W=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ Nhật'],S=['T2','T3','T4','T5','T6','T7','CN'],ORD=['thứ nhất','thứ hai','thứ ba','thứ tư','cuối cùng'];
  const $=s=>r.querySelector(s),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),parse=v=>{const [y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d)};
  const t=new Date();t.setHours(0,0,0,0);$('#x4rr-s').value=iso(t);const u=new Date(t);u.setMonth(u.getMonth()+3);$('#x4rr-u').value=iso(u);
  $('.c4-rr-wd').insertAdjacentHTML('beforeend',S.map((s,i)=>'<label><input type="checkbox" value="'+i+'"'+(i===(t.getDay()+6)%7?' checked':'')+' aria-label="'+W[i]+'"><span aria-hidden="true">'+s+'</span></label>').join(''));
  const dow=d=>(d.getDay()+6)%7;
  const mm=()=>{const s=parse($('#x4rr-s').value),n=Math.ceil(s.getDate()/7),last=s.getDate()+7>new Date(s.getFullYear(),s.getMonth()+1,0).getDate();
   const v=$('#x4rr-mm').value;$('#x4rr-mm').innerHTML='<option value="d">Vào ngày '+s.getDate()+'</option><option value="n">Vào '+W[dow(s)]+' tuần '+ORD[n-1>3?3:n-1]+'</option>'+(last?'<option value="l">Vào '+W[dow(s)]+' cuối cùng</option>':'');if(v&&$('#x4rr-mm option[value="'+v+'"]'))$('#x4rr-mm').value=v};
  const calc=()=>{const s=parse($('#x4rr-s').value),f=$('#x4rr-f').value,n=Math.max(1,parseInt($('#x4rr-n').value,10)||1),end=r.querySelector('[name=x4rr-e]:checked').value,cnt=Math.max(1,parseInt($('#x4rr-c').value,10)||1),until=parse($('#x4rr-u').value);
   let wd=[...r.querySelectorAll('.c4-rr-wd input:checked')].map(i=>+i.value);if(!wd.length)wd=[dow(s)];const mode=$('#x4rr-mm').value||'d';const out=[],skip=[];
   const ok=d=>!(end==='u'&&d>until)&&!(end==='c'&&out.length>=cnt);
   if(f==='d'){for(let d=new Date(s);out.length<6&&ok(d);d.setDate(d.getDate()+n))out.push(new Date(d))}
   else if(f==='w'){const m0=new Date(s);m0.setDate(s.getDate()-dow(s));for(let w=0;w<400&&out.length<6;w+=n){for(const k of wd.sort((a,b)=>a-b)){const d=new Date(m0);d.setDate(m0.getDate()+w*7+k);if(d<s)continue;if(!ok(d)||out.length>=6)break;out.push(d)}if(!ok(new Date(m0.getTime()+(w+n)*864e5*7)))break}}
   else{const D=s.getDate(),k=Math.ceil(D/7)-1,wk=dow(s);for(let i=0;i<120&&out.length<6;i+=n){const y=s.getFullYear(),m=s.getMonth()+i,ml=new Date(y,m+1,0).getDate();let d;
     if(mode==='d'){if(D>ml){if((end==='c'&&out.length>=cnt)||(end==='u'&&new Date(y,m,1)>until))break;skip.push((new Date(y,m,1).getMonth()+1)+'/'+new Date(y,m,1).getFullYear());continue}d=new Date(y,m,D)}
     else if(mode==='l'){d=new Date(y,m,ml);while(dow(d)!==wk)d.setDate(d.getDate()-1)}else{d=new Date(y,m,1);while(dow(d)!==wk)d.setDate(d.getDate()+1);d.setDate(d.getDate()+7*Math.min(k,3));if(d.getMonth()!==new Date(y,m,1).getMonth())continue}
     if(!ok(d))break;out.push(d)}}
   const unit={d:'ngày',w:'tuần',m:'tháng'}[f],every=n===1?{d:'Hằng ngày',w:'Hằng tuần',m:'Hằng tháng'}[f]:'Cách '+n+' '+unit+' một lần';
   const what=f==='w'?', vào '+(wd.length===5&&wd.every(x=>x<5)?'các ngày trong tuần':wd.map(i=>W[i]).join(wd.length>2?', ':' và ').replace(/, ([^,]*)$/,' và $1')):f==='m'?', '+$('#x4rr-mm').selectedOptions[0].textContent.replace(/^Vào/,'vào'):'';
   const fin=end==='c'?', '+cnt+' lần':end==='u'?', tới hết '+until.getDate()+'/'+(until.getMonth()+1)+'/'+until.getFullYear():', không kết thúc';
   $('.c4-rr-out p').textContent=every+what+fin+'.';
   $('.c4-rr-out ol').innerHTML=out.map(d=>'<li>'+W[dow(d)]+', '+d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear()+'</li>').join('')||'<li>Không còn lần nào, kiểm tra ngày kết thúc.</li>';
   $('.c4-rr-out .w').textContent=skip.length?'Bỏ qua tháng '+skip.slice(0,3).join(', ')+' vì không có ngày '+s.getDate()+'. Muốn ngày cuối tháng thì chọn "'+W[dow(s)]+' cuối cùng" hoặc đổi ngày bắt đầu.':'';
   $('.c4-rr-wd').hidden=f!=='w';$('.c4-rr-mo').hidden=f!=='m'};
  let touched=false;const sync=()=>{if(touched)return;const k=dow(parse($('#x4rr-s').value));r.querySelectorAll('.c4-rr-wd input').forEach(i=>i.checked=+i.value===k)};
  r.addEventListener('input',e=>{if(e.target.closest('.c4-rr-wd'))touched=true;if(e.target.id==='x4rr-s'){mm();sync()}if(e.target.id==='x4rr-c')r.querySelector('[name=x4rr-e][value=c]').checked=true;if(e.target.id==='x4rr-u')r.querySelector('[name=x4rr-e][value=u]').checked=true;calc()});
  r.addEventListener('change',e=>{if(e.target.closest('.c4-rr-wd'))touched=true;if(e.target.id==='x4rr-s'){mm();sync()}calc()});r.addEventListener('submit',e=>e.preventDefault());mm();calc()}
},

/* 6 ── Lịch trong ngày */
{g:'calendar',n:'Lịch trong ngày · đang diễn ra, sắp tới, nút vào họp mở trước 5 phút',d:'Danh sách theo ngày với tiêu đề dính trên đầu khi cuộn (Hôm nay, Ngày mai, Thứ Năm…). Lịch đang diễn ra có thanh tiến độ và còn bao nhiêu phút. Nút "Vào họp" chỉ bật từ 5 phút trước giờ họp, trước đó ghi "mở lúc 13:55". Lịch đã qua được ẩn, có nút hiện lại. Cập nhật mỗi phút và chỉ khi danh sách đang hiện trên màn hình.',
 b:X4C,css:`.c4-ag{max-width:460px;margin:auto}.c4-ag-sc{max-height:380px;overflow:auto;overscroll-behavior:contain;margin:0 -4px;padding:0 4px}
.c4-ag h5{position:sticky;top:0;z-index:1;margin:0;padding:8px 0 6px;background:#fff;font-size:13px;color:#6b5c56;display:flex;justify-content:space-between}.c4-ag h5 b{color:#1a1210}
.c4-ag ul{list-style:none;margin:0 0 6px;padding:0;display:grid;gap:6px}.c4-ag li{display:grid;grid-template-columns:64px 1fr auto;gap:10px;align-items:center;padding:9px 10px;border-radius:12px;border:1.5px solid #eee3dd}
.c4-ag time{font-variant-numeric:tabular-nums;font-size:13px;font-weight:700;line-height:1.25}.c4-ag time small{display:block;font-weight:500;color:#7a6a64}.c4-ag li b{display:block;font-size:14px}.c4-ag li span>small{color:#6b5c56}
.c4-ag li.now{border-color:#C81E16;background:#fff8f7}.c4-ag li.past{opacity:.55}.c4-ag-pg{height:4px;border-radius:2px;background:#f3dcd9;margin-top:6px;overflow:hidden}.c4-ag-pg i{display:block;height:100%;background:#C81E16;transform-origin:0 50%}
.c4-ag li .px-b,.c4-ag li .px-g{min-height:34px;padding:0 12px;font-size:13px}.c4-ag li [aria-disabled=true]{opacity:.5;cursor:not-allowed}`,
 html:`<div class="px-s c4-ag" data-js="x4_agenda"><div class="c4-hd"><h4>Lịch của bạn</h4><button type="button" class="c4-ag-past" aria-pressed="false" style="background:none;border:0;text-decoration:underline;font-weight:600;cursor:pointer;color:#1a1210">Hiện lịch đã qua</button></div><div class="c4-ag-sc" tabindex="0" aria-label="Danh sách lịch"></div><p class="c4-sr" role="status"></p></div>`,
 js(r){
  const W=['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],now0=Date.now(),M=6e4;
  // lịch xếp theo giờ thật: một cái vừa xong, một cái đang chạy, một cái sắp tới trong 3 phút, còn lại rải ra các ngày sau
  const E=[[-95,-35,'Giao ban sản xuất','Phòng A',0],[-20,25,'Rà KPI tháng','Online',1],[3,33,'Gọi khách hàng Samsung EMS','Online',1],[120,180,'Duyệt deck MES','Phòng B',0],[60*24+60,60*24+120,'Audit line SMT 2','Xưởng 2',0],[60*24+300,60*24+330,'1-1 với trưởng ca','Online',1],[60*72,60*72+90,'Demo MOM cho khách','Online',1]].map(([a,b,t,p,o])=>({s:now0+a*M,e:now0+b*M,t,p,o}));
  const sc=r.querySelector('.c4-ag-sc'),live=r.querySelector('[role=status]'),pb=r.querySelector('.c4-ag-past');let showPast=false,iv=0,lastNow='';
  const hm=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')},esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const day0=ms=>{const d=new Date(ms);d.setHours(0,0,0,0);return d.getTime()};
  const label=ms=>{const n=Math.round((day0(ms)-day0(Date.now()))/864e5),d=new Date(ms);return n===0?'Hôm nay':n===1?'Ngày mai':W[d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)};
  const draw=()=>{const t=Date.now(),G={};E.filter(e=>showPast||e.e>t).forEach(e=>(G[day0(e.s)]=G[day0(e.s)]||[]).push(e));
   const cur=E.find(e=>e.s<=t&&e.e>t);
   sc.innerHTML=Object.keys(G).sort().map(k=>'<h5><b>'+label(+k)+'</b><span>'+G[k].length+' lịch</span></h5><ul>'+G[k].map(e=>{const past=e.e<=t,on=e.s<=t&&!past,open=e.s-5*M<=t&&!past,left=Math.ceil((e.e-t)/M),inMin=Math.ceil((e.s-t)/M);
     return '<li class="'+(on?'now':past?'past':'')+'"><time>'+hm(e.s)+'<small>'+hm(e.e)+'</small></time><span><b>'+esc(e.t)+'</b><small>'+esc(e.p)+(on?' · còn '+left+' phút':!past&&inMin<=60?' · sau '+inMin+' phút':'')+'</small>'+(on?'<div class="c4-ag-pg" role="progressbar" aria-label="Đã qua" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round((t-e.s)/(e.e-e.s)*100)+'"><i style="transform:scaleX('+((t-e.s)/(e.e-e.s)).toFixed(3)+')"></i></div>':'')+'</span>'+
      (e.o&&!past?'<button type="button" class="'+(open?'px-b':'px-g')+'" aria-disabled="'+!open+'" data-t="'+esc(e.t)+'"'+(open?'':' aria-describedby="x4ag-w'+e.s+'"')+'>Vào họp</button>'+(open?'':'<span class="c4-sr" id="x4ag-w'+e.s+'">mở lúc '+hm(e.s-5*M)+'</span>'):'<span></span>')+'</li>'}).join('')+'</ul>').join('')||'<p class="px-m">Không còn lịch nào. Bật "Hiện lịch đã qua" để xem lại.</p>';
   const nk=cur?cur.t:'';if(nk!==lastNow){lastNow=nk;if(nk)live.textContent='Đang diễn ra: '+nk}};
  sc.addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;if(b.getAttribute('aria-disabled')==='true'){live.textContent='';setTimeout(()=>live.textContent='Phòng họp "'+b.dataset.t+'" chưa mở. '+b.nextElementSibling.textContent+'.',30);return}live.textContent='Bản mẫu: mở phòng họp "'+b.dataset.t+'".'});
  pb.addEventListener('click',()=>{showPast=!showPast;pb.setAttribute('aria-pressed',String(showPast));pb.textContent=showPast?'Ẩn lịch đã qua':'Hiện lịch đã qua';draw()});
  const on=v=>{clearInterval(iv);iv=0;if(v&&!document.hidden){draw();iv=setInterval(draw,30000)}};
  if('IntersectionObserver' in window)new IntersectionObserver(es=>on(es[es.length-1].isIntersecting)).observe(r);else on(true);
  document.addEventListener('visibilitychange',()=>on(!document.hidden));draw()}
}
);
