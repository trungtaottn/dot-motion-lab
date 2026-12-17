/* Banner chồng thẻ quay vòng, poster cặp màu trên hai mảng chất liệu, và nền "Bộ màu Việt" cho agent.
   Tự viết, không thư viện, không ảnh: hoạ tiết và chất liệu đều vẽ bằng canvas. Nạp sau lib/blocks2.js và lib/found.js. */
const PALBLOCKS=[{"k":"hero","id":"banner-chong-the-quay-vong","n":"Banner chồng thẻ quay vòng","d":"Năm thẻ 3:1 xếp như cái trống: thẻ trước chiếm 2/3 bề ngang, hai lớp phía sau thu 0,86 và 0,73 ló ra trên dưới. Mỗi thẻ một thế giới màu, hoạ tiết chấm, bán sắc, ô vuông, tia tự vẽ bằng canvas. Đổi màu bằng phần tử.bnxSet([{bg,ink,acc}]), mặc định suy từ --bg/--ink/--acc.","use":"Hero landing, ra mắt sản phẩm, giới thiệu 3 đến 5 ý mỗi ý một thẻ","avoid":"Nội dung phải đọc hết mới hiểu, trang làm việc cả ngày, hơn 5 thẻ","ind":["saas","ecommerce","edu","factory"],"css":"/* Banner chồng thẻ quay vòng · Dot Motion Lab · tự viết, không thư viện.Mỗi thẻ là một \"thế giới màu\": nền một màu, chữ một màu đọc được (>=4.5:1), một màu nhấn.Màu lấy từ bộ màu (cards[] trong lib/pal-pairs.json) hoặc tự suy ra từ --bg/--ink/--acc. */.bnx{position:relative;width:100%;max-width:1200px;margin:0 auto;padding:clamp(56px,9vw,120px) 0;overflow:hidden}.bnx-stage{position:relative;width:min(66.7%,820px);aspect-ratio:3/1;margin:0 auto}.bnx-card{position:absolute;inset:0;border-radius:clamp(6px,1vw,12px);overflow:hidden;background:var(--c-bg);color:var(--c-ink);container-type:inline-size;transform-origin:50% 50%;will-change:transform;transition:transform .62s cubic-bezier(.65,0,.35,1);box-shadow:0 1px 0 rgba(0,0,0,.06),0 14px 36px -18px rgba(0,0,0,.35)}.bnx-card canvas{position:absolute;display:block}.bnx .mono{font-family:ui-monospace,\"SFMono-Regular\",Menlo,Consolas,monospace;letter-spacing:.04em;text-transform:uppercase}.bnx .tick{position:absolute;width:2.2cqw;height:2.2cqw;opacity:.55}.bnx .tick::before,.bnx .tick::after{content:\"\";position:absolute;background:currentColor}.bnx .tick::before{left:50%;top:0;bottom:0;width:1px}.bnx .tick::after{top:50%;left:0;right:0;height:1px}.bnx .guide{position:absolute;border:0 dashed currentColor;opacity:.3}.bnx-ctl{display:flex;gap:8px;justify-content:center;margin-top:clamp(40px,7vw,90px)}.bnx-ctl button{font:600 14px/1 system-ui,sans-serif;min-width:44px;min-height:44px;padding:0 14px;border-radius:22px;border:1px solid currentColor;background:transparent;color:var(--ink);cursor:pointer}.bnx-ctl button:focus-visible{outline:2px solid var(--acc);outline-offset:2px}.bnx-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.t-data .band{position:absolute;left:0;top:0;width:76%;height:58%;background:var(--c-acc)}.t-data .lbl{position:absolute;left:3cqw;top:2.6cqw;font-size:1.5cqw;color:var(--c-on)}.t-data dl{position:absolute;left:3cqw;bottom:2.6cqw;margin:0;display:grid;grid-template-columns:auto auto;gap:.5cqw 2.4cqw;font-size:1.35cqw}.t-data dt{opacity:.65}.t-data dd{margin:0}.t-data .side{position:absolute;right:0;top:0;bottom:0;width:24%;display:grid;grid-template-rows:1fr 1fr;border-left:1px solid currentColor}.t-data .side div{padding:2cqw;font-size:1.3cqw;display:flex;flex-direction:column;justify-content:space-between}.t-data .side div+div{border-top:1px solid currentColor}.t-data .led{width:1.2cqw;height:1.2cqw;border-radius:50%;background:var(--c-acc)}.t-data .mark{font:800 4.2cqw/1 system-ui,sans-serif;letter-spacing:-.04em;text-transform:none}.t-cloud h3{position:absolute;left:3.2cqw;top:2.8cqw;margin:0;font-size:3.4cqw;line-height:1.05;font-weight:700;letter-spacing:-.02em;max-width:38%}.t-cloud p{position:absolute;left:3.2cqw;top:11cqw;margin:0;font-size:1.45cqw;opacity:.75;max-width:30%}.t-cloud ul{position:absolute;right:3.2cqw;bottom:2.8cqw;margin:0;padding:0;list-style:none;font-size:1.3cqw;line-height:1.7}.t-cloud li::before{content:\"\";display:inline-block;width:.8cqw;height:.8cqw;margin-right:.9cqw;background:var(--c-acc);vertical-align:.05em}.t-giant .w1,.t-giant .w2{position:absolute;margin:0;font-weight:800;font-size:9.6cqw;line-height:.82;letter-spacing:-.055em}.t-giant .w1{left:2.6cqw;top:2.4cqw}.t-giant .w2{right:2.6cqw;bottom:2.2cqw}.t-giant .tag{position:absolute;right:3cqw;top:3cqw;font-size:1.3cqw;line-height:1.5;text-align:right;max-width:24%}.t-grid .cmd{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:2.6cqw;padding:1cqw 1.8cqw;background:var(--c-bg);white-space:nowrap}.t-grid .cmd b{color:var(--c-acc);font-weight:400}.t-grid .cur{display:inline-block;width:1.3cqw;height:2.4cqw;margin-left:.6cqw;vertical-align:-.3cqw;background:currentColor}.t-shape{background:linear-gradient(115deg,var(--c-bg) 10%,var(--c-acc) 120%)}.t-shape .sq{position:absolute;border:1px solid currentColor;opacity:.9}.t-shape .cap{position:absolute;left:3cqw;bottom:2.6cqw;font-size:1.4cqw}.t-shape .big{position:absolute;left:3cqw;top:2.6cqw;margin:0;font-size:4.2cqw;font-weight:700;letter-spacing:-.03em;line-height:1}@media (max-width:640px){.bnx-stage{width:86%;aspect-ratio:16/9}.bnx-card{font-size:16px}.t-data .side,.t-cloud ul,.t-giant .tag{display:none}.t-data .band{width:100%}.t-data .lbl,.t-data dl,.t-cloud p,.t-shape .cap{font-size:2.6cqw}.t-cloud h3{font-size:5.6cqw;max-width:70%}.t-cloud p{top:18cqw;max-width:60%}.t-giant .w1,.t-giant .w2{font-size:15cqw}.t-grid .cmd{font-size:4.2cqw}.t-shape .big{font-size:7cqw}}@media (prefers-reduced-motion:reduce){.bnx-card{transition:none}}","html":"<section class=\"bnx\" data-js=\"bnxdrum\" aria-roledescription=\"carousel\" aria-label=\"Banner giới thiệu\"><div class=\"bnx-stage\" tabindex=\"0\" aria-label=\"Dùng phím mũi tên để đổi thẻ\"><article class=\"bnx-card t-data\" data-k=\"data\"><div class=\"band\"><canvas data-draw=\"matrix\"></canvas><span class=\"lbl mono\">Đầu vào → Xử lý → Đầu ra</span></div><dl class=\"mono\"><dt>Mã ca</dt><dd>CA-02</dd><dt>Chế độ</dt><dd>Tự động</dd><dt>Sản lượng</dt><dd>1.240 / 1.300</dd></dl><div class=\"side mono\"><div><span>Trạng thái</span><span><i class=\"led\"></i> Ổn định</span></div><div><span class=\"mark\">dml</span><span>v2.7</span></div></div></article><article class=\"bnx-card t-cloud\" data-k=\"cloud\"><canvas data-draw=\"cloud\"></canvas><h3>Mọi thứ trong một màn hình</h3><p>Đơn hàng, kho và giao hàng đứng chung một chỗ.</p><ul class=\"mono\"><li>Đồng bộ tức thì</li><li>Chạy được ngoại tuyến</li><li>Phân quyền theo ca</li></ul></article><article class=\"bnx-card t-giant\" data-k=\"giant\"><canvas data-draw=\"halftone\"></canvas><h3 class=\"w1\">Xưởng</h3><h3 class=\"w2\">Số</h3><span class=\"tag mono\">Một nhà máy nhỏ, chạy bằng dữ liệu thật</span></article><article class=\"bnx-card t-grid\" data-k=\"grid\"><canvas data-draw=\"pixels\"></canvas><span class=\"cmd mono\"><b>&gt;</b> lệnh_đầu_tiên<i class=\"cur\"></i></span></article><article class=\"bnx-card t-shape\" data-k=\"shape\"><canvas data-draw=\"rays\"></canvas><h3 class=\"big\">Ra mắt 2027</h3><span class=\"cap mono\">Đăng ký sớm · giảm 20%</span></article></div><div class=\"bnx-ctl\"><button class=\"bnx-prev\" aria-label=\"Thẻ trước\">←</button><button class=\"bnx-play\" aria-pressed=\"false\">Tạm dừng</button><button class=\"bnx-next\" aria-label=\"Thẻ sau\">→</button></div><p class=\"bnx-sr\" aria-live=\"polite\"></p></section>"},{"k":"hero","id":"poster-cap-mau-chat-lieu","n":"Poster cặp màu trên hai mảng chất liệu","d":"Poster 4:5: mỗi màu một mảng chất liệu tự vẽ bằng canvas theo tên màu (lát quả, hạt, lá, men rạn, gạch, vải, nước, viên tròn). Thẻ màu đè lên ranh giới: số thứ tự, tên lớn, HEX, RGB, CMYK, chữ tự chọn trắng hoặc đen theo WCAG. Thêm class pcm--wide (21:9) hoặc pcm--strip (3:1). Đổi bộ bằng data-cols hoặc phần tử.pcmSet({name,idx,cols}).","use":"Giới thiệu bộ màu, bài mạng xã hội 4:5, đầu trang 21:9, thẻ trong chồng poster","avoid":"Trang cần đọc nhiều chữ, tên màu không gợi chất liệu (sẽ về viên tròn)","ind":["ecommerce","fnb","edu","factory"],"css":".pcm{position:relative;aspect-ratio:4/5;overflow:hidden;container-type:inline-size;margin:0;background:#888;--cl:19.5%;--cw:61%;--ct:34.5%;--ch:31%;--fn:clamp(14px,3.4cqw,46px);--fm:clamp(9px,1.3cqw,16px);--pad:clamp(8px,2.6cqw,30px)}.pcm[data-n=\"3\"]{--ct:29%;--ch:42%;--fn:clamp(12px,2.5cqw,34px)}.pcm--wide{aspect-ratio:21/9;--cl:22%;--cw:56%;--ct:20%;--ch:60%;--fn:clamp(14px,2.6cqw,40px);--fm:clamp(9px,1.05cqw,15px);--pad:clamp(8px,2cqw,26px)}.pcm--wide[data-n=\"3\"]{--fn:clamp(12px,2cqw,30px)}.pcm--strip{aspect-ratio:3/1;--cl:6%;--cw:54%;--ct:14%;--ch:72%;--fn:clamp(12px,2.5cqw,32px);--fm:clamp(8px,1cqw,13px);--pad:clamp(6px,1.8cqw,20px)}.pcm--strip[data-n=\"3\"]{--cw:62%;--fn:clamp(11px,1.9cqw,26px)}.pcm canvas{position:absolute;left:0;width:100%;display:block}.pcm-card{position:absolute;left:var(--cl);top:var(--ct);width:var(--cw);height:var(--ch);display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);box-shadow:0 1.4cqw 3.4cqw -1cqw rgba(0,0,0,.5)}.pcm-card>div{padding:var(--pad);display:flex;flex-direction:column;min-width:0;overflow:hidden}.pcm .pcm-i{font:500 var(--fm)/1 ui-monospace,Menlo,monospace;letter-spacing:.06em;opacity:.85}.pcm .pcm-n{margin-top:auto;font:800 var(--fn)/1.02 \"Be Vietnam Pro\",system-ui,sans-serif;text-transform:uppercase;letter-spacing:-.01em;overflow-wrap:anywhere}.pcm .pcm-s{font:700 calc(var(--fm)*1.15)/1.3 \"Be Vietnam Pro\",system-ui,sans-serif;margin-top:.45em}.pcm dl{display:grid;grid-template-columns:auto 1fr;gap:.2em 1.2em;margin:1em 0 0;font:400 var(--fm)/1.35 ui-monospace,Menlo,monospace}.pcm dd{margin:0;white-space:nowrap}@container (max-width:480px){.pcm-card{left:5%;width:90%}.pcm dl{grid-template-columns:minmax(0,1fr);gap:0}.pcm dt{margin-top:.35em}.pcm dd{white-space:normal;overflow-wrap:anywhere}}@container (max-width:640px){.pcm--strip dl{display:none}}","html":"<div style=\"max-width:560px;margin:0 auto\"><figure class=\"pcm\" data-js=\"palposter\" data-idx=\"01\" data-name=\"Men lam · Nếp\" data-cols='[[\"Men lam\",\"#1F3F8F\"],[\"Nếp ngà\",\"#F2E7C9\"]]'></figure></div>"}];
BLOCKS2.push(...PALBLOCKS.map(b=>({...b,section:'palette'})));
UIJS.bnxdrum=function(root){const W=window;
/* ---------- màu ---------- */
const hex=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255)};
const lin=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4;
const lum=h=>{const[r,g,b]=hex(h).map(lin);return .2126*r+.7152*g+.0722*b};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const pick=(bg,c)=>c.reduce((m,x)=>cr(bg,x)>cr(bg,m)?x:m,c[0]);
const css=n=>W.getComputedStyle?W.getComputedStyle(root).getPropertyValue(n).trim():'';
// không có bộ màu: suy ra 5 thế giới từ --bg/--ink/--acc
function fallbackDeck(){const b=css('--bg')||'#F2EEE6',i=css('--ink')||'#111',a=css('--acc')||'#FF6B4A';
  return[{bg:b,ink:i,acc:a},{bg:a,ink:pick(a,[b,i]),acc:i},{bg:i,ink:b,acc:a},{bg:b,ink:i,acc:i},{bg:a,ink:pick(a,[b,i]),acc:b}]}
