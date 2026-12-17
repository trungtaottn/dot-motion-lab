/* Shared helpers for canvas-based soft components (liquid / flow / graphic). Copy includes them automatically when a component uses them. */
function uCol(){const r=getComputedStyle(document.documentElement),g=k=>(r.getPropertyValue(k)||'').trim();return {bg:g('--bg')||'#c81e16',ink:g('--ink')||'#ffb800',acc:g('--acc')||'#fff1c9',paper:g('--paper')||'#ffffff',dark:g('--dark')||'#1a1210'}}
function uLoop(s,draw){const cv=s.querySelector('canvas')||s.appendChild(document.createElement('canvas'));cv.classList.add('u-cv');const c=cv.getContext('2d'),S={t:0,f:0,w:0,h:0,mx:-1,my:-1,down:0,col:uCol(),cv};
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  let vis=false,frame=null,last=0;
  function schedule(){
    if(vis&&S.w>8&&S.h>8&&frame===null)frame=requestAnimationFrame(tick);
  }
  function tick(now){
    frame=null;
    if(!cv.isConnected||!vis||S.w<=8||S.h<=8)return;
    S.reduced=still.matches;
    const dt=S.reduced||!last?0:Math.min(.05,(now-last)/1000);
    last=now;
    if(still.matches||S.f%60===0)S.col=uCol();
    S.t+=dt;S.f++;draw(c,S,dt);S.resized=false;
    if(!still.matches)schedule();
  }
  function fit(){
    const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);
    if(S.w!==r.width||S.h!==r.height)S.resized=true;
    S.w=r.width;S.h=r.height;cv.width=r.width*d;cv.height=r.height*d;
    c.setTransform(d,0,0,d,0,0);schedule();
  }
  fit();new ResizeObserver(fit).observe(cv);
  const onChange=()=>{last=0;schedule()};
  new IntersectionObserver(entries=>{
    vis=entries[entries.length-1].isIntersecting;last=0;
    if(still.addEventListener){
      if(vis)still.addEventListener('change',onChange);
      else still.removeEventListener('change',onChange);
    }else if(vis)still.addListener(onChange);
    else still.removeListener(onChange);
    if(!vis&&frame!==null){cancelAnimationFrame(frame);frame=null}
    schedule();
  }).observe(cv);
  s.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();S.mx=e.clientX-r.left;S.my=e.clientY-r.top});
  s.addEventListener('pointerleave',()=>{S.mx=S.my=-1;S.down=0});
  s.addEventListener('pointerdown',()=>{S.down=1;S.click=performance.now()});
  s.addEventListener('pointerup',()=>S.down=0);
  s.addEventListener('pointercancel',()=>S.down=0);
  return S;
}
function uRng(seed){let x=seed||1;return ()=>(x=(x*16807)%2147483647)/2147483647}
const U3CSS='.u-cv{position:absolute;inset:0;width:100%;height:100%;display:block}.u-lb{position:relative;z-index:1;font:800 22px Archivo,sans-serif;color:var(--dark);pointer-events:none}.u-st{position:absolute;inset:0;display:grid;grid-template:100% / 100%;place-items:center;overflow:hidden}';

{const st=document.createElement('style');st.id='u3css';st.textContent=U3CSS;document.head.appendChild(st)}
