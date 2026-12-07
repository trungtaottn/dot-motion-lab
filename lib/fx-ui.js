/* Loaders */
function fxMatrix(pattern){
  const N=7,c=(N-1)/2,order=new Int16Array(N*N);
  {let x=0,y=0,dx=1,dy=0,l=0,r=N-1,tp=0,b=N-1;for(let k=0;k<N*N;k++){order[y*N+x]=k;
    if(dx===1&&x===r){dx=0;dy=1;tp++}else if(dy===1&&y===b){dx=-1;dy=0;r--}else if(dx===-1&&x===l){dx=0;dy=-1;b--}else if(dy===-1&&y===tp){dx=1;dy=0;l++}x+=dx;y+=dy}}
  const P={
    ripple:(x,y,t)=>.5+.5*Math.sin(Math.hypot(x-c,y-c)*1.5-t*5),
    rain:(x,y,t)=>{const hd=((t*1.3+hash(x*3.7))%1)*(N+4)-2,d=hd-y;return d>=0&&d<3?1-d/3:0},
    snake:(x,y,t)=>{let d=(t*14)%(N*N)-order[y*N+x];if(d<0)d+=N*N;return d<8?1-d/8:0},
    scan:(x,y,t)=>Math.max(0,1-Math.abs(y-(Math.sin(t*2.4)*.5+.5)*(N-1))*.8),
    diagonal:(x,y,t)=>.5+.5*Math.sin((x+y)*.8-t*6),
    spiral:(x,y,t)=>{const dx=x-c,dy=y-c,d=Math.hypot(dx,dy);return d>c+.5?0:.5+.5*Math.cos(Math.atan2(dy,dx)-t*4+d*.9)},
    heartbeat:(x,y,t)=>{const p=(t%1.1)/1.1,d=Math.hypot(x-c,y-c)/(N*.7);return Math.max(0,1-Math.abs(d-p)*4)*(1-p*.5)},
    equalizer:(x,y,t)=>(N-1-y)<(.5+.5*Math.sin(t*(3+hash(x)*4)+x*1.7))*N?1:0,
    checker:(x,y,t)=>((x+y)%2)===(Math.floor(t*2.5)%2)?1:.06,
    cross:(x,y,t)=>{const on=Math.floor(t*2)%2?Math.abs(x-c)===Math.abs(y-c):(x===c||y===c);return on?.65+.35*Math.sin(t*12):.06},
    radar:(x,y,t)=>{const dx=x-c,dy=y-c;if(Math.hypot(dx,dy)>c+.5)return 0;let a=(Math.atan2(dy,dx)-t*3)%6.2832;if(a<0)a+=6.2832;return a<1.4?1-a/1.4:.05},
    breathe:(x,y,t)=>clamp01((.5+.5*Math.sin(t*2.5))*(c+1)-Math.hypot(x-c,y-c)+.5)
  };
  const f=P[pattern]||P.ripple;
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,S=Math.min(w,h)*.68,cell=S/N,x0=(w-S)/2+cell/2,y0=(h-S)/2+cell/2,dim=dimOf(pal);
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=clamp01(f(x,y,t));circ(ctx,x0+x*cell,y0+y*cell,cell*.36*(.4+.6*v),v>.92?pal[2]:mix(dim,pal[1],v))}}};
}
function fxDotLoader(kind){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,cx=w/2,cy=h/2,m=Math.min(w,h),dim=dimOf(pal);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      if(kind==='typing'){const g=m*.16;for(let i=0;i<3;i++){const b=Math.max(0,Math.sin(t*6-i*.8));circ(ctx,cx+(i-1)*g,cy-b*g*.6,g*.24,b>.6?pal[2]:pal[1])}}
      else if(kind==='spinner'){const n=10,R=m*.24;for(let i=0;i<n;i++){const a=i/n*6.2832,k=((i/n-t*1.1)%1+1)%1;circ(ctx,cx+Math.cos(a)*R,cy+Math.sin(a)*R,m*.035*(.5+k),k>.85?pal[2]:mix(dim,pal[1],k))}}
      else if(kind==='orbit'){const R=m*.22;for(let s=0;s<2;s++)for(let k=10;k>=0;k--){const a=(t-k*.035)*(s?-3:3)+s*Math.PI;circ(ctx,cx+Math.cos(a)*R*(s?.6:1),cy+Math.sin(a)*R*(s?.6:1),m*.05*(1-k/12),k?mix(pal[1],pal[0],k/11):pal[2])}}
      else if(kind==='wave'){const n=9,g=m*.09;for(let i=0;i<n;i++){const v=Math.sin(t*5-i*.6);circ(ctx,cx+(i-(n-1)/2)*g,cy+v*g*.9,g*.28,v>.8?pal[2]:pal[1])}}
      else if(kind==='pulse'){circ(ctx,cx,cy,m*.06,pal[1]);for(let k=0;k<3;k++){const p=((t*.8+k/3)%1),R=m*.06+p*m*.3,n=Math.round(10+p*26);for(let i=0;i<n;i++){const a=i/n*6.2832;circ(ctx,cx+Math.cos(a)*R,cy+Math.sin(a)*R,m*.018*(1-p),mix(pal[0],pal[1],1-p))}}}
      else{const cols=18,rows=3,g=w*.8/cols,p=clamp01(((t*.35)%1.2)),x0=w*.1+g/2,y0=cy-g;
        for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const d=p-i/cols,on=d>0;circ(ctx,x0+i*g,y0+j*g,g*(on?.4*(d<.08?1+(.08-d)*6:1):.12),on?(d<.08?pal[2]:pal[1]):dim)}
        ctx.fillStyle=pal[1];ctx.font=cvFont(Math.round(m*.13),'display');ctx.textAlign='center';ctx.fillText(Math.round(p*100)+'%',cx,y0+g*4.4)}}};
}

