/* 05 ── Trang này có hữu ích: một chạm, hỏi thêm lý do khi chưa ổn, không chặn người đọc, chống gửi hai lần */
(window.APPX3=window.APPX3||[]).push({g:'docs',
 n:'Trang này có hữu ích · một chạm, hỏi lý do khi chưa ổn, cập nhật lần cuối',d:'Cuối bài tài liệu: hai nút Có và Không. Bấm Có thì cảm ơn ngay và chỉ hỏi thêm một ô không bắt buộc. Bấm Không thì mở vài lý do để chọn (thiếu thông tin, khó hiểu, sai hoặc cũ, ví dụ không chạy) và ô ghi thêm có đếm chữ. Nút Gửi khoá lại trong lúc gửi để không gửi hai lần, gửi lỗi thì giữ nguyên chữ đã gõ và cho gửi lại. Đã trả lời thì nhớ, quay lại trang thấy "Bạn đã đánh giá" và vẫn đổi được. Kèm dòng "Cập nhật 3 ngày trước" tính bằng Intl.RelativeTimeFormat, rê chuột thấy ngày giờ đầy đủ.',b:X5DC,
 css:`.dc5-fb{display:grid;gap:10px;max-width:560px;font:14.5px/1.5 system-ui,sans-serif}.dc5-fb .q{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.dc5-fb .q b{margin-right:4px}
.dc5-fb fieldset{border:0;margin:0;padding:0;display:grid;gap:6px}.dc5-fb legend{font-weight:600;margin-bottom:4px}.dc5-fb label{display:flex;gap:8px;align-items:center}.dc5-fb textarea{width:100%;box-sizing:border-box;min-height:70px;border:1.5px solid #d9cfc8;border-radius:10px;padding:8px 10px;font:inherit}
.dc5-fb textarea:focus{outline:none;border-color:#2f6fe0;box-shadow:0 0 0 3px #2f6fe022}.dc5-fb .ct{font-size:12px;color:#6d625b;text-align:right}.dc5-fb .ct.over{color:#c62828;font-weight:700}.dc5-fb form{display:grid;gap:8px}.dc5-fb form[hidden]{display:none}
.dc5-fb .ok{color:#1f6b40;font-weight:600}.dc5-fb .err{color:#c62828}.dc5-fb .px-b[aria-disabled=true]{opacity:.55;cursor:progress}`,
 html:`<div class="px-s dc5-fb" data-js="x5_feedback"><p class="dc5-muted">Cập nhật <time></time> · <a href="#" class="ed">Đề xuất sửa trang này</a></p><div class="dc5-card"><div class="q"><b>Trang này có hữu ích không?</b><button type="button" class="dc5-chip" data-v="1" aria-pressed="false">👍 Có</button><button type="button" class="dc5-chip" data-v="0" aria-pressed="false">👎 Không</button></div>
<form hidden novalidate><fieldset class="why"><legend>Chưa ổn ở đâu? (chọn được nhiều)</legend><label><input type="checkbox" value="thieu"> Thiếu thông tin tôi cần</label><label><input type="checkbox" value="kho"> Khó hiểu</label><label><input type="checkbox" value="sai"> Sai hoặc đã cũ</label><label><input type="checkbox" value="vd"> Ví dụ không chạy</label></fieldset>
<label for="dc5fb-t" class="tl">Ghi thêm (không bắt buộc)</label><textarea id="dc5fb-t" maxlength="400" aria-describedby="dc5fb-c"></textarea><div class="ct" id="dc5fb-c" aria-live="polite"></div><div class="dc5-bar"><button type="submit" class="px-b">Gửi</button><span class="err" role="alert"></span></div></form><p class="ok" role="status" aria-live="polite"></p></div></div>`,
 js(r){
  const KEY='dc5-fb',MAX=300,upd=new Date(Date.now()-3*864e5-5*36e5),f=r.querySelector('form'),ta=f.querySelector('textarea'),ct=f.querySelector('.ct'),err=f.querySelector('.err'),ok=r.querySelector('.ok'),send=f.querySelector('[type=submit]'),why=f.querySelector('.why');
  const t=r.querySelector('time'),rel=new Intl.RelativeTimeFormat('vi',{numeric:'auto'}),days=Math.round((upd-Date.now())/864e5);t.dateTime=upd.toISOString();t.textContent=rel.format(days,'day');t.title=upd.toLocaleString('vi-VN',{dateStyle:'full',timeStyle:'short'});
  let v=null,busy=false,fails=0;try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&'v'in s)v=s.v}catch(e){}
  const count=()=>{const n=[...ta.value].length;ct.textContent=n+'/'+MAX+' ký tự'+(n>MAX?', quá '+(n-MAX)+' ký tự':'');ct.classList.toggle('over',n>MAX)};
  const set=(nv,ask)=>{v=nv;r.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===v)));err.textContent='';
   if(ask){why.hidden=v===1;f.querySelector('.tl').textContent=v===1?'Có gì muốn thêm? (không bắt buộc)':'Ghi thêm (không bắt buộc)';f.hidden=false;ok.textContent=v===1?'Cảm ơn bạn!':'';count();(v===1?ta:why.querySelector('input')).focus()}};
  if(v!=null){set(v,false);ok.textContent='Bạn đã đánh giá trang này. Bấm lại để đổi ý.'}
  r.querySelector('.q').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b&&!busy)set(+b.dataset.v,true)});
  ta.addEventListener('input',count);r.querySelector('.ed').addEventListener('click',e=>{e.preventDefault();ok.textContent='Mở trang sửa của bài này (ở đây chỉ minh hoạ).'});
  /* Giả lập gửi: lần đầu gửi bằng chữ "lỗi" sẽ thất bại để thấy cách giữ chữ và cho gửi lại */
  const post=d=>new Promise((res,rej)=>setTimeout(()=>/lỗi/i.test(d.note)&&!fails++?rej(new Error('net')):res(),700));
  f.addEventListener('submit',e=>{e.preventDefault();if(busy)return;if([...ta.value].length>MAX){err.textContent='Ghi chú dài quá '+MAX+' ký tự, bạn rút gọn giúp nhé.';ta.focus();return}
   busy=true;send.setAttribute('aria-disabled','true');send.textContent='Đang gửi…';err.textContent='';
   const d={v,why:[...why.querySelectorAll(':checked')].map(c=>c.value),note:ta.value.trim()};
   post(d).then(()=>{try{localStorage.setItem(KEY,JSON.stringify({v}))}catch(x){}f.hidden=true;ok.textContent=v?'Đã gửi. Cảm ơn bạn đã góp ý!':'Đã gửi. Cảm ơn bạn, nhóm tài liệu sẽ xem lại trang này.';r.__sent=d},
    ()=>{err.textContent='Chưa gửi được vì lỗi mạng. Chữ bạn gõ vẫn còn, bấm Gửi để thử lại.'}).finally(()=>{busy=false;send.removeAttribute('aria-disabled');send.textContent='Gửi'})});
  r.__busy=()=>busy}});