const stage=root.querySelector('.bnx-stage');const cards=[...stage.children];
function applyDeck(deck){cards.forEach((c,k)=>{const d=deck[k%deck.length];c.style.setProperty('--c-bg',d.bg);c.style.setProperty('--c-ink',d.ink);
  c.style.setProperty('--c-acc',d.acc);c.style.setProperty('--c-on',pick(d.acc,[d.bg,d.ink,'#FFFFFF','#111111']))});drawAll()}
/* ---------- hoạ tiết chấm, tự vẽ ---------- */
function fit(cv){const p=cv.parentElement,s=Math.min(2,W.devicePixelRatio||1);
  const w=p.offsetWidth,h=p.offsetHeight;cv.width=w*s;cv.height=h*s;cv.style.width=w+'px';cv.style.height=h+'px';cv.style.left=0;cv.style.top=0;const x=cv.getContext&&cv.getContext('2d');if(!x)return[null,w,h];x.setTransform(s,0,0,s,0,0);return[x,w,h]}
function rnd(seed){return()=>((seed=Math.imul(seed^seed>>>15,seed|1)^(seed+Math.imul(seed^seed>>>7,seed|61)))>>>0)/4294967296}
const D={
 matrix(x,w,h,c){const g=Math.max(6,w/70),r=rnd(7);x.fillStyle=c.on;  // ma trận ký tự chấm trên dải màu
   for(let yy=g*3;yy<h-g;yy+=g)for(let xx=g;xx<w-g;xx+=g){const v=Math.sin(xx*.021)+Math.cos(yy*.05+xx*.004);if(v>.2&&r()<.7){x.globalAlpha=.25+.5*r();x.fillRect(xx,yy,g*.42,g*.42)}}x.globalAlpha=1},
 cloud(x,w,h,c){const cx=w*.56,cy=h*.52,R=h*.36,g=Math.max(4,w/120);x.fillStyle=c.ink;  // đám mây chấm
   for(let yy=0;yy<h;yy+=g)for(let xx=0;xx<w;xx+=g){const dx=(xx-cx)/(R*1.7),dy=(yy-cy)/R,d=dx*dx+dy*dy+.25*Math.sin(xx*.05)*Math.cos(yy*.07);if(d<1){x.globalAlpha=Math.min(1,(1-d)*1.6);x.beginPath();x.arc(xx,yy,g*.28,0,7);x.fill()}}x.globalAlpha=1;
   x.strokeStyle=c.ink;x.globalAlpha=.25;for(const[px,py]of[[.08,.85],[.3,.2],[.86,.18],[.62,.88]]){x.beginPath();x.moveTo(w*px-6,h*py);x.lineTo(w*px+6,h*py);x.moveTo(w*px,h*py-6);x.lineTo(w*px,h*py+6);x.stroke()}x.globalAlpha=1},
 halftone(x,w,h,c){const cx=w*.5,cy=h*.55,g=Math.max(5,w/90);x.fillStyle=c.acc;  // vật thể bán sắc
   for(let yy=0;yy<h;yy+=g)for(let xx=0;xx<w;xx+=g){const dx=(xx-cx)/(h*.26),dy=(yy-cy)/(h*.42),wd=1-Math.abs(dy)*.45,d=Math.abs(dx)/wd;if(d<1&&Math.abs(dy)<1){const s=(1-d)*(.4+.6*(1-(dy+1)/2));x.beginPath();x.arc(xx,yy,g*.5*s,0,7);x.fill()}}
   x.strokeStyle=c.ink;x.globalAlpha=.3;x.setLineDash([4,5]);x.beginPath();x.moveTo(0,h*.3);x.lineTo(w,h*.3);x.moveTo(w*.7,0);x.lineTo(w*.7,h);x.stroke();x.setLineDash([]);x.globalAlpha=1},
 pixels(x,w,h,c){const g=Math.max(8,w/48);x.fillStyle=c.acc;  // lưới ô vuông, cỡ ô theo đường chéo
   for(let yy=0;yy<h;yy+=g)for(let xx=0;xx<w;xx+=g){const t=(xx/w*.75+yy/h*.25),s=Math.max(0,Math.min(1,(t-.15)*1.4));if(s>.04){const q=g*.86*s;x.globalAlpha=.35+.65*s;x.fillRect(xx+(g-q)/2,yy+(g-q)/2,q,q)}}
   x.globalAlpha=.18;x.strokeStyle=c.ink;for(let xx=0;xx<w;xx+=g*6){x.beginPath();x.moveTo(xx,0);x.lineTo(xx,h);x.stroke()}x.globalAlpha=1},
 rays(x,w,h,c){x.strokeStyle=c.ink;x.globalAlpha=.45;const ox=w*.82,oy=h*1.05;  // tia và cung mảnh
   for(let i=0;i<14;i++){const a=Math.PI*(1.05+i*.062);x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(a)*w,oy+Math.sin(a)*w);x.stroke()}
   for(let i=1;i<5;i++){x.beginPath();x.arc(ox,oy,h*.28*i,Math.PI,Math.PI*2);x.stroke()}x.globalAlpha=1;
   x.fillStyle=c.bg;x.strokeStyle=c.ink;[[.56,.22,.16,.5,-8],[.7,.42,.12,.36,12]].forEach(([px,py,pw,ph,r])=>{x.save();x.translate(w*px,h*py);x.rotate(r*Math.PI/180);x.fillRect(0,0,w*pw,h*ph);x.strokeRect(0,0,w*pw,h*ph);x.restore()})}
};
function drawAll(){if(!W.getComputedStyle)return;cards.forEach(card=>{const cs=W.getComputedStyle(card),c={bg:cs.getPropertyValue('--c-bg').trim(),ink:cs.getPropertyValue('--c-ink').trim(),acc:cs.getPropertyValue('--c-acc').trim(),on:cs.getPropertyValue('--c-on').trim()};
  card.querySelectorAll('canvas').forEach(cv=>{const[x,w,h]=fit(cv);if(!x)return;x.clearRect(0,0,w,h);D[cv.dataset.draw](x,w,h,c)})})}