/* Dot field: one engine, many looks — direction (src), profile (prof), shape, grid, size, colour, speed, trail */
function fxField(o){
  o=Object.assign({grid:7,src:'out',prof:'wave',shape:'circle',size:'both',color:'head',speed:1,trail:0},o);let cols=7,rows=7,cell=10,x0=0,y0=0;
  return {init(st){if(+o.grid){const S=Math.min(st.w,st.h)*.72;cols=rows=+o.grid;cell=S/cols;x0=(st.w-S)/2+cell/2;y0=(st.h-S)/2+cell/2}
      else{cell=Math.max(10,Math.round(Math.min(st.w,st.h)/22));cols=Math.floor(st.w/cell);rows=Math.floor(st.h/cell);x0=(st.w-(cols-1)*cell)/2;y0=(st.h-(rows-1)*cell)/2}},
    frame(st){const {ctx,w,h,pal}=st,p=((st.t/1000)*.5*o.speed)%1,dim=dimOf(pal),R=cell*.42,W=o.prof==='line'?.14:.2;
      ctx.globalAlpha=+o.trail?.22:1;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const u=fieldU(o.src,i,j,cols,rows),v=fieldV(o.prof,u,p,W);
        const base=o.color==='grad'?mix(pal[1],pal[2],u):pal[1];let c=o.size==='scale'?base:mix(dim,base,v);if(o.color==='head'&&v>.9)c=pal[2];
        const r=o.size==='fade'?R*.82:R*(.18+.82*v);if(o.size==='scale'&&v<.02)continue;ctx.fillStyle=c;dotShape(ctx,o.shape,x0+i*cell,y0+j*cell,r)}}};
}

/* Page transitions: cover with dots, swap page in the middle, uncover. Direction, shape and easing are options. */
function fxTransition(o){
  if(typeof o==='string')o={src:o};o=Object.assign({src:'diag',shape:'circle',ease:'out',dur:850},o);
  let cell=20,start=-1e9,swapped=true,lastAuto=-3800+String(o.src).length*300,c={x:.5,y:.5};
  function go(st,x,y){if(st.t-start<o.dur*2.3)return;start=st.t;swapped=false;c={x:x/st.w,y:y/st.h}}
  return {overlay:true,init(st){cell=Math.max(14,Math.round(Math.min(st.w,st.h)/13))},
    click(st){go(st,st.ptr.x,st.ptr.y)},
    frame(st){const {ctx,w,h,pal}=st;if(st.t-start>o.dur*4.4&&st.t-lastAuto>3800){lastAuto=st.t;go(st,w/2,h/2)}
      ctx.clearRect(0,0,w,h);const k=(st.t-start)/o.dur;if(k>=2.3)return;if(k>=1&&!swapped){swapped=true;if(st.onSwap)st.onSwap()}
      const E=EASE[o.ease]||easeOut,full=cell*(o.shape==='diamond'?.86:o.shape==='plus'?1.05:.74),fr=Math.floor(st.t/40),cols=Math.ceil(w/cell)+1,rows=Math.ceil(h/cell)+1;ctx.fillStyle=pal[1];
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const d=fieldU(o.src,i,j,cols,rows,c)*.6;
        const s=k<1?E(clamp01((k-d)/.4)):1-E(clamp01((k-1.1-d)/.4));if(s<=0)continue;
        const ox=o.src==='glitch'&&s<1?(hash(Math.floor(j/2)+fr)-.5)*cell*3:0;dotShape(ctx,o.shape,i*cell+cell/2+ox,j*cell+cell/2,full*Math.max(0,s))}}};
}

