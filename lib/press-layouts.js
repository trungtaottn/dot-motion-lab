/* Pair each runnable block with its section wireframe and a real effect reference. */
const PRESS_BLOCKS = (() => {
  const {art,palette}=PRESS;
  const base=`
${palette('.pr-layout')}
.pr-layout{container-type:inline-size;color:var(--pr-night);background:var(--pr-page);font:400 16px/1.5 system-ui,sans-serif;overflow-wrap:anywhere}
.pr-layout *{box-sizing:border-box}
.pr-layout :is(h2,h3,p,figure,ol,dl,dd){margin:0;padding:0}
.pr-layout h2{font:500 clamp(32px,6cqw,68px)/1.05 var(--pr-serif);letter-spacing:-.045em;text-wrap:balance}
.pr-layout h3{font:650 clamp(19px,3cqw,30px)/1.16 system-ui;letter-spacing:-.025em}
.pr-layout p{max-width:55ch}
.pr-layout small,.pr-layout time{font:650 13px/1.45 system-ui;letter-spacing:.04em}
.pr-layout svg{display:block;width:100%;height:auto}
.pr-layout section{--pr-gap:clamp(16px,3cqw,36px);display:grid;gap:var(--pr-gap);padding:clamp(18px,5cqw,64px)}
.pr-layout summary{cursor:pointer;min-height:44px;padding-block:12px;font-weight:650}
.pr-layout :focus-visible{outline:3px solid currentColor;outline-offset:2px}
.pr-layout details{border-block-start:1px solid var(--pr-faint)}
.pr-layout details p{padding-bottom:16px}
.pr-layout figcaption{padding-top:10px;font-size:14px}`;
  const blocks=[];
  function section(id,k,n,ind,d,use,avoid,w,ux,fx,html,css) {
    const key='press-'+id;
    const effect=UIC.find(u=>u.id==='press-'+fx);
    blocks.push({id:key,k,n,ind,d,use,avoid,css:base+css.replaceAll('&','.pr-layout .pr-'+id),
      html:`<div class="pr-layout"><section class="pr-${id}">${html}</section></div>`});
    UXP.push({id:key,type:'section',ind:ind[0],cat:'Xưởng in',name:n,w,use,ux,avoid,
      tags:['xưởng in',k,...ind],fx:effect.n,block:'block:'+key});
  }

  section('edition','hero','Ấn phẩm mở bán',['ecommerce','media'],
    'Bìa sách đứng cạnh tên tập, quy cách và đoạn đọc thử.',
    'Ra mắt một ấn phẩm có bản xem trước','Cửa hàng cần duyệt nhiều đầu sách',
    'img:5 [tag title text btn]:7 =26',
    ['Ghi rõ định dạng và khổ sách trước phần đọc thử.','Bìa chỉ minh họa; tên sách phải có trong văn bản.'],'spine',
    `<figure>${art(0)}<b>Vịnh</b></figure><div><small>DU KÝ · TẬP 01</small><h2>Vịnh lặng</h2>
    <p>Đi dọc miền biển qua những bản khắc gỗ của một người chèo thuyền.</p>
    <p>Bìa mềm · 96 trang · 15 × 21 cm</p>
    <details><summary>Đọc đoạn mở đầu</summary><p>Trời chưa sáng. Từ bến, tôi chỉ nhìn thấy những cánh buồm lẫn vào màu sương. Mặt nước thức giấc trước cả làng chài.</p></details></div>`,`
&{background:var(--pr-night);color:var(--pr-page);align-items:center}
& figure{width:min(72%,310px);margin:12px auto 18px;position:relative;transform:rotate(-5deg);box-shadow:-6px 4px var(--pr-gold)}
& figure svg{aspect-ratio:4/5}
& b{position:absolute;inset:0;padding:6%;background:linear-gradient(var(--pr-night),transparent 50%);font:italic 700 clamp(36px,7cqw,80px) var(--pr-serif)}
& div{display:grid;gap:16px}& small{color:var(--pr-gold)}
@container(min-width:560px){&{grid-template-columns:5fr 7fr}}`);

  section('portfolio','feature','Hồ sơ dự án lệch nhịp',['media','saas'],
    'Một bản in chủ đạo và hai bản phụ có chú thích ngay dưới hình.',
    'Studio muốn kể một loạt dự án theo thứ tự ưu tiên','Danh sách cần thứ tự thời gian tuyệt đối',
    'title:12 =4/[img sub]:8 [img sub img sub]:4 =28',
    ['Để dự án chính đứng đầu cả khi thu về một cột.','Đặt loại hình bên cạnh tên, không giấu chú thích sau thao tác rê.'],'panels',
    `<h2>Ba miền mực</h2>${['Bến xa · Khắc gỗ','Cúc đồng · In lụa','Đêm hội · In nổi'].map((n,i)=>`<figure>${art(i)}<figcaption>0${i+1} / ${n}</figcaption></figure>`).join('')}`,`
& h2{grid-column:1/-1}
& figcaption{border-bottom:1px solid var(--pr-faint);padding-bottom:10px}
@container(min-width:530px){&{grid-template-columns:2fr 1fr}& figure:first-of-type{grid-row:2/4;display:flex;flex-direction:column}
& figure:first-of-type svg{flex:1;min-height:0;object-fit:cover}}`);

  section('shows','feature','Tuyến xem theo tầng',['media','travel'],
    'Sơ đồ hai phòng triển lãm, luân phiên cột ảnh với số tầng và giờ xem.',
    'Bảo tàng có nhiều phòng trên cùng hành trình','Chỉ đường thoát hiểm cần bản đồ thật',
    '[title sub]:4 img:8 =13/img:8 [title sub]:4 =13',
    ['Số tầng và giờ đóng cửa đọc được mà không cần suy ra từ màu.','Khi xếp dọc, thông tin phòng luôn đứng trước hình.'],'gatefold',
    `<h2>Trong phòng tranh</h2><div><small>TẦNG 01 · 9–17 GIỜ</small><h3>Nhịp phố</h3><p>Bản in kiến trúc</p></div>${art(3)}
    <div><small>TẦNG 02 · 9–16 GIỜ</small><h3>Thả diều</h3><p>Tranh giấy dó</p></div>${art(2)}`,`
&{gap:0;padding:0}
& h2,& div{padding:var(--pr-gap)}
& div{display:grid;gap:12px;align-content:center;background:var(--pr-gold)}
& svg{height:100%;max-height:360px}
@container(min-width:600px){&{grid-template-columns:repeat(3,minmax(0,1fr))}& h2{grid-column:1/-1}& svg{grid-column:span 2}
& div:last-of-type{grid-column:3;grid-row:3}}`);

  section('festival','hero','Áp phích ngày hội',['media','edu'],
    'Tựa lớn trên dải tranh rộng, ngày, địa điểm và lối vào đọc theo hàng.',
    'Lễ hội có nhiều hoạt động tại một địa chỉ','Vé có nhiều hạng và nhiều địa điểm',
    'title:12 =8/text:4 text:4 text:4 =4/img:12 =16',
    ['Tách ngày, giờ và địa chỉ ra khỏi ảnh.','Trên điện thoại đặt thông tin trước tranh để không phải cuộn tìm.'],'skew',
    `<h2>Ngày hội<br>in thủ công</h2><div><time datetime="2027-05-16">16.05.2027 · 9–17 giờ</time>
    <b>Xưởng Giấy · Hội An</b><span>Vào từ sân phía Đông</span></div>${art(1)}`,`
& h2{font:900 clamp(42px,10cqw,120px)/.99 system-ui;letter-spacing:-.065em}
& div{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px 22px;border-top:2px solid;padding-top:12px}
& svg{aspect-ratio:3/1}`);

  section('schedule','feature','Lịch xưởng mở tại chỗ',['edu','media'],
    'Mỗi hàng có giờ, tên buổi và thông tin chuẩn bị mở ngay bên dưới.',
    'Ngày trải nghiệm có nhiều ca học','Lịch có các ca trùng giờ ở nhiều múi giờ',
    '[title text]:4 [list list list]:8 =16',
    ['Không cần mở hàng mới biết giờ và tên buổi.','Giữ các buổi đã mở để so sánh vật liệu cần mang.'],'index',
    `<div><small>CHỦ NHẬT / 16.05</small><h2>Lịch xưởng</h2></div><div>${[
      ['09:00','Khắc bản','Phòng Gỗ · 90 phút. Xưởng chuẩn bị dao khắc và găng tay.'],
      ['11:00','Pha màu','Sân trong · 45 phút. Mang tạp dề và hũ đựng màu.'],
      ['14:30','In lụa','Phòng Lưới · 2 giờ. Mang theo một túi vải sáng màu.']
    ].map(([t,title,info],i)=>`<details${i?'':' open'}><summary><time>${t}</time>${title}</summary><p>${info}</p></details>`).join('')}</div>`,`
&{background:var(--pr-night);color:var(--pr-page)}
& small,& time{color:var(--pr-gold)}& time{margin-right:1.3em}& h2{margin-top:12px}
& summary{font-size:clamp(18px,3cqw,28px)}
@container(min-width:620px){&{grid-template-columns:4fr 7fr}}`);

  section('release','blog','Nhật ký phiên bản có lề ngày',['devtools','saas'],
    'Ngày và số phiên bản ở lề, thay đổi quan trọng nhất đứng cạnh hình minh họa.',
    'Ghi chú phát hành có hướng dẫn nâng cấp','Dòng sự cố cập nhật từng phút',
    '[sub tag]:3 [title text img list]:9 =26',
    ['Đầu mục tóm tắt tác động thay vì chỉ liệt kê phiên bản.','Cảnh báo tương thích luôn hiện, cách thao tác có thể thu gọn.'],'register',
    `<div><time datetime="2026-11-20">20.11.2026</time><br><small>BẢN 2.4</small></div>
    <article><h2>In thử từng lớp</h2><p>Kiểm tra từng màu trước khi gửi cả bộ bản in. Tệp từ phiên bản cũ vẫn mở bình thường.</p>
    <figure>${art(2)}<figcaption>Lớp nét · Lớp nền · Bản ghép</figcaption></figure>
    <details><summary>Cách in thử</summary><p>Trong bảng Lớp, chọn một màu rồi chọn In thử. Bật lại tất cả các lớp để xuất bản cuối.</p></details></article>`,`
& article{display:grid;gap:18px}& svg{aspect-ratio:2.8}
& div{padding-top:10px;border-top:3px solid}
@container(min-width:560px){&{grid-template-columns:1fr 3fr}}`);

  section('specimen','feature','Bản thử chữ tiếng Việt',['media','devtools'],
    'Hai mẫu chữ dùng chung một câu để so dấu, độ đậm và nhịp đọc.',
    'Trang giới thiệu bộ chữ hoặc cẩm nang nhận diện','So sánh nhiều trục phông biến thiên',
    'title:12 =5/[tag title text]:6 [tag title text]:6 =14',
    ['Cùng một cỡ và nội dung ở cả hai mẫu.','Thử đủ dấu thanh, chữ hoa và con số trước khi chốt.'],'roller',
    `<h2>Thử dấu tiếng Việt</h2>${['Chữ có chân','Chữ không chân'].map((label,i)=>`<div><small>0${i+1} / ${label}</small>
    <p>Gió lộng qua những ô cửa.</p><span>Ă Â Đ Ê Ô Ơ Ư · 0123456789</span></div>`).join('')}`,`
&{background:var(--pr-gold)}& h2{grid-column:1/-1}
& div{border-block-start:1px solid;padding-block:14px}
& p{font-size:clamp(28px,5cqw,62px);line-height:1.15;margin-block:24px}& span{font-size:15px}
& div:first-of-type :is(p,span){font-family:var(--pr-serif)}
@container(min-width:600px){&{grid-template-columns:1fr 1fr}}`);

  section('digest','blog','Bản tin số đặc biệt',['media'],
    'Một bìa ngang và hai tin ngắn có ảnh thu nhỏ, phân cấp bằng diện tích.',
    'Trang chủ tòa soạn hoặc bản tin tuần','Bảng thông báo có mức độ ưu tiên ngang nhau',
    'img:7 [tag title text]:5 =16/img:2 title:4 img:2 title:4 =7',
    ['Luôn ghi chuyên mục và ngày bên ngoài ảnh.','Giữ thứ tự bài chính trước tin vắn trên màn hẹp.'],'curl',
    `<h2>Tin từ xưởng</h2><article>${art(1)}<div><small>CHUYÊN ĐỀ / 08.04</small><h3>Cúc đồng qua ba lớp mực</h3><p>Từ cánh hoa ép khô đến khuôn in trên vải thô.</p></div></article>
    <article>${art(0)}<h3>Ghi chép ở bến sông</h3></article><article>${art(3)}<h3>Những vòm cửa cũ</h3></article>`,`
& h2,& article:first-of-type{grid-column:1/-1}
& article{display:grid;grid-template-columns:1fr 2fr;gap:16px;align-items:center}
& article:first-of-type{grid-template-columns:1fr;background:var(--pr-night);color:var(--pr-page)}
& article:first-of-type h3{font-size:clamp(23px,4cqw,50px);margin:10px 0}
& div{padding:var(--pr-gap)}
@container(min-width:650px){&{grid-template-columns:1fr 1fr}& article:first-of-type{grid-template-columns:7fr 5fr}& article:first-of-type svg{height:100%}}`);
  section('shelf','ecommerce','Kệ bản in kèm quy cách',['ecommerce','media'],
    'Ba bản in có số thứ tự, vật liệu, khổ và giá ngay dưới hình.',
    'Bộ sưu tập giới hạn cần so sánh nhanh','Hàng trăm sản phẩm cần phân trang',
    'title:12 =5/[img sub text]:4 [img sub text]:4 [img sub text]:4 =17',
    ['Đặt giá theo cùng đơn vị tiền và cùng vị trí.','Kích thước nằm trong chú thích, không phụ thuộc tỉ lệ ảnh.'],'swatches',
    `<h2>Bộ ba tháng Tư</h2>${['Cửa vòm','Cánh buồm','Hoa nắng'].map((n,i)=>`<figure>${art([3,0,1][i])}<figcaption>
    <small>0${i+1} / Giấy dó · 30 × 40 cm</small><h3>${n}</h3><p>${[380,420,360][i]}.000 ₫</p></figcaption></figure>`).join('')}`,`
& h2{grid-column:1/-1}& svg{aspect-ratio:3/4}& h3{margin-block:6px}
& p{font-variant-numeric:tabular-nums}
@container(min-width:580px){&{grid-template-columns:repeat(3,minmax(0,1fr))}}`);

  section('visit','contact','Phiếu hướng dẫn tham quan',['travel','media'],
    'Giờ mở cửa, điểm vào và chỉ dẫn tiếp cận trong cùng một phiếu.',
    'Bảo tàng hoặc xưởng mở cho khách','Nhiều chi nhánh có giờ khác nhau',
    '[title text]:5 [list list list]:7 =16',
    ['Nêu cả ngày nghỉ và giờ nhận khách cuối.','Không buộc mở bản đồ để biết lối vào không bậc.'],'index',
    `<div><small>THAM QUAN / XƯỞNG GIẤY</small><h2>Ghé xưởng</h2></div>
    <dl><dt>Mở cửa</dt><dd>Thứ Ba – Chủ nhật, 9–17 giờ. Nghỉ thứ Hai.</dd>
    <dt>Đón khách</dt><dd>Nhận lượt cuối lúc 16 giờ 30.</dd>
    <dt>Lối vào</dt><dd>Sân phía Đông, Hội An. Lối dốc ở bên phải quầy vé.</dd></dl>`,`
&{background:var(--pr-gold)}& h2{margin-top:12px}
& dt{font-weight:700;border-top:1px solid;padding-top:10px}& dd{margin:4px 0 16px}
@container(min-width:580px){&{grid-template-columns:5fr 7fr}}`);

  section('course','feature','Phiếu học thực hành',['edu'],
    'Hình thành phẩm, mức độ, thời lượng và các phần học mở rộng độc lập.',
    'Khóa học thủ công có sản phẩm đầu ra','Điểm danh và đánh giá từng học viên',
    'img:5 [tag title text list]:7 =22',
    ['Nêu sản phẩm sẽ làm được trước đề cương.','Tổng thời gian phải khớp các phần học.'],'pencil',
    `<figure>${art(2)}<figcaption>Thành phẩm / Bưu thiếp hai màu</figcaption></figure>
    <div><small>NHẬP MÔN · 60 PHÚT</small><h2>In một cánh diều</h2>
    <details open><summary>01 / Tách hình · 20 phút</summary><p>Vẽ thân diều và dây trên hai tờ giấy can riêng biệt.</p></details>
    <details><summary>02 / Lên màu · 40 phút</summary><p>In dây trước, đợi khô rồi căn các góc để in thân diều.</p></details></div>`,`
& h2{margin:12px 0 24px}& figcaption{font-style:italic}
@container(min-width:580px){&{grid-template-columns:5fr 7fr;align-items:center}& svg{aspect-ratio:1}}`);

  section('lineup','team','Danh sách nghệ sĩ kèm tác phẩm',['media'],
    'Mỗi hàng có nghệ danh, chất liệu, phòng trưng bày và một bản in đại diện.',
    'Danh sách nghệ sĩ tham gia liên hoan','Danh bạ cần email và số điện thoại',
    'title:12 =4/title:5 text:4 img:3 =7/title:5 text:4 img:3 =7/title:5 text:4 img:3 =7',
    ['Giữ thứ tự tên ổn định, không thay theo thao tác rê.','Tên và phòng phải còn khi ẩn ảnh.'],'proof',
    `<h2>Nghệ sĩ tham gia</h2>${[['An Vũ','In lụa'],['Hà Lam','In nổi'],['Minh Đan','Khắc gỗ']].map(([name,kind],i)=>`<div>
    <h3>${name}</h3><p>${kind} · Phòng 0${i+1}</p>${art(i)}</div>`).join('')}`,`
&{background:var(--pr-night);color:var(--pr-page)}
& div{display:grid;align-items:center;gap:8px 18px;border-top:1px solid var(--pr-faint);padding-top:var(--pr-gap);grid-template-columns:2fr 1fr}
& svg{grid-column:2;grid-row:1/3}
@container(min-width:540px){& div{grid-template-columns:5fr 4fr 3fr}& svg{grid-area:auto;aspect-ratio:2.4}}`);
  return blocks;
})();

