/* A complete turn in eight seconds. Each factory also runs in a standalone copy. */
function fxThreadBloom(){
  const tau=2*Math.PI;
  return {
    init(){},
    frame({ctx,w,h,t,pal}){
      const p=(t%8000)/8000,phase=p*tau,R=Math.min(w,h)*.46;
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const threads=R<140?17:25,steps=336,beads=[];
      for(let j=0;j<threads;j++){
        const u=j/(threads-1),offset=(u-.5)*(.42+.22*Math.cos(phase));
        const swing=Math.sin(phase+offset*3),open=.27+.095*swing+.14*u;
        ctx.strokeStyle=mix(pal[1],pal[2],u*u);
        ctx.lineWidth=Math.max(.7,R*.006);
        ctx.beginPath();
        for(let i=0;i<=steps;i++){
          const a=tau*i/steps,b=a+offset+.12*Math.sin(phase);
          const curl=6*a-offset*2+.6*swing;
          const x=w/2+R*((1-open)*Math.cos(b)+open*Math.cos(curl));
          const y=h/2+R*((1-open)*Math.sin(b)-open*Math.sin(curl));
          if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);
          if(j===threads-1&&i%2===0&&i<steps)beads.push([x,y]);
        }
        ctx.stroke();
      }
      // The bright fronts travel on the outermost thread, not on a separate orbit.
      beads.forEach(([x,y],i)=>{
        const pulse=fieldV('line',(7*i/beads.length)%1,p,.32);
        circ(ctx,x,y,R*(.012+.028*pulse),pal[0]);
        circ(ctx,x,y,R*(.007+.022*pulse),pal[2]);
      });
    }
  };
}

function fxTypeRelief(word){
  let mask,step;
  return {
    init({w,h}){
      step=Math.max(3.5,Math.min(h/55,w/80),h/100,w/145);
      mask=textMask(w,h,word,.6);
    },
    frame({ctx,w,h,t,pal}){
      const phase=(t%8000)*Math.PI/4000;
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      ctx.lineJoin='round';
      const cols=Math.ceil(w/step),xs=w/cols;
      for(let y=step/2;y<h;y+=step){
        const v=y/h,fade=Math.sin(v*Math.PI)**2;
        const ink=mix(pal[0],pal[1],.08+.45*fade);
        ctx.beginPath();
        const pins=[];
        for(let i=0;i<=cols;i++){
          const x=i*xs,u=x/w,wave=Math.sin(u*8-phase*2+v*3);
          const height=mask.at(x,y)/255;
          const lift=height*(1.7+1.35*wave);
          const py=y-step*(.75*wave*fade+lift);
          if(i)ctx.lineTo(x,py);else ctx.moveTo(x,py);
          if(height>.1)pins.push([x,py,height,wave]);
        }
        ctx.lineWidth=step*.19;ctx.strokeStyle=ink;ctx.stroke();
        for(const [x,py,height,wave] of pins){
          const r=step*height*(.43+.09*wave);
          circ(ctx,x,py,r,mix(pal[1],pal[2],smooth(wave)));
        }
      }
    }
  };
}

function fxMobiusLoom(){
  const tau=2*Math.PI;
  return {
    init(){},
    frame({ctx,w,h,t,pal}){
      const phase=(t%8000)*tau/8000,R=Math.min(w*.47,h*.54);
      const tilt=.86+.24*Math.sin(phase),rows=[],n=R<140?112:168;
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      ctx.lineCap='round';
      for(let i=0;i<n;i++){
        const a=tau*i/n,twist=1.5*a-phase;
        const center=rot3([.68*Math.cos(a),.68*Math.sin(a),.12*Math.sin(3*a-phase*2)],tilt,0);
        const edge=rot3([Math.cos(a)*Math.cos(twist),Math.sin(a)*Math.cos(twist),Math.sin(twist)],tilt,0);
        rows.push({a,center,edge});
      }
      // Paint from back to front so the far edge passes under the near one.
      rows.sort((a,b)=>a.center[2]-b.center[2]);
      for(const {a,center:[x,y,z],edge:[dx,dy]} of rows){
        const depth=clamp01(.5+z*.72),join=smooth((depth-.25)*2);
        const pulse=.5+.5*Math.cos(3*a-2*phase);
        const color=mix(mix(pal[0],pal[1],.32+.68*depth),pal[2],pulse**3);
        const px=w/2+x*R,py=h/2+y*R;
        ctx.strokeStyle=color;ctx.lineWidth=R*(.009+.009*depth);
        const half=join*.023*R;
        if(join>.05){
          ctx.beginPath();
          for(let j=-6;j<=6;j++){
            const d=j*.046*R;
            ctx.moveTo(px+dx*(d-half),py+dy*(d-half));
            ctx.lineTo(px+dx*(d+half),py+dy*(d+half));
          }
          ctx.stroke();
        }
        for(let j=-6;j<=6;j++){
          if(join>.95&&Math.abs(j)!==6)continue;
          const d=j*.046*R;
          circ(ctx,px+dx*d,py+dy*d,R*(Math.abs(j)===6?.014:.007),color);
        }
      }
    }
  };
}

function fxPrintTide(){
  let bands,cell,shore;
  return {
    init({w,h}){
      cell=Math.max(4,w/112,h/76);
      shore=Math.round(h*.56);
      // Group samples by print tone, so all reflections in a band share one stroke.
      bands=new Map();
      for(const p of sampleGrid(makeScene(w,shore,0),cell)){
        const u=p.x/w,v=1-p.y/shore;
        const tone=Math.round(p.l*32)/32;
        if(!bands.has(tone))bands.set(tone,[]);
        bands.get(tone).push({x:p.x,y:p.y,depth:v,
          left:Math.hypot((u-.3)*.6,v)*38,right:Math.hypot((u-.8)*.5,v-.24)*54});
      }
    },
    frame({ctx,w,h,pal,t}){
      const phase=(t%8000)*Math.PI/4000;
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      ctx.lineCap='round';
      for(const [l,pixels] of bands){
        const ink=l>.9?pal[2]:mix(pal[0],pal[1],.12+.88*l);
        const r=cell*(.22+.34*l);
        ctx.fillStyle=ink;
        for(const {x,y} of pixels)circ(ctx,x,y,r);
        ctx.strokeStyle=ink;ctx.lineWidth=cell*(.25+.31*l);
        ctx.beginPath();
        for(const {x,depth,left,right} of pixels){
          const swell=Math.sin(left-phase*2)+.65*Math.sin(right+phase*3);
          const px=x+w*.032*swell*depth,py=shore+(h-shore)*depth+cell*.24*swell;
          const half=r*(.5+depth*(1.25+swell));
          ctx.moveTo(px-half,py);ctx.lineTo(px+half,py);
        }
        ctx.stroke();
      }
    }
  };
}
