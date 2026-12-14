/* 04 ── Hướng dẫn từng bước: đánh dấu xong từng bước, bước đang làm mở sẵn, ghi chú có chữ chứ không chỉ có màu */
(window.APPX3=window.APPX3||[]).push({g:'docs',full:1,
 n:'Hướng dẫn từng bước có tiến độ · đánh dấu xong, nhớ chỗ đang làm, ghi chú Lưu ý, Cảnh báo, Mẹo',d:'Bài hướng dẫn thao tác dài (nối máy vào line) chia thành 5 bước. Mỗi bước là một khối gập mở; bước đang làm mở sẵn, bước đã xong gập lại kèm dấu ✓ và dòng tóm tắt. Bấm "Xong bước này" thì đánh dấu, gập lại, mở bước tiếp và đưa focus vào tiêu đề bước đó. Thanh tiến độ ghi "2/5 bước". Tiến độ được nhớ, quay lại trang thì tiếp đúng chỗ. Ghi chú trong bài có nhãn chữ Lưu ý, Cảnh báo, Mẹo và biểu tượng, nên không phụ thuộc màu. Xong cả 5 bước thì có lời chúc và gợi ý việc tiếp theo. Có nút làm lại từ đầu.',b:X5DC,
 css:`.dc5-gd{display:grid;gap:10px;max-width:620px;font:14.5px/1.55 system-ui,sans-serif}.dc5-gd .pr{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center}.dc5-gd progress{width:100%;height:8px;accent-color:#1f9a57}
.dc5-gd ol{list-style:none;margin:0;padding:0;display:grid;gap:8px;counter-reset:st}.dc5-gd li{border:1px solid #e8dfd8;border-radius:12px;background:#fff;counter-increment:st}.dc5-gd li.ok{background:#f5fbf7;border-color:#bfe3cc}
.dc5-gd h4 button{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:28px 1fr auto;gap:10px;align-items:center;padding:10px 12px;cursor:pointer;font:600 15px system-ui,sans-serif;border-radius:12px}
.dc5-gd h4 button:focus-visible{outline:3px solid #2f6fe0;outline-offset:-3px}.dc5-gd h4 i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:700 13px system-ui,sans-serif;font-style:normal;border:2px solid #cfc5be}
.dc5-gd h4 i::before{content:counter(st)}.dc5-gd li.ok h4 i{background:#1f9a57;border-color:#1f9a57;color:#fff}.dc5-gd li.ok h4 i::before{content:'✓'}.dc5-gd h4 small{font-weight:500;color:#6d625b;font-size:12.5px}
.dc5-gd .bd{padding:0 14px 14px 50px;display:grid;gap:8px}.dc5-gd .nt{border-left:4px solid;padding:6px 10px;border-radius:0 8px 8px 0;font-size:13.5px}.dc5-gd .nt b::after{content:': '}
.dc5-gd .n-i{border-color:#2f6fe0;background:#eef3ff}.dc5-gd .n-w{border-color:#c77700;background:#fff5e5}.dc5-gd .n-t{border-color:#1f9a57;background:#effaf3}.dc5-gd .end{padding:12px 14px;border-radius:12px;background:#effaf3;border:1px solid #bfe3cc}`,
 html:`<div class="px-s dc5-gd" data-js="x5_guide"><div class="pr"><progress max="5" value="0" aria-label="Tiến độ hướng dẫn"></progress><span class="cnt"></span></div><ol></ol><div class="end" hidden tabindex="-1"></div><div class="dc5-bar"><button type="button" class="dc5-chip rs">Làm lại từ đầu</button></div><p class="dc5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const NT={i:['ℹ','Lưu ý'],w:['⚠','Cảnh báo'],t:['💡','Mẹo']};
  const S=[['Kiểm tra mạng của máy','Máy và máy chủ cùng mạng xưởng','Mở trang cấu hình máy, ghi lại địa chỉ IP. Từ máy tính trong xưởng, thử gửi tín hiệu tới địa chỉ đó.',['i','Một số máy đời cũ chỉ nhận cấu hình khi đang dừng.']],
   ['Tạo máy trong hệ thống','Đã có mã máy','Vào Máy & line, bấm Thêm máy, nhập tên, line và địa chỉ IP. Hệ thống cấp một mã máy.',['t','Đặt tên theo dạng LINE3-MOUNTER-01 để lọc báo cáo dễ hơn.']],
   ['Chọn giao thức','Đã chọn giao thức','Máy đời mới chọn giao thức chuẩn của ngành; máy cũ chọn đọc tệp nhật ký qua thư mục chia sẻ.',['w','Đổi giao thức khi máy đang chạy sẽ làm mất số liệu của ca hiện tại.']],
   ['Nhập mã máy vào máy','Máy đã có mã','Trên màn hình máy, mở phần kết nối, dán mã máy và địa chỉ máy chủ, lưu và khởi động lại phần mềm máy.',null],
   ['Kiểm tra tín hiệu','Đèn trạng thái xanh','Trong một phút, đèn trạng thái của máy trên hệ thống chuyển xanh. Chạy thử một bo để thấy sản lượng tăng.',['i','Nếu đèn vẫn xám sau 5 phút, xem mục Lỗi thường gặp.']]],KEY='dc5-guide';
  let done;try{done=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!Array.isArray(done)||done.length!==S.length)done=S.map(()=>false);
  const ol=r.querySelector('ol'),pg=r.querySelector('progress'),cnt=r.querySelector('.cnt'),end=r.querySelector('.end'),live=r.querySelector('[role=status]');
  ol.innerHTML=S.map(([t,sum,body,nt],i)=>'<li data-i="'+i+'"><h4><button type="button" aria-expanded="false" aria-controls="dc5gd-b'+i+'" id="dc5gd-h'+i+'"><i aria-hidden="true"></i><span>'+t+'<span class="dc5-sr st"></span></span><small></small></button></h4><div class="bd" id="dc5gd-b'+i+'" role="region" aria-labelledby="dc5gd-h'+i+'" hidden><p>'+body+'</p>'
   +(nt?'<p class="nt n-'+nt[0]+'"><span aria-hidden="true">'+NT[nt[0]][0]+' </span><b>'+NT[nt[0]][1]+'</b>'+nt[1]+'</p>':'')+'<div class="dc5-bar"><button type="button" class="dc5-chip mk"></button></div></div></li>').join('');
  const li=i=>ol.children[i],openAt=(i,o)=>{const b=li(i).querySelector('h4 button');b.setAttribute('aria-expanded',o);li(i).querySelector('.bd').hidden=!o};
  const paint=()=>{const n=done.filter(Boolean).length;pg.value=n;cnt.textContent=n+'/'+S.length+' bước';
   S.forEach((s,i)=>{const L=li(i),ok=done[i];L.classList.toggle('ok',ok);L.querySelector('small').textContent=ok?s[1]:'';L.querySelector('.st').textContent=ok?', đã xong':'';L.querySelector('.mk').textContent=ok?'Bỏ đánh dấu':'Xong bước này'});
   end.hidden=n<S.length;if(!end.hidden)end.innerHTML='<b>Xong cả 5 bước.</b> Máy đã gửi số liệu. Việc tiếp theo: đặt mục tiêu sản lượng cho line.'};
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}};
  const first=()=>done.indexOf(false);
  r.addEventListener('click',e=>{const h=e.target.closest('h4 button');if(h){const i=+h.closest('li').dataset.i;openAt(i,h.getAttribute('aria-expanded')!=='true');return}
   const m=e.target.closest('.mk');if(m){const i=+m.closest('li').dataset.i;done[i]=!done[i];save();paint();
    if(done[i]){openAt(i,false);const n=first();if(n<0){live.textContent='Đã xong bước '+(i+1)+'. Xong cả hướng dẫn.';end.focus()}else{openAt(n,true);li(n).querySelector('h4 button').focus();live.textContent='Đã xong bước '+(i+1)+'. Tiếp theo: bước '+(n+1)+', '+S[n][0]+'.'}}
    else live.textContent='Đã bỏ đánh dấu bước '+(i+1)+'.'}});
  r.querySelector('.rs').addEventListener('click',()=>{done=S.map(()=>false);save();paint();S.forEach((s,i)=>openAt(i,i===0));li(0).querySelector('h4 button').focus();live.textContent='Đã làm lại từ đầu.'});
  paint();const f=first();if(f>-1)openAt(f,true);r.__done=()=>done.slice()}});