UXPAGES.push(
  {id:'tp-press-book',ind:'ecommerce',name:'Trang sách độc lập',
    why:'Đọc thử trước, xem các bản cùng bộ rồi mới giải đáp chuyện giao sách.',
    motion:'Chỉ xoay gáy theo yêu cầu.',resp:'Bìa nhỏ nằm trên tên sách; giữ nguyên đoạn đọc thử.',
    s:[['header-centered','Tên nhà in'],['press-edition','Thông tin tập mới'],['blog-author','Người viết'],['press-shelf','Cùng bộ'],['faq-accordion','Giao nhận'],['footer-minimal','Liên hệ']]},
  {id:'tp-press-studio',ind:'media',name:'Hồ sơ xưởng thiết kế',
    why:'Cho thấy sản phẩm trước khi kể về người làm và cách liên hệ.',
    motion:'Chỉ đổi tiêu điểm ảnh chính, không tự chạy.',resp:'Một cột theo thứ tự dự án chính, dự án phụ rồi người thực hiện.',
    s:[['header-simple','Điều hướng'],['hero-type','Chuyên môn'],['press-portfolio','Dự án tiêu biểu'],['press-lineup','Tác giả'],['contact-form','Gửi yêu cầu'],['footer-minimal','Bản quyền']]},
  {id:'tp-press-museum',ind:'travel',name:'Hướng dẫn xem triển lãm',
    why:'Chọn phòng theo tầng rồi kiểm tra giờ vào và khả năng tiếp cận.',
    motion:'Không chuyển động trên chỉ đường.',resp:'Mỗi tầng có tên phía trên ảnh, giờ vào nằm trong văn bản.',
    s:[['header-simple','Địa điểm'],['press-shows','Chọn tuyến'],['press-visit','Lên kế hoạch'],['faq-accordion','Tiện ích'],['footer-simple','Thông tin liên hệ']]},
  {id:'tp-press-fair',ind:'media',name:'Liên hoan sáng tạo nhiều xưởng',
    why:'Đọc ngày và nơi tổ chức trước, chọn nghệ sĩ, sau đó lên lịch theo ca.',
    motion:'Nhấn một từ ở áp phích; không chạy lại khi mở ca.',resp:'Giờ và tên ca trên cùng hàng khi đủ chỗ, không giấu thông tin phòng sau ảnh.',
    s:[['header-announce','Thay đổi chương trình'],['press-festival','Thông tin chính'],['press-lineup','Gặp ai'],['press-schedule','Làm gì'],['press-visit','Đường vào'],['footer-simple','Liên hệ']]},
  {id:'tp-press-updates',ind:'devtools',name:'Bản tin phát hành sản phẩm',
    why:'Lọc theo chủ đề, đọc bản mới nhất rồi tra cứu các bản trước.',
    motion:'Ảnh tĩnh; mở hướng dẫn khi người đọc chọn.',resp:'Ngày, phiên bản rồi tiêu đề xếp dọc trước ảnh.',
    s:[['header-simple','Về sản phẩm'],['nav-tabs','Nhóm thay đổi'],['press-release','Bản mới nhất'],['docs-changelog','Lịch sử'],['cta-newsletter','Nhận thông báo'],['footer-simple','Hỗ trợ']]},
  {id:'tp-press-foundry',ind:'media',name:'Trang giới thiệu bộ chữ',
    why:'So mặt chữ cùng nội dung, xem ứng dụng thực tế rồi kiểm tra giấy phép.',
    motion:'Mẫu chữ đứng yên khi so sánh.',resp:'Xếp mẫu nối tiếp ở cùng cỡ; không co chữ để vừa một dòng.',
    s:[['header-centered','Tên bộ chữ'],['press-specimen','Thử dấu'],['press-portfolio','Ứng dụng'],['price-table','Phạm vi sử dụng'],['faq-accordion','Cấp phép'],['footer-minimal','Liên hệ']]},
  {id:'tp-press-news',ind:'media',name:'Phòng tin và tư liệu báo chí',
    why:'Ưu tiên thông báo đang có hiệu lực, sau đó tới kho lưu và đầu mối phát ngôn.',
    motion:'Không tự chuyển bài nổi bật.',resp:'Ảnh bìa nằm trên tiêu đề, tin vắn giữ ảnh nhỏ bên trái.',
    s:[['header-simple','Trang chủ'],['press-digest','Thông báo chính'],['blog-list','Kho tư liệu'],['contact-cards','Đầu mối báo chí'],['footer-simple','Điều khoản']]},
  {id:'tp-press-class',ind:'edu',name:'Đăng ký lớp trải nghiệm tại xưởng',
    why:'Biết thành phẩm và mức độ, chọn ca học rồi kiểm tra vật liệu và đường đi.',
    motion:'Chỉ mở phần học theo yêu cầu.',resp:'Tách từng ca thành hàng có thể mở bằng chạm.',
    s:[['header-simple','Về xưởng'],['press-course','Đầu ra'],['press-schedule','Chọn ca'],['press-visit','Địa điểm'],['contact-form','Đăng ký'],['footer-minimal','Chính sách']]}
);