/* ---------- chuyển động trống quay ---------- */
// vị trí -2..2 đo từ khung hình mẫu: lệch dọc theo chiều cao thẻ, thu nhỏ 0.86 / 0.73
const SLOT={0:[0,1,5],1:[.218,.86,4],2:[.40,.73,3],'-1':[-.218,.86,4],'-2':[-.40,.73,3]};
let front=0,timer=null,paused=false,visible=true,hover=false;const reduce=W.matchMedia?W.matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
function layout(){const H=stage.offsetHeight,n=cards.length;cards.forEach((c,k)=>{let o=((k-front)%n+n)%n;if(o>2)o-=n;const[y,s,z]=SLOT[o];
  // thẻ đi vòng từ trên ra sau xuống dưới: hạ z trước để nó trượt phía sau
  c.style.zIndex=z;c.style.transform=`translateY(${y*H}px) scale(${s})`;c.setAttribute('aria-hidden',o!==0);c.inert=o!==0})}
function go(d,announce){front=(front+d+cards.length)%cards.length;layout();if(announce)live.textContent=`Thẻ ${front+1} trên ${cards.length}`}
const live=root.querySelector('.bnx-sr'),btn=root.querySelector('.bnx-play');
function tick(){clearTimeout(timer);if(paused||hover||!visible||reduce.matches)return;timer=setTimeout(()=>{go(1);tick()},2600)}
btn.onclick=()=>{paused=!paused;btn.textContent=paused?'Chạy tiếp':'Tạm dừng';btn.setAttribute('aria-pressed',paused);tick()};
root.querySelector('.bnx-prev').onclick=()=>{go(-1,1);tick()};root.querySelector('.bnx-next').onclick=()=>{go(1,1);tick()};
stage.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();go(-1,1)}if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();go(1,1)}});
stage.addEventListener('mouseenter',()=>{hover=true;tick()});stage.addEventListener('mouseleave',()=>{hover=false;tick()});
stage.addEventListener('focusin',()=>{hover=true;tick()});stage.addEventListener('focusout',()=>{hover=false;tick()});
document.addEventListener('visibilitychange',()=>{visible=!document.hidden;tick()});
if(W.IntersectionObserver)new W.IntersectionObserver(es=>{visible=es[0].isIntersecting&&!document.hidden;tick()}).observe(stage);
const syncReduce=()=>{btn.hidden=reduce.matches;tick()};reduce.addEventListener?.('change',syncReduce);btn.hidden=reduce.matches;
if(W.ResizeObserver)new W.ResizeObserver(()=>{layout();drawAll()}).observe(stage);
// API: phần tử .bnx có hàm bnxSet(cards), cards là mảng {bg,ink,acc}, ví dụ PAL_VIET[i].cards đổi thành {bg,ink,acc}
root.bnxSet=deck=>{
  if(deck?.length)root.dataset.deck=JSON.stringify(deck);
  else delete root.dataset.deck;
  applyDeck(deck?.length?deck:fallbackDeck());
};
let savedDeck;
try{savedDeck=JSON.parse(root.dataset.deck||'null')}catch(e){}
root.bnxSet(W.BNX_DECK||savedDeck);layout();tick();
};
UIJS.palposter=function(root){const W=window,Mt=(function(){
  const hx = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  // pha về trắng (k>0) hoặc đen (k<0)
  const shade = (h, k) => { const c = hx(h); return toHex(c.map(v => k >= 0 ? v + (255 - v) * k : v * (1 + k))); };
  const rgba = (h, a) => { const c = hx(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
  function rnd(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  const hash = str => { let h = 2166136261; for (const ch of str) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

  function base(x, w, h, c) { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, shade(c, .08)); g.addColorStop(1, shade(c, -.18)); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  function disc(x, cx, cy, r, c, light) { // khối tròn có sáng tối, nguồn sáng trên trái
    const g = x.createRadialGradient(cx - r * .35, cy - r * .4, r * .1, cx, cy, r);
    g.addColorStop(0, shade(c, light)); g.addColorStop(.55, c); g.addColorStop(1, shade(c, -.32));
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  }
  function shadow(x, cx, cy, r, a) { const g = x.createRadialGradient(cx + r * .15, cy + r * .25, r * .6, cx + r * .15, cy + r * .25, r * 1.25); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx - r * 1.6, cy - r * 1.6, r * 3.4, r * 3.4); }

  const M = {
    // viên tròn xếp chồng: kẹo, bánh, sỏi
    vien(x, w, h, c, s) { const r = rnd(s); base(x, w, h, shade(c, -.25)); const R = Math.min(w, h) * .16;
      for (let i = 0; i < 70; i++) { const cx = r() * w * 1.1 - w * .05, cy = r() * h * 1.1 - h * .05, rr = R * (.65 + r() * .5);
        shadow(x, cx, cy, rr, .28); disc(x, cx, cy, rr, shade(c, (r() - .5) * .12), .35);
        x.strokeStyle = rgba(shade(c, -.45), .5); x.lineWidth = Math.max(1, rr * .05); x.beginPath(); x.ellipse(cx, cy + rr * .15, rr * .96, rr * .2, 0, 0, Math.PI); x.stroke(); } },
    // lát quả: vỏ, cùi, múi
    lat(x, w, h, c, s) { const r = rnd(s); base(x, w, h, shade(c, -.1)); const R = Math.min(w, h) * .2;
      for (let i = 0; i < 34; i++) { const cx = r() * w, cy = r() * h, rr = R * (.6 + r() * .6), a0 = r() * 6;
        shadow(x, cx, cy, rr, .22); x.fillStyle = shade(c, -.05); x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.fill();
        x.fillStyle = shade(c, .7); x.beginPath(); x.arc(cx, cy, rr * .9, 0, 7); x.fill();
        const n = 9 + (i % 4); for (let k = 0; k < n; k++) { const a = a0 + k * 2 * Math.PI / n, b = a + 2 * Math.PI / n * .86;
          const g = x.createRadialGradient(cx, cy, 0, cx, cy, rr * .84); g.addColorStop(0, shade(c, .55)); g.addColorStop(1, shade(c, .1));
          x.fillStyle = g; x.beginPath(); x.moveTo(cx + Math.cos(a) * rr * .08, cy + Math.sin(a) * rr * .08); x.arc(cx, cy, rr * .84, a, b); x.closePath(); x.fill(); } } },
    // hạt: cà phê, gạo, cốm
    hat(x, w, h, c, s) { const r = rnd(s); base(x, w, h, shade(c, -.3)); const R = Math.min(w, h) * .05;
      for (let i = 0; i < 900; i++) { const cx = r() * w, cy = r() * h, rr = R * (.7 + r() * .5), a = r() * Math.PI;
        x.save(); x.translate(cx, cy); x.rotate(a); const g = x.createLinearGradient(-rr, -rr, rr, rr); g.addColorStop(0, shade(c, .3)); g.addColorStop(1, shade(c, -.35));
        x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.ellipse(rr * .15, rr * .2, rr, rr * .62, 0, 0, 7); x.fill();
        x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, rr, rr * .62, 0, 0, 7); x.fill();
        x.strokeStyle = rgba(shade(c, -.5), .7); x.lineWidth = Math.max(.8, rr * .08); x.beginPath(); x.moveTo(-rr * .8, 0); x.quadraticCurveTo(0, rr * .18, rr * .8, 0); x.stroke(); x.restore(); } },
    // lá: gân giữa, xếp lớp
    la(x, w, h, c, s) { const r = rnd(s); base(x, w, h, shade(c, -.35)); const R = Math.min(w, h) * .32;
      for (let i = 0; i < 60; i++) { const cx = r() * w, cy = r() * h, L = R * (.6 + r() * .6), a = r() * 6.28, t = (r() - .5) * .3;
        x.save(); x.translate(cx, cy); x.rotate(a); const g = x.createLinearGradient(0, -L * .3, 0, L * .3); g.addColorStop(0, shade(c, .18 + t)); g.addColorStop(1, shade(c, -.2 + t));
        x.fillStyle = 'rgba(0,0,0,.22)'; x.beginPath(); x.moveTo(-L / 2 + 4, 6); x.quadraticCurveTo(4, -L * .3 + 6, L / 2 + 4, 6); x.quadraticCurveTo(4, L * .3 + 6, -L / 2 + 4, 6); x.fill();
        x.fillStyle = g; x.beginPath(); x.moveTo(-L / 2, 0); x.quadraticCurveTo(0, -L * .3, L / 2, 0); x.quadraticCurveTo(0, L * .3, -L / 2, 0); x.fill();
        x.strokeStyle = rgba(shade(c, .45), .6); x.lineWidth = Math.max(1, L * .012); x.beginPath(); x.moveTo(-L / 2, 0); x.lineTo(L / 2, 0);
        for (let k = 1; k < 6; k++) { const px = -L / 2 + k * L / 6; x.moveTo(px, 0); x.lineTo(px + L * .07, -L * .1); x.moveTo(px, 0); x.lineTo(px + L * .07, L * .1); } x.stroke(); x.restore(); } },
    // vải, lụa: nếp gấp mềm
    vai(x, w, h, c, s) { const r = rnd(s); base(x, w, h, c); const n = 14, ph = r() * 6;
      for (let i = 0; i < n; i++) { const y0 = h * (i / n) - h * .1, amp = h * (.05 + r() * .05);
        const g = x.createLinearGradient(0, y0, 0, y0 + h / n * 1.6); g.addColorStop(0, shade(c, .22)); g.addColorStop(.5, c); g.addColorStop(1, shade(c, -.3));
        x.fillStyle = g; x.beginPath(); x.moveTo(0, y0);
        for (let xx = 0; xx <= w; xx += w / 40) x.lineTo(xx, y0 + Math.sin(xx / w * 5 + ph + i * .7) * amp);
        x.lineTo(w, h); x.lineTo(0, h); x.closePath(); x.fill(); } },
    // men gốm, đồng: mặt láng có vết rạn
    gom(x, w, h, c, s) { const r = rnd(s); const g = x.createRadialGradient(w * .3, h * .3, 0, w * .5, h * .5, Math.max(w, h) * .8);
      g.addColorStop(0, shade(c, .3)); g.addColorStop(.5, c); g.addColorStop(1, shade(c, -.3)); x.fillStyle = g; x.fillRect(0, 0, w, h);
      // lưới rạn: điểm lệch trên lưới, nối với hàng xóm phải và dưới
      const S = Math.min(w, h) / 9, P = []; for (let yy = -S; yy < h + S; yy += S) { const row = []; for (let xx = -S; xx < w + S; xx += S) row.push([xx + (r() - .5) * S * .8, yy + (r() - .5) * S * .8]); P.push(row); }
      x.strokeStyle = rgba(shade(c, -.55), .35); x.lineWidth = 1; x.beginPath();
      P.forEach((row, j) => row.forEach((p, i) => { if (row[i + 1] && r() < .85) { x.moveTo(p[0], p[1]); x.lineTo(row[i + 1][0], row[i + 1][1]); } if (P[j + 1] && P[j + 1][i] && r() < .85) { x.moveTo(p[0], p[1]); x.lineTo(P[j + 1][i][0], P[j + 1][i][1]); } })); x.stroke();
      x.strokeStyle = rgba(shade(c, .5), .18); x.beginPath(); P.forEach(row => row.forEach(p => { x.moveTo(p[0] + 1, p[1] + 1); x.lineTo(p[0] + S * .3, p[1] + 1); })); x.stroke();
      x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.ellipse(w * .28, h * .25, w * .2, h * .06, -.3, 0, 7); x.fill(); },
    // gạch, ngói: ô lát có khe vữa
    gach(x, w, h, c, s) { const r = rnd(s); x.fillStyle = shade(c, -.45); x.fillRect(0, 0, w, h); const S = Math.min(w, h) / 3.2, gap = Math.max(2, S * .05);
      for (let yy = 0, row = 0; yy < h; yy += S * .5, row++) for (let xx = (row % 2) * -S / 2; xx < w; xx += S) {
        const g = x.createLinearGradient(xx, yy, xx, yy + S * .5); const t = (r() - .5) * .14; g.addColorStop(0, shade(c, .12 + t)); g.addColorStop(1, shade(c, -.12 + t));
        x.fillStyle = g; x.fillRect(xx + gap, yy + gap, S - gap * 2, S * .5 - gap * 2);
        x.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 0; k < 12; k++) x.fillRect(xx + r() * S, yy + r() * S * .5, 2, 2); } },
    // chất lỏng, nước: gợn sáng
    nuoc(x, w, h, c, s) { const r = rnd(s); base(x, w, h, c);
      for (let i = 0; i < 40; i++) { const cx = r() * w, cy = r() * h, rx = w * (.05 + r() * .12);
        x.strokeStyle = rgba(shade(c, .6), .25 + r() * .3); x.lineWidth = 1 + r() * 2; x.beginPath(); x.ellipse(cx, cy, rx, rx * .25, 0, 0, 7); x.stroke(); }
      for (let i = 0; i < 300; i++) { x.fillStyle = rgba(shade(c, .8), r() * .5); x.fillRect(r() * w, r() * h, 1.5, 1.5); } },
    // đường cát, kem: hạt li ti lấp lánh
    keo(x, w, h, c, s) { M.vien(x, w, h, c, s); const r = rnd(s + 9); for (let i = 0; i < w * h / 90; i++) { x.fillStyle = rgba('#ffffff', .25 + r() * .5); const z = .8 + r() * 1.8; x.fillRect(r() * w, r() * h, z, z); } }
  };
  const RULES = [[/lá|cỏ|rêu|trà xanh|matcha|rau|thông|rừng|tai lá|dong|meadow/i, 'la'], [/gạch|ngói|đất|tường|carton/i, 'gach'], [/lụa|vải|áo|chàm|nơ|giấy/i, 'vai'],
    [/men|gốm|đồng|sơn|bảng|kính|kim loại|thép|bạc|máy/i, 'gom'], [/cà phê|hạt|gạo|cốm|nếp|bột|đường đen|lúa/i, 'hat'],
    [/chanh|cam|xoài|bưởi|thanh long|ớt|gấc|dưa|đào|hồng giòn|vỏ/i, 'lat'], [/biển|nước|hồ|trời|mực|đá|mưa|đêm/i, 'nuoc'], [/kẹo|kem|sữa|đường|bánh|dâu|phấn/i, 'keo']];
  function pick(name) { for (const [re, k] of RULES) if (re.test(name)) return k; return 'vien'; }
  function paint(x, w, h, color, name, kind) { const k = kind || pick(name || ''); M[k](x, w, h, color, hash((name || '') + color)); return k; }
  function cmyk(h) { const [r, g, b] = hx(h).map(v => v / 255), k = 1 - Math.max(r, g, b); if (k >= 1) return [0, 0, 0, 100];
    return [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k].map(v => Math.round(v * 100)); }
  return { paint, cmyk, rgb: hx };
})();
  const lin=c=>(c/=255)<=.04045?c/12.92:((c+.055)/1.055)**2.4,lum=h=>{const [r,g,b]=Mt.rgb(h);return .2126*lin(r)+.7152*lin(g)+.0722*lin(b)};
  const cr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)},onC=h=>cr(h,'#FFFFFF')>=cr(h,'#141414')?'#FFFFFF':'#141414';
  const css=n=>W.getComputedStyle?W.getComputedStyle(root).getPropertyValue(n).trim():'';
  let set=null;
  function paint(){if(!set)return;const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;const n=set.cols.length,d=Math.min(2,W.devicePixelRatio||1),hh=h/n;
    root.querySelectorAll('canvas').forEach((c,i)=>{c.style.top=(i*100/n)+'%';c.style.height=(100/n+.3)+'%';c.width=Math.round(w*d);c.height=Math.round(hh*d);
      const x=c.getContext&&c.getContext('2d');if(!x)return;x.setTransform(d,0,0,d,0,0);Mt.paint(x,w,hh,set.cols[i][1],set.cols[i][0])})}
  // set = {name, idx, cols:[[tên, hex], ...]} với 2 hoặc 3 màu
  root.pcmSet=s=>{set=s;const idx=s.idx||'01';
    Object.assign(root.dataset,{name:s.name||'',idx,cols:JSON.stringify(s.cols),n:s.cols.length});
    root.setAttribute('role','img');root.setAttribute('aria-label',(s.name||'')+': '+s.cols.map(c=>c[0]+' '+c[1]).join(', '));
    root.innerHTML=s.cols.map(()=>'<canvas aria-hidden="true"></canvas>').join('')+'<div class="pcm-card">'+s.cols.map((c,i)=>'<div style="background:'+c[1]+';color:'+onC(c[1])+'"><span class="pcm-i">'+idx+'-'+'ABC'[i]+'</span><b class="pcm-n">'+c[0]+'</b><span class="pcm-s">HEX '+c[1].slice(1)+'</span><dl><dt>HEX</dt><dd>'+c[1]+'</dd><dt>RGB</dt><dd>'+Mt.rgb(c[1]).join(' ')+'</dd><dt>CMYK</dt><dd>'+Mt.cmyk(c[1]).join(' ')+'</dd></dl></div>').join('')+'</div>';
    (W.requestAnimationFrame||setTimeout)(paint)};
  let t;if(W.ResizeObserver)new W.ResizeObserver(()=>{clearTimeout(t);t=setTimeout(paint,160)}).observe(root);
  let cols=null;try{cols=JSON.parse(root.dataset.cols||'null')}catch(e){}
  root.pcmSet({name:root.dataset.name||'',idx:root.dataset.idx,cols:cols||[['Nền',css('--bg')||'#F2EEE6'],['Nhấn',css('--acc')||'#1F3F8F']]})};
