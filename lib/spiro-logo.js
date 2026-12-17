function fxSpirograph(){
  function point(t,k,s,q){
    const a=(t*1.6+q*.02)*(1+s*.15)+s*2.1;
    return [(1-k)*Math.cos(a)+.75*k*Math.cos((1-k)/k*a),
            (1-k)*Math.sin(a)-.75*k*Math.sin((1-k)/k*a)];
  }
  function trace(t,s,start,plot){
    const k=.42+.2*Math.sin(t*.07);
    for(let q=start;q<=40;q++)plot(...point(t,k,s,q),q===start);
  }
  return {
    trace,
    init({ctx,w,h,pal}){if(ctx){ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h)}},
    frame({ctx,w,h,pal,t}){
      const R=Math.min(w,h)*.42;
      ctx.globalAlpha=.06;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;
      ctx.lineWidth=1.4;
      const colors=[pal[1],pal[2],mix(pal[1],pal[0],.4)];
      for(let s=0;s<3;s++){
        ctx.strokeStyle=colors[s];
        ctx.beginPath();
        trace(t/1000,s,0,(x,y,first)=>{
          if(first)ctx.moveTo(w/2+R*x,h/2+R*y);
          else ctx.lineTo(w/2+R*x,h/2+R*y);
        });
        ctx.stroke();
      }
    }
  };
}

// Pick the crossing in the original effect. Extend its three lines backwards
// for transparent tails instead of accumulating the demo's opaque background.
const spiroFrame=22.87;
const brandSpiro=fxSpirograph();
function brandLines(t,ink='#ac2014',accent='#d98400'){
  return [ink,accent,ink].map((color,s)=>{
    const points=[];
    brandSpiro.trace(t,s,-44,(x,y)=>points.push([100+x*106,100+y*106]));
    return {points,color,opacity:s===2?.62:1};
  });
}

function spiroLogo(small=false,ink='#ac2014',accent='#d98400'){
  const paths=brandLines(spiroFrame,ink,accent).map(({points,color,opacity},i)=>{
    const xy=p=>p.map(n=>+n.toFixed(1));
    const [x,y]=xy(points[0]),[u,v]=xy(points.at(-1));
    const d=points.filter((_,j)=>j%4===0).map(xy).join(' ');
    return `  <linearGradient id="s${i}" gradientUnits="userSpaceOnUse" x1="${x}" y1="${y}" x2="${u}" y2="${v}">
    <stop stop-color="${color}" stop-opacity="${small?.5:0}"/>
    <stop offset=".56" stop-color="${color}"/>
  </linearGradient>
  <path d="M${d}" opacity="${opacity}" stroke="url(#s${i})"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none" stroke-width="${small?14:3}" stroke-linecap="round" stroke-linejoin="round">
  <title>Dot Motion Lab · Spirograph</title>
${paths.join('\n')}
</svg>
`;
}

function mountBrand(img){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=200;
  canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  ctx.lineWidth=4.6;
  ctx.lineCap=ctx.lineJoin='round';
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed=0,last=0,frame,ink,accent;
  function draw(){
    // Play a bounded stretch at up to one quarter speed: the phase in
    // fxSpirograph otherwise accelerates as the tab stays open.
    const t=spiroFrame+7*Math.sin(elapsed/28000);
    ctx.clearRect(0,0,200,200);
    for(const {points,color,opacity} of brandLines(t,ink,accent)){
      const stroke=ctx.createLinearGradient(...points[0],...points.at(-1));
      stroke.addColorStop(0,color+'00');
      stroke.addColorStop(.56,color);
      ctx.strokeStyle=stroke;
      ctx.globalAlpha=opacity;
      ctx.beginPath();
      for(const [x,y] of points)ctx.lineTo(x,y);
      ctx.stroke();
    }
  }
  function animate(now){
    if(last)elapsed+=Math.min(now-last,64);
    last=now;
    draw();
    frame=requestAnimationFrame(animate);
  }
  function sync(){
    cancelAnimationFrame(frame);
    last=0;
    if(still.matches)elapsed=0;
    draw();
    if(!still.matches)frame=requestAnimationFrame(animate);
  }
  img.replaceWith(canvas);
  still.addEventListener('change',sync);
  sync();
  return theme=>{ink=theme?.red;accent=theme?.deep;draw()};
}

const brandMarks=Array.from(document.querySelectorAll('.wb-brand img'),mountBrand).filter(Boolean);
function updateBrand(theme){
  for(const paint of brandMarks)paint(theme);
  const icon=document.querySelector('link[rel="icon"]');
  if(icon)icon.href=theme?'data:image/svg+xml,'+encodeURIComponent(spiroLogo(true,theme.red,theme.deep)):'site/favicon.svg';
}
