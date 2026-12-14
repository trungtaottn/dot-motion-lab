/* 04 ── Minh hoạ có chiều sâu: các lớp dời theo con trỏ hoặc nghiêng máy, có giới hạn, dừng khi ra khỏi khung */
(window.APPX3=window.APPX3||[]).push({g:'illustration',full:1,
 n:'Minh hoạ có chiều sâu · lớp dời theo con trỏ, nhà xưởng ban đêm',d:'Một minh hoạ nhà xưởng dựng từ 5 lớp SVG (trời, núi xa, nhà xưởng, xe nâng, đèn). Rê chuột lên thì mỗi lớp dời một khoảng khác nhau, lớp gần dời nhiều hơn, tạo chiều sâu. Dời bằng transform, cập nhật trong requestAnimationFrame và nhẹ dần về vị trí mới, không chạy khi khung ra khỏi màn hình. Trên điện thoại không có con trỏ thì đứng yên, không xin quyền cảm biến. Giảm chuyển động thì tắt hẳn hiệu ứng. Nút chuyển ngày, đêm đổi màu bằng biến CSS. Dùng cho trang chào, màn đăng nhập, trang 404; đừng đặt sau chữ dài.',b:X5IL,
 css:`.il5-px{display:grid;gap:10px}.il5-px .sc{position:relative;aspect-ratio:16/8;border-radius:16px;overflow:hidden;background:var(--sky);cursor:crosshair;transition:background .5s;--sky:#1e2a4a;--far:#2f3d63;--bld:#43517a;--win:#ffd166;--gnd:#273150}
.il5-px[data-day] .sc{--sky:#cfe7f5;--far:#a9c7d9;--bld:#e8e0d4;--win:#9fb4c2;--gnd:#bfae95}
.il5-px .sc svg{position:absolute;inset:-6% -4%;width:108%;height:112%;will-change:transform}
.il5-px .sc svg *{transition:fill .5s}.il5-px .win{fill:var(--win)}.il5-px .stars{transition:opacity .5s}.il5-px[data-day] .stars{opacity:0}
.il5-px .lamp{animation:il5lamp 3s ease-in-out infinite}@keyframes il5lamp{50%{opacity:.55}}.il5-px[data-day] .lamp{animation:none;opacity:0}
.il5-px .cap{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px;color:#5c524a}
@media (prefers-reduced-motion:reduce){.il5-px .sc svg{transform:none!important}}`,
 html:`<div class="px-s il5 il5-px" data-js="x5_parallax"><div class="sc" role="img" aria-label="Minh hoạ nhà xưởng với xe nâng và đèn, có chiều sâu khi rê chuột">
<svg viewBox="0 0 400 200" data-d="4" aria-hidden="true"><g class="stars" fill="#fff"><circle cx="40" cy="30" r="1.4"/><circle cx="120" cy="18" r="1"/><circle cx="210" cy="36" r="1.6"/><circle cx="300" cy="22" r="1.1"/><circle cx="360" cy="48" r="1.3"/><circle cx="80" cy="60" r=".9"/></g><circle cx="330" cy="44" r="16" fill="var(--win)" opacity=".9"/></svg>
<svg viewBox="0 0 400 200" data-d="10" aria-hidden="true"><path d="M-20 150L60 90l60 40 70-60 80 60 60-30 90 50v60H-20z" fill="var(--far)"/></svg>
<svg viewBox="0 0 400 200" data-d="18" aria-hidden="true"><path d="M90 160V100l40-20v20l40-20v20l40-20v20l40-20v80z" fill="var(--bld)"/><rect x="270" y="70" width="14" height="90" fill="var(--bld)"/><g class="win"><rect x="104" y="118" width="14" height="10" rx="2"/><rect x="144" y="118" width="14" height="10" rx="2"/><rect x="184" y="118" width="14" height="10" rx="2"/><rect x="224" y="118" width="14" height="10" rx="2"/><rect x="104" y="138" width="14" height="10" rx="2"/><rect x="224" y="138" width="14" height="10" rx="2"/></g></svg>
<svg viewBox="0 0 400 200" data-d="28" aria-hidden="true"><path d="M-20 160h440v60H-20z" fill="var(--gnd)"/><g transform="translate(300 132)"><rect x="0" y="8" width="34" height="18" rx="3" fill="#e0662f"/><rect x="6" y="-6" width="16" height="16" rx="2" fill="none" stroke="#1a1210" stroke-width="2.4"/><path d="M-4 -14v40M-4 22h-16" stroke="#1a1210" stroke-width="3"/><circle cx="8" cy="28" r="5" fill="#1a1210"/><circle cx="28" cy="28" r="5" fill="#1a1210"/></g></svg>
<svg viewBox="0 0 400 200" data-d="40" aria-hidden="true"><path d="M30 200V120" stroke="#1a1210" stroke-width="4"/><path d="M30 120h18" stroke="#1a1210" stroke-width="4"/><circle class="lamp" cx="50" cy="124" r="14" fill="var(--win)" opacity=".35"/><circle cx="50" cy="123" r="4" fill="var(--win)"/></svg></div>
<div class="cap"><span class="x5px-h">Rê chuột lên tranh để thấy chiều sâu.</span><button type="button" class="il5-chip x5px-d" aria-pressed="false">Ban ngày</button></div></div>`,
 js(r){
  const sc=r.querySelector('.sc'),L=[...sc.querySelectorAll('svg[data-d]')].map(s=>({s,d:+s.dataset.d,x:0,y:0}));
  const rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tx=0,ty=0,raf=0,vis=true;
  const step=()=>{raf=0;let moving=false;L.forEach(l=>{const gx=tx*l.d,gy=ty*l.d*.5;l.x+=(gx-l.x)*.12;l.y+=(gy-l.y)*.12;if(Math.abs(gx-l.x)>.05||Math.abs(gy-l.y)>.05)moving=true;l.s.style.transform='translate3d('+l.x.toFixed(2)+'px,'+l.y.toFixed(2)+'px,0)'});if(moving&&vis)raf=requestAnimationFrame(step)};
  const kick=()=>{if(!raf&&!rm&&vis)raf=requestAnimationFrame(step)};
  sc.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;const b=sc.getBoundingClientRect();tx=((e.clientX-b.left)/(b.width||1)-.5)*-1;ty=((e.clientY-b.top)/(b.height||1)-.5)*-1;kick()});
  sc.addEventListener('pointerleave',()=>{tx=0;ty=0;kick()});
  if(rm)r.querySelector('.x5px-h').textContent='Bạn đang bật giảm chuyển động nên tranh đứng yên.';
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)kick()}).observe(r);
  const d=r.querySelector('.x5px-d');d.addEventListener('click',()=>{const on=d.getAttribute('aria-pressed')!=='true';d.setAttribute('aria-pressed',on);on?r.setAttribute('data-day',''):r.removeAttribute('data-day')});
  r.__set=(x,y)=>{tx=x;ty=y;L.forEach(l=>{l.x=x*l.d;l.y=y*l.d*.5;l.s.style.transform='translate3d('+l.x+'px,'+l.y+'px,0)'})};r.__L=L}});