FD.push({"id":"bo-mau-viet","title":"Bộ màu Việt: cặp đôi, bộ ba, theo mùa, theo ngành","rule":"Chọn một bộ trong 77 bộ, dùng pal [nền, mực, accent] cho --bg/--ink/--acc. kind quyết định chữ: value thì B làm chữ trên A được, graphic chỉ chữ từ 24px hoặc icon, hue chỉ làm mảng màu. Vai trò sáng tối đầy đủ trong lib/pal-viet.js (PAL_VIET[i].L, .D theo PAL_VIET_ROLES).","dos":["Mỗi màn một màu nhấn, màu còn lại làm nền hoặc mảng lớn","Banner chồng thẻ: đưa cards của bộ vào bnxSet","Poster: đưa cols của bộ vào pcmSet"],"donts":["Đặt chữ thường lên cặp hue","Dùng cả ba màu bộ ba với cùng độ lớn","Thêm màu ngoài bộ cho nút chính"],"sets":PAL_VIET.map(p=>({id:p.id,family:PAL_VIET_FAM[p.f],name:p.n,cols:p.cols,kind:p.kind,contrast:p.cr,pal:p.pal,cards:p.cards.map(([role,bg,ink,acc])=>({role,bg,ink,acc}))}))});
/* Trong trang thư viện: đổi bộ màu ở bảng chọn thì banner và poster mẫu đổi theo.
   Chỉ gắn vào applyPal và buildStaticPreviews của trang, không nằm trong code xuất của hai block. */
