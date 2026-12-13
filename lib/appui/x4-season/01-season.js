/* 1 ── Chủ đề tự đổi theo dịp */
(window.APPX3=window.APPX3||[]).push({g:'seasonal',full:1,n:'Chủ đề tự đổi theo dịp · Tết theo lịch âm, đếm ngược, can chi',d:'Trang tự mặc áo theo ngày: từ 23 tháng Chạp (ông Công ông Táo) tới mùng 10 Tết là chủ đề Tết, 1 tới 16 tháng Tám âm là Trung thu, tháng 12 là Noel, tuần Black Friday là Sale. Ngày âm tính tại chỗ theo giờ Việt Nam, không gọi máy chủ. Có đếm ngược tới dịp kế tiếp và tên năm can chi. Chip cho xem trước từng chủ đề. Màu chữ được kiểm tỷ lệ tương phản ngay trên khung. Hoa rơi, tuyết rơi có nút dừng (WCAG 2.2.2) và không chạy khi bật giảm chuyển động.',
 b:X4S,css:`.s4-th .info{display:flex;gap:10px 18px;flex-wrap:wrap;align-items:center;font-size:13.5px;margin:10px 0}.s4-th .info b{font-weight:700}
.s4-th .stage{--bg:#f4eeea;--fg:#1a1210;--ac:#1a1210;--ac2:#C81E16;--on:#fff;position:relative;overflow:hidden;border-radius:18px;background:var(--bg);color:var(--fg);padding:clamp(20px,4vw,40px);min-height:250px;transition:background .5s,color .5s;isolation:isolate}
.s4-th .stage h4{font:800 clamp(24px,4vw,38px)/1.1 system-ui,sans-serif;margin:6px 0 8px;max-width:16ch}.s4-th .stage p{margin:0 0 16px;max-width:42ch;opacity:.92}.s4-th .tag{display:inline-block;font:700 12px/1 system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;background:var(--ac2);color:var(--on);padding:6px 9px;border-radius:6px}
.s4-th .cta{border:0;border-radius:12px;background:var(--ac);color:var(--on);font:700 15px/1 system-ui,sans-serif;padding:13px 18px;cursor:pointer}.s4-th .cta:focus-visible{outline:3px solid var(--fg);outline-offset:3px}.s4-th .cd{display:flex;gap:8px;margin-top:16px}
.s4-th .cd span{background:color-mix(in srgb,var(--fg) 10%,transparent);border-radius:10px;padding:8px 10px;min-width:54px;text-align:center;font:800 20px/1 system-ui,sans-serif}.s4-th .cd small{display:block;font:600 11px/1.3 system-ui,sans-serif;opacity:.8;margin-top:3px}
.s4-th .fx{position:absolute;inset:0;pointer-events:none;z-index:-1}.s4-th .fx i{position:absolute;top:-24px;left:var(--x);width:var(--s);height:var(--s);animation:s4fall var(--d) linear var(--w) infinite;opacity:.9}
@keyframes s4fall{to{transform:translate(var(--dx),300px) rotate(260deg)}}.s4-th.paused .fx i{animation-play-state:paused}@media (prefers-reduced-motion:reduce){.s4-th .fx i{animation:none;display:none}}
.s4-th [data-t=tet] .fx i{background:#ffcf3d;border-radius:60% 0 60% 0}.s4-th [data-t=moon] .fx i{width:6px;height:6px;border-radius:50%;background:#ffe9a8;box-shadow:0 0 8px #ffe9a8;animation-name:s4tw}@keyframes s4tw{50%{opacity:.2}}
.s4-th [data-t=xmas] .fx i{border-radius:50%;background:#fff}.s4-th [data-t=bf] .fx i{display:none}.s4-th [data-t=off] .fx i{display:none}
.s4-th .orn{position:absolute;inset-inline-end:clamp(12px,4vw,36px);top:20px;width:clamp(70px,14vw,120px);aspect-ratio:1;z-index:-1;opacity:.95}.s4-th .ctl{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.s4-th .ratio{font-size:12.5px;color:#4a3d38}.s4-th .ratio b.bad{color:#b3261e}`,
 html:`<div class="px-s s4-th" data-js="x4_season"><div class="ctl"><div class="s4-chips" role="group" aria-label="Xem trước chủ đề"></div><button type="button" class="px-g x4se-p" aria-pressed="false">Dừng hiệu ứng</button></div>
<div class="info"><span>Hôm nay: <b class="x4se-d"></b></span><span>Âm lịch: <b class="x4se-l"></b></span><span>Chủ đề tự chọn: <b class="x4se-a"></b></span></div>
<div class="stage" data-t="off"><div class="fx" aria-hidden="true"></div><svg class="orn" viewBox="0 0 100 100" aria-hidden="true"></svg><span class="tag"></span><h4></h4><p></p><button type="button" class="cta">Xem ưu đãi</button>
<div class="cd" role="timer" aria-live="off" aria-label=""></div></div><p class="ratio"></p></div>`,
 js(r){
  /* lịch âm, múi giờ +7 */
  const I=Math.floor,PI=Math.PI,dr=PI/180,TZ=7,sn=Math.sin;
  const jd=(d,m,y)=>{const a=I((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+I((153*mm+2)/5)+365*yy+I(yy/4)-I(yy/100)+I(yy/400)-32045};
  const nm=k=>{const T=k/1236.85,T2=T*T,T3=T2*T;const J=2415020.75933+29.53058868*k+.0001178*T2-1.55e-7*T3+.00033*sn((166.56+132.87*T-.009173*T2)*dr);
   const M=359.2242+29.10535608*k-.0000333*T2-3.47e-6*T3,P=306.0253+385.81691806*k+.0107306*T2+1.236e-5*T3,F=21.2964+390.67050646*k-.0016528*T2-2.39e-6*T3;
   const C=(.1734-.000393*T)*sn(M*dr)+.0021*sn(2*dr*M)-.4068*sn(P*dr)+.0161*sn(dr*2*P)-.0004*sn(dr*3*P)+.0104*sn(dr*2*F)-.0051*sn(dr*(M+P))-.0074*sn(dr*(M-P))+.0004*sn(dr*(2*F+M))-.0004*sn(dr*(2*F-M))-.0006*sn(dr*(2*F+P))+.001*sn(dr*(2*F-P))+.0005*sn(dr*(2*P+M));
   const dt=T<-11?.001+.000839*T+.0002261*T2-8.45e-6*T3-8.1e-8*T*T3:-.000278+.000265*T+.000262*T2;return J+C-dt};
  const nmd=k=>I(nm(k)+.5+TZ/24);
  const sun=j=>{const T=(j-2451545)/36525,T2=T*T,M=357.5291+35999.0503*T-.0001559*T2-4.8e-7*T*T2,L0=280.46645+36000.76983*T+.0003032*T2;let L=(L0+(1.9146-.004817*T-1.4e-5*T2)*sn(dr*M)+(.019993-.000101*T)*sn(dr*2*M)+.00029*sn(dr*3*M))*dr;return L-2*PI*I(L/(2*PI))};
  const sl=d=>I(sun(d-.5-TZ/24)/PI*6),m11=y=>{const k=I((jd(31,12,y)-2415021)/29.530588853);let n=nmd(k);if(sl(n)>=9)n=nmd(k-1);return n};
  const leap=a=>{const k=I((a-2415021.076998695)/29.530588853+.5);let i=1,arc=sl(nmd(k+i)),last;do{last=arc;i++;arc=sl(nmd(k+i))}while(arc!==last&&i<14);return i-1};
  const lunar=(d,m,y)=>{const n=jd(d,m,y),k=I((n-2415021.076998695)/29.530588853);let ms=nmd(k+1);if(ms>n)ms=nmd(k);let a=m11(y),b=a,ly;
   if(a>=ms){ly=y;a=m11(y-1)}else{ly=y+1;b=m11(y+1)}const ld=n-ms+1,df=I((ms-a)/29);let lm=df+11,lp=0;if(b-a>365){const L=leap(a);if(df>=L){lm=df+10;if(df===L)lp=1}}
   if(lm>12)lm-=12;if(lm>=11&&df<4)ly-=1;return [ld,lm,ly,lp]};
  const toSolar=(ld,lm,ly,from,to)=>{for(let t=new Date(Date.UTC(...from));t<=Date.UTC(...to);t.setUTCDate(t.getUTCDate()+1)){const L=lunar(t.getUTCDate(),t.getUTCMonth()+1,t.getUTCFullYear());if(L[0]===ld&&L[1]===lm&&L[2]===ly&&!L[3])return [t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]}return null};
  /* ngày ở Việt Nam */
  const vn=(now=new Date())=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(x=>[x.type,+x.value||x.value]));return [p.year,p.month,p.day]};
  const at=(y,m,d)=>Date.UTC(y,m-1,d)-TZ*36e5,dayN=(y,m,d)=>Date.UTC(y,m-1,d)/864e5;
  const CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'],CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'],canchi=y=>CAN[(y+6)%10]+' '+CHI[(y+8)%12];
  const tet=Y=>toSolar(1,1,Y,[Y,0,19],[Y,1,21]),mid=Y=>toSolar(15,8,Y,[Y,8,5],[Y,9,10]);
  const bfri=Y=>{const d=new Date(Date.UTC(Y,10,1)),th=(11-d.getUTCDay())%7+1+21;return [Y,11,th+1]};
  const add=([y,m,d],n)=>{const t=new Date(Date.UTC(y,m-1,d+n));return [t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
  const auto=(today)=>{const [Y]=today,n=dayN(...today);
   for(const y of [Y,Y+1]){const t=tet(y),tao=toSolar(23,12,y-1,[y,0,5],[y,1,15]);if(t&&tao&&n>=dayN(...tao)&&n<=dayN(...add(t,9)))return 'tet'}
   const m=mid(Y);if(m&&n>=dayN(...add(m,-14))&&n<=dayN(...add(m,1)))return 'moon';const b=bfri(Y);if(n>=dayN(...add(b,-4))&&n<=dayN(...add(b,3)))return 'bf';
   if(today[1]===12&&today[2]<=26)return 'xmas';return 'off'};
  const next=(today)=>{const [Y]=today,n=dayN(...today),L=[];for(const y of [Y,Y+1]){const t=tet(y);t&&L.push(['tet',t,'Giao thừa '+canchi(y)]);const m=mid(y);m&&L.push(['moon',m,'Tết Trung thu']);L.push(['xmas',[y,12,24],'Đêm Noel']);L.push(['bf',bfri(y),'Black Friday'])}
   return L.filter(x=>dayN(...x[1])>=n).sort((a,b)=>dayN(...a[1])-dayN(...b[1]))[0]};
  const TH={off:{n:'Ngày thường',bg:'#f4eeea',fg:'#1a1210',ac:'#1a1210',ac2:'#6b5c56',on:'#ffffff',tag:'Mùa nào cũng mở',h:'Bảng điều khiển nhà máy, gọn và rõ',p:'Không có dịp gì đặc biệt, trang giữ giao diện thường.',cta:'Dùng thử miễn phí'},
   tet:{n:'Tết',bg:'#A3140E',fg:'#FFF1C9',ac:'#FFC93C',ac2:'#FFC93C',on:'#3a0a06',tag:'Xuân {cc}',h:'Năm mới hanh thông, dây chuyền chạy đều',p:'Ưu đãi đầu xuân cho nhà máy ký trước mùng 10 Tết. Đội hỗ trợ trực xuyên Tết.',cta:'Nhận lộc đầu xuân'},
   moon:{n:'Trung thu',bg:'#14213D',fg:'#FDF3D8',ac:'#F7B538',ac2:'#F7B538',on:'#14213D',tag:'Rằm tháng Tám',h:'Trăng tròn, đơn hàng cũng tròn',p:'Bộ quà Trung thu cho đội ca đêm: đặt trước rằm 5 ngày để giao kịp.',cta:'Đặt quà cho xưởng'},
   xmas:{n:'Noel',bg:'#0F3D2E',fg:'#F5F1E6',ac:'#C42B1C',ac2:'#C42B1C',on:'#ffffff',tag:'Mùa lễ cuối năm',h:'Tổng kết năm trong một trang',p:'Báo cáo OEE cả năm, xuất PDF gửi ban giám đốc trước kỳ nghỉ.',cta:'Xem báo cáo năm'},
   bf:{n:'Black Friday',bg:'#0B0B0B',fg:'#F2F2F2',ac:'#FFE600',ac2:'#FFE600',on:'#0B0B0B',tag:'Chỉ tuần này',h:'Giảm 30% năm đầu, giá ghi rõ',p:'Giá so với mức thấp nhất 30 ngày qua, không đếm ngược giả, hết tuần là hết.',cta:'Xem giá giảm'}};
  const ORN={off:'<circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="3" opacity=".25"/>',
   tet:'<g fill="#FFC93C">'+[0,72,144,216,288].map(a=>'<ellipse cx="50" cy="28" rx="13" ry="22" transform="rotate('+a+' 50 50)"/>').join('')+'</g><circle cx="50" cy="50" r="9" fill="#E8590C"/>',
   moon:'<circle cx="50" cy="50" r="34" fill="#FDE7A9"/><circle cx="40" cy="42" r="6" fill="#F0D38A"/><circle cx="60" cy="60" r="4" fill="#F0D38A"/>',
   xmas:'<polygon points="50,8 61,38 93,38 67,57 77,88 50,69 23,88 33,57 7,38 39,38" fill="#F7C948"/>',bf:'<text x="50" y="62" text-anchor="middle" font-size="38" font-weight="900" fill="#FFE600" font-family="system-ui">−30%</text>'};
  const st=r.querySelector('.stage'),fx=r.querySelector('.fx'),cd=r.querySelector('.cd'),chips=r.querySelector('.s4-chips'),ratio=r.querySelector('.ratio'),pb=r.querySelector('.x4se-p');let cur='off',autoT='off';
  const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]},cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
  const today=vn(),[ld,lm,ly,lp]=lunar(today[2],today[1],today[0]);
  r.querySelector('.x4se-d').textContent=new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',weekday:'long',day:'numeric',month:'numeric',year:'numeric'}).format(new Date());
  r.querySelector('.x4se-l').textContent=ld+'/'+lm+(lp?' nhuận':'')+' năm '+canchi(ly);autoT=auto(today);r.querySelector('.x4se-a').textContent=TH[autoT].n;
  const nx=next(today),target=at(...nx[1]);
  const tick=()=>{const ms=Math.max(0,target-Date.now()),d=I(ms/864e5),h=I(ms/36e5)%24,m=I(ms/6e4)%60;
   cd.innerHTML=[[d,'ngày'],[h,'giờ'],[m,'phút']].map(([v,u])=>'<span class="s4-n">'+String(v).padStart(2,'0')+'<small>'+u+'</small></span>').join('');cd.setAttribute('aria-label','Còn '+d+' ngày '+h+' giờ '+m+' phút tới '+nx[2])};
  const apply=t=>{cur=t;const T=TH[t];st.dataset.t=t;['bg','fg','ac','ac2','on'].forEach(k=>st.style.setProperty('--'+k,T[k]));const t1=tet(today[0]),cc=canchi(t1&&dayN(...today)<=dayN(...add(t1,9))?today[0]:today[0]+1);
   st.querySelector('.tag').textContent=T.tag.replace('{cc}',cc);st.querySelector('h4').textContent=T.h;st.querySelector('p').textContent=T.p;st.querySelector('.cta').textContent=T.cta;st.querySelector('.orn').innerHTML=ORN[t];
   fx.innerHTML=t==='off'||t==='bf'?'':Array.from({length:14},(_,i)=>'<i style="--x:'+(i*7.3%100)+'%;--s:'+(8+i*5%9)+'px;--d:'+(6+i%5)+'s;--w:-'+(i*.9).toFixed(1)+'s;--dx:'+((i%3-1)*40)+'px"></i>').join('');
   const a=cr(T.fg,T.bg),b=cr(T.on,T.ac);ratio.innerHTML='Tương phản chữ trên nền <b class="'+(a<4.5?'bad':'')+'">'+a.toFixed(1)+':1</b>, chữ trên nút <b class="'+(b<4.5?'bad':'')+'">'+b.toFixed(1)+':1</b> (cần từ 4,5:1)';
   chips.querySelectorAll('[data-t]').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.t===t)))};
  chips.innerHTML=Object.entries(TH).map(([k,T])=>'<button type="button" class="s4-chip" data-t="'+k+'" aria-pressed="false">'+T.n+(k===autoT?' (hôm nay)':'')+'</button>').join('');
  chips.addEventListener('click',e=>{const b=e.target.closest('[data-t]');b&&apply(b.dataset.t)});
  pb.addEventListener('click',()=>{const p=r.classList.toggle('paused');pb.setAttribute('aria-pressed',String(p));pb.textContent=p?'Chạy hiệu ứng':'Dừng hiệu ứng'});
  let iv=0;const run=on=>{clearInterval(iv);iv=0;if(on){tick();iv=setInterval(tick,30000)}};
  if('IntersectionObserver' in window)new IntersectionObserver(es=>run(es[0].isIntersecting)).observe(r);
  tick();apply(autoT);r.__api={lunar,toSolar,tet,mid,bfri,auto,next,canchi,cr}}
});