/* Interface & data */
function fxGlobe(){
  let P=[],pings=[];
  return {init(st){const N=Math.round(Math.min(st.w,st.h)*4.2);P=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;const lat=Math.asin(y),lon=a%6.2832;
      const land=Math.sin(lon*2+1)*Math.cos(lat*3)+Math.sin(lon*5+lat*2)*.5+Math.cos(lat*1.3)*.3>.45;P.push([Math.cos(a)*r,y,Math.sin(a)*r,land])}pings=P.filter(p=>p[3]).filter((_,i)=>i%37===0)},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,R=Math.min(w,h)*.4,cx=w/2,cy=h/2,ay=t*.35,tl=.35,ca=Math.cos(ay),sa=Math.sin(ay),ct=Math.cos(tl),stl=Math.sin(tl),dim=dimOf(pal);
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);circ(ctx,cx,cy,R*1.02,mix(pal[0],pal[1],.06));
      const pr=p=>{const x=p[0]*ca-p[2]*sa,z=p[0]*sa+p[2]*ca,y=p[1]*ct-z*stl,z2=p[1]*stl+z*ct;return [cx+x*R,cy-y*R,z2]};
      for(const p of P){const [x,y,z]=pr(p);if(z<0){if(p[3])circ(ctx,x,y,.7,dim);continue}circ(ctx,x,y,p[3]?1.3+z*1.6:.7,p[3]?mix(dim,pal[1],.5+.5*z):dim)}
      pings.forEach((p,i)=>{const [x,y,z]=pr(p);if(z<.1)return;const k=((t*.6+i*.37)%1);circ(ctx,x,y,2.6,pal[2]);ctx.strokeStyle=pal[2];ctx.globalAlpha=1-k;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,3+k*16,0,6.2832);ctx.stroke();ctx.globalAlpha=1})}};
}
function fxDotChart(data){
  /* data: [[nhãn, số], …] — luôn truyền số thật của trang */
  data=data||[['Mẫu A',80],['Mẫu B',29],['Mẫu C',8]];let start=null;
  return {init(st){start=null;st.cv.setAttribute('role','img');st.cv.setAttribute('aria-label',data.map(d=>d[0]+': '+d[1]).join(', '))},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal);if(start===null)start=st.t;const p=easeOut(clamp01((st.t-start)/900));
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.font=cvFont(parseFloat(cssVar('--fs-sm','14'))||14,'body');ctx.textBaseline='middle';
      const num=v=>v.toLocaleString('vi-VN'),wide=f=>Math.max(...data.map(d=>ctx.measureText(f(d)).width))+16,
        lw=Math.min(w*.4,wide(d=>d[0])),vw=wide(d=>num(d[1])),max=Math.max(1,...data.map(d=>d[1])),row=h/data.length,cell=Math.max(7,Math.min(16,row*.5)),cols=Math.max(1,Math.floor((w-lw-vw)/cell));
      data.forEach((d,i)=>{const y=row*(i+.5),lit=Math.round((d[1]>0?Math.max(1,d[1]/max*cols):0)*p);
        ctx.fillStyle=mix(pal[0],pal[1],.72);ctx.textAlign='left';ctx.fillText(d[0],0,y,lw-8);
        for(let k=0;k<cols;k++)circ(ctx,lw+cell*(k+.5),y,cell*.34,k<lit?(k===lit-1?pal[2]:pal[1]):dim);
        ctx.fillStyle=pal[1];ctx.textAlign='right';ctx.fillText(num(d[1]),w,y)});
      if(p>=1)st.idle=true}};
}
function fxHeatmap(values,unit){
  /* values: số lượt mỗi ngày, xếp theo tuần (7 số một cột), bỏ trống thì vẽ mẫu; unit: đơn vị hiện khi rê chuột */
  unit=unit||'lượt (mẫu)';let start=null;
  return {init(){start=null},
    frame(st){const {ctx,w,h,pal,ptr}=st,dim=dimOf(pal),rows=7,g=Math.min((h*.8)/rows,w/30),fit=Math.floor((w*.92)/g),all=values?Math.ceil(values.length/rows):fit,cols=Math.min(fit,all),skip=(all-cols)*rows,
        max=values?Math.max(1,...values):1,x0=(w-cols*g)/2+g/2,y0=(h-rows*g)/2+g/2;if(start===null)start=st.t;const el=(st.t-start)/1000;
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);let hv=null;
      for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){let v,lv;
        if(values){v=values[skip+i*rows+j];if(v===undefined)continue;lv=v>0?Math.ceil(v/max*4):0}
        else{lv=Math.floor(clamp01(hash(i*7.7+j*1.3)*(j>4?.48:1.2)+Math.sin(i*.4)*.2)*4.99);v=lv*3}
        const a=clamp01(el*1.4-i/cols),x=x0+i*g,y=y0+j*g,isH=ptr.in&&Math.abs(ptr.x-x)<g/2&&Math.abs(ptr.y-y)<g/2;if(isH)hv=[x,y,v];
        circ(ctx,x,y,g*(.14+.07*lv)*(isH?1.35:1)*(.3+.7*a),lv===0?dim:lv===4?pal[2]:mix(dim,pal[1],lv/3))}
      if(hv){const tip=hv[2]+' '+unit;ctx.font=cvFont(14,'body');ctx.textBaseline='alphabetic';const tw=ctx.measureText(tip).width+16,tx=Math.min(w-tw-4,Math.max(4,hv[0]-tw/2));ctx.fillStyle=pal[1];ctx.fillRect(tx,hv[1]-36,tw,24);ctx.fillStyle=pal[0];ctx.textAlign='left';ctx.fillText(tip,tx+8,hv[1]-19)}
      if(el>1.8&&!ptr.in)st.idle=true}};
}
function fxWaveform(){
  let pos=0,A=[];
  return {init(st){const n=Math.floor(st.w/7);A=Array.from({length:n},(_,i)=>clamp01(.15+.6*Math.abs(Math.sin(i*.21)*Math.sin(i*.053+1))+hash(i)*.3))},
    click(st){pos=clamp01(st.ptr.x/st.w)},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal),cy=h/2,g=7;pos=(pos+.0012*st.speed)%1;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      A.forEach((a,i)=>{const x=i*g+g/2,on=x/w<pos,n=Math.max(1,Math.round(a*h*.38/g));for(let k=-n;k<=n;k++)circ(ctx,x,cy+k*g*.8,on?2.2:1.7,on?(Math.abs(x/w-pos)<.012?pal[2]:pal[1]):dim)});
      const s=Math.floor(pos*214);ctx.fillStyle=pal[1];ctx.font=cvFont(14,'body');ctx.textAlign='left';ctx.fillText(Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' / 3:34',12,h-12)}};
}
function fxDial(){
  let v=0,tg=.7,last=0;
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal),cx=w/2,cy=h*.55,R=Math.min(w,h)*.36,n=48;if(st.t-last>2600){last=st.t;tg=.15+hash(st.t)*.85}v+=(tg-v)*.05;
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let i=0;i<=n;i++){const a=Math.PI*.75+i/n*Math.PI*1.5,on=i/n<=v;circ(ctx,cx+Math.cos(a)*R,cy+Math.sin(a)*R,i%6===0?4:2.6,on?pal[1]:dim);
        if(i%12===0){ctx.fillStyle=mix(pal[0],pal[1],.6);ctx.font=cvFont(14,'body');ctx.textAlign='center';ctx.fillText(Math.round(i/n*100),cx+Math.cos(a)*(R-20),cy+Math.sin(a)*(R-20)+4)}}
      const a=Math.PI*.75+v*Math.PI*1.5;for(let k=0;k<7;k++)circ(ctx,cx+Math.cos(a)*R*k/9,cy+Math.sin(a)*R*k/9,2.4-k*.2,pal[2]);
      ctx.fillStyle=pal[1];ctx.font=cvFont(Math.round(R*.42),'display');ctx.textAlign='center';ctx.fillText(Math.round(v*100),cx,cy+R*.62);
      ctx.font=cvFont(14,'body');ctx.fillStyle=mix(pal[0],pal[1],.7);ctx.fillText('OEE %',cx,cy+R*.86)}};
}
function fxSparkline(){
  let D=[],last=0;
  return {init(st){D=Array.from({length:40},(_,i)=>.5+.3*Math.sin(i*.4)+hash(i)*.15)},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal);if(st.t-last>450){last=st.t;const p=D[D.length-1];D.push(clamp01(p+(hash(st.t)-.5)*.25));D.shift()}
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);const n=D.length,g=w/(n-1),k=clamp01((st.t-last)/450);
      for(let y=h*.15;y<h;y+=h*.2)for(let x=4;x<w;x+=10)circ(ctx,x,y,.8,dim);
      D.forEach((v,i)=>{const x=(i-k)*g,y=h*(.9-v*.75);for(let q=0;q<4&&i<n-1;q++){const nv=D[i+1],xx=x+g*q/4,yy=y+(h*(.9-nv*.75)-y)*q/4;circ(ctx,xx,yy,1.4,pal[1])}if(i===n-1)circ(ctx,x,y,4,pal[2])})}};
}
function fxRadar(){
  let B=[];
  return {init(st){B=Array.from({length:7},(_,i)=>({a:hash(i)*6.2832,r:.25+hash(i+3)*.7,l:0}))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,cx=w/2,cy=h/2,R=Math.min(w,h)*.42,sw=(t*1.4)%6.2832,dim=dimOf(pal);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let ring=1;ring<=6;ring++){const r=R*ring/6,n=ring*14;for(let k=0;k<n;k++){const a=k/n*6.2832;let d=(sw-a)%6.2832;if(d<0)d+=6.2832;const e=d<1.1?1-d/1.1:0;circ(ctx,cx+Math.cos(a)*r,cy+Math.sin(a)*r,1.2+e*1.8,e>.05?mix(dim,pal[1],e):dim)}}
      for(const b of B){let d=(sw-b.a)%6.2832;if(d<0)d+=6.2832;if(d<.06)b.l=1;b.l*=.985;if(b.l>.02){const x=cx+Math.cos(b.a)*R*b.r,y=cy+Math.sin(b.a)*R*b.r;circ(ctx,x,y,3+b.l*3,mix(pal[0],pal[2],b.l))}}}};
}
function fxDotBorder(label){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,dim=dimOf(pal),m=14,g=9,W=w-m*2,H=h-m*2,L=2*(W+H),n=Math.floor(L/g),head=(t*.18%1)*n;if(label===''){ctx.clearRect(0,0,w,h)}else{ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h)}
      for(let i=0;i<n;i++){let s=i*g,x,y;if(s<W){x=m+s;y=m}else if(s<W+H){x=m+W;y=m+s-W}else if(s<2*W+H){x=m+W-(s-W-H);y=m+H}else{x=m;y=m+H-(s-2*W-H)}
        let d=head-i;if(d<0)d+=n;const e=d<n*.18?1-d/(n*.18):0;circ(ctx,x,y,1.6+e*2,e>.85?pal[2]:mix(dim,pal[1],e))}
      if(label){ctx.fillStyle=pal[1];ctx.textAlign='center';ctx.font=cvFont(Math.round(Math.min(w,h)*.12),'display');ctx.fillText(label,w/2,h/2);ctx.font=cvFont(14,'body');ctx.fillStyle=mix(pal[0],pal[1],.7);ctx.fillText('Viền chấm chạy quanh thẻ',w/2,h/2+24)}}};
}
function fxPreloader(){
  let cell=14;
  return {init(st){cell=Math.max(12,Math.round(Math.min(st.w,st.h)/14))},
    frame(st){const {ctx,w,h,pal}=st,T=4200,p=(st.t%T)/T,load=clamp01(p/.62),k=clamp01((p-.66)/.3),dim=dimOf(pal);
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.fillStyle=pal[1];ctx.font=cvFont(Math.round(Math.min(w,h)*.14),'display');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('Xin chào',w/2,h/2);
      ctx.fillStyle=pal[0];for(let j=0,y=cell/2;y<h+cell;y+=cell,j++)for(let i=0,x=cell/2;x<w+cell;x+=cell,i++){const d=(1-y/h)*.5+hash(i+j*31)*.5,s=1-easeIn(clamp01((k*1.5-d)/.5));if(s>0)circ(ctx,x,y,cell*.74*s)}
      if(k<.05){const e=easeOut(load);ctx.fillStyle=pal[1];ctx.font=cvFont(Math.round(Math.min(w,h)*.24),'display');ctx.fillText(Math.round(e*100),w/2,h*.44);
        const n=24,g=w*.6/n;for(let i=0;i<n;i++)circ(ctx,w*.2+g*(i+.5),h*.7,g*.3,i/n<e?pal[1]:dim)}}};
}