(function(){
  if(typeof document==='undefined'||typeof applyPal!=='function'||typeof buildStaticPreviews!=='function')return;
  let cur=null;try{const k=localStorage.getItem('dml-pal');if(k!==null&&typeof ALLP!=='undefined'&&ALLP[+k])cur=+k}catch(e){}
  const up=h=>String(h||'').trim().toUpperCase();
  function pick(){
    let v=['--bg','--ink','--acc'].map(k=>document.documentElement.style.getPropertyValue(k));
    if(!v[0]&&window.getComputedStyle){const cs=getComputedStyle(document.documentElement);v=['--bg','--ink','--acc'].map(k=>cs.getPropertyValue(k))}
    v=v.map(x=>String(x||'').trim());
    const L=typeof ALLP!=='undefined'?ALLP:[],same=q=>q&&q.c.every((h,k)=>up(h)===up(v[k]));
    const a=same(L[cur])?L[cur]:L.find(same)||null;
    const i=a&&/^Bộ màu Việt/.test(a.g)?PAL_VIET.findIndex(p=>p.n===a.n):-1;
    return{i,a,v};
  }
  function palSync(scope){try{
    const {i,a,v}=pick(),p=PAL_VIET[i];
    (scope||document).querySelectorAll('[data-js="bnxdrum"]').forEach(el=>{if(el.bnxSet)el.bnxSet(p?p.cards.map(c=>({bg:c[1],ink:c[2],acc:c[3]})):[])});
    (scope||document).querySelectorAll('[data-js="palposter"]').forEach(el=>{if(!el.pcmSet)return;
      if(p)el.pcmSet({name:p.n,idx:String(i+1).padStart(2,'0'),cols:p.cols});
      else if(v[0]&&v[2])el.pcmSet({name:a?a.n:'',idx:'',cols:[['Nền',v[0]],['Nhấn',v[2]]]})});
  }catch(e){}}
  const ap=applyPal;applyPal=function(i){ap(i);cur=i;palSync()};
  const bsp=buildStaticPreviews;buildStaticPreviews=function(r){bsp(r);palSync(r)};
})();
