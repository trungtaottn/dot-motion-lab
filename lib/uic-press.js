/* Original cut-paper prints. Inline the artwork and palette so each export stands alone. */
const PRESS = (() => {
  const palette = selector => `${selector}{--pr-night:color-mix(in srgb,var(--bg) 14%,var(--dark));
    --pr-page:color-mix(in srgb,var(--acc) 36%,var(--paper));
    --pr-gold:color-mix(in srgb,var(--ink) 36%,var(--paper));
    --pr-red:var(--bg);--pr-faint:color-mix(in srgb,currentColor 24%,transparent);
    --pr-serif:Georgia,'Times New Roman',serif;--pr-ease:cubic-bezier(.2,.8,.2,1);
    --pr-fast:180ms;--pr-move:360ms;--pr-slow:620ms}
  @supports (color:oklch(from red max(.79, l) c h)){
    ${selector}{--pr-gold:oklch(from color-mix(in srgb,var(--ink) 72%,var(--paper)) max(.79, l) c h)}
  }`;
  function series(n, draw) {
    return Array.from({length:n}, (_, i) => draw(i)).join('');
  }
  const drawings = [
    `<rect width="240" height="160" fill="var(--pr-red)"/>
      <circle cx="158" cy="67" r="49" fill="var(--pr-gold)"/>
      <path d="M0 36Q60 50 108 112H0M240 48Q189 60 135 112H240M0 111H240V160H0Z" fill="var(--pr-night)"/>
      <path d="M110 45v61H50ZM115 66v40h25Z" fill="var(--pr-page)"/>
      ${series(6,i=>`<path d="M${92+i*7} ${115+i*7}h${104-i*12}" stroke="var(--pr-gold)" stroke-width="3"/>`)}`,
    `<rect width="240" height="160" fill="var(--pr-gold)"/>
      <g transform="translate(120 80)">${series(18,i=>`<ellipse transform="rotate(${i*20})" cx="48" rx="45" ry="12" fill="var(--pr-red)"/>`)}
      <circle r="30" fill="var(--pr-night)"/><circle r="13" fill="var(--pr-page)"/></g>`,
    `<rect width="240" height="160" fill="var(--pr-night)"/>
      ${series(11,i=>`<path d="M-10 ${i*9}Q65 ${184+i*9} 120 ${73+i*9}T250 ${73+i*9}" stroke="var(--pr-page)" stroke-width="3" fill="none"/>`)}
      <circle cx="65" cy="40" r="26" fill="var(--pr-gold)"/><path d="m135 62 43-42 44 62-44 69Z" fill="var(--pr-red)"/>`,
    `<rect width="240" height="160" fill="var(--pr-page)"/>
      ${series(5,i=>`<path d="M${i*52-8} 160V72a48 56 0 0 1 96 0v88Z" fill="var(--pr-red)" stroke="var(--pr-page)" stroke-width="5"/>`)}
      <path d="M115 160V93a28 32 0 0 1 56 0v67Z" fill="var(--pr-night)"/>
      <circle cx="143" cy="35" r="16" fill="var(--pr-gold)"/>`
  ];
  const art = i => `<svg aria-hidden="true" viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice">${drawings[i]}</svg>`;
  return {palette,series,art};
})();

