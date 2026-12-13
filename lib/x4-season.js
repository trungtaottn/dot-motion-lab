/* Application UI · Chủ đề theo mùa & dịp lễ: Tết, Trung thu, Noel, Black Friday. Tự viết.
   Ngày âm tính bằng thuật toán thiên văn (trăng mới, trung khí) theo múi giờ +7, viết lại trong từng mẫu cần nó
   để mỗi mẫu chép ra vẫn chạy riêng. Hiệu ứng trang trí luôn aria-hidden, có nút tạm dừng, tắt hẳn khi giảm chuyển động.
   Đồng hồ chỉ chạy khi khung đang hiện trên màn hình. */
const X4S=`.s4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.s4-n{font-variant-numeric:tabular-nums}.s4-chips{display:flex;gap:6px;flex-wrap:wrap}.s4-chip{border:1.5px solid #e2d8d2;background:#fff;color:#1a1210;border-radius:999px;padding:6px 12px;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer}
.s4-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}.s4-chip:focus-visible{outline:2px solid #1a1210;outline-offset:2px}`;

(window.APPX3=window.APPX3||[]).push(

/* 1 ── Chủ đề tự đổi theo dịp */
{g:'seasonal',full:1,n:'Chủ đề tự đổi theo dịp · Tết theo lịch âm, đếm ngược, can chi',d:'Trang tự mặc áo theo ngày: từ 23 tháng Chạp (ông Công ông Táo) tới mùng 10 Tết là chủ đề Tết, 1 tới 16 tháng Tám âm là Trung thu, tháng 12 là Noel, tuần Black Friday là Sale. Ngày âm tính tại chỗ theo giờ Việt Nam, không gọi máy chủ. Có đếm ngược tới dịp kế tiếp và tên năm can chi. Chip cho xem trước từng chủ đề. Màu chữ được kiểm tỷ lệ tương phản ngay trên khung. Hoa rơi, tuyết rơi có nút dừng (WCAG 2.2.2) và không chạy khi bật giảm chuyển động.',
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
},

/* 2 ── Trăng đêm nay */
{g:'seasonal',n:'Trăng đêm nay · pha trăng theo ngày âm, các ngày rằm sắp tới',d:'Vẽ pha trăng bằng SVG từ ngày âm lịch (mùng 1 là không trăng, rằm là trăng tròn, nửa sáng bên phải khi trăng đang lớn). Liệt kê mùng 1 và rằm sắp tới để nhắc cúng hoặc ăn chay, đánh dấu Rằm tháng Giêng, Vu Lan, Trung thu, ông Công ông Táo. Dùng mũi tên trái phải để xem trăng ngày khác; mỗi lần đổi đọc lên "ngày 15 tháng 8, trăng tròn".',
 b:X4S,css:`.s4-mo{display:grid;grid-template-columns:150px 1fr;gap:18px;align-items:start}@container (max-width:460px){.s4-mo{grid-template-columns:1fr}}.s4-mo .sky{background:radial-gradient(circle at 50% 40%,#22305a,#0b1226);border-radius:18px;padding:14px;display:grid;justify-items:center;gap:8px;color:#e8ecff}
.s4-mo svg{width:110px;height:110px}.s4-mo .sky:focus-visible{outline:3px solid #ffcf3d;outline-offset:3px}.s4-mo .sky b{font-size:14px}.s4-mo .sky small{font-size:12px;opacity:.85;text-align:center}.s4-mo .nv{display:flex;gap:6px}.s4-mo .nv button{background:rgb(255 255 255/.12);color:#fff;border:0;border-radius:8px;padding:5px 10px;cursor:pointer;font:600 13px/1 system-ui,sans-serif}
.s4-mo ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}.s4-mo li{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;background:#faf6f3;font-size:14px}.s4-mo li.hi{background:#fff3d6;font-weight:600}
.s4-mo li i{width:14px;height:14px;border-radius:50%;background:#1a1210}.s4-mo li i.f{background:#f7c948;box-shadow:inset 0 0 0 1.5px #c79a1e}.s4-mo li span:last-child{font-size:12.5px;color:#7a6a64}`,
 html:`<div class="px-s" data-js="x4_moon" style="container-type:inline-size"><div class="s4-mo"><div class="sky" tabindex="0" role="group" aria-roledescription="xem trăng" aria-label="Trăng, dùng mũi tên trái phải để đổi ngày"><svg viewBox="0 0 100 100" aria-hidden="true"></svg><b class="x4mo-d"></b><small class="x4mo-l"></small><div class="nv"><button type="button" data-s="-1" aria-label="Ngày trước">‹</button><button type="button" data-s="0">Hôm nay</button><button type="button" data-s="1" aria-label="Ngày sau">›</button></div></div>
<div><b style="font-size:14px">Mùng 1 và rằm sắp tới</b><ul style="margin-top:8px"></ul></div></div><p class="s4-sr" role="status"></p></div>`,
 js(r){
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
  const vn=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,+x.value||x.value]));return new Date(Date.UTC(p.year,p.month-1,p.day))};
  const L=t=>lunar(t.getUTCDate(),t.getUTCMonth()+1,t.getUTCFullYear()),df=new Intl.DateTimeFormat('vi-VN',{timeZone:'UTC',weekday:'short',day:'numeric',month:'numeric'});
  const phaseName=d=>d===1?'không trăng':d<=6?'trăng lưỡi liềm đầu tháng':d<=9?'trăng thượng huyền':d<=13?'trăng gần tròn':d<=16?'trăng tròn':d<=21?'trăng khuyết dần':d<=24?'trăng hạ huyền':'trăng lưỡi liềm cuối tháng';
  const moon=ld=>{const th=2*PI*((ld-1+.5)/29.53),k=Math.cos(th),rx=(40*Math.abs(k)).toFixed(2),wax=th<PI;
   const lit=wax?'M50 10A40 40 0 0 1 50 90A'+rx+' 40 0 0 '+(k>0?0:1)+' 50 10Z':'M50 10A40 40 0 0 0 50 90A'+rx+' 40 0 0 '+(k>0?1:0)+' 50 10Z';
   return '<circle cx="50" cy="50" r="40" fill="#2a3557"/><path d="'+lit+'" fill="#f6e7b0"/><circle cx="50" cy="50" r="40" fill="none" stroke="#f6e7b0" stroke-opacity=".25"/>'};
  const NAME={'15/1':'Rằm tháng Giêng','15/7':'Rằm tháng Bảy, lễ Vu Lan','15/8':'Tết Trung thu','23/12':'Ông Công ông Táo','1/1':'Tết Nguyên đán','10/3':'Giỗ Tổ Hùng Vương','5/5':'Tết Đoan ngọ'};
  const sky=r.querySelector('.sky'),ul=r.querySelector('ul'),live=r.querySelector('[role=status]');const t0=vn();let off=0;
  const show=(say)=>{const t=new Date(t0);t.setUTCDate(t.getUTCDate()+off);const [ld,lm,,lp]=L(t);r.querySelector('svg').innerHTML=moon(ld);
   r.querySelector('.x4mo-d').textContent=(off===0?'Hôm nay, ':'')+df.format(t);const nmv=NAME[ld+'/'+lm];r.querySelector('.x4mo-l').textContent='Ngày '+ld+' tháng '+lm+(lp?' nhuận':'')+' âm lịch · '+phaseName(ld)+(nmv?' · '+nmv:'');
   if(say)live.textContent='Ngày '+ld+' tháng '+lm+' âm lịch, '+phaseName(ld)+(nmv?', '+nmv:'')};
  const list=()=>{const out=[];const t=new Date(t0);for(let i=0;i<120&&out.length<6;i++){const [ld,lm,,lp]=L(t);const nmv=NAME[ld+'/'+lm];if(ld===1||ld===15||nmv)out.push('<li'+(nmv?' class="hi"':'')+'><i class="'+(ld===15?'f':'')+'" aria-hidden="true"></i><span>'+(nmv||(ld===1?'Mùng 1':'Rằm')+' tháng '+lm+(lp?' nhuận':''))+'</span><span>'+(i===0?'hôm nay':df.format(t))+'</span></li>');t.setUTCDate(t.getUTCDate()+1)}ul.innerHTML=out.join('')};
  r.querySelectorAll('[data-s]').forEach(b=>b.addEventListener('click',()=>{off=b.dataset.s==='0'?0:off+ +b.dataset.s;show(true)}));
  sky.addEventListener('keydown',e=>{if(e.target!==sky)return;const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(e.key==='Home'){off=0;show(true);e.preventDefault()}else if(s){off+=s;show(true);e.preventDefault()}});
  show(false);list();r.__moon=moon;r.__lunar=lunar}
},

