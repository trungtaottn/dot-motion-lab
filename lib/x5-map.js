/* Application UI · Bản đồ & vị trí. Tự viết, không thư viện bản đồ, không tải ô bản đồ từ mạng.
   Bản đồ vẽ bằng SVG theo dữ liệu của mẫu; vị trí người dùng chỉ lấy khi họ bấm nút, có đường thay thế khi bị từ chối.
   Mọi điểm trên bản đồ đều có danh sách đi kèm để dùng bằng bàn phím và trình đọc màn hình. Hẹn giờ chỉ chạy khi khung hiện ra. */
const X5MP=`.mp5-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mp5-n{font-variant-numeric:tabular-nums}.mp5-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:10px}
.mp5-chip{border:1.5px solid color-mix(in srgb,#1a1210 25%,transparent);background:#fff;border-radius:999px;padding:5px 11px;font:600 12.5px system-ui,sans-serif;cursor:pointer;color:#1a1210}
.mp5-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}.mp5-chip:focus-visible,.mp5-map:focus-visible{outline:3px solid #1a1210;outline-offset:2px}
.mp5-map{display:block;width:100%;height:auto;background:#f4f1ec;border-radius:14px;touch-action:none;user-select:none}
.mp5-dot{display:inline-block;width:10px;height:10px;border-radius:50%;vertical-align:-1px;margin-right:4px}`;
(window.APPX3=window.APPX3||[]).push(

{g:'map',full:1,n:'Sơ đồ xưởng SMT · trạng thái máy, phóng to, đi bằng phím',d:'Mặt bằng 3 chuyền SMT, mỗi chuyền 8 máy từ nạp bo tới AOI. Trạng thái có cả màu, hình và chữ (chạy, dừng, chờ vật tư, bảo trì) nên in đen trắng vẫn đọc được. Lọc theo trạng thái, phóng to bằng nút, phím + và −, hoặc Ctrl + lăn chuột (lăn thường vẫn cuộn trang). Kéo để di chuyển. Mũi tên đi giữa các máy theo hàng và cột, Enter mở chi tiết. Trạng thái giả lập đổi mỗi vài giây khi khung đang hiện, có nút dừng cập nhật.',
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
},

{g:'map',full:1,n:'Tìm chi nhánh gần bạn · khoảng cách, đang mở cửa, danh sách nối với bản đồ',d:'Danh sách chi nhánh và bản đồ vẽ tay nối với nhau: rê hoặc focus một bên thì bên kia sáng lên. Chỉ hỏi vị trí khi bấm "Dùng vị trí của tôi"; bị từ chối hay máy không hỗ trợ thì chọn khu vực gần mình. Khoảng cách tính theo đường chim bay (công thức haversine) và ghi rõ như vậy. Giờ mở cửa tính theo giờ Việt Nam dù máy ở múi giờ khác. Lọc "Đang mở" giữ nguyên thứ tự gần nhất.',
 b:X5MP,css:`.mp5-lc{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:12px;container-type:inline-size}@container (max-width:560px){.mp5-lc .cols{grid-template-columns:1fr}}
.mp5-lc .cols{display:grid;grid-template-columns:minmax(0,290px) minmax(0,1fr);gap:12px;grid-column:1/-1}.mp5-lc ol{list-style:none;margin:0;padding:0;display:grid;gap:6px;max-height:340px;overflow:auto}
.mp5-lc li button{width:100%;text-align:start;border:1.5px solid #e4ddd4;background:#fff;border-radius:12px;padding:9px 11px;font:inherit;font-size:13px;cursor:pointer;display:grid;gap:2px;color:#1a1210}
.mp5-lc li button.on,.mp5-lc li button:hover{border-color:#1a1210}.mp5-lc li button:focus-visible{outline:3px solid #1a1210;outline-offset:2px}.mp5-lc li b{font-size:14px}.mp5-lc .km{font-weight:700}
.mp5-lc .op{color:#1f6e3f}.mp5-lc .cl{color:#8a2a1e}.mp5-lc .pin{cursor:pointer}.mp5-lc .pin circle{fill:#1a1210;stroke:#fff;stroke-width:2;transition:r .15s}.mp5-lc .pin.on circle{fill:#e24a2b;r:9}.mp5-lc .pin.off circle{fill:#a79c91}
.mp5-lc .pin:focus-visible circle{stroke:#e24a2b;stroke-width:4}.mp5-lc .me circle{fill:#2f6fde;stroke:#fff;stroke-width:3}.mp5-lc .me .ring{fill:#2f6fde33;stroke:none}.mp5-lc .msg{font-size:12.5px;color:#5c524a;margin:0;min-height:1.2em}
.mp5-lc select{font:inherit;font-size:13px;padding:5px 8px;border-radius:8px;border:1.5px solid #cfc6bc}.mp5-lc a{color:#1a1210;font-size:12.5px}`,
 html:`<div class="px-s mp5-lc" data-js="x5_locator"><div class="mp5-bar" style="grid-column:1/-1"><button type="button" class="px-b x5lc-me">Dùng vị trí của tôi</button><label class="px-m" style="font-size:13px">hoặc gần <select class="x5lc-a"><option value="">chọn khu vực</option></select></label><label style="font-size:13px"><input type="checkbox" class="x5lc-o"> Chỉ chi nhánh đang mở</label></div>
<p class="msg x5lc-m" style="grid-column:1/-1" aria-live="polite">Đang xếp theo tên. Chọn vị trí để xếp theo khoảng cách.</p><div class="cols"><ol aria-label="Danh sách chi nhánh"></ol><svg class="mp5-map" viewBox="0 0 400 340" role="img" aria-label="Bản đồ minh hoạ vị trí các chi nhánh. Thông tin đầy đủ có ở danh sách"><g class="bg" aria-hidden="true"></g><g class="pins"></g></svg></div></div>`,
 js(r){
  const B=[['Q1 · Bến Thành','12 Lê Lợi, phường Bến Thành',10.7725,106.6980,'07:00','22:00'],['Q3 · Võ Thị Sáu','88 Nam Kỳ Khởi Nghĩa, phường Võ Thị Sáu',10.7843,106.6893,'07:00','21:30'],['Bình Thạnh · Thạnh Mỹ Tây','21 Điện Biên Phủ, phường Thạnh Mỹ Tây',10.8013,106.7109,'06:30','22:00'],['Thủ Đức · Linh Trung','5 Võ Văn Ngân, phường Thủ Đức',10.8500,106.7717,'08:00','20:00'],['Q7 · Tân Phong','17 Nguyễn Lương Bằng, phường Tân Mỹ',10.7290,106.7215,'07:00','22:00'],['Tân Bình · Bảy Hiền','410 Cách Mạng Tháng Tám, phường Bảy Hiền',10.7925,106.6530,'07:30','21:00'],['Gò Vấp · An Nhơn','230 Quang Trung, phường An Nhơn',10.8380,106.6650,'08:00','21:00'],['KCN Tân Thuận','Đường số 12, KCX Tân Thuận',10.7560,106.7390,'06:00','18:00']];
  const AREA=[['Phường Sài Gòn',10.7769,106.7009],['Phường Tân Định',10.7899,106.6896],['Phường Thủ Đức',10.8496,106.7537],['Phường Tân Hưng',10.7440,106.7020],['Phường Gò Vấp',10.8268,106.6866],['Phường Tân Sơn Nhất',10.8017,106.6655]];
  const bx=[10.71,10.87,106.63,106.79],P=(la,ln)=>[(ln-bx[2])/(bx[3]-bx[2])*400,(bx[1]-la)/(bx[1]-bx[0])*340];
  const hav=(a,b,c,d)=>{const R=6371,t=x=>x*Math.PI/180,dl=t(c-a),dn=t(d-b),h=Math.sin(dl/2)**2+Math.cos(t(a))*Math.cos(t(c))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
  const vnNow=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());return +p.find(x=>x.type==='hour').value*60+ +p.find(x=>x.type==='minute').value};
  const mins=s=>+s.slice(0,2)*60+ +s.slice(3);const isOpen=(b,t=vnNow())=>t>=mins(b[4])&&t<mins(b[5]);
  const km=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:1});const ol=r.querySelector('ol'),pins=r.querySelector('.pins'),msg=r.querySelector('.x5lc-m'),only=r.querySelector('.x5lc-o'),sa=r.querySelector('.x5lc-a');
  sa.insertAdjacentHTML('beforeend',AREA.map((a,i)=>'<option value="'+i+'">'+a[0]+'</option>').join(''));
  r.querySelector('.bg').innerHTML='<path d="M250 0C232 60 300 90 286 140S210 190 236 236 330 270 318 340" fill="none" stroke="#bcd7e8" stroke-width="16" stroke-linecap="round"/><path d="M0 120H400M0 220H400M120 0V340M200 0V340" stroke="#e7e0d6" stroke-width="5"/><path d="M40 300 360 40" stroke="#e7e0d6" stroke-width="7"/>';
  let me=null,sel=-1;
  const draw=()=>{const t=vnNow();let L=B.map((b,i)=>({b,i,d:me?hav(me[0],me[1],b[2],b[3]):null,o:isOpen(b,t)}));if(me)L.sort((a,c)=>a.d-c.d);else L.sort((a,c)=>a.b[0].localeCompare(c.b[0],'vi'));if(only.checked)L=L.filter(x=>x.o);
   ol.innerHTML=L.length?L.map(x=>'<li><button type="button" data-i="'+x.i+'" class="'+(x.i===sel?'on':'')+'"><b>'+x.b[0]+'</b><span>'+x.b[1]+'</span><span>'+(x.d!=null?'<span class="km mp5-n">'+km.format(x.d)+' km</span> · ':'')+'<span class="'+(x.o?'op">Đang mở, đóng '+x.b[5]:'cl">Đã đóng, mở '+x.b[4])+'</span></span></button><a href="https://www.google.com/maps/dir/?api=1&amp;destination='+x.b[2]+','+x.b[3]+'" target="_blank" rel="noopener">Chỉ đường<span class="mp5-sr"> tới '+x.b[0]+' (mở trang mới)</span></a></li>').join(''):'<li class="px-m" style="font-size:13px">Không chi nhánh nào đang mở lúc này. <button type="button" class="px-g x5lc-all">Xem tất cả</button></li>';
   pins.innerHTML=B.map((b,i)=>{const[x,y]=P(b[2],b[3]);const o=isOpen(b,t);return '<g class="pin'+(i===sel?' on':'')+(o?'':' off')+'" data-i="'+i+'" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')" tabindex="-1" aria-hidden="true"><circle r="7"/></g>'}).join('')+(me?(()=>{const[x,y]=P(me[0],me[1]);return '<g class="me" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')" aria-hidden="true"><circle class="ring" r="18"/><circle r="6"/></g>'})():'');
   return L};
  const hi=i=>{sel=i;ol.querySelectorAll('button[data-i]').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));pins.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',+p.dataset.i===i))};
  const setMe=(la,ln,src)=>{me=[la,ln];const L=draw();msg.textContent=L.length?'Gần '+src+' nhất: '+L[0].b[0]+', '+km.format(L[0].d)+' km đường chim bay.':'Không chi nhánh nào đang mở.'};
  r.querySelector('.x5lc-me').addEventListener('click',()=>{if(!navigator.geolocation){msg.textContent='Máy này không lấy được vị trí. Bạn chọn khu vực gần mình nhé.';sa.focus();return}msg.textContent='Đang lấy vị trí…';
   navigator.geolocation.getCurrentPosition(p=>{const{latitude:a,longitude:b}=p.coords;const far=hav(a,b,10.78,106.70)>60;setMe(a,b,'bạn');if(far)msg.textContent+=' Bạn đang ở xa TP.HCM nên khoảng cách khá lớn.'},e=>{msg.textContent=(e.code===1?'Bạn chưa cho phép lấy vị trí.':'Chưa lấy được vị trí.')+' Chọn khu vực gần mình ở ô bên cạnh nhé.';sa.focus()},{enableHighAccuracy:false,timeout:8000,maximumAge:300000})});
  sa.addEventListener('change',()=>{if(sa.value==='')return;const a=AREA[+sa.value];setMe(a[1],a[2],a[0])});only.addEventListener('change',()=>{draw();msg.textContent=only.checked?'Đang hiện chi nhánh mở cửa lúc này.':'Đang hiện tất cả chi nhánh.'});
  ol.addEventListener('click',e=>{if(e.target.closest('.x5lc-all')){only.checked=false;draw();ol.querySelector('button')&&ol.querySelector('button').focus();return}const b=e.target.closest('button[data-i]');if(b)hi(+b.dataset.i)});
  ol.addEventListener('pointerover',e=>{const b=e.target.closest('button[data-i]');if(b)pins.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',p.dataset.i===b.dataset.i||+p.dataset.i===sel))});ol.addEventListener('focusin',e=>{const b=e.target.closest('button[data-i]');if(b)hi(+b.dataset.i)});
  pins.addEventListener('click',e=>{const p=e.target.closest('.pin');if(!p)return;hi(+p.dataset.i);const b=ol.querySelector('button[data-i="'+p.dataset.i+'"]');if(b){b.focus();b.scrollIntoView&&b.scrollIntoView({block:'nearest'})}});
  draw();r.__dist=hav;r.__open=(i,t)=>isOpen(B[i],t)}
},

