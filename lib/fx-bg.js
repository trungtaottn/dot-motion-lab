/* Backgrounds */
function fxHalftoneGlitch(){
  let cell=8,cols=0,rows=0,lum=new Float32Array(0),img=null;const src=document.createElement('canvas');
  function paint(w,h,lt){src.width=w;src.height=h;const g=src.getContext('2d');g.fillStyle=img&&lt?'#fff':'#000';g.fillRect(0,0,w,h);
    if(img){const s=Math.min(w/img.width,h/img.height)*.92;g.drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);return}
    const m=Math.min(w,h),rg=g.createRadialGradient(w*.6,h*.42,0,w*.6,h*.42,m*.45);rg.addColorStop(0,'#777');rg.addColorStop(1,'#000');g.fillStyle=rg;g.fillRect(0,0,w,h);
    g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=m*.06;g.shadowColor='#fff';g.shadowBlur=m*.03;
    g.beginPath();g.moveTo(w*.2,h*.14);g.bezierCurveTo(w*.42,h*.3,w*.36,h*.62,w*.5,h*.8);g.bezierCurveTo(w*.6,h*.92,w*.78,h*.86,w*.9,h*.68);g.stroke();
    g.beginPath();g.moveTo(w*.5,h*.06);g.bezierCurveTo(w*.72,h*.1,w*.4,h*.3,w*.47,h*.48);g.bezierCurveTo(w*.52,h*.62,w*.8,h*.56,w*1.02,h*.5);g.stroke()}
  return {setImage(st,i){img=i;this.init(st)},
    init(st){cell=Math.max(6,Math.round(Math.min(st.w,st.h)/50));const inv=img&&isLight(st.pal[0]);paint(Math.round(st.w),Math.round(st.h),inv);cols=Math.ceil(st.w/cell)+1;rows=Math.ceil(st.h/cell)+1;lum=new Float32Array(cols*rows);
      const d=src.getContext('2d').getImageData(0,0,src.width,src.height).data;
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const px=Math.min(src.width-1,x*cell),py=Math.min(src.height-1,y*cell),i=(py*src.width+px)*4;const l=(.2126*d[i]+.7152*d[i+1]+.0722*d[i+2])/255;lum[y*cols+x]=inv?1-l:l}},
    frame(st){const {ctx,w,h,pal}=st,T=2000,cyc=Math.floor(st.t/T),p=(st.t%T)/T,inv=cyc%3===2&&p<.035;
      ctx.fillStyle=inv?pal[1]:pal[0];ctx.fillRect(0,0,w,h);ctx.fillStyle=inv?pal[0]:pal[1];
      const boost=1+1.1*(1-easeOut(Math.min(1,p/.45))),glitch=p<.06,seed=Math.floor(st.t/45);
      for(let y=0;y<rows;y++){let off=0;if(glitch){const band=Math.floor(y/4);if(hash(band*13+seed)>.5)off=(hash(band+seed*7)-.5)*cell*9}
        ctx.beginPath();for(let x=0;x<cols;x++){const v=lum[y*cols+x];if(v<.04)continue;const r=Math.min(cell*.8,cell*.52*Math.sqrt(v)*boost),px=x*cell+off,py=y*cell;ctx.moveTo(px+r,py);ctx.arc(px,py,r,0,6.2832)}ctx.fill()}}};
}
function fxMetaball(){
  let cell=10,cols=0,rows=0;const B=[0,1,2,3,4].map(i=>({a:i*1.7,b:i*2.3+1,s:.6+i*.13,r:.17+.05*(i%3)}));
  return {init(st){cell=Math.max(8,Math.round(Math.min(st.w,st.h)/30));cols=Math.ceil(st.w/cell)+1;rows=Math.ceil(st.h/cell)+1},
    frame(st){const {ctx,w,h,pal,ptr}=st,t=st.t/1000,m=Math.min(w,h);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const P=B.map(b=>({x:w*(.5+.4*Math.sin(t*b.s*.7+b.a)),y:h*(.5+.38*Math.cos(t*b.s*.5+b.b)),r:m*b.r}));if(ptr.in)P.push({x:ptr.x,y:ptr.y,r:m*.16});
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const px=x*cell+(y%2?cell/2:0),py=y*cell;let f=0;for(const b of P){const dx=px-b.x,dy=py-b.y;f+=b.r*b.r/(dx*dx+dy*dy+1)}
        const v=clamp01((f-.3)/1.3);if(v<.02)continue;circ(ctx,px,py,cell*.5*(.12+.88*v),v*v>.55?pal[2]:pal[1])}}};
}
function fxRipple(){
  let cell=10;
  return {init(st){cell=Math.max(9,Math.round(Math.min(st.w,st.h)/28))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,k=6.2832/(cell*6.5);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const S=[{x:w*(.3+.12*Math.sin(t*.5)),y:h*.38},{x:w*.72,y:h*(.66+.12*Math.cos(t*.4))}];
      for(let y=0,j=0;y<h+cell;y+=cell*.87,j++)for(let x=(j%2?cell/2:0);x<w+cell;x+=cell){let v=0;for(const s of S)v+=Math.sin(Math.hypot(x-s.x,y-s.y)*k-t*3);
        v=v/4+.5;const r=cell*.5*v*v;if(r<.4)continue;circ(ctx,x,y,r,v>.8?pal[2]:pal[1])}}};
}
function fxSweep(){
  const shapes=['circle','square','diamond','ring'];let cell=12;
  return {init(st){cell=Math.max(10,Math.round(Math.min(st.w,st.h)/22))},
    frame(st){const {ctx,w,h,pal}=st,T=2400,cyc=Math.floor(st.t/T),p=easeInOut((st.t%T)/T),sx=-w*.12+p*w*1.24,t=st.t/1000;
      const A=cyc%2?pal[1]:pal[0],B=cyc%2?pal[0]:pal[1],oldS=shapes[cyc%4],newS=shapes[(cyc+1)%4];
      ctx.fillStyle=A;ctx.fillRect(0,0,w,h);ctx.fillStyle=B;ctx.fillRect(0,0,Math.max(0,sx),h);const seed=Math.floor(st.t/60);
      for(let y=cell/2,j=0;y<h;y+=cell,j++)for(let x=cell/2,i=0;x<w;x+=cell,i++){const near=Math.max(0,1-Math.abs(x-sx)/(cell*3)),v=.5+.5*Math.sin(x*.018+t)*Math.cos(y*.022-t*.7);
        const r=cell*.46*(.3+.7*v)*(1+near*.7),jx=near?(hash(i*31+j*17+seed)-.5)*cell*near*1.6:0,behind=x<sx;
        ctx.fillStyle=near>.6?pal[2]:behind?A:B;dotShape(ctx,behind?newS:oldS,x+jx,y,r)}}};
}
function fxBayer(){
  let cell=8;
  return {init(st){cell=Math.max(6,Math.round(Math.min(st.w,st.h)/40))},
    frame(st){const {ctx,w,h,pal,ptr}=st,t=st.t/1000,cx=w*(.5+.3*Math.sin(t*.6)),cy=h*(.5+.3*Math.cos(t*.45)),R=Math.max(w,h)*.7,s=cell*.36;
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.fillStyle=pal[1];ctx.beginPath();
      for(let j=0,y=cell/2;y<h;y+=cell,j++)for(let i=0,x=cell/2;x<w;x+=cell,i++){let v=1-Math.hypot(x-cx,y-cy)/R+.15*Math.sin(x*.01+t*1.3);
        if(ptr.in){const dp=Math.hypot(x-ptr.x,y-ptr.y);if(dp<130)v+=(1-dp/130)*.7}
        if(v>(BAYER[(j%4)*4+i%4]+.5)/16)ctx.rect(x-s,y-s,s*2,s*2)}
      ctx.fill()}};
}
function fxOrbit(){
  let cell=24;
  return {init(st){cell=Math.max(18,Math.round(Math.min(st.w,st.h)/13))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,cols=[pal[1],pal[2],mix(pal[1],pal[0],.45)];ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let j=0,y=cell/2;y<h+cell;y+=cell,j++)for(let i=0,x=cell/2;x<w+cell;x+=cell,i++){const q=hash(i*17.3+j*91.1),a=t*(1+q*1.5)*(q>.5?1:-1)+q*6.28,rr=cell*.28;
        circ(ctx,x+Math.cos(a)*rr,y+Math.sin(a)*rr,cell*(.1+.1*q),cols[(i+j)%3])}}};
}
function fxNoise(){
  let cell=10;
  return {init(st){cell=Math.max(8,Math.round(Math.min(st.w,st.h)/32))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let y=cell/2;y<h;y+=cell)for(let x=cell/2;x<w;x+=cell){const X=x+t*14;
        const v=(Math.sin(X*.013+t*.7)+Math.sin(y*.017-t*.5)+Math.sin((X+y)*.009+t*.9)+Math.sin(Math.hypot(x-w/2,y-h/2)*.02-t))/4,n=.5+.5*v,r=cell*.5*n*n;
        if(r<.5)continue;circ(ctx,x,y,r,n>.72?pal[2]:pal[1])}}};
}
function fxBlinkDots(){
  let cell=16;
  return {init(st){cell=Math.max(12,Math.round(Math.min(st.w,st.h)/20))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,dim=dimOf(pal);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let j=0,y=cell/2;y<h;y+=cell,j++)for(let i=0,x=cell/2;x<w;x+=cell,i++){const q=hash(i*13.1+j*7.3),b=Math.pow(Math.max(0,Math.sin(t*(.6+q*1.6)+q*40)),12);
        circ(ctx,x,y,cell*(.1+.22*b),b>.7?pal[2]:mix(dim,pal[1],b))}}};
}
function fxBlinkSquares(){
  let cell=18,cols=0,rows=0,E=new Float32Array(0);
  return {init(st){cell=Math.max(14,Math.round(Math.min(st.w,st.h)/14));cols=Math.ceil(st.w/cell);rows=Math.ceil(st.h/cell);E=new Float32Array(cols*rows)},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let n=0;n<3;n++)if(Math.random()<.6)E[(Math.random()*E.length)|0]=1;
      for(let k=0;k<E.length;k++){E[k]*=.94;const e=E[k],s=cell*(.18+.26*e),x=(k%cols+.5)*cell,y=(((k/cols)|0)+.5)*cell;ctx.fillStyle=e>.6?pal[2]:mix(dim,pal[1],e*1.3);ctx.fillRect(x-s,y-s,s*2,s*2)}}};
}
function fxCursorWave(){
  let cell=14,waves=[],last=0;
  return {init(st){cell=Math.max(10,Math.round(Math.min(st.w,st.h)/22))},
    frame(st){const {ctx,w,h,pal,ptr}=st;if(ptr.in&&st.t-last>90&&Math.hypot(ptr.vx,ptr.vy)>2){last=st.t;waves.push({x:ptr.x,y:ptr.y,t:st.t})}
      if(!ptr.in&&st.t-last>900){last=st.t;waves.push({x:w*hash(st.t),y:h*hash(st.t+2),t:st.t})}
      waves=waves.filter(v=>st.t-v.t<2200);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);const dim=dimOf(pal);
      for(let y=cell/2;y<h;y+=cell)for(let x=cell/2;x<w;x+=cell){let e=0;for(const v of waves){const age=(st.t-v.t)/1000,d=Math.hypot(x-v.x,y-v.y),b=1-Math.abs(d-age*260)/(cell*2.2);if(b>0)e+=b*(1-age/2.2)}
        e=clamp01(e);circ(ctx,x,y-e*cell*.5,cell*(.1+.3*e),e>.5?pal[2]:mix(dim,pal[1],e*2))}}};
}
function fxDitherWave(){
  let cell=7;
  return {init(st){cell=Math.max(5,Math.round(Math.min(st.w,st.h)/48))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,s=cell*.4;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const layers=[[pal[1],0],[pal[2],2.1]];
      for(const [col,ph] of layers){ctx.fillStyle=col;ctx.beginPath();
        for(let j=0,y=cell/2;y<h;y+=cell,j++)for(let i=0,x=cell/2;x<w;x+=cell,i++){const crest=h*(.5+.18*Math.sin(x*.008+t*.8+ph)+.08*Math.sin(x*.021-t*1.3+ph));
          const v=clamp01(1-Math.abs(y-crest)/(h*(ph?.12:.3)));if(v>(BAYER[(j%4)*4+i%4]+.5)/16)ctx.rect(x-s,y-s,s*2,s*2)}ctx.fill()}}};
}
function fxDotShift(){
  let cell=14;
  return {init(st){cell=Math.max(10,Math.round(Math.min(st.w,st.h)/18))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let j=0,y=cell/2;y<h;y+=cell,j++){const dir=j%2?1:-1,off=((t*(18+hash(j)*30)*dir)%cell+cell)%cell;
        for(let x=-cell+off;x<w+cell;x+=cell){const v=.5+.5*Math.sin((x-off*dir)*.02+j*.6+t);circ(ctx,x,y,cell*.42*v,v>.85?pal[2]:pal[1])}}}};
}
function fxDottedWaves(){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,rows=16,gap=7;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let r=0;r<rows;r++){const k=r/(rows-1),y0=h*(.15+.75*k),amp=h*(.03+.06*k),sz=1+2.2*k;
        for(let x=0;x<w;x+=gap+k*4){const y=y0+Math.sin(x*.012+t*1.2+r*.5)*amp+Math.sin(x*.004-t*.6)*amp;circ(ctx,x,y,sz,r%5===4?pal[2]:mix(dimOf(pal),pal[1],.35+.65*k))}}}};
}
function fxGooey(){
  let cell=5,cols=0,rows=0;const B=[0,1,2,3,4,5].map(i=>({a:hash(i)*6,b:hash(i+9)*6,s:.4+hash(i+3)*.6}));
  return {init(st){cell=Math.max(4,Math.round(Math.min(st.w,st.h)/70));cols=Math.ceil(st.w/cell);rows=Math.ceil(st.h/cell)},
    frame(st){const {ctx,w,h,pal,ptr}=st,t=st.t/1000,m=Math.min(w,h);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const P=B.map(b=>({x:w*(.5+.36*Math.sin(t*b.s+b.a)),y:h*(.5+.34*Math.cos(t*b.s*.8+b.b)),r:m*.09}));if(ptr.in)P.push({x:ptr.x,y:ptr.y,r:m*.1});
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=(i+.5)*cell,y=(j+.5)*cell;let f=0;for(const b of P){const dx=x-b.x,dy=y-b.y;f+=b.r*b.r/(dx*dx+dy*dy+1)}
        if(f>1){ctx.fillStyle=f>1.8?pal[2]:pal[1];ctx.beginPath();ctx.arc(x,y,cell*.48,0,6.2832);ctx.fill()}}}};
}
function fxGridRise(){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,hz=h*.36,cols=22;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let z=0;z<26;z++){const zz=1+((z-(t*2)%1)),sy=hz+(h*.9)/zz;if(sy>h+10)continue;const k=clamp01(1-zz/26);
        for(let c=-cols;c<=cols;c++){const sx=w/2+c*(w*.11)/zz;if(sx<-5||sx>w+5)continue;circ(ctx,sx,sy,Math.max(.5,3.4/zz*2.2),c===0?pal[2]:mix(pal[0],pal[1],k))}}
      circ(ctx,w/2,hz-h*.08,Math.min(w,h)*.14,pal[1])}};
}
function fxVortex(){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,cx=w/2,cy=h/2,M=Math.hypot(w,h)/2;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let ring=1;ring<34;ring++){const r=ring*M/32,n=Math.max(6,Math.round(ring*6.3)),sp=1.6/ring+.05;
        for(let k=0;k<n;k++){const a=k/n*6.2832+t*sp*(ring%2?1:-1),v=.5+.5*Math.sin(a*3-ring*.45+t*2);circ(ctx,cx+Math.cos(a)*r,cy+Math.sin(a)*r,M/32*.42*v,v>.9?pal[2]:pal[1])}}}};
}
function fxHalftoneWave(){
  let cell=10;
  return {init(st){cell=Math.max(8,Math.round(Math.min(st.w,st.h)/30))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.fillStyle=pal[1];ctx.beginPath();
      for(let j=0,y=cell/2;y<h;y+=cell,j++)for(let x=cell/2+(j%2?cell/2:0);x<w;x+=cell){const g=(x/w*.6+y/h*.4),v=clamp01(.5+.5*Math.sin(g*9-t*2.2)*(.4+g*.8));
        const r=cell*.55*v;if(r<.4)continue;ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,6.2832)}ctx.fill()}};
}
function fxHex(){
  let R=14;
  return {init(st){R=Math.max(10,Math.round(Math.min(st.w,st.h)/16))},
    frame(st){const {ctx,w,h,pal,ptr}=st,t=st.t/1000,dx=R*1.732,dy=R*1.5,[px,py]=ghost(st);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let j=0,y=0;y<h+R;y+=dy,j++)for(let x=(j%2?dx/2:0);x<w+R;x+=dx){const d=Math.hypot(x-px,y-py),v=clamp01(.5+.5*Math.sin(d*.03-t*3))*clamp01(1.3-d/(Math.max(w,h)*.7)),r=R*(.3+.6*v);
        ctx.fillStyle=v>.85?pal[2]:mix(dimOf(pal),pal[1],v);ctx.beginPath();for(let k=0;k<6;k++){const a=k*1.0472+.5236;k?ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}ctx.fill()}}};
}
function fxMosaic(){
  let cell=24,cols=0,rows=0,S=[];
  return {init(st){cell=Math.max(18,Math.round(Math.min(st.w,st.h)/10));cols=Math.ceil(st.w/cell);rows=Math.ceil(st.h/cell);S=Array.from({length:cols*rows},(_,k)=>({c:k%3,p:k%3,t:-1e9}))},
    frame(st){const {ctx,w,h,pal}=st,C=[pal[1],pal[2],dimOf(pal)];ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      if(Math.random()<.5){const s=S[(Math.random()*S.length)|0];s.p=s.c;s.c=(s.c+1+((Math.random()*2)|0))%3;s.t=st.t}
      S.forEach((s,k)=>{const x=(k%cols)*cell,y=((k/cols)|0)*cell,e=easeInOut(clamp01((st.t-s.t)/500)),q=cell*.42;
        ctx.fillStyle=C[s.p];dotShape(ctx,'circle',x+cell/2,y+cell/2,q*(1-e));ctx.fillStyle=C[s.c];dotShape(ctx,(k%4)?'circle':'square',x+cell/2,y+cell/2,q*e)})}};
}
function fxPixelRain(){
  let cell=12,cols=0,D=[];
  return {init(st){cell=Math.max(8,Math.round(Math.min(st.w,st.h)/26));cols=Math.ceil(st.w/cell);D=Array.from({length:cols},(_,i)=>({y:-hash(i)*st.h,s:2+hash(i+4)*5}))},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      D.forEach((d,i)=>{d.y+=d.s*st.speed;if(d.y-cell*14>h){d.y=-hash(i+st.t)*h*.5;d.s=2+hash(i+st.t)*5}
        const x=i*cell+cell/2,hy=Math.floor(d.y/cell);for(let k=0;k<14;k++){const y=(hy-k)*cell+cell/2;if(y<0||y>h)continue;const e=1-k/14,s=cell*.36*(k?e:1.1);ctx.fillStyle=k?mix(dim,pal[1],e):pal[2];ctx.fillRect(x-s,y-s,s*2,s*2)}})}};
}
function fxTechWall(){
  let cell=8,cols=0,rows=0,B=new Uint8Array(0),off=0;
  return {init(st){cell=Math.max(6,Math.round(Math.min(st.w,st.h)/36));cols=Math.ceil(st.w/cell)+1;rows=Math.ceil(st.h/cell);B=new Uint8Array(cols*rows).map((_,k)=>hash(k)>.62?1:0)},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal),t=st.t/1000;off=Math.floor(st.t/80);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);const scan=(t*.35%1)*h;
      for(let j=0;j<rows;j++){const sp=1+(j%5),o=Math.floor(off*sp/3);for(let i=0;i<cols;i++){const on=B[j*cols+((i+o)%cols)],y=j*cell+cell/2,x=i*cell+cell/2,near=Math.max(0,1-Math.abs(y-scan)/(cell*3)),s=cell*.32;
        ctx.fillStyle=on?(near>.5?pal[2]:pal[1]):dim;if(on||near>.3)ctx.fillRect(x-s,y-s,s*2,s*2)}}}};
}
function fxThinking(){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,cx=w/2,cy=h/2,g=Math.min(w,h)*.09;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);const dim=dimOf(pal);
      for(let y=-6;y<=6;y++)for(let x=-9;x<=9;x++){const d=Math.hypot(x,y);circ(ctx,cx+x*g*.6,cy+y*g*.6,g*.06,dim)}
      for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const ph=(x+1)+(y+1)*3,v=.5+.5*Math.sin(t*4-ph*.7),s=g*(.18+.2*v);circ(ctx,cx+x*g*.9,cy+y*g*.9,s,v>.85?pal[2]:pal[1])}}};
}
function fxStars(){
  let S=[];
  return {init(st){S=Array.from({length:Math.round(st.w*st.h/900)},(_,i)=>({x:hash(i)*st.w,y:hash(i+.3)*st.h,z:hash(i+.7),p:hash(i+1.1)*6}))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const s of S){s.x-=(.15+s.z*.6)*st.speed;if(s.x<0)s.x+=w;const b=Math.pow(.5+.5*Math.sin(t*(1+s.z*2)+s.p),3);circ(ctx,s.x,s.y,.6+s.z*2.2*b,b>.85&&s.z>.6?pal[2]:mix(pal[0],pal[1],.25+.75*b))}}};
}
function fxTunnel(){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,cx=w/2+Math.sin(t*.7)*w*.06,cy=h/2+Math.cos(t*.5)*h*.06,n=28;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let ring=0;ring<22;ring++){const z=((ring-(t*1.6))%22+22)%22+.6,r=Math.max(w,h)*.9/z;
        for(let k=0;k<n;k++){const a=k/n*6.2832+z*.15;circ(ctx,cx+Math.cos(a)*r,cy+Math.sin(a)*r,Math.min(6,7/z*1.6),k%7===0?pal[2]:mix(pal[0],pal[1],clamp01(1.4-z/14)))}}}};
}
function fxContour(){
  let cell=6;
  return {init(st){cell=Math.max(5,Math.round(Math.min(st.w,st.h)/55))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let y=cell/2;y<h;y+=cell)for(let x=cell/2;x<w;x+=cell){const n=Math.sin(x*.011+t*.3)+Math.sin(y*.014-t*.25)+Math.sin((x-y)*.007+t*.4)+Math.sin(Math.hypot(x-w*.6,y-h*.4)*.015),
        f=Math.abs(((n*3)%1+1)%1-.5)*2;if(f<.72)continue;const v=(f-.72)/.28;circ(ctx,x,y,cell*.45*v,n>1.2?pal[2]:pal[1])}}};
}