/* 3 ── Lì xì lời chúc */
{g:'seasonal',n:'Bao lì xì lời chúc · mở bằng chạm hoặc phím, không có tiền',d:'Sáu bao lì xì, mỗi bao một lời chúc đầu năm. Chỉ là lời chúc, không có số tiền hay quay thưởng. Mở được bằng chuột, chạm, Enter hoặc Space; lời chúc được đọc lên. Bao đã mở nhớ trong ngày, mai lại có lời chúc mới (xáo theo ngày nên cả nhà cùng ngày thấy giống nhau). Hiệu ứng lật dùng transform, giảm chuyển động thì chỉ đổi màu.',
 b:X4S,css:`.s4-lx .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;list-style:none;margin:0;padding:0}.s4-lx button{width:100%;aspect-ratio:3/4;border:0;border-radius:14px;cursor:pointer;perspective:600px;background:none;padding:0;font:inherit}
.s4-lx .in{position:relative;display:block;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.2,.7,.2,1)}.s4-lx [aria-pressed=true] .in{transform:rotateY(180deg)}
.s4-lx .fr,.s4-lx .bk{position:absolute;inset:0;border-radius:14px;backface-visibility:hidden;display:grid;place-items:center;padding:10px;text-align:center}.s4-lx .fr{background:linear-gradient(160deg,#D7261E,#9E120C);color:#FFD66B;box-shadow:inset 0 0 0 2px #FFD66B55}
.s4-lx .fr b{font:800 34px/1 serif;border:2px solid #FFD66B;border-radius:50%;width:56px;height:56px;display:grid;place-items:center}.s4-lx .bk{background:#FFF4D6;color:#7A1A0E;transform:rotateY(180deg);font:600 13.5px/1.35 system-ui,sans-serif;box-shadow:inset 0 0 0 2px #D7261E}
.s4-lx button:focus-visible{outline:3px solid #1a1210;outline-offset:3px}.s4-lx button:hover .fr{filter:brightness(1.08)}@media (prefers-reduced-motion:reduce){.s4-lx .in{transition:none}}.s4-lx .row{display:flex;gap:10px;align-items:center;margin-top:10px;font-size:13px;flex-wrap:wrap}`,
 html:`<div class="px-s s4-lx" data-js="x4_lixi"><ul class="g" aria-label="Bao lì xì"></ul><div class="row"><span class="px-m x4lx-c"></span><button type="button" class="px-g x4lx-r">Gấp lại hết</button></div><p class="s4-sr" role="status"></p></div>`,
 js(r){
  const W=['Sức khoẻ dồi dào, ca nào cũng chạy êm','Năm mới máy không dừng, người không mệt','Vạn sự như ý, OEE vượt mục tiêu','Tấn tài tấn lộc, đơn hàng đầy kho','An khang thịnh vượng cho cả xưởng','Học thêm điều hay, gặp nhiều người tốt','Gia đình hạnh phúc, tết sum vầy','Mã đáo thành công, việc gì cũng xong','Hay ăn chóng lớn, ít họp nhiều làm','Tiền vào như nước, lỗi ra như mây'];
  const day=new Date().toISOString().slice(0,10),KEY='x4lixi-'+day;let seed=[...day].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;
  const pick=W.map(w=>[rnd(),w]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(x=>x[1]);let open=[];try{open=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(_){}
  const ul=r.querySelector('ul'),live=r.querySelector('[role=status]'),c=r.querySelector('.x4lx-c');
  ul.innerHTML=pick.map((w,i)=>'<li><button type="button" data-i="'+i+'" aria-pressed="false" aria-label="Bao lì xì số '+(i+1)+'"><span class="in"><span class="fr" aria-hidden="true"><b>福</b></span><span class="bk">'+w+'</span></span></button></li>').join('');
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(open))}catch(_){}};const cnt=()=>{c.textContent='Đã mở '+open.length+' trên '+pick.length+' bao'};
  const set=(i,on,say)=>{const b=ul.querySelector('[data-i="'+i+'"]');b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'Bao số '+(i+1)+', đã mở: '+pick[i]:'Bao lì xì số '+(i+1));if(say&&on)live.textContent='Lời chúc: '+pick[i]};
  open.forEach(i=>set(i,true));cnt();
  ul.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;if(open.includes(i)){live.textContent=pick[i];return}open.push(i);save();set(i,true,true);cnt();if(open.length===pick.length)live.textContent+='. Bạn đã mở hết lì xì hôm nay'});
  r.querySelector('.x4lx-r').addEventListener('click',()=>{open.forEach(i=>set(i,false));open=[];save();cnt();live.textContent='Đã gấp lại tất cả'});r.__pick=pick}
},