/* 3D & tactile */
function rot3(p,ax,ay){const cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),x=p[0]*cy-p[2]*sy,z=p[0]*sy+p[2]*cy,y=p[1]*cx-z*sx;return [x,y,p[1]*sx+z*cx]}
function draw3(st,P,ax,ay,scale){const {ctx,w,h,pal}=st,R=Math.min(w,h)*scale,dim=dimOf(pal),Q=P.map(p=>rot3(p,ax,ay)).sort((a,b)=>a[2]-b[2]);
  for(const [x,y,z] of Q){const k=clamp01((z+1)/2);circ(ctx,w/2+x*R,h/2-y*R,.8+k*2.6,k>.86?pal[2]:mix(dim,pal[1],k))}}
function fxTorus(){
  let P=[];
  return {init(){P=[];for(let i=0;i<56;i++)for(let j=0;j<20;j++){const u=i/56*6.2832,v=j/20*6.2832,r=.32;P.push([(.68+r*Math.cos(v))*Math.cos(u),r*Math.sin(v),(.68+r*Math.cos(v))*Math.sin(u)])}},
    frame(st){const {ctx,w,h,pal,ptr}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);draw3(st,P,ptr.in?(ptr.y/h-.5)*2:.6+Math.sin(t*.5)*.4,ptr.in?(ptr.x/w-.5)*4:t*.6,.42)}};
}
function fxHelix(){
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);const P=[];
      for(let i=0;i<34;i++){const y=-1+i/33*2,a=i*.42+t*1.2;const A=[Math.cos(a)*.42,y*.9,Math.sin(a)*.42],B=[-A[0],A[1],-A[2]];P.push(A,B);if(i%2===0)for(let k=1;k<5;k++){const q=k/5;P.push([A[0]+(B[0]-A[0])*q,A[1],A[2]+(B[2]-A[2])*q])}}
      draw3(st,P,.25,0,.46)}};
}
function fxCloudMorph(){
  const N=900;let S=[],idx=0,start=0;
  return {init(st){const sph=[],cube=[],tor=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;sph.push([Math.cos(a)*r*.9,y*.9,Math.sin(a)*r*.9]);
      const f=i%6,u=hash(i)*2-1,v=hash(i+.5)*2-1,c=.62,q=[[c,u*c,v*c],[-c,u*c,v*c],[u*c,c,v*c],[u*c,-c,v*c],[u*c,v*c,c],[u*c,v*c,-c]][f];cube.push(q);
      const U=hash(i*1.7)*6.2832,V=hash(i*2.3)*6.2832;tor.push([(.62+.28*Math.cos(V))*Math.cos(U),.28*Math.sin(V),(.62+.28*Math.cos(V))*Math.sin(U)])}S=[sph,cube,tor];start=st.t},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,el=(st.t-start)/1000;if(el>3.4){idx=(idx+1)%3;start=st.t}const e=easeInOut(clamp01((el-2.2)/1.1)),A=S[idx],B=S[(idx+1)%3];
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);draw3(st,A.map((p,i)=>[p[0]+(B[i][0]-p[0])*e,p[1]+(B[i][1]-p[1])*e,p[2]+(B[i][2]-p[2])*e]),.45,t*.5,.42)}};
}
function fxPinScreen(){
  let cell=16;
  return {init(st){cell=Math.max(12,Math.round(Math.min(st.w,st.h)/18))},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000,[px,py]=ghost(st,.3,.25),dim=dimOf(pal),R=Math.min(w,h)*.25;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let y=cell;y<h+cell;y+=cell*.7)for(let x=cell/2;x<w;x+=cell){const d=Math.hypot(x-px,(y-py)*1.2),z=Math.exp(-(d*d)/(R*R))*cell*2.2+(.5+.5*Math.sin(x*.03+y*.02+t*1.5))*cell*.25;
        if(isLight(pal[0]))circ(ctx,x+2,y+2,cell*.3,mix(pal[0],pal[1],.1));ctx.fillStyle=mix(dim,pal[1],clamp01(z/(cell*1.6)));ctx.fillRect(x-1,y-z,2,z);circ(ctx,x,y-z,cell*.3,z>cell*1.6?pal[2]:mix(dim,pal[1],clamp01(z/(cell*1.6))+.2))}}};
}

