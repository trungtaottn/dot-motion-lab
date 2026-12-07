/* Dot Motion Lab — shared core. Every copied effect ships with this. */
function hash(n){const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function clamp01(v){return v<0?0:v>1?1:v}
function easeOut(t){return 1-Math.pow(1-t,3)}
function easeIn(t){return t*t*t}
function easeInOut(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const _mc={};
function mix(a,b,t){t=clamp01(t);const q=Math.round(t*64),k=a+b+q;if(_mc[k])return _mc[k];const p=x=>x[0]==='#'?[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)):x.match(/\d+/g).slice(0,3).map(Number);const A=p(a),B=p(b);return _mc[k]='rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*q/64)).join(',')+')'}
function dimOf(pal){return mix(pal[0],pal[1],.22)}
let CUR_SHAPE='circle';
function circ(ctx,x,y,r,c){if(c)ctx.fillStyle=c;if(CUR_SHAPE!=='circle'){dotShape(ctx,CUR_SHAPE,x,y,Math.max(.2,r));return}ctx.beginPath();ctx.arc(x,y,Math.max(.2,r),0,6.2832);ctx.fill()}
function dotShape(ctx,s,x,y,r){ctx.beginPath();
  if(s==='square')ctx.rect(x-r*.88,y-r*.88,r*1.76,r*1.76);
  else if(s==='diamond'){ctx.moveTo(x,y-r*1.2);ctx.lineTo(x+r*1.2,y);ctx.lineTo(x,y+r*1.2);ctx.lineTo(x-r*1.2,y);ctx.closePath()}
  else if(s==='ring'){ctx.arc(x,y,r,0,6.2832);ctx.arc(x,y,r*.5,0,6.2832,true)}
  else if(s==='plus'){const a=r*1.1,b=r*.38;ctx.rect(x-a,y-b,a*2,b*2);ctx.rect(x-b,y-a,b*2,a*2)}
  else ctx.arc(x,y,r,0,6.2832);ctx.fill()}
/* Token của hồ sơ gu (taste/<tên>/tokens.css). Không nạp hồ sơ thì dùng giá trị dự phòng. */
let _tv={};
function cssVar(n,fb){if(!(n in _tv))_tv[n]=getComputedStyle(document.documentElement).getPropertyValue(n).trim();return _tv[n]||fb}
/* --fx-accent (không bắt buộc): màu điểm đang chạy trong canvas, khi gu không muốn dùng --accent ở đó. */
function tastePal(fb){return [cssVar('--ground',fb[0]),cssVar('--ink',fb[1]),cssVar('--fx-accent',cssVar('--accent',fb[2]))]}
/* Phông cho chữ vẽ trong canvas. role: display | strong | body | mono */
function cvFont(px,role){const w=role==='display'?Math.max(+cssVar('--weight-display','800'),+cssVar('--weight-strong','800')):role==='strong'?cssVar('--weight-strong','700'):cssVar('--weight-body','600');
  return w+' '+px+'px '+(role==='mono'?cssVar('--mono','ui-monospace, monospace'):cssVar('--sans','Archivo, sans-serif'))}
/* Ảnh vẽ bằng chấm mực: nền sáng thì chỗ tối mới nhiều mực. */
function isLight(c){const n=parseInt(c.slice(1),16);return .2126*(n>>16)+.7152*((n>>8)&255)+.0722*(n&255)>140}
function inkAmount(l,pal){return isLight(pal[0])?1-l:l}
function textMask(cw,ch,text,hf){
  cw=Math.max(1,Math.round(cw));ch=Math.max(1,Math.round(ch));const c=document.createElement('canvas');c.width=cw;c.height=ch;const g=c.getContext('2d');
  let s=ch*(hf||.62);g.font=cvFont(s,'display');s=Math.min(s,s*cw*.86/Math.max(1,g.measureText(text).width));
  g.font=cvFont(s,'display');g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(text,cw/2,ch/2+s*.05);
  const d=g.getImageData(0,0,cw,ch).data,a=new Uint8Array(cw*ch);for(let i=0;i<a.length;i++)a[i]=d[i*4+3];
  return {a,w:cw,h:ch,at(x,y){x=x|0;y=y|0;return x<0||y<0||x>=cw||y>=ch?0:a[y*cw+x]}};
}
/* A small procedural "photo" so image effects work without assets. v picks the scene, pal tints it. */
function makeScene(w,h,v,pal){
  w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  const lt=isLight(pal[0]),hi=lt?pal[0]:pal[1],lo=lt?pal[1]:pal[0],tone=t=>mix(lo,hi,t);
  g.fillStyle=tone([.78,.66,.86][v%3]);g.fillRect(0,0,w,h);g.fillStyle=tone([.62,.52,.7][v%3]);g.fillRect(0,0,w,h*.34);
  g.fillStyle=pal[2];g.beginPath();g.arc(w*(.3+.35*(v%2)),h*.42,Math.min(w,h)*.16,0,6.2832);g.fill();
  for(let L=0;L<3;L++){g.fillStyle=tone([.42,.24,.08][L]);g.beginPath();g.moveTo(0,h);
    for(let x=0;x<=w;x+=w/24)g.lineTo(x,h*(.62+L*.1)+Math.sin(x*.012*(L+1)+v*2+L)*h*.08+Math.sin(x*.031+L)*h*.03);g.lineTo(w,h);g.fill()}
  return c;
}
/* Mounts an effect on a canvas: DPR sizing, pointer, pause off-screen, reduced motion.
   With reduced motion it draws one settled frame and stops; fx.overlay stays empty, fx.tick (ms) repaints a clock.
   An effect that has settled sets st.idle=true: painting stops until resize, pointer, palette or effect change.
   Per-instance options on st: shape (dot shape for circ), trail (0..0.85 ghosting), lspeed (local speed). WebGL effects set fx.gl. */
function run(cv,fx,opt){
  const gl=fx.gl?(cv.getContext('webgl',{antialias:true})||cv.getContext('experimental-webgl')):null,ctx=fx.gl?null:cv.getContext('2d');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st={ctx,gl,cv,fx,w:0,h:0,pal:opt.pal,still,speed:1,lspeed:1,shape:'circle',trail:0,t:1200,ptr:{x:-1e4,y:-1e4,in:false,vx:0,vy:0}};
  let last=performance.now(),vis=true,pc=null,seen=st.pal,had=fx,posed='',ticked=0;
  if(fx.overlay)cv.dataset.overlay='';
  if(still&&fx.tick)cv.setAttribute('role','timer');
  function paint(){CUR_SHAPE=st.shape||'circle';st.fx.frame(st);CUR_SHAPE='circle'}
  /* Giảm chuyển động: tua trước vài giây, giữ khung nhiều chi tiết mà đứng yên nhất (trạng thái cuối). Lớp phủ thì để trống. */
  function pose(){
    if(st.fx.overlay){if(ctx)ctx.clearRect(0,0,st.w,st.h);return}
    if(!ctx||st.fx.tick){paint();return}
    const probe=document.createElement('canvas');probe.width=probe.height=48;const pg=probe.getContext('2d',{willReadFrequently:true});
    const keep=document.createElement('canvas');keep.width=cv.width;keep.height=cv.height;const kg=keep.getContext('2d');let best=-Infinity,prev=null;
    for(let i=1;i<=100;i++){st.t+=80;paint();if(i%4)continue;
      pg.clearRect(0,0,48,48);pg.drawImage(cv,0,0,48,48);const d=pg.getImageData(0,0,48,48).data;let detail=0,change=0;
      for(let k=4;k<d.length;k++){detail+=Math.abs(d[k]-d[k-4]);if(prev)change+=Math.abs(d[k]-prev[k])}
      const score=detail-change;if(prev&&score>=best){best=score;kg.clearRect(0,0,keep.width,keep.height);kg.drawImage(cv,0,0)}prev=d}
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(keep,0,0);ctx.restore();
  }
  function size(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(r.width<2||r.height<2)return;cv.width=r.width*d;cv.height=r.height*d;if(ctx)ctx.setTransform(d,0,0,d,0,0);st.w=r.width;st.h=r.height;st.dpr=d;pc=null;posed='';_tv={};st.idle=false;st.fx.init(st)}
  const ro=new ResizeObserver(size);ro.observe(cv);
  const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(cv);
  const at=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;st.ptr.vx=x-st.ptr.x;st.ptr.vy=y-st.ptr.y;st.ptr.x=x;st.ptr.y=y};
  cv.addEventListener('pointermove',e=>{at(e);st.ptr.in=true;st.idle=false;if(still&&st.w)paint()});
  cv.addEventListener('pointerleave',()=>{st.ptr.in=false;st.idle=false});
  cv.addEventListener('pointerdown',e=>{at(e);st.ptr.in=true;st.idle=false;if(still){if(st.onSwap)st.onSwap()}else if(st.fx.click)st.fx.click(st)});
  function loop(now){const dt=Math.min(50,now-last);last=now;
    if(vis&&st.w&&still){if(st.pal!==seen){seen=st.pal;posed='';st.fx.init(st)}
      if(posed!==st.shape){posed=st.shape;ticked=now;pose()}else if(st.fx.tick&&now-ticked>=st.fx.tick){ticked=now;paint()}}
    else if(vis&&st.w&&!(st.idle&&st.pal===seen&&st.fx===had)){if(st.fx!==had){had=st.fx;st.idle=false}st.t+=dt*st.speed*st.lspeed;if(st.pal!==seen){seen=st.pal;st.fx.init(st)}paint();
      if(ctx&&st.trail>0){if(!pc){pc=document.createElement('canvas');pc.width=cv.width;pc.height=cv.height}else{ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=st.trail;ctx.drawImage(pc,0,0);ctx.restore()}
        const g=pc.getContext('2d');g.clearRect(0,0,pc.width,pc.height);g.drawImage(cv,0,0)}}
    requestAnimationFrame(loop)}
  requestAnimationFrame(loop);
  if(document.fonts)Promise.all(['display','strong','body','mono'].map(k=>document.fonts.load(cvFont(20,k),'AĐếỜ'))).then(()=>{if(st.w){posed='';st.idle=false;st.fx.init(st)}},()=>{});
  return st;
}
/* Ghost pointer used by demos when nobody is hovering. */
function ghost(st,a,b){const t=st.t/1000;return st.ptr.in?[st.ptr.x,st.ptr.y]:[st.w*(.5+(a||.35)*Math.sin(t*.9)),st.h*(.5+(b||.3)*Math.sin(t*1.3+1))]}

