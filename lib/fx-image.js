/* Images & galleries — each uses makeScene() so it runs without assets; swap in your own canvas/image. */
function sampleGrid(src,cell){const g=src.getContext('2d'),d=g.getImageData(0,0,src.width,src.height).data,o=[];
  for(let y=cell/2;y<src.height;y+=cell)for(let x=cell/2;x<src.width;x+=cell){const i=(((y|0)*src.width)+(x|0))*4,r=d[i],gg=d[i+1],b=d[i+2];o.push({x,y,c:'rgb('+r+','+gg+','+b+')',l:(.2126*r+.7152*gg+.0722*b)/255})}return o}
function fxPixelReveal(){
  let src=null,G=[],cell=12,rx=0,ry=0;
  return {init(st){src=makeScene(st.w,st.h,0);cell=Math.max(9,Math.round(Math.min(st.w,st.h)/22));G=sampleGrid(src,cell);rx=st.w/2;ry=st.h/2},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st,.3,.25),R=Math.min(w,h)*.26;rx+=(px-rx)*.15;ry+=(py-ry)*.15;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const p of G){const d=Math.hypot(p.x-rx,p.y-ry);if(d<R*.8)continue;circ(ctx,p.x,p.y,cell*.5*Math.sqrt(p.l)*(d<R?(d-R*.8)/(R*.2):1),mix(pal[0],pal[1],.35+.65*p.l))}
      ctx.save();ctx.beginPath();ctx.arc(rx,ry,R*.82,0,6.2832);ctx.clip();ctx.drawImage(src,0,0,w,h);ctx.restore();
      ctx.strokeStyle=pal[2];ctx.lineWidth=2;ctx.setLineDash([2,6]);ctx.beginPath();ctx.arc(rx,ry,R*.86,0,6.2832);ctx.stroke();ctx.setLineDash([])}};
}
function fxDotImage(){
  let D=[],cell=8;
  return {init(st){const src=makeScene(st.w,st.h,1);cell=Math.max(6,Math.round(Math.min(st.w,st.h)/38));D=sampleGrid(src,cell).map(p=>Object.assign(p,{hx:p.x,hy:p.y,vx:0,vy:0}))},
    click(st){for(const d of D){const dx=d.x-st.ptr.x,dy=d.y-st.ptr.y,q=Math.hypot(dx,dy)||1;d.vx+=dx/q*18*Math.max(0,1-q/260);d.vy+=dy/q*18*Math.max(0,1-q/260)}},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st),R=Math.min(w,h)*.2;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const d of D){const dx=d.x-px,dy=d.y-py,q=Math.hypot(dx,dy)||1;if(q<R){const e=(1-q/R)**2;d.vx+=dx/q*e*3;d.vy+=dy/q*e*3}
        d.vx=(d.vx+(d.hx-d.x)*.06)*.84;d.vy=(d.vy+(d.hy-d.y)*.06)*.84;d.x+=d.vx;d.y+=d.vy;circ(ctx,d.x,d.y,cell*.5*(.45+.55*d.l),d.c)}}};
}
function fxCompare(){
  let src=null,G=[],cell=8,sx=.5;
  return {init(st){src=makeScene(st.w,st.h,2);cell=Math.max(6,Math.round(Math.min(st.w,st.h)/40));G=sampleGrid(src,cell)},
    frame(st){const {ctx,w,h,pal,ptr,t}=st;const target=ptr.in?ptr.x/w:.5+.32*Math.sin(t/1400);sx+=(target-sx)*.12;const X=sx*w;
      ctx.drawImage(src,0,0,w,h);ctx.save();ctx.beginPath();ctx.rect(0,0,X,h);ctx.clip();ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const p of G)circ(ctx,p.x,p.y,cell*.55*Math.sqrt(p.l),pal[1]);ctx.restore();
      ctx.fillStyle=pal[2];ctx.fillRect(X-1.5,0,3,h);circ(ctx,X,h/2,16,pal[2]);ctx.fillStyle=pal[0];ctx.font='800 14px Archivo, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('↔',X,h/2+1)}};
}
function fxDotGallery(){
  let S=[],cell=14,cur=0,start=-1e9,last=0,pending=false;
  function next(st){
    if(st.t-start<=1400)return;
    last=st.t;
    if(st.reduced)cur=(cur+1)%S.length;
    else{start=st.t;pending=true}
  }
  return {init(st){S=[0,1,2].map(v=>makeScene(st.w,st.h,v));cell=Math.max(10,Math.round(Math.min(st.w,st.h)/16));last=st.t},
    activateOnClick:true,click:next,
    frame(st){const {ctx,w,h,pal}=st;
      if(st.reduced)start=-1e9;
      else if(st.t-last>3000)next(st);
      const k=(st.t-start)/650;
      if(k>=1&&pending){pending=false;cur=(cur+1)%S.length}
      ctx.drawImage(S[cur],0,0,w,h);if(k>=2.2)return;ctx.fillStyle=pal[1];
      for(let j=0,y=cell/2;y<h+cell;y+=cell,j++)for(let i=0,x=cell/2;x<w+cell;x+=cell,i++){const d=(Math.hypot(x/w-.5,y/h-.5)/.71)*.6;
        const s=k<1?easeOut(clamp01((k-d)/.4)):1-easeIn(clamp01((k-1.1-d)/.4));if(s>0)circ(ctx,x,y,cell*.74*s)}
      ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(12,h-34,62,22);for(let i=0;i<3;i++)circ(ctx,26+i*17,h-23,i===cur?5:3,i===cur?pal[2]:'#ffffff')}};
}
function fxLoupe(){
  let off=null,cell=6;
  return {init(st){const src=makeScene(st.w,st.h,0),G=sampleGrid(src,cell=Math.max(5,Math.round(Math.min(st.w,st.h)/60)));off=document.createElement('canvas');off.width=st.w*2;off.height=st.h*2;
      const g=off.getContext('2d');g.scale(2,2);g.fillStyle=st.pal[0];g.fillRect(0,0,st.w,st.h);for(const p of G)circ(g,p.x,p.y,cell*.56*Math.sqrt(p.l),st.pal[1]);this.p=st.pal},
    frame(st){const {ctx,w,h}=st;if(this.p!==st.pal)this.init(st);const [px,py]=ghost(st,.3,.25),R=Math.min(w,h)*.2;ctx.drawImage(off,0,0,w,h);
      ctx.save();ctx.beginPath();ctx.arc(px,py,R,0,6.2832);ctx.clip();ctx.drawImage(off,px-px*2.5,py-py*2.5,w*2.5,h*2.5);ctx.restore();
      ctx.strokeStyle=st.pal[2];ctx.lineWidth=3;ctx.beginPath();ctx.arc(px,py,R,0,6.2832);ctx.stroke()}};
}
function fxScrollPixelate(){
  let src=null,cache={};
  return {init(st){src=makeScene(st.w,st.h,1);cache={}},
    frame(st){const {ctx,w,h,pal,cv}=st,r=cv.getBoundingClientRect(),vh=innerHeight,p=clamp01((vh-r.top)/(vh+r.height)*1.6-.3),cell=Math.max(3,Math.round(4+(1-p)*36));
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);if(p>.97){ctx.drawImage(src,0,0,w,h);return}const G=cache[cell]||(cache[cell]=sampleGrid(src,cell));for(const q of G)circ(ctx,q.x,q.y,cell*.48,q.c);
      ctx.fillStyle=pal[2];ctx.font='800 14px Archivo, sans-serif';ctx.fillText('cuộn: '+Math.round(p*100)+'%',12,22)}};
}
