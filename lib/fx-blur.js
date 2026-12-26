/* Nét nhoè có hạt. Ba hiệu ứng dùng chung blurStack và grainPaint; nút Sao chép tự kèm các hàm ghi trong .uses.
   Ảnh xám được tính ở cỡ nhỏ (tối đa 200.000 điểm) và 12 lần mỗi giây, giữa hai lần chỉ vẽ lại ảnh cũ. */

/* Nhiều bản mờ dần của cùng một ảnh xám: ba lượt mờ hộp gần đúng mờ Gauss. Cần độ mờ bao nhiêu thì trộn hai bản kề nhau. */
function blurStack(gray,w,h,sigmas){
  return sigmas.map(sigma=>{
    let src=Float32Array.from(gray),dst=new Float32Array(gray.length);
    if(sigma<.4)return src;
    const r=Math.max(1,Math.round((Math.sqrt(4*sigma*sigma+1)-1)/2)),k=1/(2*r+1);
    const pass=(count,length,line,step)=>{
      for(let n=0;n<count;n++){
        const at=n*line,last=length-1;
        let sum=src[at]*r;
        for(let i=0;i<r;i++)sum+=src[at+Math.min(last,i)*step];
        for(let i=0;i<length;i++){
          sum+=src[at+Math.min(last,i+r)*step];
          dst[at+i*step]=sum*k;
          sum-=src[at+Math.max(0,i-r)*step];
        }
      }
      [src,dst]=[dst,src];
    };
    for(let n=0;n<3;n++){pass(h,w,w,1);pass(w,h,1,w)}
    return src;
  });
}

/* Xếp ba màu của bảng theo độ lệch sáng với nền: [nền, màu giữa, màu nổi nhất], dạng [r, g, b]. */
function byContrast(pal){
  const parts=c=>mix(c,c,0).match(/\d+/g).map(Number),light=p=>.3*p[0]+.59*p[1]+.11*p[2];
  const [base,...rest]=pal.map(parts),gap=p=>Math.abs(light(p)-light(base));
  return [base,...rest.sort((a,b)=>gap(a)-gap(b))];
}

/* Tô ảnh xám bằng ba màu đó. Hạt trộn vào độ xám TRƯỚC khi tra màu,
   nên hạt mang màu của dải và rõ nhất ở vùng chuyển, không phủ xám lên trên. */
function grainPaint(ctx,gray,w,h,pal,grain,seed){
  const stops=byContrast(pal),table=new Uint8ClampedArray(768);
  for(let i=0;i<256;i++){
    const v=i/255,half=v<.55?0:1,k=half?(v-.55)/.45:v/.55;
    for(let c=0;c<3;c++)table[i*3+c]=stops[half][c]+(stops[half+1][c]-stops[half][c])*k;
  }
  const noise=n=>{n=Math.imul(n^n>>>16,0x45d9f3b);n=Math.imul(n^n>>>15,0x2c1b3c6d);return((n^n>>>14)>>>0)/4294967296};
  const image=ctx.createImageData(w,h),out=image.data;
  for(let i=0;i<gray.length;i++){
    const v=gray[i],speck=noise(i+seed*7919)+noise(i*3+seed*104729+1)-1;
    const at=(clamp01(v+speck*grain*(.2+3.1*v*(1-v)))*255|0)*3;
    out[i*4]=table[at];out[i*4+1]=table[at+1];out[i*4+2]=table[at+2];out[i*4+3]=255;
  }
  ctx.putImageData(image,0,0);
}

/* Khung chung: thu nhỏ, dựng ảnh xám của hình, rồi gọi shade 12 lần mỗi giây. word rỗng thì dùng dấu ba bậc khoét cung. */
function blurSurface(word,scale,sigmas,shade){
  let cv,g,W,H,stack,last;
  return {
    init({w,h}){
      const k=Math.min(1,Math.sqrt(200000/(w*h)));
      W=Math.max(1,Math.round(w*k));H=Math.max(1,Math.round(h*k));
      cv=document.createElement('canvas');cv.width=W;cv.height=H;g=cv.getContext('2d');
      const gray=new Float32Array(W*H),U=Math.min(W,H);
      if(word){
        const mask=textMask(W,H,word,scale);
        for(let i=0;i<gray.length;i++)gray[i]=mask.a[i]/255;
      }else{
        const s=U*scale/3,x=W/2-1.5*s,y=H/2-1.5*s;
        g.fillStyle='#fff';g.beginPath();
        [[0,3],[0,2],[1,2],[1,1],[2,1],[2,0],[3,0],[3,1.15]].forEach(([a,b],i)=>i?g.lineTo(x+a*s,y+b*s):g.moveTo(x+a*s,y+b*s));
        g.arc(x+3*s,y+3*s,1.85*s,-Math.PI/2,-Math.PI,true);g.closePath();g.fill();
        const d=g.getImageData(0,0,W,H).data;
        for(let i=0;i<gray.length;i++)gray[i]=d[i*4+3]/255;
      }
      stack=blurStack(gray,W,H,sigmas.map(s=>s*U));last=null;
    },
    frame(st){
      const tick=Math.floor(st.t/83),key=tick+'|'+st.pal+'|'+!!st.reduced;
      if(key!==last){
        last=key;
        const sample=(i,sigma)=>{
          let k=0;while(k<sigmas.length-2&&sigma>sigmas[k+1])k++;
          const u=clamp01((sigma-sigmas[k])/(sigmas[k+1]-sigmas[k]));
          return stack[k][i]*(1-u)+stack[k+1][i]*u;
        };
        const {gray,grain}=shade({W,H,sample,stack,t:tick*83,reduced:st.reduced});
        grainPaint(g,gray,W,H,st.pal,grain,tick%997);
      }
      st.ctx.imageSmoothingEnabled=true;
      st.ctx.drawImage(cv,0,0,st.w,st.h);
    }
  };
}
grainPaint.uses=[byContrast];
blurSurface.uses=[blurStack,grainPaint];

