/* 11 ── Đôi mắt nhìn theo */
(window.APPX3=window.APPX3||[]).push({g:'fresh',n:'Đôi mắt nhìn theo con trỏ · trang 404',d:'Hai con mắt dõi theo chuột, khi bạn gõ thì nhìn xuống chỗ con trỏ chữ, đứng yên 4 giây thì liếc quanh, thỉnh thoảng chớp. Gom sự kiện chuột vào một khung hình, đọc vị trí hai mắt trước rồi mới ghi style, rời màn hình thì ngừng tính. Giảm chuyển động: mắt vẫn nhìn theo nhưng không liếc, không chớp.',
 b:X3FR,css:`.n3-ey{text-align:center;max-width:440px;margin:auto}.n3-ey-f{display:flex;gap:14px;justify-content:center;margin:4px 0 12px}.n3-ey-e{width:66px;height:66px;border-radius:50%;background:#fff;border:3px solid #1a1210;display:grid;place-items:center;overflow:hidden;animation:n3eyb 5.5s infinite}.n3-ey-e+.n3-ey-e{animation-delay:.04s}@keyframes n3eyb{0%,44%,48%,100%{scale:1 1}46%{scale:1 .08}}
.n3-ey-e i{width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff 0 3px,#1a1210 4px);translate:var(--x,0) var(--y,0);transition:translate .09s linear}.n3-ey.idle .n3-ey-e i{animation:n3eyw 5s ease-in-out infinite}@keyframes n3eyw{0%,100%{translate:0 0}20%{translate:-15px -5px}45%{translate:14px -3px}70%{translate:4px 12px}}
.n3-ey.huh .n3-ey-e{animation:n3eyh .5s}@keyframes n3eyh{30%{scale:1.15 .85}60%{scale:.95 1.08}}
.n3-ey h4{margin:0 0 4px;font-size:20px}.n3-ey-s{display:flex;gap:8px;margin-top:14px}.n3-ey-s .px-in{flex:1}.n3-ey-m{min-height:20px;margin:8px 0 0;font-size:13px;color:#7a6a64}`,
 html:`<div class="px-s n3-ey" data-js="x3_eyes"><div class="n3-ey-f" aria-hidden="true"><span class="n3-ey-e"><i></i></span><span class="n3-ey-e"><i></i></span></div><h4>Ơ, trang này đi đâu mất rồi</h4><p class="px-m" style="margin:0">Lỗi 404. Hai con mắt cũng đang tìm giúp bạn.</p><form class="n3-ey-s" role="search"><input class="px-in" aria-label="Tìm trong kho" placeholder="Tìm món, đơn, người…"><button class="px-b">Tìm</button></form><p class="n3-ey-m" aria-live="polite"></p></div>`,
 js(r){
  const E=[...r.querySelectorAll('.n3-ey-e')],I=E.map(e=>e.firstElementChild),q=r.querySelector('input'),msg=r.querySelector('.n3-ey-m');
  const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);let px=null,py=0,raf=0,vis=true,idle=0;
  const look=()=>{raf=0;if(px===null)return;const B=E.map(e=>e.getBoundingClientRect());B.forEach((b,k)=>{const dx=px-(b.left+b.width/2),dy=py-(b.top+b.height/2),d=Math.hypot(dx,dy)||1,m=Math.min(17,d/5);I[k].style.setProperty('--x',(dx/d*m).toFixed(1)+'px');I[k].style.setProperty('--y',(dy/d*m).toFixed(1)+'px')})};
  const at=(x,y)=>{px=x;py=y;r.classList.remove('idle');clearTimeout(idle);if(!RM)idle=setTimeout(()=>{r.classList.add('idle');I.forEach(i=>{i.style.removeProperty('--x');i.style.removeProperty('--y')})},4000);raf||(raf=requestAnimationFrame(look))};
  const mv=e=>at(e.clientX,e.clientY),on=v=>{if(v===vis)return;vis=v;document[(v?'add':'remove')+'EventListener']('pointermove',mv,{passive:true})};vis=false;on(true);
  if('IntersectionObserver' in window)new IntersectionObserver(es=>on(es[0].isIntersecting)).observe(r);
  const caret=()=>{const b=q.getBoundingClientRect();at(b.left+Math.min(b.width-10,14+q.value.length*8),b.top+b.height/2)};
  q.addEventListener('input',caret);q.addEventListener('focus',caret);
  r.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const v=q.value.trim();r.classList.remove('huh');void r.offsetWidth;r.classList.add('huh');msg.textContent=v?'Đang tìm “'+v+'”… (bản mẫu, chưa nối dữ liệu)':'Gõ gì đó đã, mắt mình chưa đọc được suy nghĩ 👀';if(!v)q.focus()});
  if(!RM)r.classList.add('idle')}
});
