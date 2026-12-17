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

function fxTrailBloom(){
  const spiro=fxSpirograph(),spiroFrame=22.55,period=8;
  const phase=17.25,rotation=phase*.14,steps=16;
  const spokes=[];
  bloomDots(phase,96,steps,(x,y,r,shade)=>{
    if(!spokes.length||spokes.at(-1).length===steps)spokes.push([]);
    spokes.at(-1).push({x:x/3,y:y/3,r:r*.5,light:shade<.78});
  });

  // Sample the pen paths in the rotating flower's coordinate system once.
  const sweep=[];
  for(let i=0;i<120;i++){
    const t=.3+i/30,angle=rotation+(t-5.5)*.21;
    for(let s=0;s<3;s++){
      const [x,y]=spiro.tip(spiroFrame+t,s);
      sweep.push({t,x:106*(x*Math.cos(angle)+y*Math.sin(angle)),y:106*(y*Math.cos(angle)-x*Math.sin(angle))});
    }
  }

  // Each pass seeds a fine filament at the nearest bead. It writes in
  // both directions along the curl; deposited beads never fly away.
  const filaments=spokes.map((points,i)=>{
    let best=Infinity,seed,start;
    for(const pen of sweep){
      for(let j=0;j<steps;j++){
        const d=(points[j].x-pen.x)**2+(points[j].y-pen.y)**2;
        if(d<best){best=d;seed=j;start=pen.t}
      }
    }
    const delay=.05*(1+Math.sin(i*133.7));
    const pace=.036+.018*(.5+.5*Math.sin(i*93.1));
    points.forEach((p,j)=>{
      p.at=start+delay+Math.abs(j-seed)*pace;
      p.fade=6.55+.52*Math.sin(j*71.3+i*13.5);
    });
    return {points,seed};
  });

  function draw(ctx,time,ink='#ac2014',accent='#ee9a00'){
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
    const flow=ramp(0,.32)*(1-ramp(4.2,5.12));
    if(flow>0){
      for(let s=0;s<3;s++){
        const color=s===1?accent:ink;
        const [x,y]=spiro.tip(spiroFrame+time,s).map(n=>106*n);
        ctx.beginPath();
        let stroke;
        spiro.trace(spiroFrame+time,s,-44,(u,v,first)=>{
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
    const age=time<.3?time+period:time;
    const turn=rotation+(age-5.5)*.21;
    ctx.save();
    ctx.rotate(turn);
    for(const {points,seed} of filaments){
      for(let j=0;j<steps;j++){
        const p=points[j],dt=age-p.at;
        if(dt<-.055||age>p.fade+1.12)continue;
        const color=p.light?accent:ink;
        if(j!==seed&&dt<.35){
          const last=points[j+Math.sign(seed-j)];
          if(age<last.at)continue;
          const progress=Math.min(1,(age-last.at)/(p.at-last.at));
          ctx.globalAlpha=.72*(1-dt/.35);
          ctx.strokeStyle=color;
          ctx.lineWidth=1.1;
          ctx.beginPath();
          ctx.moveTo(last.x,last.y);
          ctx.lineTo(last.x+(p.x-last.x)*progress,last.y+(p.y-last.y)*progress);
          ctx.stroke();
        }
        if(dt<0)continue;
        const f=Math.max(0,(age-p.fade)/1.12);
        const deposited=Math.min(1,dt/.13);
        dot(p.x,p.y,p.r,color,deposited*(1-f*f*(3-2*f)));
      }
    }
    ctx.restore();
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

  const still=matchMedia('(prefers-reduced-motion: reduce)');
  return {
    draw,period,rotation,petal:spokes.slice(0,8).flat(),
    init(){},
    frame({ctx,w,h,t,pal}){
      ctx.save();
      ctx.fillStyle=pal[0];
      ctx.fillRect(0,0,w,h);
      ctx.translate(w/2,h/2);
      const scale=Math.min(w,h)/200;
      ctx.scale(scale,scale);
      draw(ctx,still.matches?5.5:(t/1000+period-1.2)%period,pal[1],pal[2]);
      ctx.restore();
    }
  };
}

const logoBloom=fxTrailBloom();

function spiroLogo(small=false,ink='#ac2014',accent='#ee9a00'){
  const circle=({x,y,r,light})=>
    `    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"${light?' fill="'+accent+'"':''}/>`;
  // A single curved row per spoke keeps the 16px icon legible.
  const petal=small?[{x:26,y:0,r:8},{x:46,y:6,r:10},{x:64,y:14,r:11,light:true},{x:80,y:26,r:8,light:true}]:logoBloom.petal;
  const repeat=(id,n)=>Array.from({length:n-1},(_,i)=>
    `    <use xlink:href="#${id}" transform="rotate(${(i+1)*360/n})"/>`).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-100 -100 200 200" fill="${ink}">
  <title>Dot Motion Lab · Hoa chấm</title>
  <circle r="${small?11:3.5}" fill="${accent}"/>
${small?'':`  <circle r="90.7" fill="none" stroke="${ink}" stroke-opacity=".5" stroke-width="1"/>
  <circle r="6.7" fill="none" stroke="${ink}"/>
`}  <g transform="rotate(${(logoBloom.rotation*180/Math.PI).toFixed(2)})">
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
    ctx.clearRect(-100,-100,200,200);
    logoBloom.draw(ctx,still.matches?5.5:elapsed,ink,accent);
  }
  function animate(now){
    if(last)elapsed=(elapsed+Math.min(now-last,100)/1000)%logoBloom.period;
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
