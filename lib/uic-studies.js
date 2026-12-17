/* Mỗi nghiên cứu xuất ra một sân khấu độc lập, kể cả khi chỉ chép một mục. */
{
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=body=>`<svg viewBox="0 0 240 144" aria-hidden="true">${body}</svg>`;
const base=`
.ms-lab{position:absolute;inset:0;display:grid;place-items:center;isolation:isolate;overflow:auto}
:where(.ms-lab){
  background:var(--dark);color:var(--paper);font:600 .875rem/1.35 system-ui,sans-serif;--ease:cubic-bezier(.2,.8,.2,1);
  --signal:color-mix(in oklab,var(--ink) 52%,var(--paper))}
.ms-lab [role=status]{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}
.ms-lab *{box-sizing:border-box}
.ms-lab button,.ms-lab input{font:inherit;cursor:pointer;min-block-size:44px;margin:0}
.ms-lab button{border:1px solid var(--dark);border-radius:12px;background:var(--paper);color:var(--dark);padding:.5rem 1rem}
.ms-lab button[aria-pressed=true]{background:var(--dark);color:var(--paper);border-color:currentColor}
.ms-lab button:active{scale:.97}
.ms-lab :focus-visible{outline:3px solid var(--paper);outline-offset:2px;box-shadow:0 0 0 7px var(--dark)}
.ms-lab svg{display:block;width:100%;height:100%}
.ms-sample{display:grid;justify-items:center;align-items:center;gap:12px;width:min(86%,260px);padding-block:12px}
.ms-art{width:100%;aspect-ratio:5/3;position:relative;display:grid;place-items:center;pointer-events:none}
.ms-control{display:grid;grid-template-columns:max-content minmax(0,1fr) max-content;align-items:center;column-gap:10px;width:100%;background:var(--paper);color:var(--dark);border-radius:12px;padding-inline:12px;font-variant-numeric:tabular-nums}
.ms-control input{min-width:0;width:100%;accent-color:var(--dark)}
.ms-control span{white-space:nowrap}
.ms-sample{container-type:inline-size}
@container (max-width:235px){
  .ms-control{grid-template-columns:1fr auto;padding-top:6px}
  .ms-control input{grid-area:2/1/3/-1}
}
@media(prefers-reduced-motion:reduce){.ms-lab *,.ms-lab *::before,.ms-lab *::after{animation:none!important;transition:none!important}.ms-lab button:active{scale:1}}`;

// Lấy mẫu spring drop của mosys.js; giữ đường cong dự phòng nếu thiếu linear().
const drop={
  dot:'.4s linear(0,.105,.319,.543,.73,.865,.952,1.001,1.023,1.028,1.026,1.02,1)',
  liquid:'.52s linear(0,.11,.344,.597,.811,.961,1.048,1.085,1.087,1.071,1.049,1.027,1)',
  flow:'.62s linear(0,.097,.282,.466,.619,.736,.821,.881,.921,.949,.967,.979,1)',
  graphic:'.28s linear(0,.101,.297,.497,.663,.788,.874,.929,.964,.984,.994,.999,1)',
  soft:'.5s linear(0,.102,.302,.506,.677,.803,.889,.944,.976,.993,1.001,1.005,1)'
};
function toggle(stage){
  const button=stage.querySelector('button');
  const status=stage.querySelector('[role=status]');
  button.onclick=()=>{
    const on=button.getAttribute('aria-pressed')!=='true';
    button.setAttribute('aria-pressed',String(on));
    stage.querySelector('.ms-art').classList.toggle('ms-on',on);
    if(status)status.textContent=on?status.dataset.on:status.dataset.off;
  };
}
function adjust(stage){
  const input=stage.querySelector('input');
  const count=stage.querySelector('.ms-count');
  input.oninput=()=>{
    const value=input.value+input.dataset.unit;
    input.setAttribute('aria-valuetext',value);
    stage.querySelector('.ms-value').textContent=value;
    stage.querySelector('.ms-art').style.setProperty('--v',input.value);
    if(count)count.textContent=input.value;
  };
  input.oninput();
}
function study({id,s,c,n,d,fit,art,css,label,range,run,states}){
  const [min,max,v,unit]=range||[];
  const control=range
    ? `<label class="ms-control"><span>${label}</span><input type="range" min="${min}" max="${max}" value="${v}" data-unit="${unit}" aria-valuetext="${v}${unit}" aria-label="${label}"><span aria-hidden="true" class="ms-value">${v}${unit}</span></label>`
    : `<button type="button" aria-pressed="false">${label}</button>`;
  const status=states?`<span role="status" data-off="${states[0]}" data-on="${states[1]}">${states[0]}</span>`:'';
  const spring=drop[s]||drop.soft;
  UIC.push({id,c,s,n,d,fit,input:range?'kéo / phím mũi tên':'chạm / Enter / Space',
    html:`<div class="ms-lab ms-${id}"><div class="ms-sample"><div class="ms-art" aria-hidden="true"${range?' style="--v:'+v+'"':''}>${art}</div>${control}${status}</div></div>`,
    cssParts:[base,`
.ms-${id}{--drop:.35s var(--ease)}
@supports (transition-timing-function:linear(0,1)){.ms-${id}{--drop:${spring}}}
`+css],
    get css(){return this.cssParts.join('\n')},
    run:run||(range?adjust:toggle)
  });
}

/* Dot · lưới in, lỗ xé, đèn lật, nhịp theo ngày. */
study({
  id:'dot-rosette',s:'dot',c:'g-bg',n:'Hoa văn tram in hai lớp',
  d:'Xoay lớp chấm thứ hai để đổi kích thước hoa văn giao thoa mà không di chuyển lớp gốc.',
  fit:['Nền bìa đĩa hoặc poster in thử','Đặt dưới chữ nhỏ hoặc dùng làm nền cuộn liên tục'],
  art:'<i></i><i></i>',label:'Góc in',range:[0,45,9,'°'],
  css:`.ms-dot-rosette{background:var(--acc)}
.ms-dot-rosette .ms-art{width:min(100%,156px);aspect-ratio:1;border-radius:50%;overflow:hidden;background:var(--paper);box-shadow:0 0 0 6px var(--paper),0 0 0 7px var(--dark)}
.ms-dot-rosette i{position:absolute;inset:-25%;background:radial-gradient(circle,var(--dark) 1.65px,transparent 1.95px) center/6px 6px}
.ms-dot-rosette i+i{background-image:radial-gradient(circle,var(--bg) 1.75px,transparent 2px);transform:rotate(calc(var(--v)*1deg));mix-blend-mode:multiply}
@media(forced-colors:active){
.ms-dot-rosette .ms-art{forced-color-adjust:none;background:Canvas;--dark:CanvasText;--bg:CanvasText}
.ms-dot-rosette i+i{mix-blend-mode:normal}}`
});

study({
  id:'dot-tear',s:'dot',c:'g-card',n:'Cuống vé tách theo hàng chấm',
  d:'Tách cuống vé theo đường đục lỗ. Bấm lần nữa để ráp lại.',
  fit:['Vé triển lãm, xem thử thao tác xé phiếu','Xác nhận thanh toán hoặc vé dùng một lần thật'],
  art:`<div><small>VÉ VÀO CỬA</small><strong>Đêm in</strong><code>№ 038 · A12</code></div><b>038</b>`,
  label:'Tách cuống vé',
  css:`.ms-dot-tear{background:radial-gradient(circle, color-mix(in srgb,var(--ink) 22%,transparent) 1px,transparent 1.4px) 0 0/9px 9px,var(--dark)}
.ms-dot-tear .ms-art{grid-template-columns:73% 27%;transform:rotate(-6deg);color:var(--dark);width:88%}
.ms-dot-tear .ms-art>*{display:grid;width:100%;height:80%;align-content:center;gap:5px;padding-inline:12px;border-radius:8px;background:var(--paper)}
.ms-dot-tear strong{font:900 clamp(1.4rem,5vw,2rem)/1.1 system-ui}
.ms-dot-tear .ms-art b{padding:0;place-content:center;background:var(--signal);color:var(--dark);border-inline-start:4px dotted var(--dark);font:800 1.35rem monospace;transition:transform var(--drop)}
.ms-dot-tear .ms-on b{transform:translate(24%,10%) rotate(15deg)}`
});

const heart=['01100110','11111111','11111111','11111111','01111110','00111100','00011000'];
study({
  id:'dot-favorite',s:'dot',c:'g-fb',n:'Dấu yêu thích trên bảng lật',
  d:'Các đĩa tròn lật mặt theo đường chéo, từ viền trái tim đến phần ruột.',
  fit:['Yêu thích trong bộ sưu tập','Báo lỗi hay cảnh báo cần đọc tức thì'],
  label:'Yêu thích',
  art:svg(heart.map((row,y)=>[...row].map((bit,x)=>{
    const edge=bit==='1'&&[row[x-1],row[x+1],heart[y-1]?.[x],heart[y+1]?.[x]].some(b=>b!=='1');
    return `<circle cx="${57+x*18}" cy="${18+y*18}" r="7.5" fill="${edge?'var(--signal)':'var(--paper)'}" opacity="${edge?1:.18}" ${bit==='1'?'class="ms-disc"':''} style="transition-delay:${(x+y)*14}ms"/>`;
  }).join('')).join('')),
  css:`.ms-dot-favorite .ms-disc{transform-box:fill-box;transform-origin:center;transition-property:transform,opacity;transition-duration:.32s,.18s;transition-timing-function:var(--ease)}
.ms-dot-favorite .ms-on .ms-disc{transform:rotateY(180deg);opacity:1;fill:var(--signal)}`
});

study({
  id:'dot-week',s:'dot',c:'g-mobile',n:'Vòng chấm bảy ngày',
  d:'Chọn số ngày hoàn thành. Bảy hạt lần lượt nở quanh con số chính.',
  fit:['Theo dõi thói quen trong tuần','Lịch cần phân biệt chính xác ngày nào đã hoàn thành'],
  label:'Đã tập',range:[0,7,4,' ngày'],
  art:svg(repeat(7,i=>{
    const t=i*2*Math.PI/7;
    return `<g transform="translate(${120+55*Math.sin(t)} ${72-55*Math.cos(t)})"><circle r="12" fill="none" stroke="var(--paper)"/><circle r="9" fill="var(--signal)" style="--i:${i}"/></g>`;
  }))+'<b><span class="ms-count">4</span>/7</b>',
  css:`.ms-dot-week .ms-art b{position:absolute;font:800 1.65rem system-ui;font-variant-numeric:tabular-nums}
.ms-dot-week circle+circle{transform:scale(clamp(0,calc(var(--v) - var(--i)),1));transition:transform var(--drop)}`
});

/* Glass · minh hoạ vịnh biển dùng lại ở các mặt cắt quang học. */
const bay=svg(`<path fill="var(--bg)" d="M0 0h240v144H0z"/>
<circle cx="151" cy="50" r="36" fill="var(--ink)"/>
<path fill="var(--dark)" d="M0 88 0 62 36 25 64 53 79 46 130 93 209 51 240 68V144H0Z"/>
<path fill="var(--acc)" d="M0 88Q51 102 120 88T240 88V144H0Z"/>
<path fill="var(--dark)" d="M123 107h55l-9 6h-37zM149 63v40h-24z"/>
<path fill="var(--paper)" d="M152 51v52h28z"/>
<path stroke="var(--bg)" stroke-width="2" d="M30 112h43m32 9h63m-36 6h50m-12 5h-18m47-22h29"/>`);
const pane=`.ms-pane{background:var(--paper);border:1px solid var(--paper);border-radius:18px;box-shadow:inset 0 2px 4px var(--paper),0 12px 20px color-mix(in srgb,var(--dark) 18%,transparent)}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
.ms-pane{background:color-mix(in srgb,var(--paper) 24%,transparent);-webkit-backdrop-filter:blur(9px) saturate(1.4);backdrop-filter:blur(9px) saturate(1.4)}}
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more),(forced-colors:active){
.ms-pane{background:var(--paper);-webkit-backdrop-filter:none;backdrop-filter:none}}`;

study({
  id:'glass-shutter',s:'glass',c:'g-img',n:'Cửa kính mờ trượt ngang',
  d:'Trượt cửa để so nét vẽ với vùng bị tán sáng. Khi thiếu bộ lọc, cửa trở thành tấm chắn đặc.',
  fit:['Hướng dẫn chỉnh độ nét hoặc hé lộ ảnh','Ẩn dữ liệu nhạy cảm bằng lớp mờ'],
  label:'Mở cửa',range:[0,100,53,'%'],art:bay+'<i class="ms-pane"></i>',
  css:pane+`
.ms-glass-shutter{background:color-mix(in oklab,var(--dark) 75%,var(--bg))}
.ms-glass-shutter .ms-art{overflow:hidden;border-radius:18px}
.ms-glass-shutter i{position:absolute;inset:0;transform:translateX(calc(var(--v)*1%))}
.ms-glass-shutter i:after{content:"";position:absolute;inset:38% auto 38% 7px;border-inline-start:4px solid var(--dark);border-radius:4px}`
});

study({
  id:'glass-planes',s:'glass',c:'g-3d',n:'Bản vẽ tách lớp kính',
  d:'Tách nền, lưới căn và mặt đánh dấu theo chiều sâu để đọc cấu tạo một biểu tượng.',
  fit:['Sơ đồ cấu tạo sản phẩm, thuyết trình thiết kế','So kích thước hoặc khoảng cách đúng tỉ lệ'],
  label:'Tách ba lớp',
  art:'<i></i><i class="ms-pane"></i><i class="ms-pane"></i>',
  css:pane+`
.ms-glass-planes{background:radial-gradient(ellipse at 50% 40%,var(--bg),var(--dark) 85%)}
.ms-glass-planes i{position:absolute;width:49%;aspect-ratio:1;transform:translateY(var(--lift)) scaleY(.52) rotate(45deg);transition:transform var(--drop)}
.ms-glass-planes i:first-child{--lift:10%;background:var(--ink);border-radius:18px;box-shadow:5px 5px var(--dark)}
.ms-glass-planes i:nth-child(2){--lift:0%;background-image:linear-gradient(var(--dark) 1px,transparent 1px),linear-gradient(90deg,var(--dark) 1px,transparent 1px);background-size:20% 20%}
.ms-glass-planes i:last-child{--lift:-10%;display:grid;place-items:center}
.ms-glass-planes i:last-child:before{content:"";width:42%;height:42%;border:9px solid var(--dark);border-radius:50%}
.ms-glass-planes .ms-on i:first-child{--lift:30%}
.ms-glass-planes .ms-on i:last-child{--lift:-30%}`
});

study({
  id:'glass-pass',s:'glass',c:'g-mobile',n:'Thẻ lên tàu trong bao kính',
  d:'Nhấc vé khỏi túi mờ để thấy giờ và cửa lên tàu. Giữ thông tin trên giấy, không trên kính.',
  fit:['Ví vé minh hoạ trên điện thoại','Thông tin khẩn cấp phải hiện sẵn'],
  label:'Nhấc vé',states:['Hạ Long','Hạ Long, 07:30, cửa 04'],
  art:'<div><b>Hạ Long</b><small>07:30 · Cửa 04</small></div><i class="ms-pane"></i>',
  css:pane+`
.ms-glass-pass{background:repeating-radial-gradient(circle at 0% 100%,transparent 0 16px,color-mix(in srgb,var(--paper) 16%,transparent) 17px 18px),var(--bg)}
.ms-glass-pass .ms-art div{position:absolute;top:24%;width:72%;height:68%;border-radius:12px;padding:6px 12px;background:linear-gradient(100deg,var(--paper) 86%,var(--ink) 86%);color:var(--dark);transition:transform var(--drop)}
.ms-glass-pass b{display:block;font-size:1.25rem}
.ms-glass-pass small{font-size:.85rem}
.ms-glass-pass .ms-on div{transform:translateY(-46%) rotate(-4deg)}
.ms-glass-pass i{position:absolute;inset:48% 8% 0}
.ms-glass-pass i:before{content:"";position:absolute;inset:12px 10%;border-block-start:2px dashed var(--paper)}`
});

study({
  id:'glass-prism',s:'glass',c:'g-card',n:'Lăng kính đổi tiêu cự',
  d:'Một dải kính phóng lớn lát cắt giữa tranh. Các mép giữ nguyên làm mốc so sánh.',
  fit:['Bìa tranh, minh hoạ quang học','Kiểm tra ảnh cần độ phóng đại chính xác'],
  label:'Phóng đại lát cắt',
  art:bay+'<div>'+bay+'</div>',
  css:`.ms-glass-prism{background:var(--acc)}
.ms-glass-prism .ms-art{overflow:hidden;border-radius:16px;box-shadow:0 12px 25px color-mix(in srgb,var(--dark) 24%,transparent)}
.ms-glass-prism .ms-art div{position:absolute;inset:0 23% 0 49%;overflow:hidden}
.ms-glass-prism .ms-art div svg{position:absolute;left:-175%;width:357.143%;max-width:none;transform-origin:63% 55%;transform:scale(1.14);transition:transform var(--drop)}
.ms-glass-prism .ms-on div svg{transform:scale(1.85)}
.ms-glass-prism .ms-art div:after{content:"";position:absolute;inset:0;box-shadow:inset 3px 0 var(--paper),inset -2px 0 var(--dark);background:linear-gradient(90deg,var(--paper),transparent 12% 76%,color-mix(in srgb,var(--dark) 45%,transparent) 96%,var(--paper))}`
});

/* Liquid · khúc xạ, bảo toàn thể tích và sức căng bề mặt. */
study({
  id:'liquid-tide',s:'liquid',c:'g-img',n:'Vệt nước khúc xạ trên tranh',
  d:'Lăn vệt nước qua cánh buồm. Hai kênh nhiễu bẻ nét vẽ trong dải nước, không lọc chữ.',
  fit:['Minh hoạ nước trên cửa tàu','Dùng bộ lọc trên toàn trang hoặc ảnh có chữ cần đọc'],
  label:'Mực nước',range:[0,100,47,'%'],
  art:bay+'<div>'+bay.replace('<path',`<defs><filter id="ms-tide-filter" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".021 .085" numOctaves="2" result="ripples"/><feDisplacementMap in="SourceGraphic" in2="ripples" scale="17" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#ms-tide-filter)"><path`).replace('</svg>','</g></svg>')+'</div>',
  css:`.ms-liquid-tide .ms-art{overflow:hidden;border-radius:16px}
.ms-liquid-tide .ms-art div{position:absolute;inset:0;clip-path:inset(calc(100% - var(--v)*1%) 0 0);background:var(--bg)}
.ms-liquid-tide .ms-art div:after{content:"";position:absolute;inset:0;background:color-mix(in srgb,var(--ink) 18%,transparent);border-block-start:2px solid var(--paper);transform:translateY(calc(100% - var(--v)*1%))}`
});

study({
  id:'liquid-decant',s:'liquid',c:'g-data',n:'San chất lỏng giữa hai bình',
  d:'Chia 100 ml giữa hai bình cùng tiết diện. Mực bên này tăng đúng bằng phần bên kia mất.',
  fit:['Giải thích phân bổ một tổng cố định','Đo liều hoặc định lượng thực tế'],
  label:'Bình phải',range:[0,100,35,' ml'],
  art:'<i></i><b>100 ml</b><i></i>',
  css:`.ms-liquid-decant .ms-art{grid-template-columns:1fr auto 1fr;gap:10px}
.ms-liquid-decant i{position:relative;overflow:hidden;width:78%;height:88%;border:3px solid var(--paper);border-top:none;border-radius:0 0 16px 16px}
.ms-liquid-decant i:before,.ms-liquid-decant i:after{content:"";position:absolute;inset:0}
.ms-liquid-decant i:before{background:linear-gradient(var(--paper) 3px,var(--ink) 3px,var(--bg));transform:translateY(calc(var(--v)*1%));transition:transform .2s var(--ease)}
.ms-liquid-decant i:last-child:before{transform:translateY(calc(100% - var(--v)*1%))}
.ms-liquid-decant i:after{inset:0 75% 0 0;background:repeating-linear-gradient(0deg,var(--paper) 0 2px,transparent 2px 10%)}
@media(forced-colors:active){
.ms-liquid-decant i:before{forced-color-adjust:none;background:CanvasText}}`
});

study({
  id:'liquid-seal',s:'liquid',c:'g-fb',n:'Đóng dấu sáp mềm',
  d:'Giọt sáp dẹt thành con dấu. Vết khắc chỉ rõ khi sáp dàn ra.',
  fit:['Lưu thiệp, xác nhận thư mời','Ký số hoặc chứng thực pháp lý'],
  label:'Đóng dấu',
  art:svg(`<g fill="var(--bg)">${repeat(10,i=>`<ellipse cx="120" cy="72" rx="65" ry="${45+i%3*3}" transform="rotate(${i*18} 120 72)"/>`)}</g><circle cx="120" cy="72" r="50" fill="var(--bg)" stroke="var(--dark)" stroke-width="3"/><circle cx="120" cy="72" r="46" fill="none" stroke="var(--ink)" stroke-width="2"/><path stroke="var(--paper)" stroke-width="8" fill="none" stroke-linecap="round" d="m96 70 16 16 30-31"/>`),
  css:`.ms-liquid-seal{background:repeating-linear-gradient(-35deg,var(--acc) 0 20px,var(--paper) 20px 21px)}
.ms-liquid-seal svg{transform:scale(.58,.74);transition:transform var(--drop);filter:drop-shadow(0 6px 3px color-mix(in srgb,var(--dark) 34%,transparent))}
.ms-liquid-seal .ms-on svg{transform:none}
.ms-liquid-seal svg>*:not(g){opacity:0;transition:opacity .2s ease}
.ms-liquid-seal .ms-on svg>*{opacity:1;transition-delay:.14s}`
});

study({
  id:'liquid-bridge',s:'liquid',c:'g-mobile',n:'Cầu chất lỏng co đứt',
  d:'Kéo hai giọt ra xa. Cổ nối hẹp dần, đứt ở ngưỡng rồi liền lại khi kéo về.',
  fit:['Thử ngưỡng tách nhóm bằng cử chỉ','Nút xoá hoặc thao tác không thể hoàn tác'],
  label:'Khoảng tách',range:[0,100,42,'%'],
  art:svg(`<g fill="var(--ink)"><path/><circle cy="72" r="36"/><circle cy="72" r="36"/></g><g fill="var(--paper)"><ellipse cy="56" rx="10" ry="5"/><ellipse cy="56" rx="10" ry="5"/></g>`),
  css:`.ms-liquid-bridge{background:radial-gradient(ellipse at bottom,var(--bg),var(--dark))}`,
  run(stage){
    const input=stage.querySelector('input'),dots=stage.querySelectorAll('circle'),glints=stage.querySelectorAll('ellipse');
    input.oninput=()=>{
      const value=+input.value, a=120-value*.8, b=240-a, r=Math.max(0,36-value*.5);
      const text=value+'%';
      input.setAttribute('aria-valuetext',text+(r?' · nối':' · tách'));
      stage.querySelector('.ms-value').textContent=text;
      [a,b].forEach((x,i)=>{
        dots[i].setAttribute('cx',x);
        glints[i].setAttribute('cx',x-10);
      });
      stage.querySelector('path').setAttribute('d',r?
        `M${a} 36 C${a+28} 36 96 ${72-r} 120 ${72-r} S${b-28} 36 ${b} 36 V108 C${b-28} 108 144 ${72+r} 120 ${72+r} S${a+28} 108 ${a} 108Z`:'');
    };
    input.oninput();
  }
});

/* Flow · một thông số điều khiển cả bó đường. */
study({
  id:'flow-loom',s:'flow',c:'g-bg',n:'Khung cửi đổi chiều sợi',
  d:'Xoay một đầu bó sợi. Các đường cong thu vào eo rồi mở ra thành một mặt lụa.',
  fit:['Hình nền nhận diện cho triển lãm dệt','Vùng chữ dài hoặc giao diện cần ít chi tiết'],
  label:'Độ xoắn',range:[0,100,80,'%'],
  art:svg(`<g fill="none" stroke-width="1.45">${repeat(29,i=>`<path stroke="${i%4===0?'var(--paper)':i<14?'var(--ink)':'var(--acc)'}"/>`)}</g>`),
  css:`.ms-flow-loom{background:linear-gradient(30deg,var(--dark) 10%,var(--bg) 160%)}
.ms-flow-loom .ms-sample{width:min(96%,286px)}
.ms-flow-loom .ms-control{width:88%}`,
  run(stage){
    const input=stage.querySelector('input'),paths=stage.querySelectorAll('path');
    input.oninput=()=>{
      const t=input.value/100;
      input.setAttribute('aria-valuetext',input.value+'%');
      stage.querySelector('.ms-value').textContent=input.value+'%';
      paths.forEach((path,i)=>{
        const y=16+i*4, end=y+(144-2*y)*t;
        path.setAttribute('d',`M0 ${y} C84 ${y-68} 156 ${end+68} 240 ${end}`);
      });
    };
    input.oninput();
  }
});

study({
  id:'flow-echo',s:'flow',c:'g-fb',n:'Sóng âm thu về tâm',
  d:'Sáu cung hai bên khép vào nhau khi tắt micrô. Vạch chéo vẫn hiện ở chế độ giảm chuyển động.',
  fit:['Phản hồi nút tắt micrô trong cuộc gọi','Chỉ báo mức thu âm thực tế'],
  label:'Tắt micrô',
  art:svg(`<g fill="none" stroke="var(--paper)" stroke-linecap="round" stroke-width="5"><rect x="106" y="32" width="28" height="54" rx="14"/><path d="M93 68a27 27 0 0 0 54 0M120 96v16m-13 0h26"/>
${repeat(6,i=>{
  const sign=i%2?1:-1, k=Math.floor(i/2), h=16+12*k;
  return `<path class="ms-arc" style="--i:${k}" stroke="var(--signal)" d="M${120+sign*(43+17*k)} ${68-h}q${sign*(12+6*k)} ${h} 0 ${2*h}"/>`;
})}<path class="ms-mute" d="M83 30l74 82" stroke="var(--signal)" stroke-width="9"/></g>`),
  css:`.ms-flow-echo path{transform-origin:120px 68px;transition:transform var(--drop),opacity .2s ease}
.ms-flow-echo .ms-arc{transition-delay:calc(var(--i)*40ms)}
.ms-flow-echo .ms-mute,.ms-flow-echo .ms-on .ms-arc{opacity:0;transform:scale(.35)}
.ms-flow-echo .ms-on .ms-mute{opacity:1;transform:none}`
});

study({
  id:'flow-fan',s:'flow',c:'g-card',n:'Quạt giấy bung theo nếp',
  d:'Mở nan quạt quanh một chốt. Nan xa xoay thêm một góc và dừng muộn hơn nan gần.',
  fit:['Thẻ mời sự kiện mùa hè, bộ sưu tập hoa văn','Hiển thị nhiều hành động điều hướng bằng nan nhỏ'],
  label:'Mở quạt',
  art:svg(repeat(13,i=>`<g style="--i:${i};--a:${i-6}"><path fill="${i%2?'var(--acc)':'var(--paper)'}" d="M120 128 109 23Q120 20 131 23Z"/><path stroke="var(--dark)" stroke-width="2" d="M120 128 109 23"/><path fill="var(--bg)" d="M110 32h20l-1 13h-18z"/><circle fill="var(--ink)" cx="120" cy="57" r="4"/></g>`)+
    '<circle cx="120" cy="128" r="7" fill="var(--dark)" stroke="var(--ink)" stroke-width="3"/>'),
  css:`.ms-flow-fan{background:radial-gradient(ellipse at bottom,var(--bg),var(--dark))}
.ms-flow-fan g{transform-origin:120px 128px;transform:rotate(calc(var(--a)*2deg));transition:transform var(--drop);transition-delay:calc(var(--i)*12ms)}
.ms-flow-fan .ms-on g{transform:rotate(calc(var(--a)*11deg))}`
});

study({
  id:'flow-fingerprint',s:'flow',c:'g-mobile',n:'Dòng vân tay theo lực kéo',
  d:'Tô từng đường vân bằng độ dài nét chuẩn hoá. Đây là minh hoạ, không đọc dữ liệu sinh trắc.',
  fit:['Giới thiệu tính năng bảo mật trên điện thoại','Thay xác nhận đăng nhập của thiết bị'],
  label:'Quét mẫu',range:[0,100,60,'%'],
  art:svg(`<g stroke-width="3.5" fill="none" stroke-linecap="round">${repeat(9,i=>{
    const x=56-i*6,y=76+i*2;
    const d=`M${120-x} ${y+i*3}v-18a${x} ${x} 0 0 1 ${x*2} 0q0 ${27+i*2} ${-14+i} ${44-i}`;
    return `<path d="${d}" stroke="var(--paper)" opacity=".2"/><path d="${d}" pathLength="100" stroke="var(--signal)" stroke-dasharray="100 100"/>`;
  })}</g>`),
  css:`.ms-flow-fingerprint path[pathLength]{stroke-dashoffset:calc(100 - var(--v))}`
});

/* Đợt 5 · mỗi nhóm một phản hồi mới, không gọi dịch vụ bên ngoài. */
study({
  id:'neon-detour',s:'neon',c:'g-data',n:'Đổi tuyến trên sơ đồ đêm',
  d:'Đổi từ lối qua cầu sang đường vòng ven sông. Cả hình dạng và nhãn đoạn đường đều thay đổi.',
  fit:['Minh hoạ tuyến thay thế trên bản đồ','Dẫn đường trực tiếp hay suy ra khoảng cách thật'],
  label:'Đi đường vòng',states:['Qua cầu','Ven sông'],
  art:svg(`<g fill="none" stroke-linecap="round"><path d="M0 26L95 81 240 12M0 79l106-56 134 70M26 144 182 0M230 144 75 0M0 119l240-90" stroke="var(--paper)" opacity=".15" stroke-width="6"/>
<path d="M105 0q57 36 16 76t11 68" stroke="var(--paper)" stroke-width="13" opacity=".3"/>
<g stroke="var(--signal)" stroke-width="5"><path class="ms-direct" pathLength="100" d="M22 84 75 55 123 80 210 34"/><path class="ms-long" pathLength="100" d="M22 84 78 115 115 113 178 82 210 34"/></g></g>
<g fill="var(--paper)" stroke="var(--dark)" stroke-width="3"><circle cx="22" cy="84" r="7"/><circle cx="210" cy="34" r="7"/></g>`)+
    '<b>Qua cầu</b><b>Ven sông</b>',
  css:`.ms-neon-detour .ms-art b{position:absolute;top:0;left:0}
.ms-neon-detour .ms-art b+b,.ms-neon-detour .ms-on b:first-of-type{display:none}
.ms-neon-detour .ms-on b+b{display:block}
.ms-neon-detour path[pathLength]{stroke-dasharray:100 100;filter:drop-shadow(0 0 4px var(--ink));transition:stroke-dashoffset .45s var(--ease)}
.ms-neon-detour .ms-long,.ms-neon-detour .ms-on .ms-direct{stroke-dashoffset:100}
.ms-neon-detour .ms-on .ms-long{stroke-dashoffset:0}`
});

study({
  id:'graphic-envelope',s:'graphic',c:'g-fb',n:'Thư mới bật khỏi phong bì',
  d:'Lật nắp, rút thiệp rồi gập lại. Không gửi thư hay xin quyền thông báo.',
  fit:['Hộp thư, xem trước lời mời','Giấu hạn thanh toán trong hiệu ứng'],
  label:'Mở thư',
  art:'<i></i><b>Thư mời</b><i></i>',
  css:`.ms-graphic-envelope{background:var(--ink)}
.ms-graphic-envelope .ms-art{perspective:600px}
.ms-graphic-envelope .ms-art:before,.ms-graphic-envelope i{content:"";position:absolute;inset:38% 17% 4%;background:var(--dark)}
.ms-graphic-envelope i:first-child{background:var(--bg);clip-path:polygon(0 0,100% 0,50% 61%);transform-origin:top;transition:transform var(--drop);z-index:1}
.ms-graphic-envelope b{position:absolute;inset:41% 21% 9%;padding:12px;background:var(--paper);color:var(--dark);font:italic 700 1.35rem Georgia,serif;transition:transform var(--drop)}
.ms-graphic-envelope i:last-child{background:var(--acc);clip-path:polygon(0 0,50% 54%,100% 0,100% 100%,0 100%)}
.ms-graphic-envelope .ms-on i:first-child{transform:rotateX(180deg);z-index:0}
.ms-graphic-envelope .ms-on b{transform:translateY(-65%) rotate(-5deg);transition-delay:.12s}`
});

study({
  id:'clay-sprout',s:'clay',c:'g-fb',n:'Mầm đất sét nở lá',
  d:'Thân vươn lên trước, hai lá đất sét bung theo hai hướng khi đạt mốc.',
  fit:['Minh hoạ hoàn thành bài học đầu tiên','Cảnh báo lỗi hoặc thông báo khẩn'],
  label:'Nảy mầm',
  art:'<i></i><i></i><i></i><b></b>',
  css:`.ms-clay-sprout{background:color-mix(in oklab,var(--paper) 80%,var(--ink))}
.ms-clay-sprout .ms-art>*{position:absolute;background:var(--ink);box-shadow:inset 5px 5px 10px color-mix(in srgb,var(--paper) 60%,transparent),inset -6px -7px 12px color-mix(in srgb,var(--dark) 30%,transparent),0 8px 9px color-mix(in srgb,var(--dark) 14%,transparent)}
.ms-clay-sprout i{bottom:34%;height:48%;width:6%;border-radius:20px;transform-origin:bottom;transform:scaleY(.38);transition:transform var(--drop)}
.ms-clay-sprout i+i{width:28%;height:34%;bottom:45%;border-radius:12px 90% 12px 90%;transform-origin:bottom right;right:50%;transform:translateY(28%) scale(.42);transition-delay:.08s}
.ms-clay-sprout i:nth-child(3){right:auto;left:50%;transform-origin:bottom left;border-radius:90% 12px 90% 12px;transition-delay:.16s}
.ms-clay-sprout .ms-on i{transform:none}
.ms-clay-sprout .ms-on i:nth-child(3){transform:translateY(-35%)}
.ms-clay-sprout .ms-art b{bottom:2%;width:46%;height:38%;background:var(--bg);border-radius:14px 14px 48px 48px}`
});

study({
  id:'metal-mix',s:'metal',c:'g-data',n:'Núm kim loại chỉnh âm sắc',
  d:'Kim trên núm xoay qua hai phía của vạch 0 dB. Điều chỉnh mô phỏng, không phát âm thanh.',
  fit:['Bộ chỉnh âm, minh hoạ tăng giảm âm trầm','Thay máy đo âm lượng thật'],
  label:'Âm trầm',range:[-12,12,3,' dB'],
  art:svg(repeat(25,i=>`<path transform="rotate(${(i-12)*11} 120 75)" d="M120 5v${i%3?5:11}" stroke="${i===12?'var(--ink)':'var(--paper)'}" stroke-width="${i%3?1:3}"/>`))+'<i></i>',
  css:`.ms-metal-mix i{position:absolute;top:16%;width:43%;aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(transparent 0 2px,color-mix(in srgb,var(--dark) 9%,transparent) 2px 3px),conic-gradient(from 20deg,var(--paper),var(--dark),var(--paper),var(--acc),var(--dark),var(--paper));box-shadow:0 8px 0 color-mix(in srgb,var(--dark),var(--paper) 25%),0 14px 20px var(--dark)}
.ms-metal-mix i:after{content:"";position:absolute;inset:3% 47% 69%;border-radius:5px;background:var(--dark);border:1px solid var(--paper);transform-origin:50% 168%;transform:rotate(calc(var(--v)*11deg))}`
});

study({
  id:'holo-widget',s:'holo',c:'g-mobile',n:'Vé hội viên đổi ánh',
  d:'Nghiêng tem để xem dải phản quang lướt qua huy hiệu. Mã hội viên nằm ngoài vùng đổi ánh.',
  fit:['Widget hội viên, ví điểm thưởng','Xác minh danh tính hoặc thay tem chống giả'],
  label:'Độ nghiêng',range:[-24,24,8,'°'],
  art:'<div><small>HỘI VIÊN</small><b>№ 2027</b><i></i></div>',
  css:`.ms-holo-widget{background:linear-gradient(135deg,var(--bg),var(--dark))}
.ms-holo-widget .ms-art div{position:absolute;inset:6%;border-radius:16px;background:var(--paper);color:var(--dark);display:grid;align-content:center;padding:7%;border:2px solid var(--ink);transform:perspective(480px) rotateY(calc(var(--v)*1deg));box-shadow:0 12px 18px color-mix(in srgb,var(--dark) 24%,transparent)}
.ms-holo-widget .ms-art b{font:700 1.2rem monospace}
.ms-holo-widget i{position:absolute;right:7%;width:36%;aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(transparent 0 3px,var(--paper) 4px),linear-gradient(115deg,var(--bg),var(--ink),var(--acc),var(--bg),var(--ink));background-size:auto,300% 100%;background-position:center,calc(50% + var(--v)*2%) center;filter:hue-rotate(calc(var(--v)*6deg))}
@media(forced-colors:active){
.ms-holo-widget i{forced-color-adjust:none;--paper:Canvas;--bg:CanvasText;--ink:Canvas;--acc:CanvasText;filter:none}}`
});

study({
  id:'grain-index',s:'grain',c:'g-card',n:'Lật thẻ mục lục giấy hạt',
  d:'Gạt thẻ đầu để đọc tiêu đề chương kế tiếp. Chất hạt chỉ phủ trên giấy, dưới chữ.',
  fit:['Xem trước cẩm nang ngắn','Thay mục lục có liên kết của tài liệu dài'],
  label:'Xem chương sau',states:['Chương 1: Dựng lưới','Chương 2: Phối màu'],
  art:'<div>02<b>Phối màu</b></div><div>01<b>Dựng lưới</b></div>',
  css:`.ms-grain-index{background:var(--bg)}
.ms-grain-index .ms-art{perspective:550px}
.ms-grain-index .ms-art div{position:absolute;inset:8% 11%;background:radial-gradient(circle,color-mix(in srgb,var(--dark) 20%,transparent) .55px,transparent .8px) 0 0/3px 4px,var(--paper);color:var(--dark);padding:8%;font:700 1rem monospace;box-shadow:0 5px 12px color-mix(in srgb,var(--dark) 20%,transparent);transform:rotate(5deg);transition:transform var(--drop)}
.ms-grain-index .ms-art b{display:block;border-top:2px solid;padding-top:.3rem;font:700 1.45rem Georgia,serif}
.ms-grain-index .ms-art div+div{transform:rotate(-4deg);transform-origin:top;background-color:color-mix(in oklab,var(--paper) 70%,var(--ink))}
.ms-grain-index .ms-on div{transform:none}
.ms-grain-index .ms-on div+div{transform:rotateX(90deg);opacity:0;transition:transform var(--drop),opacity .2s .18s}`
});

study({
  id:'soft-access',s:'soft',c:'g-fb',n:'Mở khoá quyền sửa',
  d:'Quai khoá nhấc lên khi bật quyền sửa mẫu. Nút giữ trạng thái để đọc bằng bàn phím.',
  fit:['Xem trước quyền thành viên trên trang quản trị','Thực thi phân quyền thật chỉ ở giao diện'],
  label:'Cho phép sửa',
  art:svg(`<path d="M91 80V52a29 29 0 0 1 58 0v28" fill="none" stroke="var(--dark)" stroke-width="12" stroke-linecap="round"/>
<rect x="66" y="62" width="108" height="73" rx="22" fill="var(--dark)"/>
<g fill="var(--paper)"><circle cx="120" cy="92" r="9"/><rect x="116" y="92" width="8" height="22" rx="4"/></g>`),
  css:`.ms-soft-access{background:color-mix(in oklab,var(--ink) 30%,var(--paper))}
.ms-soft-access path{transform-origin:91px 68px;transition:transform var(--drop)}
.ms-soft-access .ms-on path{transform:translateY(-8px) rotate(-28deg)}`
});
}