/* Cursors */
function fxDotCursor(){
  let rx=0,ry=0,down=-1e9;
  return {init(st){rx=st.w/2;ry=st.h/2},click(st){down=st.t},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st),dim=dimOf(pal),t=st.t/1000;rx+=(px-rx)*.14;ry+=(py-ry)*.14;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let y=12;y<h;y+=24)for(let x=12;x<w;x+=24)circ(ctx,x,y,1.3,dim);const c=clamp01((st.t-down)/400),R=18+(1-easeOut(c))*14;
      for(let i=0;i<14;i++){const a=i/14*6.2832+t;circ(ctx,rx+Math.cos(a)*R,ry+Math.sin(a)*R,2,pal[1])}circ(ctx,px,py,4,pal[2])}};
}
function fxDitherCursor(){
  let cell=6,cols=0,rows=0,E=new Float32Array(0);
  return {init(st){cell=Math.max(4,Math.round(Math.min(st.w,st.h)/60));cols=Math.ceil(st.w/cell);rows=Math.ceil(st.h/cell);E=new Float32Array(cols*rows)},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st,.4,.35),ci=px/cell,cj=py/cell,R=9,s=cell*.42;
      for(let j=Math.max(0,Math.floor(cj-R));j<Math.min(rows,cj+R);j++)for(let i=Math.max(0,Math.floor(ci-R));i<Math.min(cols,ci+R);i++){const d=Math.hypot(i-ci,j-cj)/R;if(d<1)E[j*cols+i]=Math.max(E[j*cols+i],1-d)}
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.fillStyle=pal[1];ctx.beginPath();
      for(let k=0;k<E.length;k++){E[k]*=.97;const i=k%cols,j=(k/cols)|0;if(E[k]>(BAYER[(j%4)*4+i%4]+.5)/16)ctx.rect(i*cell+cell/2-s,j*cell+cell/2-s,s*2,s*2)}ctx.fill()}};
}
function fxMagnet(){
  let cell=18;
  return {init(st){cell=Math.max(14,Math.round(Math.min(st.w,st.h)/18))},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st),R=Math.min(w,h)*.4,dim=dimOf(pal);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.lineCap='round';
      for(let y=cell/2;y<h;y+=cell)for(let x=cell/2;x<w;x+=cell){const dx=px-x,dy=py-y,d=Math.hypot(dx,dy)||1,e=d<R?(1-d/R)**2:0,ox=dx*e*.45,oy=dy*e*.45;
        if(e>.02){ctx.strokeStyle=mix(dim,pal[1],e*1.5);ctx.lineWidth=cell*(.12+.2*e);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+ox,y+oy);ctx.stroke()}circ(ctx,x+ox,y+oy,cell*(.1+.2*e),e>.5?pal[2]:mix(dim,pal[1],e*2))}}};
}
function fxStardust(){
  let P=[];
  return {init(){P=[]},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st,.38,.3);for(let i=0;i<3;i++)P.push({x:px,y:py,vx:(Math.random()-.5)*1.6,vy:(Math.random()-.5)*1.6-.3,l:1,r:1+Math.random()*2.5,c:Math.random()<.3});
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.01;p.l-=.012;const tw=.6+.4*Math.sin(st.t*.02+p.r*9);circ(ctx,p.x,p.y,p.r*p.l*tw,p.c?pal[2]:pal[1])}P=P.filter(p=>p.l>0)}};
}
function fxCelebrate(){
  let P=[],lx=0,ly=0;
  return {init(st){lx=st.w/2;ly=st.h/2;P=[]},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st,.42,.32),sp=Math.hypot(px-lx,py-ly),C=[pal[1],pal[2],mix(pal[1],pal[0],.4)];
      for(let i=0;i<Math.min(8,sp/4);i++)P.push({x:px,y:py,vx:(px-lx)*.2+(Math.random()-.5)*5,vy:(py-ly)*.2-Math.random()*4,l:1,r:2+Math.random()*4,c:i%3,s:Math.random()<.4});lx=px;ly=py;
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);for(const p of P){p.vy+=.22;p.vx*=.98;p.x+=p.vx;p.y+=p.vy;p.l-=.014;ctx.fillStyle=C[p.c];dotShape(ctx,p.s?'square':'circle',p.x,p.y,Math.max(0,p.r*p.l))}P=P.filter(p=>p.l>0&&p.y<h+20)}};
}
function fxSnakeTrail(){
  let S=[];
  return {init(st){S=Array.from({length:26},()=>({x:st.w/2,y:st.h/2}))},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st,.4,.32);S[0].x+=(px-S[0].x)*.35;S[0].y+=(py-S[0].y)*.35;for(let i=1;i<S.length;i++){S[i].x+=(S[i-1].x-S[i].x)*.42;S[i].y+=(S[i-1].y-S[i].y)*.42}
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);for(let i=S.length-1;i>=0;i--)circ(ctx,S[i].x,S[i].y,12*(1-i/S.length)+1.5,i%4===0?pal[2]:pal[1])}};
}
function fxSpotlight(){
  let cell=16,sx=0,sy=0;
  return {init(st){cell=Math.max(12,Math.round(Math.min(st.w,st.h)/22));sx=st.w/2;sy=st.h/2},
    frame(st){const {ctx,w,h,pal,ptr}=st,t=st.t/1000;let tx=ptr.x,ty=ptr.y;if(!ptr.in){tx=w*(.5+.35*Math.cos(t*.7));ty=h*(.5+.3*Math.sin(t*1.1))}
      sx+=(tx-sx)*.12;sy+=(ty-sy)*.12;const R=Math.min(w,h)*.38,dim=dimOf(pal);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let y=cell/2;y<h;y+=cell)for(let x=cell/2;x<w;x+=cell){let e=Math.max(0,1-Math.hypot(x-sx,y-sy)/R);e*=e;circ(ctx,x,y,cell*(.09+.33*e),e>.55?pal[2]:mix(dim,pal[1],e*2))}}};
}
function fxTrail(){
  let cell=14,cols=0,rows=0,E=new Float32Array(0),lx=null,ly=null;
  return {init(st){cell=Math.max(10,Math.round(Math.min(st.w,st.h)/24));cols=Math.ceil(st.w/cell);rows=Math.ceil(st.h/cell);E=new Float32Array(cols*rows);lx=null},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st,.4,.35);if(lx===null){lx=px;ly=py}const n=Math.ceil(Math.hypot(px-lx,py-ly)/(cell*.5))+1;
      for(let s=0;s<=n;s++){const ci=Math.floor((lx+(px-lx)*s/n)/cell),cj=Math.floor((ly+(py-ly)*s/n)/cell);
        for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const i=ci+di,j=cj+dj;if(i<0||j<0||i>=cols||j>=rows)continue;const v=di||dj?.5:1,k=j*cols+i;if(E[k]<v)E[k]=v}}
      lx=px;ly=py;const dim=dimOf(pal);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let k=0;k<E.length;k++){E[k]*=.955;const e=E[k];circ(ctx,(k%cols+.5)*cell,(((k/cols)|0)+.5)*cell,cell*(.1+.36*e),e>.04?(e>.6?pal[2]:pal[1]):dim)}}};
}
function fxSpring(){
  let D=[],cell=20,waves=[],lastAuto=0;
  return {init(st){cell=Math.max(14,Math.round(Math.min(st.w,st.h)/20));D=[];for(let y=cell/2;y<st.h;y+=cell)for(let x=cell/2;x<st.w;x+=cell)D.push({hx:x,hy:y,x,y,vx:0,vy:0})},
    click(st){waves.push({x:st.ptr.x,y:st.ptr.y,t:st.t})},
    frame(st){const {ctx,w,h,pal,ptr}=st,R=Math.min(w,h)*.3,[px,py]=ghost(st,.34,.3);
      if(!ptr.in&&st.t-lastAuto>3200){lastAuto=st.t;waves.push({x:w*(.25+.5*hash(st.t)),y:h*(.3+.4*hash(st.t+1)),t:st.t})}
      waves=waves.filter(v=>st.t-v.t<1500);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const d of D){let fx=0,fy=0,e=0;const dx=d.hx-px,dy=d.hy-py,dist=Math.hypot(dx,dy)||1;if(dist<R){const k=(1-dist/R)**2;fx+=dx/dist*k*R*.35;fy+=dy/dist*k*R*.35;e=k}
        for(const v of waves){const age=st.t-v.t,rad=age*.55,dd=Math.hypot(d.hx-v.x,d.hy-v.y)||1,band=1-Math.abs(dd-rad)/(cell*2.5);if(band>0){const a=band*(1-age/1500);fx+=(d.hx-v.x)/dd*a*cell*1.6;fy+=(d.hy-v.y)/dd*a*cell*1.6;e=Math.max(e,a)}}
        d.vx=(d.vx+(d.hx+fx-d.x)*.09)*.8;d.vy=(d.vy+(d.hy+fy-d.y)*.09)*.8;d.x+=d.vx;d.y+=d.vy;circ(ctx,d.x,d.y,cell*(.12+.3*e),e>.35?pal[2]:pal[1])}}};
}
function fxImageRepel(){
  let D=[],cell=9;
  return {init(st){const {w,h}=st,m=Math.min(w,h);cell=Math.max(6,Math.round(m/40));D=[];
      for(let j=0,y=cell/2;y<h;y+=cell,j++)for(let x=cell/2+(j%2?cell/2:0);x<w;x+=cell){const d=Math.hypot(x-w/2,y-h*.48)/(m*.4);let v=clamp01(1.15-d);if(d<1&&y>h*.5&&Math.sin(y*.09)>.55)v*=.15;if(v>.04)D.push({hx:x,hy:y,x,y,vx:0,vy:0,v})}},
    frame(st){const {ctx,w,h,pal}=st,R=Math.min(w,h)*.22,[px,py]=ghost(st,.3,.25);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const d of D){const dx=d.hx-px,dy=d.hy-py,dist=Math.hypot(dx,dy)||1;let fx=0,fy=0,e=0;if(dist<R){e=(1-dist/R)**2;fx=dx/dist*e*R*.5;fy=dy/dist*e*R*.5}
        d.vx=(d.vx+(d.hx+fx-d.x)*.08)*.82;d.vy=(d.vy+(d.hy+fy-d.y)*.08)*.82;d.x+=d.vx;d.y+=d.vy;circ(ctx,d.x,d.y,cell*.52*Math.sqrt(d.v)*(1+e*.4),e>.25?pal[2]:pal[1])}}};
}
function fxHalftoneButton(){
  let cell=8,k=0,ex=0,ey=0,was=false;
  return {overlay:true,init(st){cell=Math.max(6,Math.round(st.h/7))},
    frame(st){const {ctx,w,h,pal,ptr}=st;if(ptr.in&&!was){ex=ptr.x;ey=ptr.y}was=ptr.in;k+=((ptr.in?1:0)-k)*.12;ctx.clearRect(0,0,w,h);if(k<.005)return;
      const maxD=Math.hypot(w,h);ctx.fillStyle=pal[1];ctx.beginPath();
      for(let y=cell/2;y<h+cell;y+=cell)for(let x=cell/2;x<w+cell;x+=cell){const s=clamp01(k*1.8-Math.hypot(x-ex,y-ey)/maxD*1.2);if(s<=0)continue;const r=cell*.72*easeOut(s);ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,6.2832)}ctx.fill()}};
}

