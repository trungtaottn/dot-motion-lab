/* Text & numbers */
function textCells(st,cell,word,hf){const m=textMask(st.w,st.h,word,hf),o=[];for(let y=cell/2;y<st.h;y+=cell)for(let x=cell/2;x<st.w;x+=cell)if(m.at(x,y)>128)o.push([x,y]);return o}
function fxMorph(words){
  let P=[],T=[],cell=6,idx=0,start=0;
  function go(st,i){idx=i;start=st.t;const tg=T[i];P.forEach((p,j)=>{p.sx=p.x;p.sy=p.y;p.on=j<tg.length;if(p.on){p.tx=tg[j][0];p.ty=tg[j][1]}else{p.tx=p.hx;p.ty=p.hy}})}
  return {init(st){cell=Math.max(5,Math.round(Math.min(st.w,st.h)/46));T=words.map(wd=>textCells(st,cell,wd));
      const n=Math.max(...T.map(a=>a.length))+40;P=Array.from({length:n},(_,j)=>{const hx=hash(j)*st.w,hy=hash(j+.5)*st.h;return {x:hx,y:hy,hx,hy,sx:hx,sy:hy,tx:hx,ty:hy,on:false}});go(st,0)},
    frame(st){const {ctx,w,h,pal}=st;if(st.t-start>2800)go(st,(idx+1)%words.length);const k=(st.t-start)/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const p of P){const e=easeInOut(clamp01((k-(p.tx/w)*.45)/.95));p.x=p.sx+(p.tx-p.sx)*e;p.y=p.sy+(p.ty-p.sy)*e-Math.sin(e*Math.PI)*h*.06;
        const mv=e>0&&e<1;circ(ctx,p.x,p.y,p.on?cell*.44*(mv?.55:1):cell*.14,mv?pal[2]:p.on?pal[1]:mix(pal[0],pal[1],.4))}}};
}
function fxScramble(words){
  let cell=8,cols=0,rows=0,cur=null,nxt=null,start=-1e9,idx=0,last='',settle=new Float32Array(0);
  const isClock=words==='clock',txt=()=>{if(isClock){const d=new Date();return [d.getHours(),d.getMinutes(),d.getSeconds()].map(n=>String(n).padStart(2,'0')).join(':')}return words[idx%words.length]};
  function mask(st,s){const m=textMask(st.w,st.h,s,.55),A=new Uint8Array(cols*rows);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)A[j*cols+i]=m.at(i*cell+cell/2,j*cell+cell/2)>128?1:0;return A}
  return {tick:isClock?1000:0,init(st){cell=Math.max(4,Math.round(Math.min(st.w,st.h)/(isClock?36:40)));cols=Math.ceil(st.w/cell);rows=Math.ceil(st.h/cell);last=txt();cur=nxt=mask(st,last);settle=new Float32Array(cols*rows);start=st.t},
    frame(st){const {ctx,w,h,pal}=st;
      if(isClock){const s=txt();if(s!==last){last=s;cur=nxt;nxt=mask(st,s);start=st.still?-1e9:st.t;for(let k=0;k<settle.length;k++)settle[k]=cur[k]===nxt[k]?0:120+hash(k+st.t)*380}}
      else if(st.t-start>2600){idx++;cur=nxt;nxt=mask(st,txt());start=st.t;for(let k=0;k<settle.length;k++)settle[k]=cur[k]===nxt[k]&&hash(k)>.12?0:hash(k*1.3+idx)*900}
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);const dim=dimOf(pal),el=st.t-start,fr=Math.floor(st.t/50);
      for(let k=0;k<settle.length;k++){const s=settle[k];let on,fl=false;if(el>=s)on=nxt[k];else{on=cur[k];if(el>s*.2){on=hash(k*7.1+fr)>.55;fl=true}}
        circ(ctx,(k%cols+.5)*cell,(((k/cols)|0)+.5)*cell,on?cell*.42:cell*.14,on?(fl?pal[2]:pal[1]):dim)}}};
}
function fxLed(text){
  /* 24 hàng chấm, chừa chỗ cho dấu tiếng Việt cả trên và dưới. Cao 64–96px là đủ, cao hơn sẽ lấn át trang. */
  const rows=24,base=18;let cell=4,bm=new Uint8Array(0),bw=1;
  return {init(st){cell=st.h/(rows+1);const s=text.toUpperCase()+'   ·   ',c=document.createElement('canvas'),g=c.getContext('2d');
      g.font=cvFont(16,'strong');bw=Math.ceil(g.measureText(s).width);c.width=bw;c.height=rows;g.font=cvFont(16,'strong');g.textBaseline='alphabetic';g.fillStyle='#fff';g.fillText(s,0,base);
      const d=g.getImageData(0,0,bw,rows).data;bm=new Uint8Array(bw*rows);for(let i=0;i<bm.length;i++)bm[i]=d[i*4+3]>105?1:0},
    frame(st){const {ctx,w,h,pal}=st,cols=Math.ceil(w/cell),off=Math.floor(st.t/70),y0=(h-rows*cell)/2+cell/2,dim=dimOf(pal);
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=i*cell+cell/2,y=y0+j*cell;if(bm[j*bw+((i+off)%bw)])circ(ctx,x,y,cell*.46,pal[1]);else circ(ctx,x,y,cell*.16,dim)}}};
}
function fxHalftoneText(word,repeat){
  /* hiện chữ một lần rồi giữ (bấm để chạy lại); repeat=true thì lặp */
  let cell=7,cols=0,rows=0,M=new Float32Array(0),start=null;
  return {init(st){start=null;cell=Math.max(5,Math.round(Math.min(st.w,st.h)/40));cols=Math.ceil(st.w/cell);rows=Math.ceil(st.h/cell);const m=textMask(st.w,st.h,word,.7);M=new Float32Array(cols*rows);
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let s=0;for(let q=0;q<4;q++)s+=m.at(i*cell+(q%2?cell*.75:cell*.25),j*cell+(q>1?cell*.75:cell*.25));M[j*cols+i]=s/1020}},
    click(){start=null},
    frame(st){const {ctx,w,h,pal}=st;if(start===null)start=st.t;const el=st.t-start,p=repeat?(el%3400)/3400:Math.min(1,el/2200),front=-.2+p*1.7,out=repeat?clamp01((p-.8)/.2):0,dim=dimOf(pal);ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=M[j*cols+i];if(a<.05)continue;const x=(i+.5)*cell,y=(j+.5)*cell,l=clamp01((front-x/w-y/h*.15)*4);
        circ(ctx,x,y,cell*.12,dim);const r=cell*.56*Math.sqrt(a)*easeOut(l)*(1-out);if(r>.3)circ(ctx,x,y,r,l<1?pal[2]:pal[1])}
      if(!repeat&&p>=1)st.idle=true}};
}
function fxCipher(words){
  let cell=10,T=[],idx=0,start=-1e9,G='01#*+%/<>';
  return {init(st){cell=Math.max(8,Math.round(Math.min(st.w,st.h)/24));T=words.map(wd=>textCells(st,cell,wd,.6).map(p=>[p[0],p[1],hash(p[0]*.13+p[1]*.71)]));start=st.t},
    frame(st){const {ctx,w,h,pal}=st;if(st.t-start>3200){idx=(idx+1)%T.length;start=st.t}const el=(st.t-start)/1000,fr=Math.floor(st.t/60);
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);ctx.font=cvFont(Math.round(cell*.9),'mono');ctx.textAlign='center';ctx.textBaseline='middle';
      for(const [x,y,q] of T[idx]){const at=q*.9+(x/w)*.5;if(el<at){if(el>at-.5){ctx.fillStyle=pal[2];ctx.fillText(G[(hash(x+y+fr)*G.length)|0],x,y)}}else circ(ctx,x,y,cell*.42*easeOut(clamp01((el-at)/.25)),pal[1])}}};
}
function fxStipple(word){
  let P=[],cell=4;
  return {init(st){cell=Math.max(3,Math.round(Math.min(st.w,st.h)/70));const m=textMask(st.w,st.h,word,.66);P=[];
      for(let i=0;i<9000&&P.length<2600;i++){const x=hash(i*1.31)*st.w,y=hash(i*2.17+.4)*st.h;if(m.at(x,y)>128)P.push({hx:x,hy:y,x,y,vx:0,vy:0,r:.6+hash(i)*1.4})}},
    click(st){for(const p of P){const dx=p.x-st.ptr.x,dy=p.y-st.ptr.y,d=Math.hypot(dx,dy)||1;p.vx+=dx/d*14*(1-Math.min(1,d/300));p.vy+=dy/d*14*(1-Math.min(1,d/300))}},
    frame(st){const {ctx,w,h,pal}=st,[px,py]=ghost(st,.4,.25),R=Math.min(w,h)*.18;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const p of P){const dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy)||1;let e=0;if(d<R){e=(1-d/R)**2;p.vx+=dx/d*e*2.2;p.vy+=dy/d*e*2.2}
        p.vx=(p.vx+(p.hx-p.x)*.05)*.86;p.vy=(p.vy+(p.hy-p.y)*.05)*.86;p.x+=p.vx;p.y+=p.vy;const sp=Math.min(1,Math.hypot(p.vx,p.vy)/4);circ(ctx,p.x,p.y,p.r*cell*.6,sp>.3?pal[2]:pal[1])}}};
}
function fxWaveText(word){
  let C=[],cell=6;
  return {init(st){cell=Math.max(5,Math.round(Math.min(st.w,st.h)/44));C=textCells(st,cell,word,.55)},
    frame(st){const {ctx,w,h,pal}=st,t=st.t/1000;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const [x,y] of C){const ph=x*.018-t*3.2,dy=Math.sin(ph)*h*.07,v=.5+.5*Math.sin(ph);circ(ctx,x,y+dy,cell*(.25+.22*v),v>.88?pal[2]:pal[1])}}};
}
function fxGlitchText(word){
  let C=[],cell=6;
  return {init(st){cell=Math.max(5,Math.round(Math.min(st.w,st.h)/44));C=textCells(st,cell,word,.6)},
    frame(st){const {ctx,w,h,pal}=st,p=(st.t%2200)/2200,g=p<.12||(p>.5&&p<.54),fr=Math.floor(st.t/50),sh=g?cell*(1+hash(fr)*2):cell*.25;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const band=y=>{if(!g)return 0;const b=Math.floor(y/(cell*4));return hash(b*3.3+fr)>.6?(hash(b+fr*1.7)-.5)*cell*10:0};
      for(const [x,y] of C)circ(ctx,x-sh+band(y),y,cell*.38,pal[2]);
      for(const [x,y] of C)circ(ctx,x+band(y),y,cell*.38,pal[1])}};
}
function fxGravityText(word){
  let P=[],cell=6,state=0,since=0;
  function drop(st){state=1;since=st.t;for(const p of P){p.vx=(hash(p.hx+st.t)-.5)*6;p.vy=-hash(p.hy+st.t)*6}}
  return {init(st){cell=Math.max(5,Math.round(Math.min(st.w,st.h)/40));P=textCells(st,cell,word,.6).map(([x,y])=>({hx:x,hy:y,x,y,vx:0,vy:0}));state=0;since=st.t},
    click(st){if(state===0)drop(st)},
    frame(st){const {ctx,w,h,pal}=st;if(state===0&&st.t-since>2600)drop(st);if(state===1&&st.t-since>2400){state=2;since=st.t}if(state===2&&st.t-since>1400){state=0;since=st.t}
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);const floor=h-cell*.6;
      for(const p of P){if(state===1){p.vy+=.45;p.x+=p.vx;p.y+=p.vy;if(p.y>floor){p.y=floor;p.vy*=-.42;p.vx*=.8}if(p.x<0||p.x>w)p.vx*=-1}
        else if(state===2){p.x+=(p.hx-p.x)*.12;p.y+=(p.hy-p.y)*.12}else{p.x=p.hx;p.y=p.hy}
        circ(ctx,p.x,p.y,cell*.42,state===1?pal[2]:pal[1])}}};
}
function fxTypewriter(words){
  let M=[],cell=6,idx=0,start=0;
  return {init(st){cell=Math.max(5,Math.round(Math.min(st.w,st.h)/42));M=words.map(wd=>{const c=textCells(st,cell,wd,.5);let a=1e9,b=0;for(const p of c){a=Math.min(a,p[0]);b=Math.max(b,p[0])}return {c,a,b}});start=st.t},
    frame(st){const {ctx,w,h,pal}=st,m=M[idx],el=st.t-start,typeT=1400,hold=1200,del=700;let p;
      if(el<typeT)p=el/typeT;else if(el<typeT+hold)p=1;else if(el<typeT+hold+del)p=1-(el-typeT-hold)/del;else{idx=(idx+1)%M.length;start=st.t;p=0}
      const cut=m.a+(m.b-m.a+cell)*Math.round(p*14)/14;ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      for(const [x,y] of m.c)if(x<=cut)circ(ctx,x,y,cell*.42,pal[1]);
      if(Math.floor(st.t/450)%2||p<1){ctx.fillStyle=pal[2];ctx.fillRect(cut+cell*.6,h*.3,cell*1.4,h*.4)}}};
}