/* Field helpers: a position u (0..1) for each cell by direction, and a value v (0..1) by profile. */
function smooth(x){x=clamp01(x);return x*x*(3-2*x)}
function fieldU(src,i,j,cols,rows,c){const nx=cols>1?i/(cols-1):.5,ny=rows>1?j/(rows-1):.5,dx=nx-.5,dy=ny-.5,d=Math.min(1,Math.hypot(dx,dy)/.7072),a=(Math.atan2(dy,dx)/6.2832+1)%1;
  switch(src){case 'right':return nx;case 'left':return 1-nx;case 'down':return ny;case 'up':return 1-ny;case 'diag':return (nx+ny)/2;case 'adiag':return (1-nx+ny)/2;
    case 'in':return 1-d;case 'spin':return a;case 'spiral':return (a+d*.8)%1;case 'snake':return (j*cols+(j%2?cols-1-i:i))/(cols*rows);
    case 'random':return hash(i*7.13+j*3.71);case 'noise':return clamp01(.5+.35*Math.sin(i*.55+Math.sin(j*.43)*2)+.15*Math.cos(j*.37-i*.21));
    case 'bayer':return BAYER[(j%4)*4+i%4]/16*.55+nx*.45;case 'blinds':return (j%4)/4*.5+nx*.5;case 'glitch':return hash(Math.floor(j/2)*5.3)*.7+nx*.3;
    case 'click':return c?Math.min(1,Math.hypot(nx-c.x,ny-c.y)/1.2):d;default:return d}}
function fieldV(prof,u,p,w){switch(prof){
  case 'line':{let d=Math.abs(u-p);d=Math.min(d,1-d);return smooth(1-d/w)}
  case 'fill':{const q=p*2;return q<1?smooth((q*1.3-u)/.3):1-smooth(((q-1)*1.3-u)/.3)}
  case 'ping':{const q=p<.5?p*2:2-p*2;return smooth(1-Math.abs(u-q)/w)}
  case 'pulse':return Math.pow(Math.max(0,Math.sin((p-u*.5)*6.2832)),3);
  case 'stack':{const q=(p*1.15)%1;return u<q?1:smooth(1-(u-q)/.08)}
  default:return .5+.5*Math.cos((u-p)*6.2832)}}
const EASE={out:easeOut,inout:easeInOut,linear:t=>t,back:t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},elastic:t=>t<=0?0:t>=1?1:Math.pow(2,-10*t)*Math.sin((t*10-.75)*2.0944)+1};
