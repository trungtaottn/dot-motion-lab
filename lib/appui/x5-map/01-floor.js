(window.APPX3=window.APPX3||[]).push({g:'map',full:1,n:'Sơ đồ xưởng SMT · trạng thái máy, phóng to, đi bằng phím',d:'Mặt bằng 3 chuyền SMT, mỗi chuyền 8 máy từ nạp bo tới AOI. Trạng thái có cả màu, hình và chữ (chạy, dừng, chờ vật tư, bảo trì) nên in đen trắng vẫn đọc được. Lọc theo trạng thái, phóng to bằng nút, phím + và −, hoặc Ctrl + lăn chuột (lăn thường vẫn cuộn trang). Kéo để di chuyển. Mũi tên đi giữa các máy theo hàng và cột, Enter mở chi tiết. Trạng thái giả lập đổi mỗi vài giây khi khung đang hiện, có nút dừng cập nhật.',
 b:X5MP,css:`.mp5-fl{display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:12px}@container (max-width:620px){.mp5-fl{grid-template-columns:1fr}}
.mp5-fl .m{cursor:pointer;outline:none}.mp5-fl .m rect.bx{fill:#fff;stroke:#c9c1b8;stroke-width:1.5;transition:stroke .15s}.mp5-fl .m:hover rect.bx{stroke:#1a1210}
.mp5-fl .m:focus-visible rect.bx,.mp5-fl .m.sel rect.bx{stroke:#1a1210;stroke-width:3}.mp5-fl .m.dim{opacity:.22}.mp5-fl .m text{font:600 9px system-ui,sans-serif;fill:#1a1210;pointer-events:none}.mp5-fl .m text.s{font-weight:500;fill:#5c524a}
.mp5-fl .ln{font:700 11px system-ui,sans-serif;fill:#5c524a}.mp5-fl .flow{stroke:#d8d0c6;stroke-width:2;stroke-dasharray:4 4;fill:none}
.mp5-fl aside{border:1.5px solid #e4ddd4;border-radius:14px;padding:12px;font-size:13px;display:grid;gap:8px;align-content:start;background:#fff}.mp5-fl aside h5{margin:0;font-size:15px}
.mp5-fl dl{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:0}.mp5-fl dt{color:#5c524a}.mp5-fl dd{margin:0;font-weight:600}
.mp5-fl .lg{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#5c524a;margin-top:8px}.mp5-fl .hint{font-size:12px;color:#5c524a;min-height:1.2em}
.mp5-fl .wrap{position:relative;container-type:inline-size}`,
 html:`<div class="px-s mp5-fl" data-js="x5_floor"><div class="wrap"><div class="mp5-bar" role="toolbar" aria-label="Lọc và phóng to"><span class="x5fl-f"></span><span style="flex:1"></span><button type="button" class="mp5-chip x5fl-zi" aria-label="Phóng to">+</button><button type="button" class="mp5-chip x5fl-zo" aria-label="Thu nhỏ">−</button><button type="button" class="mp5-chip x5fl-z0">Về giữa</button><button type="button" class="mp5-chip x5fl-p" aria-pressed="false">Dừng cập nhật</button></div>
<svg class="mp5-map" viewBox="0 0 640 330" role="application" aria-roledescription="sơ đồ xưởng" aria-label="Sơ đồ 3 chuyền SMT. Dùng mũi tên để đi giữa các máy, Enter để xem chi tiết, + và − để phóng to"><g class="vp"></g></svg><p class="hint x5fl-h" aria-live="polite"></p><div class="lg" aria-hidden="true"></div></div>
<aside aria-labelledby="x5fl-t"><h5 id="x5fl-t">Chọn một máy</h5><p class="px-m x5fl-e" style="margin:0">Bấm hoặc dùng mũi tên trên sơ đồ để xem chi tiết.</p><dl class="x5fl-d" hidden></dl></aside><p class="mp5-sr" role="status"></p></div>`,
 js(r){
  const ST={run:['Đang chạy','#1f8a4c'],stop:['Dừng','#c62828'],wait:['Chờ vật tư','#b7791f'],maint:['Bảo trì','#2f5fb3']};
  const ICON={run:'<circle r="5" fill="#1f8a4c"/>',stop:'<rect x="-5" y="-5" width="10" height="10" fill="#c62828"/>',wait:'<path d="M0-6 6 5H-6Z" fill="#b7791f"/>',maint:'<path d="M0-6 6 0 0 6-6 0Z" fill="#2f5fb3"/>'};
  const NAMES=['Nạp bo','In kem','SPI','Gắp 1','Gắp 2','Lò hàn','AOI','Xả bo'],LINES=['SMT-1','SMT-2','SMT-3'];
  let seed=20261213;const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;const pickSt=()=>{const v=rnd();return v<.68?'run':v<.8?'wait':v<.92?'stop':'maint'};
  const now=Date.now(),M=[];LINES.forEach((l,i)=>NAMES.forEach((n,j)=>M.push({id:l+'-'+(j+1),line:l,name:n,row:i,col:j,st:pickSt(),since:now-Math.floor(rnd()*90+3)*60000,oee:Math.round(62+rnd()*30),lot:'LOT-'+(4100+i*37+j)})));
  const svg=r.querySelector('svg'),vp=r.querySelector('.vp'),live=r.querySelector('[role=status]'),hint=r.querySelector('.x5fl-h'),fbox=r.querySelector('.x5fl-f');
  const W=64,H=58,X0=74,Y0=30,GY=100;const pos=m=>[X0+m.col*70,Y0+m.row*GY];
  vp.innerHTML=LINES.map((l,i)=>'<text class="ln" x="8" y="'+(Y0+i*GY+33)+'">'+l+'</text><path class="flow" d="M'+(X0+W)+' '+(Y0+i*GY+29)+'H'+(X0+7*70)+'"/>').join('')+M.map((m,k)=>{const[x,y]=pos(m);return '<g class="m" data-k="'+k+'" role="button" tabindex="'+(k?-1:0)+'" transform="translate('+x+' '+y+')"><rect class="bx" width="'+W+'" height="'+H+'" rx="8"/><g class="ic" transform="translate(12 14)"></g><text x="22" y="18">'+m.name+'</text><text class="s" x="8" y="36"></text><text class="s" x="8" y="49"></text></g>'}).join('');
  const G=[...vp.querySelectorAll('.m')];let filt='all',sel=-1,cur=0,paused=false;
  const ago=t=>{const m=Math.max(1,Math.round((Date.now()-t)/60000));return m<60?m+' phút':Math.floor(m/60)+' giờ '+(m%60)+' phút'};
  const label=m=>m.line+', '+m.name+': '+ST[m.st][0]+' từ '+ago(m.since)+' trước, OEE '+m.oee+'%';
  const paint=k=>{const m=M[k],g=G[k],t=g.querySelectorAll('text');g.querySelector('.ic').innerHTML=ICON[m.st];t[1].textContent=ST[m.st][0];t[2].textContent='OEE '+m.oee+'%';g.setAttribute('aria-label',label(m));g.classList.toggle('dim',filt!=='all'&&m.st!==filt)};
  const chips=()=>{const c={all:M.length};M.forEach(m=>c[m.st]=(c[m.st]||0)+1);fbox.innerHTML=[['all','Tất cả'],...Object.entries(ST).map(([k,v])=>[k,v[0]])].map(([k,t])=>'<button type="button" class="mp5-chip" data-f="'+k+'" aria-pressed="'+(filt===k)+'">'+t+' <span class="mp5-n">'+(c[k]||0)+'</span></button>').join(' ')};
  r.querySelector('.lg').innerHTML=Object.entries(ST).map(([k,v])=>'<span><svg width="14" height="14" viewBox="-7 -7 14 14">'+ICON[k]+'</svg> '+v[0]+'</span>').join('');
  const detail=()=>{const d=r.querySelector('.x5fl-d'),e=r.querySelector('.x5fl-e'),h=r.querySelector('#x5fl-t');if(sel<0){d.hidden=true;e.hidden=false;h.textContent='Chọn một máy';return}const m=M[sel];h.textContent=m.line+' · '+m.name;e.hidden=true;d.hidden=false;
   d.innerHTML='<dt>Trạng thái</dt><dd><span class="mp5-dot" style="background:'+ST[m.st][1]+'"></span>'+ST[m.st][0]+'</dd><dt>Từ</dt><dd>'+ago(m.since)+' trước</dd><dt>OEE ca</dt><dd class="mp5-n">'+m.oee+'%</dd><dt>Lô đang chạy</dt><dd>'+m.lot+'</dd><dt>Mã máy</dt><dd>'+m.id+'</dd>'};
  const all=()=>{M.forEach((_,k)=>paint(k));chips();detail()};
  let k0={s:1,x:0,y:0};const apply=()=>{vp.setAttribute('transform','translate('+k0.x+' '+k0.y+') scale('+k0.s+')')};
  const zoom=(f,cx=320,cy=165)=>{const s=Math.min(3,Math.max(1,k0.s*f));k0.x=cx-(cx-k0.x)*s/k0.s;k0.y=cy-(cy-k0.y)*s/k0.s;k0.s=s;clamp();apply()};
  const clamp=()=>{const s=k0.s;k0.x=Math.min(0,Math.max(640-640*s,k0.x));k0.y=Math.min(0,Math.max(330-330*s,k0.y))};
  const show=k=>{const[x,y]=pos(M[k]);const sx=x*k0.s+k0.x,sy=y*k0.s+k0.y;if(sx<0||sy<0||sx+W*k0.s>640||sy+H*k0.s>330){k0.x=320-(x+W/2)*k0.s;k0.y=165-(y+H/2)*k0.s;clamp();apply()}};
  const focusM=k=>{G[cur].tabIndex=-1;cur=k;G[k].tabIndex=0;G[k].focus();show(k)};
  const choose=k=>{if(sel>=0)G[sel].classList.remove('sel');sel=k;G[k].classList.add('sel');detail();live.textContent='Đã chọn '+label(M[k])};
  r.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){filt=f.dataset.f;all();const n=filt==='all'?M.length:M.filter(m=>m.st===filt).length;live.textContent='Lọc: '+(filt==='all'?'tất cả':ST[filt][0])+', '+n+' máy';r.querySelector('[data-f="'+filt+'"]').focus();return}
   if(e.target.closest('.x5fl-zi'))zoom(1.4);else if(e.target.closest('.x5fl-zo'))zoom(1/1.4);else if(e.target.closest('.x5fl-z0')){k0={s:1,x:0,y:0};apply()}
   else if(e.target.closest('.x5fl-p')){paused=!paused;const b=r.querySelector('.x5fl-p');b.setAttribute('aria-pressed',String(paused));b.textContent=paused?'Tiếp tục cập nhật':'Dừng cập nhật'}
   const g=e.target.closest('.m');if(g&&!moved){const k=+g.dataset.k;G[cur].tabIndex=-1;cur=k;g.tabIndex=0;choose(k)}});
  svg.addEventListener('keydown',e=>{const g=e.target.closest('.m');const m=M[cur];let n=-1;
   if(e.key==='+'||e.key==='='){zoom(1.4);e.preventDefault();return}if(e.key==='-'){zoom(1/1.4);e.preventDefault();return}if(!g)return;
   if(e.key==='ArrowRight')n=m.col<7?cur+1:cur;else if(e.key==='ArrowLeft')n=m.col>0?cur-1:cur;else if(e.key==='ArrowDown')n=m.row<2?cur+8:cur;else if(e.key==='ArrowUp')n=m.row>0?cur-8:cur;else if(e.key==='Home')n=cur-m.col;else if(e.key==='End')n=cur-m.col+7;
   else if(e.key==='Enter'||e.key===' '){choose(cur);e.preventDefault();return}else if(e.key==='Escape'&&sel>=0){G[sel].classList.remove('sel');sel=-1;detail();return}
   if(n>=0){e.preventDefault();focusM(n)}});
  svg.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey){hint.textContent='Giữ Ctrl (⌘ trên Mac) rồi lăn để phóng to';clearTimeout(svg.__t);svg.__t=setTimeout(()=>hint.textContent='',1800);return}e.preventDefault();const b=svg.getBoundingClientRect(),cx=(e.clientX-b.left)/(b.width||640)*640,cy=(e.clientY-b.top)/(b.height||330)*330;zoom(e.deltaY<0?1.15:1/1.15,cx,cy)},{passive:false});
  let drag=null,moved=false;svg.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,ox:k0.x,oy:k0.y};moved=false});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const b=svg.getBoundingClientRect(),f=640/(b.width||640),dx=(e.clientX-drag.x)*f,dy=(e.clientY-drag.y)*f;if(Math.abs(dx)+Math.abs(dy)>4){moved=true;svg.setPointerCapture&&svg.setPointerCapture(e.pointerId)}if(moved&&k0.s>1){k0.x=drag.ox+dx;k0.y=drag.oy+dy;clamp();apply()}});
  const up=()=>{drag=null;setTimeout(()=>moved=false,0)};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  const tick=()=>{if(paused||document.hidden)return;const k=Math.floor(rnd()*M.length),m=M[k],o=m.st;m.st=pickSt();if(m.st===o)return;m.since=Date.now();paint(k);chips();if(k===sel)detail();if(m.st==='stop')live.textContent=m.line+', '+m.name+' vừa dừng'};
  let iv=0;if('IntersectionObserver' in window)new IntersectionObserver(es=>{clearInterval(iv);if(es[0].isIntersecting)iv=setInterval(tick,4000)}).observe(r);
  all();r.__tick=tick;r.__M=M}
});