/* Cùng một hình, một phía sắc nét, phía kia tan dần. blur: chỗ mờ nhất, tính theo cạnh ngắn. */
function fxRegionBlur(word='',options={}){
  const {blur=.14,grain=.16,angle=2.55}=options;
  return blurSurface(word,word?.62:.74,[0,.006,.014,.03,.055,.09,.15],({W,H,sample,stack,t})=>{
    const gray=new Float32Array(W*H),U=Math.min(W,H),a=angle+.7*Math.sin(t/9600*2*Math.PI);
    const c=Math.cos(a)*U/Math.min(U*1.35,W),s=Math.sin(a),halo=stack[stack.length-1];
    for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
      const along=((x-W/2)*c+(y-H/2)*s)/U,soft=smooth((along+.4)/.85);
      const shape=sample(i,blur*soft*soft),glow=clamp01(.5+along*1.1);
      gray[i]=clamp01((.32*halo[i]*(.25+glow)+.26*glow*glow*glow)*(1-shape)+shape*(1-.42*soft*soft));
    }
    return {gray,grain};
  });
}
fxRegionBlur.uses=[blurSurface];

/* Từ vài đốm mềm kết lại thành nét sắc, giữ yên, rồi tan. cycle: một vòng, tính bằng mili giây. */
function fxFocusIn(word='NÉT',options={}){
  const {blur=.12,grain=.15,cycle=5200}=options;
  return blurSurface(word,.6,[0,.004,.012,.03,.06,.1,.15],({W,H,sample,t,reduced})=>{
    const beat=(t%cycle)/cycle,p=reduced?1:smooth(beat/.46)*(1-smooth((beat-.86)/.14));
    const gray=new Float32Array(W*H),sigma=blur*Math.pow(1-p,1.35),lift=1+2.6*Math.pow(1-p,1.2);
    for(let i=0;i<gray.length;i++)gray[i]=clamp01(sample(i,sigma)*lift)*(.62+.38*smooth((p-.3)/.45));
    return {gray,grain:grain*(1-.75*p)+.02};
  });
}
fxFocusIn.uses=[blurSurface];

/* Mỗi hàng điểm ảnh của chữ bị kéo sang trái rồi tắt dần. Vệt lấy màu giữa, chữ sắc nằm trên lấy màu nổi nhất,
   nên lúc nào cũng đọc được. */
function fxTextSmear(word='XONG',options={}){
  const {length=1,grain=.3,cycle=5200}=options;
  let cv,g,W,H,mask,rows,last;
  const noise=(y,seed)=>{const i=Math.floor(y),u=smooth(y-i);return hash(i+seed)*(1-u)+hash(i+1+seed)*u};
  // Chữ lệch sang phải, chừa chỗ cho vệt chạy ra trái.
  const write=(c,w,h,color)=>{
    let size=h*.4;
    const font=()=>c.font='800 '+size+'px Archivo, sans-serif';
    font();size*=Math.min(1,w*.62/Math.max(1,c.measureText(word).width));font();
    c.textAlign='right';c.textBaseline='middle';c.fillStyle=color;c.fillText(word,w*.93,h/2+size*.05);
  };
  return {
    init({w,h}){
      const k=Math.min(1,Math.sqrt(200000/(w*h)));
      W=Math.max(1,Math.round(w*k));H=Math.max(1,Math.round(h*k));
      cv=document.createElement('canvas');cv.width=W;cv.height=H;g=cv.getContext('2d');
      write(g,W,H,'#fff');
      const d=g.getImageData(0,0,W,H).data;
      mask=Float32Array.from({length:W*H},(_,i)=>d[i*4+3]/255);
      const y1=260/H; // cùng một dải nhiễu dù khung cao hay thấp
      rows=Array.from({length:H},(_,y)=>({
        reach:W*(.06+.5*Math.pow(noise(y*y1*.13,3.7),1.6)+.1*noise(y*y1*.6,51)),
        ink:Math.min(1,.45+.4*noise(y*y1*.11,112)+.3*noise(y*y1*.5,44))
      }));
      last=null;
    },
    frame(st){
      const {ctx,w,h,t,pal}=st,tick=Math.floor(t/83),key=tick+'|'+pal+'|'+!!st.reduced;
      if(key!==last){
        last=key;
        const beat=(tick*83%cycle)/cycle;
        // Kéo ra nhanh, thu về chậm. Khi giảm chuyển động: đứng yên ở vệt dài vừa phải.
        const pull=length*(st.reduced?.8:easeOut(clamp01(beat/.14))*(1-easeInOut(clamp01((beat-.28)/.5))));
        const gray=new Float32Array(W*H);
        for(let y=0;y<H;y++){
          const {reach,ink}=rows[y],keep=reach*pull>1?Math.exp(-1/(reach*pull)):0,show=.55*ink*Math.min(1,pull*6);
          for(let x=W-1,trail=0;x>=0;x--){
            trail=Math.max(mask[y*W+x],trail*keep);
            gray[y*W+x]=trail*show;
          }
        }
        grainPaint(g,gray,W,H,pal,grain,tick%997);
      }
      ctx.imageSmoothingEnabled=true;
      ctx.drawImage(cv,0,0,w,h);
      write(ctx,w,h,'rgb('+byContrast(pal)[2]+')');
    }
  };
}
fxTextSmear.uses=[grainPaint];