/* Scroll */
function scrollP(st){if(st.still)return 1;const r=st.cv.getBoundingClientRect(),vh=innerHeight;return clamp01((vh-r.top)/(vh+r.height))}
function fxScrollReveal(){
  let cell=16;
  return {init(st){cell=Math.max(12,Math.round(Math.min(st.w,st.h)/15))},
    frame(st){const {ctx,w,h,pal}=st,p=clamp01(scrollP(st)*1.3-.15);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.fillStyle=pal[1];
      for(let j=0,y=cell/2;y<h+cell;y+=cell,j++)for(let i=0,x=cell/2;x<w+cell;x+=cell,i++){const d=(1-y/h)*.6+hash(i*3.1+j*7.7)*.4,s=easeOut(clamp01((p*1.6-d)/.6));if(s>0)circ(ctx,x,y,cell*.74*s)}
      ctx.fillStyle=pal[2];ctx.font=cvFont(Math.round(Math.min(w,h)*.22),'display');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(Math.round(p*100)+'%',w/2,h/2)}};
}
function fxScrollDivider(){
  let cell=12;
  return {init(st){cell=Math.max(9,Math.round(st.h/14))},
    frame(st){const {ctx,w,h,pal}=st,p=st.still?.5:scrollP(st),t=st.t/1000,mid=p*1.4-.2,body=mix(pal[0],pal[1],.5);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let j=0,y=cell/2;y<h;y+=cell,j++)for(let x=cell/2+(j%2?cell/2:0);x<w;x+=cell){const v=clamp01((mid-x/w)*2.6+.5)*(.88+.12*Math.sin(t*2+j*.7));if(v>.04)circ(ctx,x,y,cell*.46*v,Math.abs(x/w-mid)<cell/w?pal[2]:body)}}};
}
function fxScrollCounter(items){
  /* items: [[số, nhãn], …] — đếm một lần khi vào màn rồi giữ đúng số */
  items=items||[[120,'mẫu A'],[48,'mẫu B'],[7,'mẫu C']];let start=null;
  return {init(st){start=null;st.cv.setAttribute('role','img');st.cv.setAttribute('aria-label',items.map(d=>d[0]+' '+d[1]).join(', '))},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal);if(start===null)start=st.t;const p=easeOut(clamp01((st.t-start)/1200)),n=items.length,stack=w<n*170,cw=stack?w:w/n,ch=stack?h/n:h,fs=Math.round(Math.min(cw/5,ch*.34));
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.textAlign='center';ctx.textBaseline='alphabetic';
      items.forEach((it,i)=>{const x=stack?w/2:cw*(i+.5),top=stack?ch*i:0,dec=(String(it[0]).split('.')[1]||'').length;
        ctx.fillStyle=pal[1];ctx.font=cvFont(fs,'display');ctx.fillText((it[0]*p).toLocaleString('vi-VN',{minimumFractionDigits:dec,maximumFractionDigits:dec}),x,top+ch*.52);
        ctx.font=cvFont(14,'body');ctx.fillStyle=mix(pal[0],pal[1],.72);ctx.fillText(it[1],x,top+ch*.52+24,cw-12);
        if(ch>=130)for(let k=0;k<10;k++)circ(ctx,x-36+k*8,top+ch*.52+44,2.4,k/10<p?pal[2]:dim)});
      if(p>=1)st.idle=true}};
}

