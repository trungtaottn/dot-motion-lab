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
    tip(t,s){return point(t,.42+.2*Math.sin(t*.07),s,40)},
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

const brandSpiro=fxSpirograph();
const spiroFrame=22.55,brandPeriod=8,bloomPhase=17.25;

// Sample the same twelve folds as the cover. Give every particle its own
// timing and curved path, fixed across frames so the cloud never flickers.
function brandParticles(){
  const dots=[];
  let seed=42;
  function random(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }
  bloomDots(bloomPhase,96,16,(x,y,r,shade)=>{
    const start=.3+random()*2.85;
    const [u,v]=brandSpiro.tip(spiroFrame+start,Math.floor(random()*3));
    dots.push({x:x/3,y:y/3,r:r*.5,light:shade<.78,u:u*106,v:v*106,
      start,duration:.85+random()*1.38,bend:random()*2.5-1.05,fade:6+random()*1.18});
  });
  return dots;
}
const brandDots=brandParticles();

function spiroLogo(small=false,ink='#ac2014',accent='#ee9a00'){
  const circle=({x,y,r,light})=>
    `    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"${light?' fill="'+accent+'"':''}/>`;
  // A single curved row per spoke keeps the 16px icon legible.
  const petal=small?[{x:26,y:0,r:8},{x:46,y:6,r:10},{x:64,y:14,r:11,light:true},{x:80,y:26,r:8,light:true}]:brandDots.slice(0,brandDots.length/12);
  const repeat=(id,n)=>Array.from({length:n-1},(_,i)=>
    `    <use xlink:href="#${id}" transform="rotate(${(i+1)*360/n})"/>`).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-100 -100 200 200" fill="${ink}">
  <title>Dot Motion Lab · Hoa chấm</title>
  <circle r="${small?11:3.5}" fill="${accent}"/>
${small?'':`  <circle r="90.7" fill="none" stroke="${ink}" stroke-opacity=".5" stroke-width="1"/>
  <circle r="6.7" fill="none" stroke="${ink}"/>
`}  <g transform="rotate(${(bloomPhase*.14*180/Math.PI).toFixed(2)})">
${small?'':`    <circle id="point" cx="90.7" r="3"/>
${repeat('point',3)}
`}    <g id="petal">
${petal.map(circle).join('\n')}
    </g>
${repeat('petal',12)}
  </g>
</svg>
`;
}

function drawBrand(ctx,time,ink='#ac2014',accent='#ee9a00'){
  function ramp(a,b){
    const t=Math.max(0,Math.min(1,(time-a)/(b-a)));
    return t*t*(3-2*t);
  }
  function dot(x,y,r,color,alpha){
    ctx.globalAlpha=alpha;
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.arc(x,y,r,0,2*Math.PI);
    ctx.fill();
  }
  ctx.clearRect(-100,-100,200,200);
  const flow=ramp(0,.32)*(1-ramp(3.6,5.15));
  if(flow>0){
    for(let s=0;s<3;s++){
      const color=s===1?accent:ink;
      const [x,y]=brandSpiro.tip(spiroFrame+time,s).map(n=>106*n);
      ctx.beginPath();
      let stroke;
      brandSpiro.trace(spiroFrame+time,s,-44,(u,v,first)=>{
        if(first)stroke=ctx.createLinearGradient(106*u,106*v,x,y);
        ctx.lineTo(106*u,106*v);
      });
      stroke.addColorStop(0,color+'00');
      stroke.addColorStop(.6,color);
      ctx.globalAlpha=flow*(s===2?.5:.85);
      ctx.strokeStyle=stroke;
      ctx.lineWidth=2;
      ctx.stroke();
      dot(x,y,2.7,color,flow);
    }
  }

  // Dissolve the previous flower over the next sweep of the three pens.
  const age=time<.3?time+brandPeriod:time;
  const turn=bloomPhase*.14+(age-5.5)*.21,cos=Math.cos(turn),sin=Math.sin(turn);
  for(const {x,y,u,v,r,start,duration,bend,fade,light} of brandDots){
    if(age<=start||age>=fade+1.12)continue;
    const p=Math.min(1,(age-start)/duration);
    const travel=(1-p)**3,curve=bend*p*(1-p)**2;
    const dx=x*cos-y*sin,dy=x*sin+y*cos;
    const px=dx+(u-dx)*travel-(v-dy)*curve;
    const py=dy+(v-dy)*travel+(u-dx)*curve;
    const f=Math.max(0,(age-fade)/1.12);
    dot(px,py,r*(.4+.6*p),light?accent:ink,(1-f*f*(3-2*f))*p);
  }
  const ring=Math.min(1,Math.max(0,(age-.3)/3.8),Math.max(0,(8.3-age)/1.9));
  ctx.strokeStyle=ink;
  for(const r of [272/3,222/3,20/3]){
    ctx.lineWidth=r===74?.55:1;
    ctx.globalAlpha=ring*(r===74?.22:r>80?.5:.9);
    ctx.beginPath();
    ctx.arc(0,0,r,0,2*Math.PI);
    ctx.stroke();
  }
  for(let i=0;i<96;i++){
    const a=i*2*Math.PI/96;
    dot(260/3*Math.cos(a),260/3*Math.sin(a),i%8?.64:1.4,accent,ring);
  }
  for(let i=0;i<3;i++){
    const a=i*2*Math.PI/3+turn;
    dot(272/3*Math.cos(a),272/3*Math.sin(a),3,ink,ring);
  }
  dot(0,0,3.5,accent,ring);
}

function mountBrand(img){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=200;
  canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  ctx.translate(100,100);
  ctx.lineCap=ctx.lineJoin='round';
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed=5.5,last=0,frame,ink,accent;
  function draw(){
    drawBrand(ctx,still.matches?5.5:elapsed,ink,accent);
  }
  function animate(now){
    if(last)elapsed=(elapsed+Math.min(now-last,100)/1000)%brandPeriod;
    last=now;
    draw();
    frame=requestAnimationFrame(animate);
  }
  function sync(){
    cancelAnimationFrame(frame);
    last=0;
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