{
const {art,series,palette} = PRESS;
const base = `
${palette('.pr-demo')}
.pr-demo{position:absolute;inset:0;container-type:size;display:grid;place-items:center;isolation:isolate;
  background:var(--pr-page);color:var(--pr-night);font:600 14px/1.3 system-ui,sans-serif}
.pr-demo *{box-sizing:border-box}
.pr-demo svg{display:block;width:100%;height:100%}
.pr-demo [role=status]{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.pr-demo button{position:relative;display:grid;place-items:center;gap:12px;border:0;cursor:pointer;min-height:44px;
  padding:0;background:none;color:inherit;font:inherit;max-width:94%;--pr-unit:min(1cqw,1.42cqh,4px)}
.pr-demo button:focus-visible{outline:3px solid currentColor;outline-offset:5px}
.pr-demo button:active{translate:0 1px}
.pr-demo button>small{display:flex;align-items:center;gap:7px;font:600 13px/1.3 system-ui,sans-serif}
.pr-demo button>small:before{content:"";width:10px;height:10px;border-radius:50%;border:1.5px solid currentColor}
.pr-demo [aria-pressed=true]>small:before{background:currentColor}
@media(prefers-reduced-motion:reduce){.pr-demo *,.pr-demo *::before,.pr-demo *::after{transition:none!important;animation:none!important}}`;
function toggle(stage) {
  const button=stage.querySelector('button');
  const reveal=button.querySelector('[data-reveal]');
  if(reveal)button.insertAdjacentHTML('afterend','<div role="status"></div>');
  button.onclick=()=>{
    const pressed=button.getAttribute('aria-pressed')!=='true';
    button.setAttribute('aria-pressed',String(pressed));
    if(reveal)button.nextElementSibling.textContent=pressed?reveal.dataset.reveal+' '+reveal.textContent:'';
  };
}
function study(id,c,s,n,d,fit,label,visual,rules,night=false) {
  const cls='pr-'+id;
  UIC.push({
    id:'press-'+id,c,s,n,d,fit,
    html:`<div class="pr-demo ${cls}"><button type="button" aria-pressed="false"><span aria-hidden="true">${visual}</span><small>${label}</small></button></div>`,
    css:base+(night?`.pr-demo.${cls}{background:var(--pr-night);color:var(--pr-page)}`:'')+
      rules.replaceAll('@on','& [aria-pressed=true]').replaceAll('&','.pr-demo.'+cls),
    run:toggle
  });
}

// The button stays still; only its printed surface moves.
study('spine','g-3d','graphic','Bìa sách xoay lộ gáy',
  'Chạm bìa để xem độ dày và tên trên gáy, chạm lại để đặt sách nằm phẳng.',
  ['Danh mục ấn phẩm có bìa minh họa','So sánh chi tiết nhỏ trên bìa'],'Xem gáy sách',
  `<i>VỊNH</i>${art(0)}<b>Vịnh</b>`,`
& button{perspective:650px}
& span{position:relative;display:block;width:calc(39 * var(--pr-unit));aspect-ratio:4/5;transform-style:preserve-3d;
  transform:rotateY(12deg) rotateZ(-6deg);transition:transform var(--pr-slow) var(--pr-ease)}
& span i{position:absolute;inset:0 auto 0 0;writing-mode:vertical-rl;display:grid;place-items:center;width:clamp(14px,7cqw,26px);font-size:clamp(10px,4cqw,14px);
  background:var(--pr-gold);color:var(--pr-night);transform-origin:left;transform:rotateY(-90deg) translateX(-100%)}
& span b{position:absolute;inset:0;padding:6%;text-align:left;color:var(--pr-page);font:italic 700 calc(10 * var(--pr-unit))/1 var(--pr-serif);
  background:linear-gradient(var(--pr-night),transparent 48%)}
@on span{transform:rotateY(58deg) rotateZ(3deg)}`,true);

study('swatches','g-card','graphic','Quạt mẫu in chung đinh tán',
  'Bốn lá mẫu xòe từ một trục, mép trên tách xa hơn phần chân.',
  ['Bộ màu hoặc vật liệu cùng dòng','Nhiều tên dài phải đọc cùng lúc'],'Xòe bảng mẫu',
  series(4,i=>`<i style="--leaf:${i-1.5}">${art(i)}<b>0${i+1}</b></i>`),`
& span{position:relative;display:block;width:calc(24 * var(--pr-unit));aspect-ratio:1/2;translate:0 -4%}
& i{position:absolute;inset:0;background:var(--paper);color:var(--pr-night);border:1px solid;padding:4px;
  transform-origin:50% 91%;transform:rotate(calc(var(--leaf)*8deg));transition:transform var(--pr-move) var(--pr-ease)}
& svg{height:65%}& b{font:700 calc(5 * var(--pr-unit))/1.5 system-ui}
& span:after{content:"";position:absolute;bottom:6%;left:45%;width:10%;aspect-ratio:1;background:var(--pr-night);border-radius:50%}
@on i{transform:rotate(calc(var(--leaf)*36deg))}`);

study('hinge','g-img','flow','Áp phích treo một chốt',
  'Tấm in xoay quanh chiếc ghim lệch tâm rồi đung đưa để lộ số bản in.',
  ['Bộ sưu tập đánh số','Văn bản cần đọc trong khi chuyển động'],'Xem số bản in',
  `<b data-reveal="Bản in số">07/12</b>${art(2)}<i></i>`,`
& span{position:relative;width:calc(40 * var(--pr-unit));aspect-ratio:3/2;display:grid;place-items:end;margin-top:calc(13 * var(--pr-unit))}
& b{font:italic 700 calc(6 * var(--pr-unit)) var(--pr-serif)}
& svg{position:absolute;inset:0;transform-origin:10% 12%;transition:transform var(--pr-move) var(--pr-ease)}
& i{position:absolute;top:9%;left:8%;width:5%;aspect-ratio:1;background:var(--pr-gold);border-radius:50%}
@on svg{transform:rotate(-32deg);animation:pr-hinge var(--pr-slow) ease-out}
@keyframes pr-hinge{0%{transform:none}55%{transform:rotate(-38deg)}80%{transform:rotate(-30deg)}}`);

study('gatefold','g-trans','graphic','Mở tranh ba cánh',
  'Hai cánh có cùng chiều rộng gập ra ngoài để lộ bản in bên trong.',
  ['Mở đầu chương mới','Trang cần nhìn trước toàn bộ nội dung'],'Mở tranh gấp',
  `${art(1)}<i></i><i></i>`,`
& span{display:flex;position:relative;width:calc(56 * var(--pr-unit));aspect-ratio:3/2;perspective:560px}
& svg{position:absolute;inset:0}
& i{width:50%;background:repeating-radial-gradient(circle at right,var(--pr-red) 0 8px,var(--pr-page) 9px 12px);
  transform-origin:left;transform:rotateY(0deg);transition:transform var(--pr-slow) var(--pr-ease)}
& i+i{transform-origin:right;background:repeating-radial-gradient(circle at left,var(--pr-red) 0 8px,var(--pr-page) 9px 12px)}
@on i{transform:rotateY(-106deg)}@on i+i{transform:rotateY(106deg)}`,true);

study('panels','g-img','flow','Dải ảnh đổi tiêu điểm',
  'Chọn bản in thứ hai để nới khung ảnh; phần trích bên cạnh vẫn cho biết có thể quay lại.',
  ['Hai biến thể của một loạt ảnh','Ảnh chứa chữ hoặc giá niêm yết'],'Ưu tiên bản thứ hai',
  `<i>${art(0)}</i><i>${art(2)}</i>`,`
& span{display:flex;overflow:hidden;width:calc(76 * var(--pr-unit));aspect-ratio:2;position:relative}
& i{position:absolute;inset:0;transition:transform var(--pr-slow) var(--pr-ease);transform:translateX(-12%)}
& i+i{transform:translateX(78%);border-left:4px solid var(--pr-page)}
@on i{transform:translateX(-52%)}@on i+i{transform:translateX(22%)}`);

study('proof','g-img','graphic','Dải phim soi bản in',
  'Cả dải trượt đúng một khung, hai đầu ảnh còn lộ ra và số trên mép phim đi cùng ảnh.',
  ['Hai phương án đóng khung','Bộ ảnh phải kéo tự do hoặc phóng lớn'],'Sang khung 02',
  `<i>${art(1)}<b>01</b></i><i>${art(3)}<b>02</b></i>`,`
& span{display:flex;width:calc(78 * var(--pr-unit));overflow:hidden;aspect-ratio:2.15;
  background:var(--pr-night);border-block:6px dashed var(--pr-gold);padding-block:6px}
& i{position:relative;flex:0 0 72%;padding-inline:4px;transform:translateX(10%);transition:transform var(--pr-move) var(--pr-ease)}
& b{position:absolute;bottom:0;right:4px;padding:4px 8px;background:var(--pr-night);color:var(--pr-page)}
@on i{transform:translateX(-71%)}`,true);

// Typography: preserve a complete Vietnamese word, including diacritics, on each layer.
const type = `& button>span{position:relative;display:block;font:italic 700 calc(16 * var(--pr-unit))/1.2 var(--pr-serif);letter-spacing:-.055em}`;
study('elastic','g-text','flow','Chữ nén lấy đà',
  'Khối chữ nén theo chiều ngang rồi bật lên cả dòng, giữ nguyên dấu tiếng Việt.',
  ['Điểm nhấn khi đổi cỡ chữ','Đoạn văn hoặc thông báo lỗi'],'Phóng chữ','Nảy',type+`
& span{transition:transform var(--pr-move) var(--pr-ease)}
@on span{transform:scale(1.24);animation:pr-elastic var(--pr-slow) ease-out}
@keyframes pr-elastic{0%{transform:none}25%{transform:scale(.85,1.16)}60%{transform:scale(1.38,1.05)}82%{transform:scale(1.15,1.29)}}`);

study('jack','g-text','graphic','Nhãn phụ bật từ chân chữ',
  'Từ bổ nghĩa bật ra theo góc xiên rồi lắc nhẹ, không đẩy dòng chính.',
  ['Nhãn phiên bản mới cạnh tiêu đề','Cảnh báo hoặc hạn chót'],'Thêm nhãn','Số 08<b>MỚI</b>',type+`
& span{margin-block:20px 10px}
& b{position:absolute;right:-25%;top:-20%;background:var(--pr-gold);color:var(--pr-night);padding:.5em .8em;
  font:800 calc(4 * var(--pr-unit))/1 system-ui;letter-spacing:.04em;transform:scale(0);transform-origin:0 100%}
@on b{transform:rotate(9deg);animation:pr-jack var(--pr-slow) ease-out}
@keyframes pr-jack{0%{transform:scale(0) rotate(45deg)}55%{transform:scale(1.08) rotate(-8deg)}80%{transform:rotate(15deg)}}`,true);

study('skew','g-text','graphic','Dòng chữ đổ như quân cờ',
  'Từng chữ nghiêng nối đuôi, hồi nhẹ rồi đứng ở cùng một góc nghiêng.',
  ['Tên chuyên mục ngắn','Chữ dài xuống dòng hoặc có ký tự ghép rời'],'Đặt chữ nghiêng',
  Array.from('NHỊP',(ch,i)=>`<i style="--order:${i}">${ch}</i>`).join(''),type+`
& span i{display:inline-block;font:900 1em/1.2 system-ui;transform-origin:bottom;transition:transform var(--pr-move) var(--pr-ease) calc(var(--order)*45ms)}
@on i{transform:skewX(-15deg);animation:pr-skew var(--pr-move) ease-out calc(var(--order)*45ms) backwards}
@keyframes pr-skew{0%{transform:none}60%{transform:skewX(-22deg)}85%{transform:skewX(-12deg)}}`);

study('pencil','g-text','soft','Khoanh chữ hai nét bút',
  'Nửa vòng trên và dưới nối nhau thành dấu khoanh ở từ khóa.',
  ['Gạch ý chính trong một câu','Đánh dấu nhiều từ sát nhau'],'Khoanh từ','Bản in<i></i><i></i>',type+`
& span{margin-bottom:10px}
& i{position:absolute;inset:-5% -15% 43%;border:3px solid var(--pr-gold);border-radius:100% 100% 0 0;
  border-bottom:none;transform:rotate(-6deg) scaleX(0);transform-origin:center bottom;transition:transform var(--pr-fast) ease-out var(--pr-fast)}
& i+i{border-radius:0 0 100% 100%;border-bottom:3px solid var(--pr-gold);
  border-top:0;inset:56% -15% -5%;transform-origin:center top;transition-delay:0s}
@on i{transform:rotate(-6deg) scaleX(1);transition-delay:0s}@on i+i{transition-delay:var(--pr-fast)}`,true);

study('index','g-text','soft','Mục lục lộ số trang',
  'Khi đánh dấu một mục, gạch nối chạy về phía số trang và nhãn dịch sang trái.',
  ['Chỉ mục chương trong ấn phẩm','Lối điều hướng chỉ có biểu tượng'],'Hiện số trang',
  'Lời tựa<i></i><b data-reveal="Lời tựa, trang">09</b>',`
& span{width:calc(65 * var(--pr-unit));text-align:left;font:700 calc(9 * var(--pr-unit))/1.5 var(--pr-serif);
  transform:translateX(23%);transition:transform var(--pr-move) var(--pr-ease);position:relative}
& i,& b{position:absolute;right:0;opacity:0;transition:opacity var(--pr-fast),transform var(--pr-move) var(--pr-ease)}
& i{right:19%;left:49%;top:58%;border-top:2px dotted;transform:scaleX(0);transform-origin:left}
& b{transform:translateX(8px);font-style:italic}
@on span,@on i,@on b{transform:none;opacity:1}@on b{transition-delay:var(--pr-fast)}`);

study('roller','g-text','flow','Đổi mặt chữ qua trục lăn',
  'Hai mặt chữ đổi chỗ như hai mặt của một con dấu xoay ngang.',
  ['Đổi ngôn ngữ nhãn ngắn','Nội dung phải đọc cả hai phiên bản'],'Dùng tiếng Việt',
  '<i>Print</i><i>In ấn</i>',type+`
& button{perspective:480px}
& button>span{display:grid;transform-style:preserve-3d;transition:transform var(--pr-slow) var(--pr-ease)}
& i{grid-area:1/1;backface-visibility:hidden;transform:rotateX(0deg)}
& i+i{transform:rotateX(-180deg);color:var(--pr-gold)}
@on span{transform:rotateX(180deg)}`,true);

study('drip','g-card','liquid','Mực ướt đọng dưới nhãn',
  'Sau khi tô nền, ba giọt mực dài ngắn khác nhau rủ xuống dưới, không che chữ.',
  ['Nút chọn mực hoặc công cụ vẽ','Thanh công cụ không có khoảng đệm'],'Tô nền',
  'Mực in<i></i><i></i><i></i>',`
& span{position:relative;background:var(--pr-page);color:var(--pr-night);padding:14px 35px;font:700 22px/1 var(--pr-serif);margin-bottom:24px}
& i{position:absolute;top:98%;left:10%;width:8px;height:20px;background:inherit;border-radius:0 0 10px 10px;
  transform:scaleY(0);transform-origin:top;transition:transform var(--pr-move) var(--pr-ease)}
& i+i{left:27%;height:11px;transition-delay:70ms}& i:last-child{left:78%;height:25px;transition-delay:130ms}
@on span{background:var(--pr-gold)}@on i{transform:none}`,true);

study('press','g-fb','graphic','Phím khóa hai tầng',
  'Núm khóa hạ sát đế khi bật. Chỉ báo và dấu khóa cùng đổi, không chỉ dựa vào màu.',
  ['Công tắc khóa chỉnh sửa','Nút nhấn nhiều lần liên tục'],'Khóa bản vẽ',
  '<b><i></i></b>',`
& span{display:block;width:94px;height:68px;border-radius:22px;background:var(--pr-night)}
& b{display:grid;place-content:center;width:100%;height:100%;background:var(--pr-gold);border:2px solid var(--pr-night);
  border-radius:inherit;transform:translateY(-10px);transition:transform var(--pr-fast) var(--pr-ease)}
& i{width:28px;height:20px;position:relative;background:var(--pr-night);margin-top:10px;border-radius:4px}
& i:before{content:"";position:absolute;left:4px;bottom:88%;width:12px;height:13px;border:4px solid;border-bottom:0;
  border-radius:14px 14px 0 0;transform:translate(15px,-3px);transition:transform var(--pr-move) var(--pr-ease)}
@on b{transform:translateY(-2px)}@on i:before{transform:none}`);

study('curl','g-card','graphic','Gấp góc đánh dấu trang',
  'Một nếp gấp ở góc phải lớn dần, để lại dấu trang cố định trên tờ giấy.',
  ['Bản đọc thử có thể lưu','Thẻ đặt nút đóng ở góc phải'],'Đánh dấu',
  '08<i></i>',`
& span{display:grid;place-content:center;position:relative;width:calc(36 * var(--pr-unit));aspect-ratio:4/5;
  background:var(--pr-page);color:var(--pr-night);font:italic 700 calc(18 * var(--pr-unit)) var(--pr-serif)}
& i{position:absolute;inset:0 0 auto auto;aspect-ratio:1;width:36%;background:linear-gradient(45deg,var(--pr-gold) 50%,var(--pr-night) 51%);
  transform:scale(.2);transform-origin:right top;transition:transform var(--pr-move) var(--pr-ease)}
@on i{transform:none}`,true);

study('shutter','g-card','flow','Nhãn đổi âm bản từ giữa',
  'Nền từ trục ngang phủ ra hai mép trong khi chữ chuyển sang màu đối lập.',
  ['Nút đổi chế độ hiển thị','Cảnh báo nhấp nháy'],'Đảo màu',
  '<b>Âm bản</b>',`
& span{position:relative;isolation:isolate;font:italic 700 26px var(--pr-serif);padding:14px 26px;border:2px solid}
& span:before{content:"";position:absolute;inset:0;background:var(--pr-night);z-index:-1;transform:scaleY(0);
  transition:transform var(--pr-move) var(--pr-ease)}
@on span:before{transform:none}@on b{color:var(--pr-page)}`);

study('eclipse','g-fb','soft','Công tắc nhật thực',
  'Đĩa tối đi qua mặt trời, để lại trăng lưỡi liềm và ba ngôi sao.',
  ['Chọn chế độ đọc buổi tối','Áp dụng chế độ tối mà không có nhãn'],'Chế độ đêm',
  '<i></i><b></b>',`
& span{display:block;position:relative;width:138px;height:68px;border-radius:50px;border:2px solid;overflow:hidden}
& i,& i:after,& b{display:block;position:absolute;border-radius:50%;transition:transform var(--pr-move) var(--pr-ease)}
& i{width:50px;height:50px;background:var(--pr-gold);left:7px;top:7px;overflow:hidden}
& i:after{content:"";inset:0;background:var(--pr-night);transform:translate(110%,-30%)}
& b{width:6px;height:6px;background:currentColor;left:20px;top:24px;box-shadow:22px 15px,33px -9px;transform:scale(0)}
@on i{transform:translateX(70px)}@on i:after{transform:translate(26%,-22%)}@on b{transform:none}`,true);

study('register','g-data','dot','Chốt khớp hai bản kẽm',
  'Các dấu cộng vào đúng tâm vòng định vị khi hai bản in chồng khít.',
  ['Bước xác nhận căn chỉnh trước khi in','Thay cho thông số sai lệch thực tế'],'Căn khớp',
  '<i></i><i></i><i></i>',`
& span{display:flex;gap:calc(5 * var(--pr-unit));padding-block:16px}
& i{position:relative;display:block;width:calc(16 * var(--pr-unit));aspect-ratio:1;border:2px dashed;border-radius:50%}
& i:after{content:"";position:absolute;inset:16%;background:currentColor;clip-path:polygon(45% 0,55% 0,55% 45%,100% 45%,100% 55%,55% 55%,55% 100%,45% 100%,45% 55%,0 55%,0 45%,45% 45%);
  transform:translate(-42%,40%);transition:transform var(--pr-move) var(--pr-ease)}
& i+i:after{transform:translate(24%,-54%);transition-delay:80ms}
& i:last-child:after{transform:translate(48%,26%);transition-delay:160ms}
@on i:after{transform:none}`);


// No autoplay or timers: a loader starts on request and stops on the same control.
function loader(id,s,n,d,fit,visual,rules,night) {
  study(id,'g-load',s,n,d,fit,'Chạy thử',visual,rules+`
    & button[aria-pressed=false] span *{animation:none}
    @media(prefers-reduced-motion:reduce){@on small:after{content:" · Tĩnh"}}`,night);
}
loader('sort','graphic','Băng chuyền phân loại',
  'Ba phôi qua trạm lần lượt nhô lên rồi hạ xuống như máy phân loại.',
  ['Đang phân loại nhiều tệp','Tiến độ xuất có số phần trăm'],
  '<i></i><i></i><i></i>',`
& span{display:flex;gap:8px;border-bottom:4px solid;padding:18px 16px 4px}
& i{width:28px;height:28px;background:var(--pr-gold);animation:pr-sort 1.8s ease-in-out infinite}
& i+i{animation-delay:.6s}& i:last-child{animation-delay:1.2s}
@keyframes pr-sort{0%,33%,100%{transform:none}16%{transform:translateY(-16px) rotate(90deg) scale(.76)}}`,true);

loader('pendulum','flow','Quả lắc điều nhịp',
  'Quả lắc đi qua mốc giữa nhanh hơn lúc đổi chiều ở hai đầu.',
  ['Chờ đồng bộ âm thanh','Đồng hồ đếm ngược chính xác'],
  '<i></i>',`
& span{display:block;width:130px;height:74px;border-block:2px solid;text-align:center}
& i{display:inline-block;height:54px;width:3px;background:currentColor;position:relative;transform-origin:top;animation:pr-pendulum 1.5s ease-in-out infinite alternate}
& i:after{content:"";position:absolute;width:22px;height:22px;border:2px solid;border-radius:50%;background:var(--pr-gold);bottom:-12px;left:-11px}
@keyframes pr-pendulum{from{transform:rotate(-54deg)}to{transform:rotate(54deg)}}`);

loader('facets','graphic','Hai khuôn đa giác ngược chiều',
  'Hai vành đa giác quay ngược chiều, khe hở làm lộ nền ở tâm.',
  ['Chờ dựng hình vector','Trạng thái lỗi không tự phục hồi'],
  '<i></i><i></i>',`
& span{position:relative;display:grid;place-items:center;width:78px;aspect-ratio:1}
& i{grid-area:1/1;width:100%;aspect-ratio:1;background:var(--pr-gold);animation:pr-facets 4s linear infinite;
  clip-path:polygon(50% 0,95% 25%,95% 75%,50% 100%,5% 75%,5% 25%,50% 0,50% 12%,16% 31%,16% 69%,50% 88%,84% 69%,84% 31%,50% 12%)}
& i+i{width:58%;background:currentColor;animation-direction:reverse;animation-duration:2.7s}
@keyframes pr-facets{to{transform:rotate(360deg)}}`,true);

loader('tiles','graphic','Lật mặt ba con chữ',
  'Khối chữ thứ hai quay một vòng theo trục chéo trong khi hai khối biên đứng yên.',
  ['Chờ xử lý bản dàn trang','Tên thương hiệu cần luôn đọc được'],
  '<i>I</i><i>N</i><i>!</i>',`
& span{display:flex;gap:6px;perspective:280px;padding-block:8px}
& i{width:40px;height:40px;background:var(--pr-night);color:var(--pr-page);font:700 28px/40px var(--pr-serif);box-shadow:4px 5px var(--pr-gold)}
& i+i:not(:last-child){animation:pr-tiles 1.8s var(--pr-ease) infinite}
@keyframes pr-tiles{0%,26%{transform:none}58%{transform:translateY(-10px) rotate3d(1,1,0,180deg)}95%,100%{transform:rotate3d(1,1,0,360deg)}}`);

loader('stitch','flow','Đường khâu răng cưa',
  'Từng mũi khâu gập từ chân tạo một đường gấp khúc liên tục.',
  ['Nối các trang trước khi in','Chỉ báo dung lượng còn lại'],
  series(6,i=>`<i style="animation-delay:${i*110}ms"></i>`),`
& span{display:flex;padding:14px 0}
& i{display:block;width:22px;height:16px;background:currentColor;clip-path:polygon(0 0,50% 66%,100% 0,100% 34%,50% 100%,0 34%);transform-origin:bottom;
  animation:pr-stitch 1.6s ease-in-out infinite}
@keyframes pr-stitch{0%,48%,100%{transform:none}24%{transform:scaleY(-1)}}`,true);

loader('split','graphic','Tách và ráp hình thoi',
  'Hai nửa hình thoi trượt khỏi nhau trước khi cùng xoay về vị trí ban đầu.',
  ['Chờ ghép hai lớp dữ liệu','Dùng cạnh đoạn văn đang đọc'],
  '<i><b></b><b></b></i>',`
& span{display:grid;place-items:center;width:106px;height:84px}
& i{display:flex;animation:pr-turn 2s var(--pr-ease) infinite}
& b{width:29px;height:58px;background:currentColor;clip-path:polygon(0 50%,100% 0,100% 100%);animation:pr-part 2s ease-in-out infinite}
& b+b{rotate:180deg;background:var(--pr-gold)}
@keyframes pr-part{0%,85%,100%{transform:none}25%,58%{transform:translateX(-10px)}}
@keyframes pr-turn{0%,26%{transform:none}65%,100%{transform:rotate(360deg)}}`);
}