{g:'map',full:1,n:'Theo dõi đơn đang giao · tuyến đường, mốc, giờ dự kiến',d:'Xe chạy dọc tuyến vẽ sẵn, vị trí tính theo độ dài từng đoạn (không cần getPointAtLength). Bốn mốc từ kho tới nhà bạn, mốc nào xong có dấu, mốc hiện tại đọc lên khi đổi. Giờ dự kiến hiện dạng khoảng ("14:20–14:40") vì giờ chính xác tới phút là hứa quá. Số điện thoại tài xế che bớt, bấm gọi qua tổng đài. Thanh "Xem như" để thử từng giai đoạn; khi giảm chuyển động xe nhảy thẳng tới vị trí mới.',
 b:X5MP,css:`.mp5-rt{display:grid;grid-template-columns:minmax(0,1fr) 240px;gap:14px;container-type:inline-size}@container (max-width:600px){.mp5-rt{grid-template-columns:1fr}}
.mp5-rt .path{fill:none;stroke:#d8d0c6;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}.mp5-rt .done{fill:none;stroke:#1a1210;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.mp5-rt .stop circle{fill:#fff;stroke:#1a1210;stroke-width:3}.mp5-rt .stop.ok circle{fill:#1a1210}.mp5-rt .stop text{font:600 11px system-ui,sans-serif;fill:#1a1210}
.mp5-rt .car{transition:transform .9s cubic-bezier(.3,.7,.3,1)}@media (prefers-reduced-motion:reduce){.mp5-rt .car{transition:none}}
.mp5-rt ol{list-style:none;margin:0;padding:0;display:grid;gap:0}.mp5-rt li{display:grid;grid-template-columns:22px 1fr;gap:8px;padding-bottom:12px;position:relative;font-size:13px}
.mp5-rt li::before{content:"";position:absolute;left:10px;top:20px;bottom:0;width:2px;background:#e4ddd4}.mp5-rt li:last-child::before{display:none}.mp5-rt li.ok::before{background:#1a1210}
.mp5-rt li i{width:20px;height:20px;border-radius:50%;border:2px solid #1a1210;background:#fff;display:grid;place-items:center;font:700 11px system-ui;font-style:normal;color:#fff}.mp5-rt li.ok i{background:#1a1210}.mp5-rt li.now i{box-shadow:0 0 0 4px #e24a2b44;border-color:#e24a2b}
.mp5-rt li small{color:#5c524a}.mp5-rt .eta{font:800 22px system-ui,sans-serif;margin:0}.mp5-rt .card{border:1.5px solid #e4ddd4;border-radius:14px;padding:12px;background:#fff;display:grid;gap:8px;align-content:start}
.mp5-rt input[type=range]{width:100%}`,
 html:`<div class="px-s mp5-rt" data-js="x5_route"><div><svg class="mp5-map" viewBox="0 0 520 300" role="img" aria-labelledby="x5rt-e"><path class="path"/><path class="done"/><g class="stops" aria-hidden="true"></g><g class="car" aria-hidden="true"><circle r="14" fill="#e24a2b"/><path d="M-7-3h9l4 4v4h-13z" fill="#fff"/><circle cx="-4" cy="6" r="2" fill="#e24a2b"/><circle cx="4" cy="6" r="2" fill="#e24a2b"/></g></svg>
<label class="px-m" style="font-size:12.5px;display:block;margin-top:8px">Xem như (thử giai đoạn) <input type="range" class="x5rt-s" min="0" max="100" value="58" aria-valuetext=""></label></div>
<div class="card"><p class="px-m" style="margin:0;font-size:12.5px">Đơn DML-48213 · dự kiến tới</p><p class="eta mp5-n" id="x5rt-e"></p><ol></ol><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="px-g x5rt-c" href="tel:19001234">Gọi tài xế qua tổng đài</a><span class="px-m" style="font-size:12px">Anh Tài · 09•• ••• 482</span></div><p class="mp5-sr" role="status"></p></div></div>`,
 js(r){
  const PTS=[[40,250],[120,250],[160,190],[260,190],[300,120],[400,120],[440,60],[480,60]],STOP=[['Kho Tân Thuận',0,'Đã lấy hàng 12:05'],['Trạm phân loại Q4',.3,'Đã qua 12:48'],['Bưu cục Thủ Thiêm',.66,'Tài xế nhận đơn'],['Nhà bạn',1,'Giao trong khoảng dự kiến']];
  const seg=PTS.slice(1).map((p,i)=>Math.hypot(p[0]-PTS[i][0],p[1]-PTS[i][1])),T=seg.reduce((a,b)=>a+b,0);
  const at=p=>{let d=p*T,i=0;while(i<seg.length-1&&d>seg[i]){d-=seg[i];i++}const f=Math.min(1,d/seg[i]),a=PTS[i],b=PTS[i+1];return{x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,i,pts:PTS.slice(0,i+1).concat([[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]])}};
  const d=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');r.querySelector('.path').setAttribute('d',d(PTS));
  r.querySelector('.stops').innerHTML=STOP.map((s,i)=>{const q=at(s[1]);return '<g class="stop" data-i="'+i+'" transform="translate('+q.x+' '+q.y+')"><circle r="7"/><text y="'+(i%2?24:-14)+'" text-anchor="middle">'+s[0]+'</text></g>'}).join('');
  const ol=r.querySelector('ol'),car=r.querySelector('.car'),eta=r.querySelector('.eta'),live=r.querySelector('[role=status]'),s=r.querySelector('.x5rt-s');let last=-1;
  const fmt=m=>{const h=Math.floor(m/60)%24,mi=m%60;return String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0')};
  const set=v=>{const p=v/100,q=at(p);car.setAttribute('transform','translate('+q.x.toFixed(1)+' '+q.y.toFixed(1)+')');r.querySelector('.done').setAttribute('d',d(q.pts));
   let k=0;STOP.forEach((st,i)=>{if(p>=st[1])k=i});const done=p>=1;
   ol.innerHTML=STOP.map((st,i)=>'<li class="'+(i<k||done?'ok':i===k?'now':'')+'"><i aria-hidden="true">'+(i<k||done?'✓':'')+'</i><span><b>'+st[0]+'</b><br><small>'+(i<k||done?'Xong · ':i===k?'Đang ở đây · ':'Sắp tới · ')+st[2]+'</small></span></li>').join('');
   r.querySelectorAll('.stop').forEach((g,i)=>g.classList.toggle('ok',i<=k));
   const left=Math.round((1-p)*48),base=13*60+52+Math.round(p*48);eta.textContent=done?'Đã giao':left<6?'Sắp tới, vài phút nữa':fmt(base+left-10)+'–'+fmt(base+left+10);
   s.setAttribute('aria-valuetext',done?'Đã giao':'Đang ở '+STOP[k][0]+', đi được '+Math.round(p*100)+'% quãng đường');
   const st=done?4:k;if(last>=0&&st!==last)live.textContent=done?'Đơn đã giao tới nhà bạn':'Đơn đang ở '+STOP[k][0];last=st};
  s.addEventListener('input',()=>set(+s.value));set(+s.value);r.__at=at}
},

{g:'map',n:'Chấm công theo vùng · chỉ lấy vị trí khi bấm, ngoài vùng thì ghi lý do',d:'Vòng tròn là vùng chấm công của nhà máy (bán kính 150 m). Bấm "Lấy vị trí" mới hỏi vị trí, không theo dõi chạy nền. Ba trạng thái tách bạch: trong vùng, ngoài vùng, và vị trí chưa đủ chính xác (vòng sai số lớn hơn vùng). Ngoài vùng vẫn chấm được nhưng phải chọn lý do và được đánh dấu chờ duyệt, không chặn cứng người đi công tác. Kéo chấm xanh (hoặc dùng mũi tên) để thử như đang đứng ở chỗ khác.',
 b:X5MP,css:`.mp5-gf{display:grid;gap:10px}.mp5-gf .zone{fill:#1f8a4c1f;stroke:#1f8a4c;stroke-width:2;stroke-dasharray:6 4}.mp5-gf .acc{fill:#2f6fde22;stroke:#2f6fde66}.mp5-gf .me{cursor:grab;outline:none}.mp5-gf .me circle.c{fill:#2f6fde;stroke:#fff;stroke-width:3}
.mp5-gf .me:focus-visible circle.c{stroke:#1a1210;stroke-width:4}.mp5-gf .bld{fill:#e7e0d6}.mp5-gf .st{border-radius:12px;padding:10px 12px;font-size:13.5px;font-weight:600}.mp5-gf .st.in{background:#e7f4ec;color:#14532d}.mp5-gf .st.out{background:#fdecea;color:#7f1d1d}.mp5-gf .st.acc{background:#fdf3dc;color:#6b4a07}
.mp5-gf .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.mp5-gf select{font:inherit;font-size:13px;padding:6px 8px;border-radius:8px;border:1.5px solid #cfc6bc}.mp5-gf ul{margin:0;padding-left:18px;font-size:13px}.mp5-gf .flag{color:#8a2a1e;font-weight:600}`,
 html:`<div class="px-s mp5-gf" data-js="x5_geofence"><svg class="mp5-map" viewBox="0 0 360 220" aria-label="Vùng chấm công và vị trí của bạn"><rect class="bld" x="140" y="76" width="80" height="60" rx="6"/><circle class="zone" cx="180" cy="106" r="75"/><circle class="acc" r="10"/><g class="me" role="slider" tabindex="0" aria-label="Vị trí thử, dùng mũi tên để dời" aria-valuetext=""><circle class="c" r="8"/></g></svg>
<div class="st" aria-live="polite"></div><div class="row"><button type="button" class="px-g x5gf-g">Lấy vị trí thật</button><label class="px-m" style="font-size:12.5px">Sai số <select class="x5gf-a"><option value="10">10 m</option><option value="35" selected>35 m</option><option value="220">220 m (trong nhà)</option></select></label></div>
<div class="row x5gf-why" hidden><label style="font-size:13px">Lý do chấm ngoài vùng <select class="x5gf-r"><option value="">chọn lý do</option><option>Đi công tác, gặp khách</option><option>Làm ở kho phụ</option><option>Quên điện thoại ở nhà, chấm bù</option><option>Khác, sẽ báo quản lý</option></select></label></div>
<div class="row"><button type="button" class="px-b x5gf-go">Chấm công vào</button></div><ul class="x5gf-l" aria-label="Lần chấm hôm nay"></ul><p class="px-m" style="font-size:12px;margin:0">Chỉ lấy vị trí khi bạn bấm. Không theo dõi khi ứng dụng đóng.</p></div>`,
 js(r){
  const C=[180,106],RAD=75,MPU=2;/* 1 đơn vị = 2 m, vùng 150 m */
  const me=r.querySelector('.me'),acc=r.querySelector('.acc'),st=r.querySelector('.st'),go=r.querySelector('.x5gf-go'),why=r.querySelector('.x5gf-why'),rs=r.querySelector('.x5gf-r'),as=r.querySelector('.x5gf-a'),L=r.querySelector('.x5gf-l'),svg=r.querySelector('svg');
  let p=[205,120],real=null;const dist=()=>real!=null?real:Math.hypot(p[0]-C[0],p[1]-C[1])*MPU;
  const state=(dm,am)=>am>RAD*MPU?'acc':dm<=RAD*MPU?'in':'out';
  const upd=()=>{const dm=dist(),am=+as.value,s=state(dm,am);me.setAttribute('transform','translate('+p[0]+' '+p[1]+')');acc.setAttribute('cx',p[0]);acc.setAttribute('cy',p[1]);acc.setAttribute('r',am/MPU);
   const dd=dm>=1000?(dm/1000).toLocaleString('vi-VN',{maximumFractionDigits:1})+' km':Math.round(dm)+' m';
   st.className='st '+s;st.textContent=s==='in'?'Bạn đang trong vùng chấm công (cách tâm '+dd+').':s==='out'?'Bạn đang ngoài vùng, cách tâm '+dd+'. Vẫn chấm được nếu ghi lý do.':'Vị trí chưa đủ chính xác (sai số '+am+' m). Ra gần cửa sổ hoặc bật GPS rồi lấy lại.';
   me.setAttribute('aria-valuetext',s==='in'?'Trong vùng, cách tâm '+dd:s==='out'?'Ngoài vùng, cách tâm '+dd:'Chưa đủ chính xác');
   why.hidden=s!=='out';go.disabled=s==='acc'||(s==='out'&&!rs.value);go.textContent=s==='out'?'Chấm công ngoài vùng':'Chấm công vào';return s};
  const move=(x,y)=>{real=null;p=[Math.max(8,Math.min(352,x)),Math.max(8,Math.min(212,y))];upd()};
  me.addEventListener('keydown',e=>{const k={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[e.key];if(!k)return;e.preventDefault();const f=e.shiftKey?4:1;move(p[0]+k[0]*f,p[1]+k[1]*f)});
  let drag=false;me.addEventListener('pointerdown',e=>{drag=true;me.setPointerCapture&&me.setPointerCapture(e.pointerId)});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const b=svg.getBoundingClientRect();move((e.clientX-b.left)/(b.width||360)*360,(e.clientY-b.top)/(b.height||220)*220)});svg.addEventListener('pointerup',()=>drag=false);
  as.addEventListener('change',upd);rs.addEventListener('change',upd);
  r.querySelector('.x5gf-g').addEventListener('click',()=>{if(!navigator.geolocation){st.className='st acc';st.textContent='Máy này không lấy được vị trí.';return}st.textContent='Đang lấy vị trí…';
   navigator.geolocation.getCurrentPosition(q=>{const R=6371000,t=x=>x*Math.PI/180,a=q.coords.latitude,b=q.coords.longitude,la=10.8505,ln=106.7718;const h=Math.sin(t(a-la)/2)**2+Math.cos(t(a))*Math.cos(t(la))*Math.sin(t(b-ln)/2)**2;real=2*R*Math.asin(Math.sqrt(h));
    const o=[...as.options].map(x=>+x.value);as.value=String(o.reduce((m,x)=>Math.abs(x-q.coords.accuracy)<Math.abs(m-q.coords.accuracy)?x:m));upd()},e=>{st.className='st acc';st.textContent=e.code===1?'Bạn chưa cho phép lấy vị trí. Có thể chấm bằng mã QR ở cổng.':'Chưa lấy được vị trí, thử lại sau ít giây.'},{enableHighAccuracy:true,timeout:10000,maximumAge:0})});
  go.addEventListener('click',()=>{const s=upd();if(go.disabled)return;const t=new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit'}).format(new Date());
   L.insertAdjacentHTML('afterbegin','<li>Vào ca lúc '+t+(s==='out'?' · <span class="flag">ngoài vùng, chờ duyệt</span> ('+rs.value+')':' · trong vùng')+'</li>');rs.value='';upd();st.textContent='Đã chấm công lúc '+t+(s==='out'?', ngoài vùng, chờ quản lý duyệt.':'.')});
  upd();r.__state=state;r.__move=move}
},

