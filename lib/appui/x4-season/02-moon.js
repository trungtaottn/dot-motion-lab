/* 2 ── Trăng đêm nay */
(window.APPX3=window.APPX3||[]).push({g:'seasonal',n:'Trăng đêm nay · pha trăng theo ngày âm, các ngày rằm sắp tới',d:'Vẽ pha trăng bằng SVG từ ngày âm lịch (mùng 1 là không trăng, rằm là trăng tròn, nửa sáng bên phải khi trăng đang lớn). Liệt kê mùng 1 và rằm sắp tới để nhắc cúng hoặc ăn chay, đánh dấu Rằm tháng Giêng, Vu Lan, Trung thu, ông Công ông Táo. Dùng mũi tên trái phải để xem trăng ngày khác; mỗi lần đổi đọc lên "ngày 15 tháng 8, trăng tròn".',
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
});
