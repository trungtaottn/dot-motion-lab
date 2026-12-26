/* Bốn hình dựng từ một quy tắc: đổi một tham số là ra hình khác. Mỗi hàm chép ra chạy riêng được (chỉ cần lib/core.js).
   Tham số nào cũng có giá trị mặc định; truyền {tên: số} để đổi. */

/* Đa giác lồng nhau. tilt: tâm trượt bao xa khỏi giữa, đó là góc nhìn vào hầm. */
function fxTiltTunnel(options={}){
  const {sides=5,layers=15,tilt=.34,twist=1.15,gap=.34,core=.07}=options,tau=2*Math.PI;
  return {
    init(){},
    frame({ctx,w,h,t,pal}){
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const R=Math.min(w,h)*.47,turn=(t%9600)/9600*tau-.75,flow=(t%2400)/2400;
      const dx=Math.cos(turn)*tilt*R,dy=Math.sin(turn)*tilt*R*.8;
      const polygon=(u,dir)=>{
        const r=R*(1+(core-1)*u);
        for(let i=0;i<=sides;i++){
          const a=dir*i/sides*tau-tau/4+u*twist,x=w/2+dx*u+Math.cos(a)*r,y=h/2+dy*u+Math.sin(a)*r;
          if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);
        }
        ctx.closePath();
      };
      for(let i=-1;i<layers;i++){
        const outer=clamp01((i+flow)/layers),inner=clamp01((i+flow+1-gap)/layers);
        if(inner<=outer)continue;
        // Vành = đa giác ngoài trừ đa giác trong, vẽ ngược chiều để khoét lỗ.
        ctx.fillStyle=mix(pal[1],pal[2],outer);
        ctx.beginPath();polygon(outer,1);polygon(inner,-1);ctx.fill();
      }
    }
  };
}

/* Các vành đồng tâm, bề dày mỗi vành là một sóng. shift: vành sau lệch pha bao nhiêu so với vành trước. */
function fxPhaseRings(options={}){
  const {rings=15,shift=.38,hole=.26,thin=.07,thick=.9,lobes=3,bulge=.13}=options,tau=2*Math.PI;
  return {
    init(){},
    frame({ctx,w,h,t,pal}){
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const R=Math.min(w,h)*.47,step=(1-hole)/rings,steps=180;
      const phase=(t%4800)/4800*tau,sway=.35+.25*Math.sin((t%9600)/9600*tau);
      const point=(u,a,move)=>{
        const g=a-sway,r=R*u*(1+bulge*u*u*(Math.cos(lobes*g)+.3*u*Math.cos((lobes+1)*g+1.3)))/(1+bulge*1.2);
        const x=w/2+r*Math.cos(a),y=h/2+r*Math.sin(a);
        if(move)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      };
      for(let i=0;i<rings;i++){
        const u=1-i*step;
        ctx.fillStyle=mix(pal[1],pal[2],i/(rings-1||1));
        ctx.beginPath();
        for(let s=0;s<=steps;s++)point(u,s/steps*tau,!s);
        ctx.closePath();
        for(let s=steps;s>=0;s--){
          const a=s/steps*tau,wave=.5+.5*Math.cos(2*(a-.35)+i*shift-phase);
          point(u-step*(thin+(thick-thin)*wave),a,s===steps);
        }
        ctx.closePath();ctx.fill();
      }
    }
  };
}

/* Một đường cong kín xoay đều quanh tâm. lean: đường cong ngả bao nhiêu, khẩu mở hay khép là do nó. */
function fxIrisLines(options={}){
  const {lines=36,lean=1.1,hole=.3,slim=.34,lobes=3,bulge=.3}=options,tau=2*Math.PI;
  return {
    init(){},
    frame({ctx,w,h,t,pal}){
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const p=(t%9600)/9600,R=Math.min(w,h)*.47,breath=Math.sin(p*tau);
      const inner=hole+.05*breath,half=(1-inner)/2,mid=(1+inner)/2,bend=lean+.22*breath;
      ctx.lineWidth=Math.max(1,R*.009);
      for(let i=0;i<lines;i++){
        // Mỗi vòng lặp chỉ xoay ba bước đường: khung đầu trùng khung cuối.
        const a=(i+3*p)/lines*tau,m=1-bulge*(.5+.5*Math.cos(lobes*a));
        ctx.strokeStyle=mix(pal[1],pal[2],.5-.5*Math.cos(lobes*a));
        ctx.beginPath();
        for(let s=0;s<=80;s++){
          const f=s/80*tau,along=mid+half*Math.cos(f),across=half*slim*Math.sin(f);
          const b=a+Math.atan2(across,along)+bend*(along-mid);
          const r=R*(1-(1-Math.hypot(along,across))*m);
          const x=w/2+r*Math.cos(b),y=h/2+r*Math.sin(b);
          if(s)ctx.lineTo(x,y);else ctx.moveTo(x,y);
        }
        ctx.stroke();
      }
    }
  };
}

/* Lưới chấm, cỡ chấm = một nhịp sóng của khoảng cách f(x, y). Đổi cách đo khoảng cách là ra dấu khác.
   Chỉ lấy đúng một nhịp nên ngoài dấu là khoảng trống, không có chấm thừa ở góc. mark: giữ yên một dấu (0 đến 5). */
function fxFormulaDots(options={}){
  const {cells=21,mark=null}=options,tau=2*Math.PI,{abs,cos,hypot,max,min}=Math;
  const distances=[
    (x,y)=>8.6*min(hypot(abs(x)-.47,y),hypot(x,abs(y)-.47)),            // gần nhất trong bốn tâm: cỏ bốn lá
    (x,y)=>5.7*max(abs(x),abs(y),(abs(x)+abs(y))*.72),                  // bát giác
    (x,y)=>3.3*min(hypot(x+y,2.3*(x-y)),hypot(x-y,2.3*(x+y))),          // hai hạt bắt chéo
    (x,y)=>7.6*hypot(abs(x)-.5,abs(y)-.5),                              // bốn vòng dính nhau
    (x,y)=>2.1*(Math.sqrt(abs(x))+Math.sqrt(abs(y)))**2,                // thoi lõm
    (x,y)=>8*hypot(abs(x)-.42,y)                                        // hai vòng dính nhau
  ];
  const size=(k,x,y)=>{const d=distances[k](x,y);return d<tau?.5-.5*cos(d):0};
  return {
    init(){},
    frame({ctx,w,h,t,pal,reduced}){
      ctx.fillStyle=pal[0];ctx.fillRect(0,0,w,h);
      const step=Math.min(w,h)*.92/cells,mid=(cells-1)/2,hold=2600;
      const now=mark??Math.floor(t/hold)%distances.length,next=mark??(now+1)%distances.length;
      const beat=reduced?0:(t%hold)/hold;
      for(let j=0;j<cells;j++)for(let i=0;i<cells;i++){
        const x=(i-mid)/mid,y=(j-mid)/mid;
        // Đổi dấu lan từ tâm ra, chấm ở rìa đổi sau cùng.
        const change=easeInOut(clamp01((beat-.62-.1*hypot(x,y))/.24));
        const v=size(now,x,y)*(1-change)+size(next,x,y)*change;
        circ(ctx,w/2+(i-mid)*step,h/2+(j-mid)*step,step*(.05+.47*v),mix(pal[1],pal[2],v*v*v));
      }
    }
  };
}
