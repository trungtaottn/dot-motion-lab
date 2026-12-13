/* 1 ── Lịch tháng có âm lịch */
(window.APPX3=window.APPX3||[]).push({g:'calendar',full:1,n:'Lịch tháng · có âm lịch, đi bằng phím mũi tên',d:'Lưới tháng với ngày âm lịch nhỏ dưới mỗi ngày (mùng 1 và ngày rằm in đậm), tên năm can chi ở tiêu đề. Mỗi ô hiện tối đa hai sự kiện, còn lại gộp thành "+2". Một điểm dừng Tab cho cả lưới: mũi tên đi ngày, Home/End về đầu/cuối tuần, PageUp/PageDown sang tháng, Enter chọn ngày. Mỗi ngày được đọc đủ: thứ, ngày, số sự kiện và ngày âm. Chọn ngày thì danh sách bên dưới đổi theo. Âm lịch tính bằng công thức thiên văn theo giờ Việt Nam, không cần bảng tra.',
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
});
