/* One native control, one illustration, two readable states. Reused in template cards. */
{
const base=`
.fl-study{display:grid;grid-template-columns:auto 1fr;gap:0 10px;align-items:center;width:min(100%,260px);color:var(--dark);background:var(--paper);border:1px solid currentColor;border-radius:8px;overflow:hidden;font:600 14px/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;cursor:pointer;box-sizing:border-box}
.fl-study input{width:20px;height:20px;margin:0 0 0 14px;accent-color:var(--dark);cursor:pointer}
.fl-study:focus-within{outline:3px solid var(--dark);outline-offset:3px}
.fl-study>strong{display:flex;align-items:center;min-height:44px;padding-right:8px}
.fl-study>svg{grid-area:1/1/2/3;width:100%;height:124px;background:var(--dark);color:var(--paper);fill:currentColor;--signal:color-mix(in srgb,var(--ink) 65%,var(--paper))}
.fl-study .fl-tone{fill:var(--signal)}
.fl-study .fl-line{stroke:currentColor;stroke-width:2;stroke-linecap:round;fill:none}
.fl-study .fl-shift{transform-box:fill-box;transform-origin:center;transition:transform .16s ease-out,opacity .16s ease-out}
.fl-study>span{grid-area:2/1/3/3;display:block;padding:8px 12px;background:color-mix(in srgb,var(--ink) 18%,var(--paper));border-bottom:1px solid currentColor;text-align:center}
.fl-study input:not(:checked)~span .fl-after,.fl-study input:checked~span .fl-before{display:none}
.fl-feedback{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media(prefers-reduced-motion:reduce){.fl-study .fl-shift{transition:none}}`;
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
function study({key,c,n,d,fit,control,context,before,after,art,rules}){
  const cls='fl-'+key;
  const html=`<label class="fl-study ${cls}"><input type="checkbox" aria-label="${control}"><strong>${control}</strong>
    <svg viewBox="0 0 240 124" aria-hidden="true">${art}</svg>
    <span>${context?context+'<br>':''}<b class="fl-before">${before}</b><b class="fl-after">${after}</b></span></label>
    <span class="fl-feedback" role="status" aria-atomic="true"></span>`;
  const css=rules.map(([part,off,on])=>`.${cls} .${part}{${off}}.${cls} input:checked~svg .${part}{${on}}`).join('\n');
  UIC.push({id:'folio-'+key,c,s:'soft',n,d,fit,html,input:'chạm, bấm hoặc phím cách',css:base+'\n'+css,cssParts:[base,css],
    run(root){
      const result=root.querySelector('.fl-study>span'),feedback=root.querySelector('.fl-feedback');
      root.querySelector('.fl-study input').onchange=()=>{feedback.textContent=result.innerText};
    }});
}
study({
  key:'tide',c:'g-card',n:'Thủy triều trên bản đồ',
  d:'Bật lớp nước lớn để xem bến nào còn lối đi. Đường bờ dâng, biển báo nổi lên.',
  fit:['Lịch tham quan vùng ven biển, so sánh hai kịch bản','Dùng minh họa thay dữ liệu thủy triều thực'],
  control:'Xem lúc nước lớn',before:'Nước ròng · đi bến A',after:'Nước lớn · đi bến B',
  art:`<path class="fl-line" d="M12 85h57V69h50V53h54V37h55M12 94h65V78h50V62h54V46h47"/>
    <g class="fl-shift fl-water"><path class="fl-tone" d="M0 98q30 -9 60 0t60 0t60 0t60 0v78H0Z"/>
    <path stroke="var(--dark)" fill="none" d="M24 111q12 -6 24 0t24 0m84 0q12 -6 24 0t24 0"/></g>
    ${[56,187].map((x,i)=>`<g class="fl-shift fl-port${i}"><circle cx="${x}" cy="${i?21:67}" r="14"/><text x="${x}" y="${i?26:72}" fill="var(--dark)" text-anchor="middle">${i?'B':'A'}</text></g>`).join('')}`,
  rules:[['fl-water','','transform:translateY(-36px)'],['fl-port0','','transform:translateY(8px);opacity:0'],['fl-port1','opacity:.45','opacity:1;transform:scale(1.12)']]
});
study({
  key:'slot',c:'g-fb',n:'Cửa sổ chọn giờ khám',
  d:'Khung giờ đã chọn dịch giữa hai cột, thời gian cũ còn nguyên để đối chiếu.',
  fit:['Đổi giờ hẹn trước khi xác nhận','Tự đổi lịch thật khi chưa xin phép'],
  control:'Chọn ca chiều',context:'Lịch cũ 08:30',before:'Đang chọn 08:30',after:'Đang chọn 14:00',
  art:`<rect class="fl-shift fl-slot-frame fl-line" x="21" y="14" width="94" height="96" rx="12" style="stroke:var(--signal);stroke-width:4"/>
    <g class="fl-tone"><circle cx="68" cy="48" r="12"/>${repeat(8,i=>`<path d="M66 25h4v7h-4z" transform="rotate(${i*45} 68 48)"/>`)}
    <path d="M184 26a22 22 0 1 0 10 37 23 23 0 0 1-10-37Z"/></g>
    <g text-anchor="middle"><text x="68" y="92">08:30</text><text x="172" y="92">14:00</text></g>`,
  rules:[['fl-slot-frame','','transform:translateX(104px)']]
});
study({
  key:'fold',c:'g-card',n:'Gập hình giải toán',
  d:'Hai phần tư ghép thành một nửa khi mở lời giải. Phép tính luôn có bản chữ.',
  fit:['Thẻ ôn phân số, minh họa hình học','Thay lời giải đầy đủ bằng chuyển động'],
  control:'Ghép hai phần tư',before:'¼ + ¼ = ?',after:'¼ + ¼ = ½',
  art:`<circle class="fl-line" cx="120" cy="62" r="46" stroke-dasharray="2 6"/>
    <path class="fl-tone fl-shift fl-quarter" d="M119 60H74a45 45 0 0 1 45-45Z"/>
    <path class="fl-shift fl-quarter2" d="M121 60V15a45 45 0 0 1 45 45Z"/>`,
  rules:[['fl-quarter','transform:translate(-22px,22px) rotate(-20deg)','transform:none'],['fl-quarter2','transform:translate(22px,22px) rotate(20deg)','transform:none']]
});
study({
  key:'pair',c:'g-card',n:'Ghép bộ tách trà',
  d:'Tách thứ hai trượt khỏi bóng tách đầu, đĩa lót mở ngang. Tổng tiền đổi ngay.',
  fit:['Chọn bộ đôi, so sánh số lượng và tổng tiền','Thêm món tính phí theo mặc định'],
  control:'Chọn bộ đôi',before:'1 tách · 180.000 ₫',after:'2 tách · 360.000 ₫',
  art:`<ellipse class="fl-shift fl-saucer fl-tone" cx="116" cy="93" rx="50" ry="7"/>
    ${[1,0].map(i=>`<g class="fl-shift fl-cup${i}"><path class="fl-line" d="M141 48q34 -8 15 15l-15 4"/>
    <path class="${i?'fl-tone':''}" d="M84 40h64q0 50-32 50T84 40"/><ellipse fill="var(--dark)" cx="116" cy="43" rx="27" ry="5"/></g>`).join('')}`,
  rules:[['fl-cup0','','transform:translateX(-44px)'],['fl-cup1','opacity:0','opacity:1;transform:translateX(44px)'],['fl-saucer','','transform:scaleX(1.85)']]
});
study({
  key:'split',c:'g-data',n:'Tách khoản chi thành ba',
  d:'Các phần bằng nhau tách ra khỏi một thanh tổng. Giữ nguyên đơn vị và số tiền gốc.',
  fit:['Dự tính chia hóa đơn, quỹ nhóm','Trường hợp phải chia theo tỷ lệ riêng'],
  control:'Chia đều ba người',context:'Tổng 450.000 ₫',before:'Chưa chia',after:'Mỗi người 150.000 ₫',
  art:`<text x="120" y="30" text-anchor="middle">450.000 ₫</text>
    ${repeat(3,i=>`<g class="fl-shift fl-part${i}"><rect class="fl-tone" x="${30+60*i}" y="47" width="60" height="22"/>
    <text class="fl-shift fl-amount" x="${60+i*60}" y="95" text-anchor="middle">150k</text></g>`)}`,
  rules:[['fl-part0','','transform:translateX(-12px)'],['fl-part2','','transform:translateX(12px)'],['fl-amount','opacity:0;transform:translateY(-8px)','opacity:1;transform:none']]
});
study({
  key:'caption',c:'g-card',n:'Sóng âm nhường chỗ cho lời',
  d:'Thu gọn biên độ sóng để mở lời thoại, không khởi chạy âm thanh.',
  fit:['Phụ đề podcast, bài nghe','Dùng sóng giả làm tiến độ phát'],
  control:'Hiện lời thoại',context:'Đoạn 02 · 00:15',before:'Lời thoại đang ẩn',after:'“Hẹn nhau ở bến cũ.”',
  art:`<g class="fl-shift fl-audio fl-tone">${repeat(31,i=>{
    const h=10+Math.round(66*Math.abs(Math.sin(i*.47)*Math.cos(i*.25)));
    return `<rect x="${13+7*i}" y="${62-h/2}" width="4" height="${h}" rx="2"/>`;
  })}</g><g class="fl-shift fl-words"><path d="M45 61h150v6H45zm0 15h98v6H45zm0 15h124v6H45z"/></g>`,
  rules:[['fl-audio','','transform:translateY(-30px) scaleY(.42)'],['fl-words','opacity:0;transform:translateY(10px)','opacity:1;transform:none']]
});
study({
  key:'diff',c:'g-data',n:'Kẹp dòng thay đổi',
  d:'Nẹp hai bên ép sát dòng khác biệt, các dòng ngữ cảnh lùi xuống nền.',
  fit:['So phiên bản cấu hình, duyệt thay đổi','Làm mờ nội dung bắt buộc đọc'],
  control:'Tập trung vào thay đổi',before:'Tệp · 5 dòng',after:'Dòng 3 · 30 s → 45 s',
  art:`<g class="fl-shift fl-context">${[0,1,3,4].map(i=>`<rect x="54" y="${17+21*i}" width="${[100,132,0,110,76][i]}" height="6" rx="2"/>`).join('')}</g>
    <text class="fl-tone" x="120" y="67" text-anchor="middle">− 30 s  /  + 45 s</text>
    <path class="fl-line fl-shift fl-left" d="M32 46h-8v32h8"/><path class="fl-line fl-shift fl-right" d="M208 46h8v32h-8"/>`,
  rules:[['fl-left','','transform:translateX(28px)'],['fl-right','','transform:translateX(-28px)'],['fl-context','','opacity:.28;transform:scaleX(.9)']]
});
study({
  key:'gauge',c:'g-fb',n:'Dưỡng đo khớp hai mép',
  d:'Hai má đo khép vào mẫu. Kích thước và dung sai vẫn đọc được khi tắt chuyển động.',
  fit:['Minh họa bước kiểm kích thước, bàn giao ca','Hiển thị thay kết quả đo từ thiết bị'],
  control:'Đặt dưỡng đo mẫu',context:'Mẫu · 24,0 ± 0,2 mm',before:'Chưa đo',after:'24,1 mm · trong dung sai',
  art:`<path class="fl-line" d="M22 38h196"/>${repeat(25,i=>`<path d="M${24+i*8} 38v-${i%4?6:14}" stroke="currentColor"/>`)}
    <rect class="fl-tone" x="84" y="56" width="72" height="48" rx="8"/>
    <circle cx="120" cy="80" r="13" fill="var(--dark)"/>
    <path class="fl-shift fl-jaw" d="M30 34h22v72l-12-10V48H30Z"/><path class="fl-shift fl-jaw2" d="M210 34h-22v72l12-10V48h10Z"/>`,
  rules:[['fl-jaw','','transform:translateX(32px)'],['fl-jaw2','','transform:translateX(-32px)']]
});
}
