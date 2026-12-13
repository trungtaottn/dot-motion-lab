/* 6 ── Sắp xếp và tìm tiếng Việt */
(window.APPX3=window.APPX3||[]).push({g:'i18n',n:'Sắp xếp và tìm tiếng Việt · Collator, bỏ dấu đúng cả chữ đ',d:'Sắp xếp kiểu thường so mã ký tự nên "Đà Nẵng" nhảy xuống cuối và chữ có dấu nằm sai chỗ. Intl.Collator("vi") xếp đúng a, ă, â, b, c, d, đ… Ô tìm không phân biệt dấu: gõ "da nang" ra "Đà Nẵng" (chữ đ không tự tách dấu khi chuẩn hoá nên phải đổi riêng). Kết quả tô đúng chỗ khớp trên chữ gốc có dấu.',
 b:X4I,css:`.i4-vs .g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.i4-vs ol{margin:0;padding-inline-start:22px;font-size:14px;line-height:1.7}.i4-vs h5{margin:0 0 4px;font-size:12.5px}.i4-vs .bad h5{color:#b3261e}.i4-vs .good h5{color:#2e6b3f}
.i4-vs mark{background:#fff3d6;border-radius:3px}.i4-vs .row{display:flex;gap:8px;align-items:center;margin-bottom:10px}`,
 html:`<div class="px-s i4-vs" data-js="x4_vnsort"><div class="row"><label for="x4vs-q" style="font-weight:700;font-size:13px">Tìm</label><input class="px-in" id="x4vs-q" type="search" placeholder="thử: da nang, uong, dong" autocomplete="off"><span class="px-m x4vs-c" role="status" style="font-size:13px;white-space:nowrap"></span></div>
<div class="g"><div class="bad"><h5>sort() thường</h5><ol class="a"></ol></div><div class="good"><h5>Intl.Collator("vi")</h5><ol class="b"></ol></div></div></div>`,
 js(r){
  const W=['Đà Nẵng','Ăn Khê','An Giang','Ấp Bắc','Bắc Ninh','Cà Mau','Đồng Nai','Dĩ An','Huế','Hà Nội','Ông Ích Khiêm','Uông Bí','Yên Bái','Ô Môn','Ơn Thành','Ứng Hoà'];
  const q=r.querySelector('#x4vs-q'),c=r.querySelector('.x4vs-c');const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  const fold=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();r.__fold=fold;
  const coll=new Intl.Collator('vi',{sensitivity:'base'});const A=W.slice().sort(),B=W.slice().sort(coll.compare);
  const hl=(s,k)=>{if(!k)return esc(s);const chars=[...s],f=chars.map(ch=>fold(ch));const joined=f.join(''),at=joined.indexOf(k);if(at<0)return esc(s);let pos=0,a=-1,b=-1;f.forEach((x,i)=>{if(a<0&&pos+x.length>at)a=i;if(b<0&&pos+x.length>=at+k.length)b=i;pos+=x.length});
   return esc(chars.slice(0,a).join(''))+'<mark>'+esc(chars.slice(a,b+1).join(''))+'</mark>'+esc(chars.slice(b+1).join(''))};
  const draw=()=>{const k=fold(q.value.trim());const m=s=>!k||fold(s).includes(k);r.querySelector('.a').innerHTML=A.filter(m).map(s=>'<li>'+hl(s,k)+'</li>').join('');r.querySelector('.b').innerHTML=B.filter(m).map(s=>'<li>'+hl(s,k)+'</li>').join('');c.textContent=k?B.filter(m).length+' kết quả':''};
  q.addEventListener('input',draw);draw()}
});
