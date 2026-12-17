/* A live interaction and its UX guidance share one id and one working preview. */
{
const base=`
.mai-demo{
  --mai-ground:color-mix(in srgb,var(--bg) 42%,var(--dark));
  --mai-type:color-mix(in srgb,var(--bg) 10%,var(--dark));
  --mai-card:color-mix(in srgb,var(--acc) 32%,var(--paper));
  --mai-highlight:color-mix(in srgb,var(--ink) 38%,var(--paper));
  position:absolute;inset:0;display:grid;place-content:center;justify-items:center;isolation:isolate;overflow:hidden;font:600 14px/1.35 system-ui,sans-serif}
@supports (color:oklch(from red max(.76, l) c h)){
  .mai-demo{--mai-highlight:oklch(from var(--ink) max(.76, l) c h)}
}
.mai-demo *{box-sizing:border-box}
.mai-demo button{cursor:pointer;min-height:44px;border:none;font:inherit;padding:0}
.mai-demo :focus-visible{outline:3px solid currentColor;outline-offset:3px}
@media(prefers-reduced-motion:reduce){.mai-demo *,.mai-demo *::before,.mai-demo *::after{transition:none!important;animation:none!important}}
`;
const examples=[
  {
    id:'mai-tools',c:'g-mobile',s:'graphic',n:'Bảng công cụ hoa mai',
    d:'Chạm nhụy để xòe năm cánh, chọn công cụ vẽ rồi trở lại vùng làm việc.',
    fit:['Thanh công cụ nổi trên màn hình vẽ','Danh sách dài hoặc thao tác không thể hoàn tác'],
    pattern:{name:'Chọn công cụ theo cánh hoa',type:'mobile',w:'gap:4 btn:4 gap:4 =6/btn:4 icon:4 btn:4 =6/gap:2 btn:4 btn:4 gap:2 =6',
      ux:['Để nhãn nằm ngang ở mọi góc.','Sau khi chọn, thu cánh và trả tiêu điểm về tâm.','Phím Escape đóng mà không đổi công cụ.'],tags:['menu','radial','fab','hoa mai']},
    html:'<div class="mai-demo mai-tools"><div class="mai-wheel"><button type="button" aria-expanded="false" aria-label="Công cụ vẽ">+</button><div role="group" aria-label="Chọn công cụ" inert>'+
      ['Bút','Ảnh','Chữ','Màu','Tẩy'].map((name,i)=>'<button type="button" style="--angle:'+i*72+'deg">'+name+'</button>').join('')+
      '</div></div><output>Chạm để chọn công cụ</output></div>',
    css:base+`
.mai-tools{color:var(--paper);background:radial-gradient(color-mix(in srgb,var(--mai-ground) 82%,var(--ink)) 1px,transparent 1.5px) 50% 50% / 14px 14px,var(--mai-ground);gap:8px}
.mai-wheel{position:relative;width:210px;height:210px}
.mai-wheel button{position:absolute;top:50%;left:50%;border-radius:50%;width:56px;height:56px;margin:-28px;background:var(--mai-highlight);color:var(--mai-type)}
.mai-wheel>button{z-index:1;background:var(--mai-card);color:var(--mai-type);font-size:28px;box-shadow:0 4px 14px #54100840}
.mai-wheel>button[aria-expanded=true]{transform:rotate(45deg)}
.mai-wheel>button{transition:transform .25s}
.mai-wheel button:focus-visible{outline-color:white}
.mai-wheel [role=group] button{opacity:0;border-radius:48% 52% 45% 55%;transition:transform .36s cubic-bezier(.2,.86,.34,1.28),opacity .2s}
.mai-wheel [aria-expanded=true]+div button{opacity:1;transform:rotate(var(--angle)) translateY(-74px) rotate(calc(-1 * var(--angle)))}
.mai-wheel [role=group] button:is(:hover,:focus-visible){background:var(--mai-card)}
.mai-tools output{background:var(--mai-type);padding:2px 8px;border-radius:4px}
`,
    run(root){
      const hub=root.querySelector('.mai-wheel>button'),group=hub.nextElementSibling;
      function expand(open){
        hub.setAttribute('aria-expanded',String(open));
        group.inert=!open;
        if(!open)hub.focus({preventScroll:true});
      }
      hub.onclick=()=>expand(group.inert);
      group.onclick=ev=>{
        const tool=ev.target.closest('button');
        if(!tool)return;
        root.querySelector('output').textContent='Đã chọn: '+tool.textContent;
        expand(false);
      };
      root.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!group.inert)expand(false)});
    },
  },
  {
    id:'mai-mood',c:'g-data',s:'dot',n:'Nụ cười bằng chấm',
    d:'Kéo để đổi nét mặt và xem mức hài lòng tương ứng trước khi gửi đánh giá.',
    fit:['Đánh giá nhanh sau một lần dùng','Khảo sát cần thang đo trung tính'],
    pattern:{name:'Thanh đánh giá đổi nét mặt',type:'component',w:'gap:4 avatar:4 gap:4 =10/gap:2 title:8 gap:2 =4/line:12 =5',
      ux:['Ghép biểu cảm với cả số và nhãn chữ.','Dùng phím mũi tên để chỉnh từng mức.','Để người dùng sửa trước khi gửi.'],tags:['rating','slider','feedback','dot']},
    html:'<div class="mai-demo mai-mood"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="59" style="fill:var(--mai-highlight)"/><circle cx="42" cy="43" r="6"/><circle cx="78" cy="43" r="6"/>'+
      Array.from({length:11},(_,i)=>'<circle class="mai-smile" cx="'+(29+i*6.2)+'" cy="77" r="2.7"/>').join('')+
      '</svg><output>3 / 5 · Bình thường</output><input type="range" min="1" max="5" value="3" aria-label="Mức hài lòng"></div>',
    css:base+`
.mai-mood{background:var(--mai-card);color:var(--mai-type);gap:12px}
.mai-mood svg{width:128px;fill:var(--mai-type)}
.mai-mood .mai-smile{transition:transform .25s cubic-bezier(.18,.85,.24,1.24)}
.mai-mood input{height:44px;accent-color:var(--mai-type);width:min(220px,100%);margin:0;cursor:pointer}
`,
    run(root){
      const slider=root.querySelector('input'),dots=root.querySelectorAll('.mai-smile');
      slider.oninput=()=>{
        const value=+slider.value;
        const label=value+' / 5 · '+['Rất tệ','Chưa tốt','Bình thường','Hài lòng','Tuyệt vời'][value-1];
        slider.setAttribute('aria-valuetext',label);
        root.querySelector('output').textContent=label;
        dots.forEach((dot,i)=>dot.style.transform='translateY('+((value-3)*(6-12*((i-5)/5)**2))+'px)');
      };
      slider.oninput();
    },
  },
  {
    id:'mai-ticket',c:'g-card',s:'flow',n:'Cuống vé tách đôi',
    d:'Bấm soát vé để tách cuống theo đường chấm. Giữ lại thông tin ghế và cho phép hoàn tác.',
    fit:['Vé điện tử và xác nhận nhận quà','Thao tác tài chính hoặc xác thực vé thật'],
    pattern:{name:'Xác nhận bằng cuống vé',type:'component',w:'[sub title text]:9 img:3 =12/gap:2 btn:8 gap:2 =6',
      ux:['Chỉ đổi trạng thái khi người dùng xác nhận.','Không ẩn thông tin vé sau khi tách.','Hiện trạng thái bằng chữ và có nút hoàn tác.'],tags:['ticket','confirmation','undo','vé']},
    html:'<div class="mai-demo mai-pass"><div class="mai-ticket"><div><small>SUẤT 19:30</small><strong>Đêm hoa</strong><output>Ghế A12 · Chưa soát</output></div><span aria-hidden="true">A12</span></div><button type="button">Soát vé</button></div>',
    css:base+`
.mai-pass{background:var(--mai-type);color:var(--mai-type);gap:22px;grid-template-columns:min(88%,258px)}
.mai-ticket{position:relative;width:100%;display:grid;grid-template-columns:1fr 22%;filter:drop-shadow(0 8px 5px #160e0c45)}
.mai-ticket>div,.mai-ticket span{background:var(--mai-card);border-radius:8px}
.mai-ticket>div{display:grid;gap:9px;padding:15px 12px;align-content:center}
.mai-ticket small{letter-spacing:.1em;color:var(--mai-type)}
.mai-ticket strong{font:700 clamp(21px,4vw,28px)/1.1 Georgia,serif}
.mai-ticket output{font-size:12px}
.mai-ticket span{display:grid;place-items:center;background:var(--mai-highlight);border-left:3px dotted var(--mai-type);font:800 19px monospace;transform-origin:0 100%;transition:transform .55s cubic-bezier(.18,.75,.15,1),opacity .45s}
.mai-pass.is-used span{transform:translate(52px,96px) rotate(42deg);opacity:0}
.mai-pass.is-used .mai-ticket>div{transform:translateX(11%)}
.mai-ticket>div{transition:transform .4s .12s}
.mai-pass button{border-radius:22px;background:var(--mai-highlight);color:var(--mai-type);padding:0 20px}
.mai-pass button:focus-visible{outline-color:var(--mai-card)}
`,
    run(root){
      const pass=root.querySelector('.mai-pass'),action=pass.querySelector('button');
      action.onclick=()=>{
        const used=pass.classList.toggle('is-used');
        pass.querySelector('output').textContent=used?'Ghế A12 · Đã soát':'Ghế A12 · Chưa soát';
        action.textContent=used?'Hoàn tác':'Soát vé';
      };
    },
  },
];
UIC.push(...examples);
UXP.unshift(...examples.map(e=>({
  ...e.pattern,id:e.id,cat:'Thử tương tác',use:e.d,avoid:e.fit[1],fx:e.n,
})));
}
