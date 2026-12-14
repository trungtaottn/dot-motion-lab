/* 3 ── Cô lập chữ hai chiều */
(window.APPX3=window.APPX3||[]).push({g:'i18n',n:'Tên người lạ trong câu · bdi chống đảo dấu câu',d:'Khi chèn tên người dùng viết bằng chữ Ả Rập hoặc Do Thái vào câu tiếng Việt, dấu câu và con số bên cạnh có thể bị kéo sang sai chỗ. Bên trái là cách ghép thường, bên phải bọc tên trong bdi. Gõ thử tên khác để xem. Đây là lỗi hay gặp ở danh sách bình luận, thông báo và bảng xếp hạng.',
 b:X4I,css:`.i4-bd .cmp{display:grid;grid-template-columns:1fr 1fr;gap:10px}.i4-bd .cmp>div{border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.6}.i4-bd .bad{background:#fdecea}.i4-bd .good{background:#e8f3ec}.i4-bd .cmp h5{margin:0 0 4px;font-size:12px}
.i4-bd ul{margin:0;padding-inline-start:18px}.i4-bd .row{display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap}@container (max-width:460px){.i4-bd .cmp{grid-template-columns:1fr}}`,
 html:`<div class="px-s i4-bd" data-js="x4_bidi" style="container-type:inline-size"><div class="row"><label for="x4bd-n" style="font-weight:700;font-size:13px">Tên người dùng</label><input class="px-in" id="x4bd-n" value="علي" style="width:160px" dir="auto"><button type="button" class="px-g" data-v="علي">علي</button><button type="button" class="px-g" data-v="דנה">דנה</button><button type="button" class="px-g" data-v="Lan">Lan</button></div>
<div class="cmp"><div class="bad"><h5>Ghép thường</h5><ul class="a"></ul></div><div class="good"><h5>Bọc bdi</h5><ul class="b"></ul></div></div></div>`,
 js(r){
  const n=r.querySelector('#x4bd-n'),a=r.querySelector('.a'),b=r.querySelector('.b');const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const T=[x=>x+': 3 bình luận',x=>'Hạng 1. '+x+' (1.250 điểm)',x=>'Bạn và '+x+' đã kết nối!'];
  const draw=()=>{const v=esc(n.value.slice(0,40)||'—');a.innerHTML=T.map(f=>'<li>'+f(v)+'</li>').join('');b.innerHTML=T.map(f=>'<li>'+f('<bdi>'+v+'</bdi>')+'</li>').join('')};
  n.addEventListener('input',draw);r.querySelectorAll('[data-v]').forEach(x=>x.addEventListener('click',()=>{n.value=x.dataset.v;draw()}));draw()}
});