/* Kể chuyện bằng chấm: cùng một đàn chấm xếp lại theo từng đoạn.
   forms: 'scatter:25' | 'grid:15' | 'bars:80,29,8' | 'text:3'.
   Đặt canvas trong khối [data-story] có các đoạn [data-form]: đoạn đang ở giữa màn quyết định hình.
   Không có khối đó thì tự đổi hình mỗi 2,6 giây. mode 'halftone': chấm lớn dần về giữa. */
function fxStory(forms,mode){
  forms=forms||['scatter:25','grid:15','text:3'];
  let F=[],P=[],steps=[],cur=-1,start=0,wake=null;
  function layout(st,form){const [kind,arg]=form.split(':'),{w,h}=st,out=[];
    if(kind==='text'){const m=textMask(w,h,arg,.8),g=Math.max(7,Math.min(w,h)/34);for(let y=g/2;y<h;y+=g)for(let x=g/2;x<w;x+=g)if(m.at(x,y)>128)out.push([x,y,g*.42])}
    else if(kind==='bars'){const v=arg.split(',').map(Number),max=Math.max(...v),rows=14,g=h*.84/rows,cw=w/v.length,r=Math.min(g*.36,cw*.16);
      v.forEach((n,i)=>{const lit=Math.max(1,Math.round(n/max*rows));for(let j=0;j<lit;j++)for(let q=-1;q<=1;q+=2)out.push([cw*(i+.5)+q*r*1.25,h*.92-j*g,r])})}
    else{const n=+arg||1,cols=Math.ceil(Math.sqrt(n*w/h)),rows=Math.ceil(n/cols),g=Math.min(w/(cols+1),h/(rows+1)),x0=(w-(cols-1)*g)/2,y0=(h-(rows-1)*g)/2;
      for(let i=0;i<n;i++)out.push(kind==='scatter'?[w*(.08+.84*hash(i*3.7)),h*(.08+.84*hash(i*9.1+2)),g*(.1+.3*hash(i*5.3))]:[x0+(i%cols)*g,y0+((i/cols)|0)*g,g*.24])}
    return out}
  function active(st){if(!steps.length)return st.still?F.length-1:Math.floor(st.t/2600)%F.length;if(st.still)return F.length-1;
    let best=0,d=1e9;steps.forEach((s,i)=>{const r=s.getBoundingClientRect(),k=Math.abs((r.top+r.bottom)/2-innerHeight*.6);if(k<d){d=k;best=i}});return best}
  return {init(st){const box=st.cv.closest('[data-story]');steps=box?[...box.querySelectorAll('[data-form]')]:[];
      F=(steps.length?steps.map(s=>s.dataset.form):forms).map(f=>layout(st,f));
      P=Array.from({length:Math.max(...F.map(a=>a.length))},(_,i)=>({x:st.w*hash(i),y:st.h*hash(i+.5),r:0,fx:0,fy:0,fr:0}));cur=-1;
      if(steps.length&&!wake){wake=()=>{st.idle=false};addEventListener('scroll',wake,{passive:true})}},
    frame(st){const {ctx,w,h,pal}=st,i=active(st);if(i!==cur){cur=i;start=st.t;P.forEach(p=>{p.fx=p.x;p.fy=p.y;p.fr=p.r})}
      const k=easeInOut(clamp01((st.t-start)/800)),to=F[cur];ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      P.forEach((p,j)=>{const q=to[j]||[p.fx,p.fy,0];p.x=p.fx+(q[0]-p.fx)*k;p.y=p.fy+(q[1]-p.fy)*k;p.r=p.fr+(q[2]-p.fr)*k;if(p.r<.3)return;
        const size=mode==='halftone'?.55+.9*clamp01(1-Math.hypot(p.x-w/2,p.y-h/2)/(Math.min(w,h)*.75)):1;circ(ctx,p.x,p.y,p.r*size,k<1&&j%6===0?pal[2]:pal[1])});
      if(steps.length&&k>=1)st.idle=true}};
}
/* Bản in halftone đứng yên, dùng làm hình cho cột nội dung. v: 0 khối cầu, 1 vòng, 2 dải đậm dần, 3 sóng */
function fxPlate(v){
  v=v||0;
  return {init(){},
    frame(st){const {ctx,w,h,pal}=st,g=Math.max(7,Math.min(w,h)/18),m=Math.min(w,h);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let y=g/2;y<h;y+=g)for(let x=g/2;x<w;x+=g){const nx=(x-w/2)/m,ny=(y-h/2)/m,d=Math.hypot(nx,ny);
        const k=v===1?(d<.46?.5+.5*Math.sin(d*30):0):v===2?clamp01(x/w*.7+(1-y/h)*.4):v===3?clamp01(.5+.6*Math.sin(nx*9+Math.sin(ny*6)*1.6)):d<.42?clamp01(1-Math.hypot(nx+.14,ny+.14)*1.5):0;
        if(k>.05)circ(ctx,x,y,g*.6*Math.min(1,k),pal[1])}
      st.idle=true}};
}