/* 4 ── Lịch Noel mở cửa */
{g:'seasonal',n:'Lịch mở cửa Noel · 24 ô, chỉ mở được tới hôm nay',d:'Lịch đếm ngày tới Noel kiểu mở cửa sổ: ô của ngày chưa tới bị khoá và nói rõ "mở được từ ngày 18/12", không chỉ làm mờ. Ô mở rồi giữ trạng thái trong máy. Lưới đi bằng mũi tên như bảng, Home End về đầu cuối hàng. Ngoài tháng 12 có công tắc "Xem thử như ngày 24/12" để duyệt nội dung. Cửa mở bằng xoay 3D, giảm chuyển động thì đổi ngay.',
 b:X4S,css:`.s4-ad .g{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}@container (max-width:460px){.s4-ad .g{grid-template-columns:repeat(4,1fr)}}.s4-ad .c{position:relative;aspect-ratio:1;border:0;padding:0;background:#0F3D2E;border-radius:12px;cursor:pointer;perspective:500px;font:inherit}
.s4-ad .c .gift{position:absolute;inset:0;display:grid;place-items:center;padding:6px;font:600 12px/1.25 system-ui,sans-serif;color:#0F3D2E;background:#F5F1E6;border-radius:12px;text-align:center}.s4-ad .c .dr{position:absolute;inset:0;border-radius:12px;background:linear-gradient(135deg,#1E6B4F,#0F3D2E);color:#F5F1E6;display:grid;place-items:center;font:800 20px/1 system-ui,sans-serif;transform-origin:0 50%;transition:transform .5s cubic-bezier(.2,.7,.2,1);box-shadow:inset 0 0 0 2px #F7C94866}
.s4-ad .c[aria-pressed=true] .dr{transform:rotateY(-105deg)}.s4-ad .c[aria-disabled=true]{cursor:not-allowed}.s4-ad .c[aria-disabled=true] .dr{background:repeating-linear-gradient(45deg,#2d4a40 0 6px,#26403a 6px 12px);color:#a8bdb5}.s4-ad .c[aria-disabled=true] .dr::after{content:"🔒";font-size:11px;position:absolute;bottom:5px;right:6px}
.s4-ad .c:focus-visible{outline:3px solid #E23D28;outline-offset:2px}.s4-ad .c.today .dr{box-shadow:inset 0 0 0 3px #F7C948}@media (prefers-reduced-motion:reduce){.s4-ad .c .dr{transition:none}.s4-ad .c[aria-pressed=true] .dr{transform:none;opacity:0}}
.s4-ad .row{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:10px;font-size:13px}.s4-ad .row label{display:flex;gap:6px;align-items:center}.s4-ad .row input{accent-color:#0F3D2E;width:17px;height:17px;margin:0}`,
 html:`<div class="px-s s4-ad" data-js="x4_advent" style="container-type:inline-size"><div class="row"><span class="px-m x4ad-s"></span><label><input type="checkbox" class="x4ad-p">Xem thử như ngày 24/12</label><button type="button" class="px-g x4ad-r">Đóng hết cửa</button></div><div class="g" role="grid" aria-label="Lịch mở cửa tháng 12"></div><p class="s4-sr" role="status"></p></div>`,
 js(r){
  const G=['Một ly cacao nóng','Nghỉ giải lao thêm 10 phút','Gọi cho người lâu chưa gặp','Dọn bàn làm việc','Nghe một bài nhạc Noel','Viết thiệp cảm ơn đồng nghiệp','Đi bộ sau bữa trưa','Hỏi ca đêm có cần gì không','Chụp ảnh cả nhóm','Đọc một chương sách','Nấu món mới','Tặng một lời khen','Ngủ sớm một hôm','Học một phím tắt','Trang trí góc làm việc','Thử cà phê muối','Lên danh sách điều biết ơn','Uống đủ nước hôm nay','Gửi ảnh cũ vui cho bạn','Đi chợ đêm','Làm bánh quy gừng','Hát karaoke một bài','Gói quà cho người nhà','Chúc mừng Giáng sinh!'];
  const vn=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,+x.value||x.value]));return p};
  const now=vn(),Y=now.year,KEY='x4advent-'+Y,g=r.querySelector('.g'),live=r.querySelector('[role=status]'),prev=r.querySelector('.x4ad-p'),stat=r.querySelector('.x4ad-s');let open=[];try{open=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(_){}
  const inDec=now.month===12;const limit=()=>prev.checked?24:inDec?Math.min(24,now.day):0;let cur=0;
  const cols=()=>getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length||6;
  const draw=()=>{const lim=limit();g.innerHTML='<div role="row" style="display:contents">'+G.map((x,i)=>{const d=i+1,lock=d>lim,o=open.includes(d)&&!lock;return '<span role="gridcell" style="display:contents"><button type="button" class="c'+(inDec&&d===now.day?' today':'')+'" data-d="'+d+'" tabindex="'+(i===cur?0:-1)+'" aria-pressed="'+o+'"'+(lock?' aria-disabled="true"':'')+' aria-label="Ngày '+d+(lock?', mở được từ ngày '+d+'/12':o?', đã mở: '+x:', chưa mở')+'"><span class="gift" aria-hidden="true">'+x+'</span><span class="dr" aria-hidden="true">'+d+'</span></button></span>'}).join('')+'</div>';
   stat.textContent=inDec||prev.checked?'Đã mở '+open.filter(d=>d<=lim).length+' trên '+lim+' ô mở được':'Chưa tới tháng 12, các ô đang khoá'};
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(open))}catch(_){}};const focus=i=>{cur=Math.max(0,Math.min(23,i));g.querySelectorAll('.c').forEach((b,j)=>b.tabIndex=j===cur?0:-1);g.querySelectorAll('.c')[cur].focus()};
  g.addEventListener('click',e=>{const b=e.target.closest('.c');if(!b)return;const d=+b.dataset.d;cur=d-1;if(b.getAttribute('aria-disabled')==='true'){live.textContent='Ô ngày '+d+' mở được từ ngày '+d+'/12';return}
   if(!open.includes(d)){open.push(d);save()}draw();focus(d-1);live.textContent='Ngày '+d+': '+G[d-1]});
  g.addEventListener('keydown',e=>{const b=e.target.closest('.c');if(!b)return;const i=+b.dataset.d-1,c=cols(),rs=i-i%c;const j={ArrowRight:i+1,ArrowLeft:i-1,ArrowDown:i+c,ArrowUp:i-c,Home:e.ctrlKey?0:rs,End:e.ctrlKey?23:Math.min(23,rs+c-1)}[e.key];if(j!=null){e.preventDefault();focus(j)}});
  prev.addEventListener('change',()=>{draw();live.textContent=prev.checked?'Đang xem thử, mọi ô đều mở được':'Đã tắt xem thử'});if(!inDec)prev.parentNode.hidden=false;else prev.parentNode.hidden=true;
  r.querySelector('.x4ad-r').addEventListener('click',()=>{open=[];save();draw();live.textContent='Đã đóng hết cửa'});draw()}
},

