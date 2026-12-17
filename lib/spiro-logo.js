/* fxSpirograph at k = 2/5, l = 2.25. Two turns close the five loops.
   Sample the curve and its tangent for smooth cubic segments at any size. */
function spiroPath(){
  const step=Math.PI/15;
  const point=(t,d=0)=>{
    const a=2*t,b=3*t;
    const x=36*Math.sin(a)-54*Math.sin(b)+d*(72*Math.cos(a)-162*Math.cos(b));
    const y=-36*Math.cos(a)-54*Math.cos(b)+d*(72*Math.sin(a)+162*Math.sin(b));
    return [+x.toFixed(2),+y.toFixed(2)].join(',');
  };
  let path='M'+point(0);
  for(let i=0;i<30;i++){
    const t=i*step;
    path+=' C'+point(t,step/3)+' '+point(t+step,-step/3)+' '+point(t+step);
  }
  return path+' Z';
}

function spiroLogo(small=false,ink='#ac2014',accent='#e99800'){
  const motion=small?'':`  <style>
    @media (prefers-reduced-motion: no-preference) {
      #bloom { animation: turn 26s linear infinite; }
      #outer, #inner { animation: open 4s ease-in-out infinite alternate; }
      #inner { animation-name: close; }
      #pen { animation: trace 8s linear infinite; }
    }
    @keyframes turn { to { transform: rotate(360deg); } }
    @keyframes open { from { transform: rotate(6deg); } to { transform: rotate(16deg); } }
    @keyframes close { from { transform: rotate(-6deg); } to { transform: rotate(-16deg); } }
    @keyframes trace { to { stroke-dashoffset: -1000; } }
  </style>
`;
  const petals=small?`    <use xlink:href="#curve" stroke="${ink}" stroke-width="17"/>`:
    `    <use id="outer" xlink:href="#curve" stroke="${ink}" transform="rotate(11)"/>
    <use id="inner" xlink:href="#curve" stroke="${ink}" transform="rotate(-11)"/>
    <use xlink:href="#curve" stroke="${accent}"/>
    <use id="pen" xlink:href="#curve" stroke="${ink}" stroke-width="10" stroke-dasharray="1 199"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-100 -100 200 200">
  <title>Dot Motion Lab · Spirograph</title>
${motion}  <defs><path id="curve" pathLength="1000" d="${spiroPath()}"/></defs>
  <g id="bloom" fill="none" stroke-width="6" stroke-linecap="round">
${petals}
  </g>
  <circle r="${small?14:9}" fill="${accent}"/>
</svg>
`;
}

function updateBrand(theme){
  const mark=document.querySelector('.wb-brand img');
  const icon=document.querySelector('link[rel="icon"]');
  if(!mark||!icon)return;
  const url=small=>'data:image/svg+xml,'+encodeURIComponent(spiroLogo(small,theme.red,theme.deep));
  mark.src=theme?url(false):'site/logo.svg';
  icon.href=theme?url(true):'site/favicon.svg';
}
