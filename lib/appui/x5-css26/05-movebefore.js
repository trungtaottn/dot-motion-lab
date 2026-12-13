/* 05 ── moveBefore(): dời phần tử sang chỗ khác mà hoạt ảnh không chạy lại, ô đang gõ không mất focus */
(window.APPX3=window.APPX3||[]).push({g:'css26',full:1,
 n:'moveBefore() dời phần tử giữ nguyên trạng thái · hoạt ảnh chạy tiếp, ô đang gõ giữ focus',d:'Bảng việc ba cột (Chờ, Đang làm, Xong). Mỗi thẻ có đồng hồ quay bằng hoạt ảnh CSS, ô ghi chú và phần chi tiết gập mở. Dời thẻ sang cột khác bằng nút hoặc phím Alt + mũi tên trái phải. Với appendChild hay insertBefore cũ, phần tử bị gỡ ra rồi gắn lại: hoạt ảnh chạy lại từ đầu, focus rơi mất, iframe hay video tải lại. Element.moveBefore() (Chrome 133) dời mà giữ nguyên trạng thái, nên đồng hồ quay tiếp và con trỏ vẫn ở ô ghi chú. Bộ đếm "hoạt ảnh bị chạy lại" cho thấy khác biệt; đường dự phòng thì tự trả focus về đúng chỗ để người dùng bàn phím không bị lạc.',b:X5NW,
 css:`.nw5-mv{display:grid;gap:10px}.nw5-mv .cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}@container (max-width:520px){.nw5-mv .cols{grid-template-columns:1fr}}
.nw5-mv section{background:#faf7f4;border:1px solid #e8dfd8;border-radius:14px;padding:8px;display:grid;gap:8px;align-content:start;min-height:120px}.nw5-mv h4{margin:2px 4px;font:700 13px system-ui,sans-serif;color:#5c524a}
.nw5-mv article{background:#fff;border:1px solid #e8dfd8;border-radius:12px;padding:10px;display:grid;gap:6px;font:13.5px system-ui,sans-serif}.nw5-mv article:focus-within{border-color:#2f6fe0}
.nw5-mv .hd{display:flex;gap:8px;align-items:center}.nw5-mv .hd b{flex:1}.nw5-mv .spin{width:22px;height:22px;border-radius:50%;border:3px solid #eee4dc;border-top-color:#e0662f;animation:nw5spin 6s linear infinite}
@keyframes nw5spin{to{transform:rotate(1turn)}}.nw5-mv input{min-height:32px;border:1.5px solid #d9cfc8;border-radius:8px;padding:0 8px;font:inherit}.nw5-mv .mvb{display:flex;gap:4px}.nw5-mv .mvb button{flex:1;min-height:30px;border:1px solid #d9cfc8;background:#fff;border-radius:8px;cursor:pointer;font:600 12px system-ui,sans-serif}
.nw5-mv .mvb button:disabled{opacity:.35}.nw5-mv .mvb button:focus-visible{outline:2px solid #2f6fe0}.nw5-mv .rs{font:600 12.5px system-ui,sans-serif;color:#8a5300}
@media (prefers-reduced-motion:reduce){.nw5-mv .spin{animation-duration:30s}}`,
 html:`<div class="px-s nw5-mv" data-js="x5_movebefore"><div class="nw5-bar"><span class="nw5-mode"></span><button type="button" class="nw5-chip fbk" aria-pressed="false">Ép cách cũ (insertBefore)</button><span class="rs" aria-live="polite"></span></div><div class="cols"></div><p class="nw5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const C=['Chờ','Đang làm','Xong'],J=[['Thay cuộn linh kiện máy 2',0],['Hiệu chỉnh nhiệt lò vùng 5',1],['Kiểm mẫu đầu ca line 3',1],['Vệ sinh dao gạt máy in',2]];
  const cols=r.querySelector('.cols'),mode=r.querySelector('.nw5-mode'),fb=r.querySelector('.fbk'),rs=r.querySelector('.rs'),live=r.querySelector('[role=status]'),ok=typeof Element!=='undefined'&&'moveBefore'in Element.prototype;
  let restarts=0;
  cols.innerHTML=C.map((c,i)=>'<section aria-labelledby="nw5mv-c'+i+'" data-c="'+i+'"><h4 id="nw5mv-c'+i+'">'+c+'</h4></section>').join('');
  J.forEach(([t,c],i)=>{const a=document.createElement('article');a.dataset.c=c;a.innerHTML='<div class="hd"><span class="spin" aria-hidden="true"></span><b>'+t+'</b></div><label class="nw5-sr" for="nw5mv-n'+i+'">Ghi chú cho '+t+'</label><input id="nw5mv-n'+i+'" placeholder="Ghi chú…"><details><summary>Chi tiết</summary>Người làm: tổ bảo trì. Hạn: hết ca.</details><div class="mvb"><button type="button" data-d="-1">◀ Trước</button><button type="button" data-d="1">Sau ▶</button></div>';
   a.querySelector('.spin').addEventListener('animationstart',()=>{if(a.isConnected&&a.dataset.ready){restarts++;rs.textContent='Hoạt ảnh bị chạy lại từ đầu: '+restarts+' lần'}});cols.children[c].append(a);requestAnimationFrame(()=>a.dataset.ready=1)});
  const btns=a=>{const c=+a.dataset.c;a.querySelector('[data-d="-1"]').disabled=c===0;a.querySelector('[data-d="1"]').disabled=c===C.length-1};
  const move=(a,d)=>{const c=+a.dataset.c+d;if(c<0||c>=C.length)return;const was=document.activeElement,sec=cols.children[c],useNew=ok&&!r.classList.contains('fb');
   useNew?sec.moveBefore(a,null):sec.insertBefore(a,null);a.dataset.c=c;btns(a);
   /* Cách cũ làm rơi focus; trả lại đúng phần tử, hoặc sang nút cùng chiều nếu nút cũ bị tắt */
   if(a.contains(was)&&document.activeElement!==was){const t=was.disabled?a.querySelector('[data-d="'+(-d)+'"]'):was;t.focus()}
   live.textContent='Đã dời "'+a.querySelector('b').textContent+'" sang cột '+C[c]+(useNew?'':' (cách cũ)')};
  cols.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)move(b.closest('article'),+b.dataset.d)});
  cols.addEventListener('keydown',e=>{if(!e.altKey||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'))return;const a=e.target.closest('article');if(!a)return;e.preventDefault();move(a,e.key==='ArrowLeft'?-1:1)});
  cols.querySelectorAll('article').forEach(btns);
  const sync=()=>{const f=!ok||r.classList.contains('fb');mode.dataset.m=f?'fallback':'native';mode.textContent=f?(ok?'Đang ép cách cũ: gỡ ra rồi gắn lại':'Trình duyệt chưa có moveBefore(), đang dùng insertBefore và tự trả focus'):'Đang dùng moveBefore() gốc của trình duyệt'};
  fb.disabled=!ok;fb.addEventListener('click',()=>{const on=fb.getAttribute('aria-pressed')!=='true';fb.setAttribute('aria-pressed',on);r.classList.toggle('fb',on);sync()});
  sync();r.__restarts=()=>restarts;r.__move=(i,d)=>move(cols.querySelectorAll('article')[i],d)}});