{g:'map',full:1,n:'Bản đồ nhiệt lỗi trên bo mạch · gom theo ô, lọc loại lỗi, linh kiện lỗi nhiều nhất',d:'Lỗi AOI của một ca vẽ lên mặt bo: chia ô theo kích thước chọn được, ô càng đậm càng nhiều lỗi (một màu, đậm nhạt, kèm số khi rê). Lọc theo loại lỗi (cầu hàn, dựng bia, thiếu linh kiện, lệch, thiếu thiếc). Bảng bên cạnh xếp linh kiện lỗi nhiều nhất và phần trăm cộng dồn, đi bằng phím; chọn một dòng thì linh kiện đó sáng lên trên bo. Có câu tóm tắt cho trình đọc màn hình.',
 b:X5MP,css:`.mp5-ht{display:grid;grid-template-columns:minmax(0,1fr) 250px;gap:12px;container-type:inline-size}@container (max-width:600px){.mp5-ht{grid-template-columns:1fr}}
.mp5-ht .pcb{fill:#1f5130}.mp5-ht .cmp{fill:#0f2e1c;stroke:#a9c7b3;stroke-width:.6}.mp5-ht .cmp.on{stroke:#ffd166;stroke-width:2.2}.mp5-ht .cmp+text{font:600 4.5px system-ui,sans-serif;fill:#d7e7dc;pointer-events:none}
.mp5-ht .cell{stroke:#ffffff22;stroke-width:.3}.mp5-ht table{width:100%;border-collapse:collapse;font-size:12.5px}.mp5-ht th,.mp5-ht td{text-align:start;padding:5px 6px;border-bottom:1px solid #eee7df}.mp5-ht td.n{text-align:end;font-variant-numeric:tabular-nums}
.mp5-ht tbody tr{cursor:pointer;outline:none}.mp5-ht tbody tr[aria-selected=true]{background:#fff4d6}.mp5-ht tbody tr:focus-visible{box-shadow:inset 0 0 0 2px #1a1210}.mp5-ht .tip{position:absolute;pointer-events:none;background:#1a1210;color:#fff;font-size:12px;padding:4px 8px;border-radius:6px;white-space:nowrap}
.mp5-ht .scale{display:flex;align-items:center;gap:6px;font-size:11.5px;color:#5c524a;margin-top:6px}.mp5-ht .scale i{width:100px;height:8px;border-radius:4px;background:linear-gradient(90deg,#fff0,#ff7a1a,#c21807)}.mp5-ht fieldset{border:0;margin:0;padding:0;display:flex;gap:10px;flex-wrap:wrap;font-size:12.5px}`,
 html:`<div class="px-s mp5-ht" data-js="x5_pcbheat"><div style="position:relative"><div class="mp5-bar"><fieldset><legend class="mp5-sr">Loại lỗi</legend></fieldset><label style="font-size:12.5px;margin-inline-start:auto">Ô <select class="x5ht-c"><option value="5">5 mm</option><option value="10" selected>10 mm</option><option value="20">20 mm</option></select></label></div>
<svg class="mp5-map" viewBox="0 0 160 100" role="img" aria-describedby="x5ht-s" style="background:#0f2e1c"><rect class="pcb" width="160" height="100" rx="3"/><g class="cmps"></g><g class="cells"></g></svg><div class="tip" hidden></div><div class="scale" aria-hidden="true">ít <i></i> nhiều</div><p class="px-m" id="x5ht-s" style="font-size:12.5px;margin:6px 0 0"></p></div>
<div><table aria-label="Linh kiện lỗi nhiều nhất"><thead><tr><th scope="col">Linh kiện</th><th scope="col" class="n">Lỗi</th><th scope="col" class="n">Cộng dồn</th></tr></thead><tbody></tbody></table><p class="px-m" style="font-size:11.5px">Mũi tên lên xuống để đi, Enter để chọn.</p></div></div>`,
 js(r){
  const TY=[['bridge','Cầu hàn'],['tomb','Dựng bia'],['miss','Thiếu linh kiện'],['shift','Lệch'],['ins','Thiếu thiếc']];
  const CMP=[['U1',20,20,26,26],['U2',62,14,18,18],['U3',104,58,30,22],['C12',90,20,6,3],['C14',98,24,6,3],['R7',54,62,6,3],['R8',54,70,6,3],['J1',134,10,16,40],['Q3',30,70,10,8],['L2',78,70,10,10],['C3',12,56,6,3],['D5',120,30,6,4]];
  let seed=8213;const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;const W={U1:22,U3:16,C12:9,C14:7,R7:6,U2:5,J1:4,R8:3,Q3:3,L2:2,C3:1,D5:1};const TW={U1:[5,0,0,2,3],U3:[4,0,1,1,2],C12:[0,6,1,1,0],C14:[0,5,1,0,0],R7:[0,3,1,1,0]};
  const D=[];CMP.forEach(c=>{const n=W[c[0]]||0,tw=TW[c[0]]||[1,1,1,1,1],tot=tw.reduce((a,b)=>a+b,0);for(let i=0;i<n;i++){let v=rnd()*tot,t=0;while(v>tw[t]){v-=tw[t];t++}D.push({c:c[0],t:TY[t][0],x:c[1]+rnd()*c[3],y:c[2]+rnd()*c[4]})}});
  const fs=r.querySelector('fieldset');fs.insertAdjacentHTML('beforeend',TY.map(([k,v])=>'<label><input type="checkbox" value="'+k+'" checked> '+v+' <span class="mp5-n px-m">'+D.filter(d=>d.t===k).length+'</span></label>').join(''));
  r.querySelector('.cmps').innerHTML=CMP.map(c=>'<rect class="cmp" data-c="'+c[0]+'" x="'+c[1]+'" y="'+c[2]+'" width="'+c[3]+'" height="'+c[4]+'" rx="1"/><text x="'+(c[1]+c[3]/2)+'" y="'+(c[2]+c[4]+5)+'" text-anchor="middle">'+c[0]+'</text>').join('');
  const cells=r.querySelector('.cells'),tb=r.querySelector('tbody'),tip=r.querySelector('.tip'),cs=r.querySelector('.x5ht-c'),sum=r.querySelector('#x5ht-s');let cur=0;
  const on=()=>new Set([...fs.querySelectorAll('input:checked')].map(i=>i.value));
  const bins=(sz,S=on())=>{const m=new Map();D.forEach(d=>{if(!S.has(d.t))return;const k=Math.floor(d.x/sz)+','+Math.floor(d.y/sz);m.set(k,(m.get(k)||0)+1)});return m};
  const draw=()=>{const sz=+cs.value,S=on(),m=bins(sz,S),mx=Math.max(1,...m.values());
   cells.innerHTML=[...m].map(([k,n])=>{const[i,j]=k.split(',').map(Number),a=n/mx,col=a>.6?'#c21807':'#ff7a1a';return '<rect class="cell" data-n="'+n+'" x="'+i*sz+'" y="'+j*sz+'" width="'+sz+'" height="'+sz+'" fill="'+col+'" fill-opacity="'+(.25+a*.65).toFixed(2)+'"/>'}).join('');
   const by={};D.forEach(d=>{if(S.has(d.t))by[d.c]=(by[d.c]||0)+1});const L=Object.entries(by).sort((a,b)=>b[1]-a[1]),tot=L.reduce((a,b)=>a+b[1],0);let acc=0;
   tb.innerHTML=L.map(([c,n],i)=>{acc+=n;return '<tr data-c="'+c+'" tabindex="'+(i===0?0:-1)+'" aria-selected="false"><th scope="row">'+c+'</th><td class="n">'+n+'</td><td class="n">'+Math.round(acc/tot*100)+'%</td></tr>'}).join('')||'<tr><td colspan="3">Không có lỗi nào theo bộ lọc này.</td></tr>';
   cur=0;sum.textContent=tot?tot+' lỗi trên '+L.length+' linh kiện. Nhiều nhất là '+L[0][0]+' ('+L[0][1]+' lỗi'+(L[1]?', cùng '+L[1][0]+' chiếm '+Math.round((L[0][1]+L[1][1])/tot*100)+'%':'')+').':'Chưa chọn loại lỗi nào.';
   r.querySelectorAll('.cmp').forEach(x=>x.classList.remove('on'))};
  const pick=tr=>{tb.querySelectorAll('tr').forEach(x=>{x.setAttribute('aria-selected',String(x===tr));x.tabIndex=x===tr?0:-1});r.querySelectorAll('.cmp').forEach(x=>x.classList.toggle('on',x.dataset.c===tr.dataset.c))};
  tb.addEventListener('click',e=>{const tr=e.target.closest('tr[data-c]');if(tr){pick(tr);tr.focus()}});
  tb.addEventListener('keydown',e=>{const R=[...tb.querySelectorAll('tr[data-c]')];let i=R.indexOf(e.target.closest('tr'));if(i<0)return;if(e.key==='ArrowDown')i=Math.min(R.length-1,i+1);else if(e.key==='ArrowUp')i=Math.max(0,i-1);else if(e.key==='Home')i=0;else if(e.key==='End')i=R.length-1;else if(e.key==='Enter'||e.key===' '){pick(R[i]);e.preventDefault();return}else return;e.preventDefault();R.forEach(x=>x.tabIndex=-1);R[i].tabIndex=0;R[i].focus()});
  cells.addEventListener('pointerover',e=>{const c=e.target.closest('.cell');if(!c){tip.hidden=true;return}const box=r.querySelector('svg').getBoundingClientRect(),host=r.querySelector('div').getBoundingClientRect(),cb=c.getBoundingClientRect();tip.hidden=false;tip.textContent=c.dataset.n+' lỗi trong ô này';tip.style.left=(cb.left-host.left)+'px';tip.style.top=(cb.top-host.top-24)+'px'});cells.addEventListener('pointerleave',()=>tip.hidden=true);
  fs.addEventListener('change',draw);cs.addEventListener('change',draw);draw();r.__bins=bins;r.__D=D}
}
);