/* 5 ── Sale minh bạch */
{g:'seasonal',full:1,n:'Thẻ Black Friday minh bạch · giá 30 ngày, hạn thật, tồn kho thật',d:'Thẻ khuyến mãi không dùng chiêu: giá gạch là giá thấp nhất 30 ngày trước đợt giảm (cách châu Âu bắt buộc), phần trăm tính đúng từ giá đó. Đếm ngược tới giờ kết thúc thật, hết giờ thì thẻ nói đã kết thúc chứ không tự đếm lại. Thanh tồn kho chỉ hiện khi dưới 20 và ghi số thật. Ô Xem như cho xem trước lúc đang giảm và lúc đã hết. Nút "Nhắc tôi" thay cho ép mua ngay. Ngày Black Friday tính tự động (thứ Sáu sau thứ Năm thứ tư của tháng 11).',
 b:X4S,css:`.s4-bf .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}.s4-bf .card{background:#0B0B0B;color:#F2F2F2;border-radius:16px;padding:16px;display:grid;gap:8px;align-content:start}.s4-bf .card.end{opacity:.7}
.s4-bf h5{margin:0;font-size:16px}.s4-bf .pz{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}.s4-bf .now{font:800 24px/1 system-ui,sans-serif;color:#FFE600;font-variant-numeric:tabular-nums}.s4-bf s{opacity:.7;font-size:14px}.s4-bf .off{background:#FFE600;color:#0B0B0B;font:800 12px/1 system-ui,sans-serif;padding:4px 7px;border-radius:6px}
.s4-bf .note{font-size:12px;opacity:.8}.s4-bf .stock{display:grid;gap:4px;font-size:12.5px}.s4-bf .stock i{height:6px;border-radius:3px;background:#333;overflow:hidden}.s4-bf .stock i::before{content:"";display:block;height:100%;width:var(--w);background:#FFE600}
.s4-bf .tm{font:700 13px/1.2 system-ui,sans-serif;font-variant-numeric:tabular-nums}.s4-bf .bt{display:flex;gap:8px;flex-wrap:wrap}.s4-bf .bt button{border:0;border-radius:10px;padding:10px 12px;font:700 13.5px/1 system-ui,sans-serif;cursor:pointer}.s4-bf .buy{background:#FFE600;color:#0B0B0B}.s4-bf .rem{background:#262626;color:#F2F2F2}
.s4-bf .rem[aria-pressed=true]{background:#F2F2F2;color:#0B0B0B}.s4-bf button:focus-visible{outline:3px solid #FFE600;outline-offset:2px}.s4-bf .bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px;font-size:13px}`,
 html:`<div class="px-s s4-bf" data-js="x4_sale"><div class="bar"><span class="px-m x4bf-w"></span><label for="x4bf-m">Xem như</label><select class="px-in x4bf-x" id="x4bf-m" style="width:auto"><option value="real">giờ thật</option><option value="on">đang trong đợt giảm</option><option value="end">đợt giảm đã kết thúc</option></select></div><div class="g"></div><p class="s4-sr" role="status"></p></div>`,
 js(r){
  const P=[['Gói Đội nhóm 12 tháng',17880000,[17880000,16990000,17880000],30,null],['Cảm biến dòng không dây',1450000,[1390000,1450000,1450000],20,14],['Khoá học OEE trực tuyến',990000,[790000,990000,990000],25,null],['Màn hình andon 43 inch',12500000,[12500000,12900000,12500000],15,6]];
  const vnd=new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND',maximumFractionDigits:0}),df=new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',weekday:'long',day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
  const bf=Y=>{const d=new Date(Date.UTC(Y,10,1)),th=(11-d.getUTCDay())%7+1+21;return th+1};const Y=new Date().getUTCFullYear(),day=bf(Y);
  const start=Date.UTC(Y,10,day)-7*36e5,endT=Date.UTC(Y,10,day+4)-7*36e5;const g=r.querySelector('.g'),live=r.querySelector('[role=status]'),x=r.querySelector('.x4bf-x');const rem=new Set();
  r.querySelector('.x4bf-w').textContent='Black Friday năm '+Y+': từ '+df.format(new Date(start))+' tới hết '+df.format(new Date(endT-6e4));
  const left=ms=>{const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60;return (d?d+' ngày ':'')+h+' giờ '+m+' phút'};
  const sim=Date.now()+(2*24+5)*36e5+17*6e4,E=()=>x.value==='on'?sim:endT;
  const draw=()=>{const now=Date.now(),ph=phase(),ended=ph==='end',before=ph==='pre',endT2=E();
   g.innerHTML=P.map(([n,list,hist,pct,stock],i)=>{const low=Math.min(...hist),sale=Math.round(list*(1-pct/100)/1000)*1000,real=Math.round((1-sale/low)*100);
    return '<article class="card'+(ended?' end':'')+'" aria-labelledby="x4bf-'+i+'"><h5 id="x4bf-'+i+'">'+n+'</h5>'+(ended?'<div class="pz"><span class="now">'+vnd.format(list)+'</span></div><div class="tm">Đợt giảm đã kết thúc</div>'
     :'<div class="pz"><span class="now">'+vnd.format(sale)+'</span>'+(real>0?'<s><span class="s4-sr">Giá thấp nhất 30 ngày trước: </span>'+vnd.format(low)+'</s><span class="off">−'+real+'%</span>':'')+'</div><div class="note">Giá gạch là giá thấp nhất trong 30 ngày trước đợt giảm'+(low<list?' (giá niêm yết '+vnd.format(list)+')':'')+'</div>'
     +(stock!=null&&stock<20?'<div class="stock"><span>Còn '+stock+' sản phẩm</span><i style="--w:'+Math.round(stock/20*100)+'%" aria-hidden="true"></i></div>':'')+'<div class="tm">'+(before?'Bắt đầu sau '+left(start-now):'Kết thúc sau '+left(endT2-now))+'</div>')
     +'<div class="bt">'+(ended||before?'':'<button type="button" class="buy">Thêm vào giỏ</button>')+'<button type="button" class="rem" data-i="'+i+'" aria-pressed="'+rem.has(i)+'">'+(rem.has(i)?'Sẽ nhắc bạn':'Nhắc tôi')+'</button></div></article>'}).join('')};
  g.addEventListener('click',e=>{const b=e.target.closest('.rem');if(b){const i=+b.dataset.i;rem.has(i)?rem.delete(i):rem.add(i);draw();g.querySelector('.rem[data-i="'+i+'"]').focus();live.textContent=rem.has(i)?'Sẽ nhắc bạn về '+P[i][0]:'Đã bỏ nhắc '+P[i][0];return}
   if(e.target.closest('.buy'))live.textContent='Đã thêm vào giỏ'});
  const phase=()=>x.value==='on'?'on':x.value==='end'||Date.now()>=endT?'end':Date.now()<start?'pre':'on';let ph='';const upd=()=>{const p=phase();if(p!==ph){ph=p;draw();return}const now=Date.now();g.querySelectorAll('.card:not(.end) .tm').forEach(t=>t.textContent=p==='pre'?'Bắt đầu sau '+left(start-now):'Kết thúc sau '+left(E()-now))};
  x.addEventListener('change',()=>{ph='';upd()});let iv=0;if('IntersectionObserver' in window)new IntersectionObserver(es=>{clearInterval(iv);if(es[0].isIntersecting){upd();iv=setInterval(upd,60000)}}).observe(r);upd();r.__bf=bf}
}
);