/* Feedback & states */
function fxClickBurst(){
  let P=[],last=0;
  function burst(x,y,t){for(let i=0;i<46;i++){const a=hash(i+t)*6.2832,s=2+hash(i*3+t)*6;P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,r:2+hash(i*7+t)*5,life:1,c:i%3})}}
  return {init(){},click(st){burst(st.ptr.x,st.ptr.y,st.t)},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal),C=[pal[1],pal[2],mix(pal[1],pal[0],.4)];if(st.t-last>1700){last=st.t;burst(w*(.25+.5*hash(st.t)),h*(.3+.35*hash(st.t+3)),st.t)}
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);for(let y=12;y<h;y+=24)for(let x=12;x<w;x+=24)circ(ctx,x,y,1.5,dim);
      for(const p of P){p.vy+=.18;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.life-=.012;circ(ctx,p.x,p.y,p.r*p.life,C[p.c])}P=P.filter(p=>p.life>0)}};
}
function fxSkeleton(){
  let cell=6;const B=[[.06,.1,.16,.2,1],[.28,.13,.6,.05],[.28,.22,.38,.05],[.06,.42,.88,.04],[.06,.5,.78,.04],[.06,.58,.84,.04],[.06,.72,.42,.18],[.52,.72,.42,.18]];
  return {init(st){cell=Math.max(5,Math.round(st.w/64))},
    frame(st){const {ctx,w,h,pal}=st,dim=dimOf(pal),sx=((st.t/1400)%1.6-.3)*w;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const b of B){const x0=b[0]*w,y0=b[1]*h,bw=b[2]*w,bh=b[3]*h;
        for(let y=y0+cell/2;y<y0+bh;y+=cell)for(let x=x0+cell/2;x<x0+bw;x+=cell){if(b[4]&&Math.hypot((x-x0-bw/2)/(bw/2),(y-y0-bh/2)/(bh/2))>1)continue;
          const n=Math.max(0,1-Math.abs(x-sx-(y-h/2)*.3)/(w*.16));circ(ctx,x,y,cell*(.3+.12*n),n>.7?pal[2]:mix(dim,pal[1],n))}}}};
}
function fxSuccess(){
  let start=0;
  return {init(st){start=st.t},click(st){start=st.t},
    frame(st){const {ctx,w,h,pal}=st,el=(st.t-start)/1000,cx=w/2,cy=h/2,R=Math.min(w,h)*.26,dim=dimOf(pal);if(el>3.2)start=st.t;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const ring=clamp01(el/.7),n=40;for(let i=0;i<n;i++){const a=-Math.PI/2+i/n*6.2832;circ(ctx,cx+Math.cos(a)*R,cy+Math.sin(a)*R,2.4,i/n<easeOut(ring)?pal[1]:dim)}
      const path=[[-.42,0],[-.12,.3],[.45,-.32]],ck=clamp01((el-.6)/.5),m=24;for(let i=0;i<=m;i++){const q=i/m;if(q>ck)break;const seg=q<.4?0:1,lq=seg?(q-.4)/.6:q/.4,A=path[seg],B=path[seg+1];circ(ctx,cx+(A[0]+(B[0]-A[0])*lq)*R,cy+(A[1]+(B[1]-A[1])*lq)*R,4,pal[2])}
      if(el>1.1&&el<2){const k=(el-1.1)/.9;for(let i=0;i<16;i++){const a=i/16*6.2832;circ(ctx,cx+Math.cos(a)*R*(1.1+k*.6),cy+Math.sin(a)*R*(1.1+k*.6),3*(1-k),pal[2])}}
      ctx.fillStyle=pal[1];ctx.font=cvFont(15,'strong');ctx.textAlign='center';ctx.fillText('Đã lưu thay đổi',cx,cy+R+34)}};
}
function fxErrorShake(){
  let start=0;
  return {init(st){start=st.t},click(st){start=st.t},
    frame(st){const {ctx,w,h,pal}=st,el=(st.t-start)/1000,dim=dimOf(pal);if(el>2.6)start=st.t;const sh=el<.5?Math.sin(el*60)*10*(1-el/.5):0;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const bw=Math.min(w*.8,320),bh=48,x0=(w-bw)/2+sh,y0=h/2-bh/2,g=8;for(let x=x0;x<=x0+bw;x+=g){circ(ctx,x,y0,1.8,el<1.2?pal[2]:dim);circ(ctx,x,y0+bh,1.8,el<1.2?pal[2]:dim)}for(let y=y0;y<=y0+bh;y+=g){circ(ctx,x0,y,1.8,el<1.2?pal[2]:dim);circ(ctx,x0+bw,y,1.8,el<1.2?pal[2]:dim)}
      ctx.fillStyle=pal[1];ctx.font=cvFont(15,'body');ctx.textAlign='left';ctx.fillText('mat-khau-sai',x0+16,h/2+5);ctx.fillStyle=pal[2];ctx.font=cvFont(14,'body');ctx.fillText('Mật khẩu chưa đúng, thử lại nhé',x0,y0+bh+24)}};
}
