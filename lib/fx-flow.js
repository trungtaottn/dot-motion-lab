/* Flow, particles & graphic — canvas 2D, not dot-based */
function flowAngle(x,y,t){return (Math.sin(x*.006+t*.3)+Math.sin(y*.007-t*.25)+Math.sin((x+y)*.004+t*.2))*1.6}
function fxFlowField(o){
  o=Object.assign({n:900,width:1.2},o);let P=[];
  return {init(st){P=Array.from({length:o.n},(_,i)=>({x:hash(i)*st.w,y:hash(i+.5)*st.h,l:hash(i+.9)*200}));const {ctx,w,h,pal}=st;if(ctx){ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h)}},
    frame(st){const {ctx,w,h,pal,ptr}=st,t=st.t/1000;ctx.globalAlpha=.08;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;ctx.lineWidth=o.width;ctx.lineCap='round';
      P.forEach((p,i)=>{let a=flowAngle(p.x,p.y,t);if(ptr.in){const dx=p.x-ptr.x,dy=p.y-ptr.y,d=Math.hypot(dx,dy);if(d<140)a+=(1-d/140)*2.4}
        const nx=p.x+Math.cos(a)*1.6*st.speed,ny=p.y+Math.sin(a)*1.6*st.speed;ctx.strokeStyle=i%7?mix(pal[0],pal[1],.75):pal[2];ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(nx,ny);ctx.stroke();
        p.x=nx;p.y=ny;p.l--;if(p.l<0||p.x<0||p.x>w||p.y<0||p.y>h){p.x=Math.random()*w;p.y=Math.random()*h;p.l=80+Math.random()*200}})}};
}
function fxStreamlines(){
  let L=[];
  return {init(st){L=[];for(let k=0;k<70;k++){let x=hash(k)*st.w,y=hash(k+.3)*st.h;const pts=[];for(let s=0;s<90;s++){pts.push([x,y]);const a=flowAngle(x,y,0);x+=Math.cos(a)*5;y+=Math.sin(a)*5}L.push(pts)}},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.lineCap='round';
      L.forEach((pts,k)=>{ctx.strokeStyle=mix(pal[0],pal[1],.35);ctx.lineWidth=1;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
        const head=Math.floor(((t*.35+hash(k))%1)*pts.length);ctx.strokeStyle=k%5?pal[1]:pal[2];ctx.lineWidth=2.2;ctx.beginPath();
        for(let i=Math.max(0,head-14);i<=head&&i<pts.length;i++)i===Math.max(0,head-14)?ctx.moveTo(pts[i][0],pts[i][1]):ctx.lineTo(pts[i][0],pts[i][1]);ctx.stroke()})}};
}
function fxConstellation(){
  let P=[];
  return {init(st){P=Array.from({length:Math.round(st.w*st.h/3200)},(_,i)=>({x:hash(i)*st.w,y:hash(i+.4)*st.h,vx:(hash(i+.7)-.5)*.5,vy:(hash(i+.2)-.5)*.5}))},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);const D=Math.min(w,h)*.22;
      for(const p of P){p.x+=p.vx*st.speed;p.y+=p.vy*st.speed;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1}
      ctx.lineWidth=1;for(let i=0;i<P.length;i++){const a=P[i];for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<D){ctx.strokeStyle=mix(pal[0],pal[1],(1-d/D)*.8);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
        const dc=Math.hypot(a.x-px,a.y-py);if(dc<D*1.3){ctx.strokeStyle=mix(pal[0],pal[2],1-dc/(D*1.3));ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(px,py);ctx.stroke()}}
      for(const p of P){ctx.fillStyle=pal[1];ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,6.2832);ctx.fill()}ctx.fillStyle=pal[2];ctx.beginPath();ctx.arc(px,py,3.5,0,6.2832);ctx.fill()}};
}
function fxSwarm(){
  let P=[];
  return {init(st){P=Array.from({length:260},(_,i)=>({x:hash(i)*st.w,y:hash(i+.5)*st.h,vx:0,vy:0}))},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st,.38,.32);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      P.forEach((p,i)=>{const dx=px-p.x,dy=py-p.y,d=Math.hypot(dx,dy)||1,orb=i%2?1:-1;p.vx+=dx/d*.35+(-dy/d)*.25*orb;p.vy+=dy/d*.35+(dx/d)*.25*orb;
        if(d<40){p.vx-=dx/d*.8;p.vy-=dy/d*.8}p.vx*=.95;p.vy*=.95;p.x+=p.vx;p.y+=p.vy;const sp=Math.min(1,Math.hypot(p.vx,p.vy)/6);
        ctx.strokeStyle=sp>.6?pal[2]:mix(pal[0],pal[1],.5+sp*.5);ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*3,p.y-p.vy*3);ctx.stroke()})}};
}
function fxSilkLines(){
  return {init(){},
    frame(st){const {ctx,w,h,pal,ptr}=st,t=st.t/1000,n=46,my=ptr.in?ptr.y/h:.5;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.lineWidth=1.2;
      for(let k=0;k<n;k++){const q=k/(n-1);ctx.strokeStyle=mix(mix(pal[0],pal[1],.25+.75*q),pal[2],Math.max(0,1-Math.abs(q-my)*4));ctx.beginPath();
        for(let x=0;x<=w;x+=6){const y=h*(.15+.7*q)+Math.sin(x*.006+t*.8+q*3)*h*.12*Math.sin(t*.3+q*2)+Math.sin(x*.017-t+q*9)*h*.02;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}};
}
function fxTopo(){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,g=7,cols=Math.ceil(w/g)+1,rows=Math.ceil(h/g)+1,F=new Float32Array(cols*rows);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=i*g,y=j*g;F[j*cols+i]=Math.sin(x*.012+t*.3)+Math.sin(y*.015-t*.2)+Math.sin((x-y)*.008+t*.25)+Math.cos(Math.hypot(x-w*.6,y-h*.4)*.014-t*.4)}
      ctx.lineWidth=1.1;for(let lv=-3;lv<=3;lv+=.4){ctx.strokeStyle=Math.abs(lv-Math.round(lv))<.05?pal[2]:mix(pal[0],pal[1],.55);ctx.beginPath();
        for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){const a=F[j*cols+i]-lv,b=F[j*cols+i+1]-lv,c=F[(j+1)*cols+i+1]-lv,d=F[(j+1)*cols+i]-lv,x=i*g,y=j*g,P=[];
          if(a*b<0)P.push([x+g*a/(a-b),y]);if(b*c<0)P.push([x+g,y+g*b/(b-c)]);if(c*d<0)P.push([x+g*d/(d-c),y+g]);if(d*a<0)P.push([x,y+g*a/(a-d)]);
          if(P.length>=2){ctx.moveTo(P[0][0],P[0][1]);ctx.lineTo(P[1][0],P[1][1])}if(P.length===4){ctx.moveTo(P[2][0],P[2][1]);ctx.lineTo(P[3][0],P[3][1])}}ctx.stroke()}}};
}
function fxBauhaus(){
  let cell=60;
  return {init(st){cell=Math.max(44,Math.round(Math.min(st.w,st.h)/4))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,C=[pal[1],pal[2],mix(pal[1],pal[0],.45)];ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let j=0,y=0;y<h;y+=cell,j++)for(let i=0,x=0;x<w;x+=cell,i++){const q=hash(i*3.1+j*7.7),ph=Math.floor(t*.6+q*4),e=easeInOut(clamp01(((t*.6+q*4)%1)*2.5)),type=(Math.floor(q*5)+ph)%5,rot=(ph+(e>0?e:0))*Math.PI/2;
        ctx.save();ctx.translate(x+cell/2,y+cell/2);ctx.rotate(rot);ctx.fillStyle=C[(i+j+ph)%3];const s=cell/2;ctx.beginPath();
        if(type===0){ctx.moveTo(-s,-s);ctx.arc(-s,-s,cell,0,Math.PI/2);ctx.closePath()}else if(type===1){ctx.arc(0,0,s*.8,0,6.2832)}else if(type===2){ctx.moveTo(-s,-s);ctx.lineTo(s,-s);ctx.lineTo(-s,s);ctx.closePath()}
        else if(type===3){ctx.rect(-s,-s,cell,s)}else{ctx.arc(0,-s,s,0,Math.PI)}ctx.fill();ctx.restore()}}};
}
function fxTruchet(){
  let cell=36,S=[];
  return {init(st){cell=Math.max(26,Math.round(Math.min(st.w,st.h)/9));S=[]},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,cols=Math.ceil(w/cell),rows=Math.ceil(h/cell);if(S.length!==cols*rows)S=Array.from({length:cols*rows},(_,k)=>({r:hash(k)>.5?1:0,a:0}));
      if(Math.random()<.35*st.speed){const s=S[(Math.random()*S.length)|0];s.r=1-s.r}ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.lineWidth=cell*.18;ctx.lineCap='round';
      S.forEach((s,k)=>{s.a+=(s.r-s.a)*.12;const x=(k%cols)*cell,y=((k/cols)|0)*cell;ctx.save();ctx.translate(x+cell/2,y+cell/2);ctx.rotate(s.a*Math.PI/2);ctx.translate(-cell/2,-cell/2);
        ctx.strokeStyle=(k%11===0)?pal[2]:pal[1];ctx.beginPath();ctx.arc(0,0,cell/2,0,Math.PI/2);ctx.stroke();ctx.beginPath();ctx.arc(cell,cell,cell/2,Math.PI,Math.PI*1.5);ctx.stroke();ctx.restore()})}};
}
function fxOpArt(){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,[px,py]=ghost(st,.3,.25),n=60;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.fillStyle=pal[1];
      for(let k=0;k<n;k+=2){ctx.beginPath();for(let s=0;s<=1;s++){const dir=s?-1:1;for(let x=s?w:0;s?x>=0:x<=w;x+=dir*6){const base=(k+s)/n*h;const d=Math.hypot(x-px,base-py),b=Math.exp(-d*d/(Math.min(w,h)**2*.06))*h*.08;
        const y=base+Math.sin(x*.02+t*1.5)*3+(base<py?-b:b);(x===(s?w:0)&&s===0)?ctx.moveTo(x,y):ctx.lineTo(x,y)}}ctx.closePath();ctx.fill()}}};
}
function fxSpirograph(){
  return {init(st){const {ctx,w,h,pal}=st;if(ctx){ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h)}},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,cx=w/2,cy=h/2,R=Math.min(w,h)*.42;ctx.globalAlpha=.06;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;
      const k=.42+.2*Math.sin(t*.07),l=.75;ctx.lineWidth=1.4;for(let s=0;s<3;s++){ctx.strokeStyle=[pal[1],pal[2],mix(pal[1],pal[0],.4)][s];ctx.beginPath();
        for(let q=0;q<=40;q++){const a=(t*1.6+q*.02)*(1+s*.15)+s*2.1,x=cx+R*((1-k)*Math.cos(a)+l*k*Math.cos((1-k)/k*a)),y=cy+R*((1-k)*Math.sin(a)-l*k*Math.sin((1-k)/k*a));q?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}};
}
function fxBlobs(){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);const C=[pal[1],pal[2],mix(pal[1],pal[0],.4)];
      for(let b=0;b<3;b++){const cx=w*(.3+.2*b)+Math.sin(t*.4+b)*w*.06,cy=h*(.5+.12*Math.sin(t*.5+b*2)),R=Math.min(w,h)*(.22-.04*b);ctx.fillStyle=C[b];ctx.globalAlpha=b?.85:1;ctx.beginPath();
        for(let a=0;a<=6.2832+.01;a+=.08){const r=R*(1+.18*Math.sin(a*3+t*1.3+b)+.1*Math.sin(a*5-t*.9+b*2)+.06*Math.sin(a*7+t*2));const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;a?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.fill()}ctx.globalAlpha=1}};
}
function fxRubberGrid(){
  let G=[],n=0,m=0;
  return {init(st){n=Math.ceil(st.w/24)+1;m=Math.ceil(st.h/24)+1;G=[];for(let j=0;j<m;j++)for(let i=0;i<n;i++)G.push({hx:i*24,hy:j*24,x:i*24,y:j*24,vx:0,vy:0})},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st),R=Math.min(w,h)*.3;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const g of G){const dx=g.hx-px,dy=g.hy-py,d=Math.hypot(dx,dy)||1;let fx=0,fy=0;if(d<R){const e=(1-d/R)**2;fx=dx/d*e*30;fy=dy/d*e*30}g.vx=(g.vx+(g.hx+fx-g.x)*.12)*.82;g.vy=(g.vy+(g.hy+fy-g.y)*.12)*.82;g.x+=g.vx;g.y+=g.vy}
      ctx.lineWidth=1.2;ctx.strokeStyle=mix(pal[0],pal[1],.7);ctx.beginPath();
      for(let j=0;j<m;j++)for(let i=0;i<n;i++){const g=G[j*n+i];if(i<n-1){const r=G[j*n+i+1];ctx.moveTo(g.x,g.y);ctx.lineTo(r.x,r.y)}if(j<m-1){const b=G[(j+1)*n+i];ctx.moveTo(g.x,g.y);ctx.lineTo(b.x,b.y)}}ctx.stroke();
      ctx.fillStyle=pal[2];for(const g of G){const d=Math.hypot(g.x-g.hx,g.y-g.hy);if(d>3){ctx.beginPath();ctx.arc(g.x,g.y,Math.min(4,d/5),0,6.2832);ctx.fill()}}}};
}
function fxGooey2D(){
  let off=null;const B=[0,1,2,3,4,5,6].map(i=>({a:hash(i)*6,b:hash(i+3)*6,s:.3+hash(i+7)*.5,r:.08+hash(i+1)*.06}));
  return {init(st){off=document.createElement('canvas');off.width=Math.ceil(st.w/2);off.height=Math.ceil(st.h/2)},
    frame(st){const {ctx,w,h,pal,ptr}=st,t=st.t/1000,g=off.getContext('2d'),W=off.width,H=off.height,m=Math.min(W,H);g.clearRect(0,0,W,H);g.fillStyle='#fff';
      B.forEach(b=>{g.beginPath();g.arc(W*(.5+.38*Math.sin(t*b.s+b.a)),H*(.5+.36*Math.cos(t*b.s*.8+b.b)),m*b.r,0,6.2832);g.fill()});if(ptr.in){g.beginPath();g.arc(ptr.x/2,ptr.y/2,m*.1,0,6.2832);g.fill()}
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.save();ctx.filter='blur(14px) contrast(28)';ctx.drawImage(off,0,0,w,h);ctx.restore();
      ctx.globalCompositeOperation='multiply';const gr=ctx.createLinearGradient(0,0,w,h);gr.addColorStop(0,pal[1]);gr.addColorStop(1,pal[2]);ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='source-over';
      ctx.globalCompositeOperation='destination-over';ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='source-over'}};
}
