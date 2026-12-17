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

// Coordinates of one petal of the original dotted mai, in a 200-unit box.
const maiPetal=[
  [-10.8,-20.3,3.9],[-14.9,-30.6,5.8],[-16.8,-46,7.9],[-13.5,-63.6,7.7],[-4.1,-77.9,6.3],[8.8,-83.5,3.1],
  [6.3,-35.5,3.8],[11.1,-44.6,5],[20.1,-52.3,5.8],[32,-55.4,4.9],[43.4,-53.6,2.8],
  [-30.2,-44.8,2.4],[-30.5,-57.4,3.3],[-25.3,-69.5,2.4],
  [-.4,-25,3,1],[-4.4,-35.7,4.1,1],[-3.3,-46.9,5.2,1],[2.1,-59,6.2,1],[12.3,-69.9,6.5,1],
  [25.7,-74.7,5,1],[36.8,-72.2,3,1],[20.4,-40.1,2.2,1],[43.6,-64.7,2.4,1]
];
const maiIcon=[[-10.2,-31.4,10],[-7.1,-57.6,14],[14.2,-80.8,10],[18.4,-45.4,9,1],[36.5,-56.2,8,1]];

function spiroLogo(small=false,ink='#ac2014',accent='#ee9a00'){
  const petal=(small?maiIcon:maiPetal).map(([x,y,r,light])=>
    `    <circle cx="${x}" cy="${y}" r="${r}"${light?' fill="'+accent+'"':''}/>`).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-100 -100 200 200" fill="${ink}">
  <title>Dot Motion Lab · Mai chấm</title>
  <circle r="${small?14:10}" fill="${accent}"/>
${small?'':`  <circle r="93" fill="none" stroke="${ink}" stroke-opacity=".45" stroke-width="1.7"/>
  <circle r="15" fill="none" stroke="${ink}" stroke-width="1.6"/>
  <circle id="point" cy="-93" r="4.6"/>
  <use xlink:href="#point" transform="rotate(120)"/>
  <use xlink:href="#point" transform="rotate(240)"/>
`}  <g id="petal">
${petal}
  </g>
  <use xlink:href="#petal" transform="rotate(72)"/>
  <use xlink:href="#petal" transform="rotate(144)"/>
  <use xlink:href="#petal" transform="rotate(216)"/>
  <use xlink:href="#petal" transform="rotate(288)"/>
</svg>
`;
}

const brandSpiro=fxSpirograph();
const spiroFrame=22.55,brandPeriod=8;

// Release each dot from a moving pen, then bend it towards its petal.
const maiDots=Array.from({length:5},(_,i)=>{
  const angle=i*2*Math.PI/5,cos=Math.cos(angle),sin=Math.sin(angle);
  return maiPetal.map(([x,y,r,light],j)=>{
    const start=.4+(angle+j/maiPetal.length*2*Math.PI/5)/1.6;
    const [u,v]=brandSpiro.tip(spiroFrame+start,light?1:j%2*2);
    return {x:x*cos-y*sin,y:x*sin+y*cos,r,light,start,u:u*106,v:v*106};
  });
}).flat();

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
      dot(x,y,4.6,color,flow);
    }
  }

  // A short crossfade carries the last impression into the next cycle.
  const age=time<.4?time+brandPeriod:time;
  const fade=Math.min(1,Math.max(0,(age-6.15)/2.25));
  const opacity=1-fade*fade*(3-2*fade);
  if(!opacity)return;
  const turn=(age-5.5)*Math.PI/12,cos=Math.cos(turn),sin=Math.sin(turn);
  for(const {x,y,u,v,r,start,light} of maiDots){
    if(age<=start)continue;
    const p=Math.min(1,(age-start)/.75);
    const travel=(1-p)**3,bend=p*travel;
    const dx=x*cos-y*sin,dy=x*sin+y*cos;
    const px=dx+(u-dx)*travel-(v-dy)*bend;
    const py=dy+(v-dy)*travel+(u-dx)*bend;
    dot(px,py,r*(.45+.55*p),light?accent:ink,opacity*(.24+.76*p));
  }
  const ring=opacity*Math.min(1,Math.max(0,(age-.4)/4));
  ctx.strokeStyle=ink;
  for(const r of [93,15]){
    ctx.lineWidth=1.7;
    ctx.globalAlpha=ring*(r===93?.45:1);
    ctx.beginPath();
    ctx.arc(0,0,r,-Math.PI/2,-Math.PI/2+Math.min(2*Math.PI,(age-.4)*1.6));
    ctx.stroke();
  }
  for(let i=0;i<3;i++){
    const a=i*2*Math.PI/3-(age-5.5)*2*Math.PI/15;
    dot(93*Math.sin(a),-93*Math.cos(a),4.6,ink,ring);
  }
  dot(0,0,10,accent,ring);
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
  let elapsed=.32,last=0,frame,ink,accent;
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
