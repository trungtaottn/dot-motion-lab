/* Khởi động trang. Nạp sau mọi file khác (xem manifest.json); index.html gọi bootPage với danh sách "init" của manifest.
   scripts/build.mjs gọi cùng các hàm này trong node để xuất dữ liệu, nên mọi dữ liệu thêm lúc dựng trang vẫn vào catalog. */
function bootPage(init){
  const st=document.createElement('style');st.textContent=FD2CSS+MOCSS2+PLNCSS;document.head.appendChild(st);
  init.forEach(n=>window[n]());
  const catalog=buildCatalog();
  window.REFMISS=resolveRefs(catalog);
  document.querySelectorAll('[data-copyblk]').forEach(b=>{const x=document.createElement('button');x.className='peek';x.dataset.peek='';x.textContent='Xem code';b.after(x)});
  navInit(catalog.counts)}
