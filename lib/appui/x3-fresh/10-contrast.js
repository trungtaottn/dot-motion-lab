/* 10 ── contrast-color() */
(window.APPX3=window.APPX3||[]).push({g:'fresh',n:'Chữ tự chọn đen hay trắng · contrast-color()',d:'Đổi màu nền là chữ tự chuyển đen hoặc trắng cho dễ đọc, không cần đặt tay từng nhãn. Chrome 147 làm bằng contrast-color(); chỗ khác JS tính độ sáng theo WCAG rồi chọn. Bên dưới luôn hiện tỉ lệ tương phản và mức đạt.',
 b:X3FR,css:`.n3-cc-g{display:flex;gap:8px;flex-wrap:wrap}.n3-cc-x{background:var(--c);color:var(--fg,#fff);border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px}.n3-cc-big{margin-top:14px;border-radius:16px;padding:22px 18px;background:var(--c);color:var(--fg,#fff);transition:background .2s,color .2s}.n3-cc-big b{display:block;font-size:22px}.n3-cc-big small{font-size:13px;opacity:.85}
@supports (color:contrast-color(red)){.n3-cc-x,.n3-cc-big{color:contrast-color(var(--c))}}
.n3-cc-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-top:12px}.n3-cc-k label{display:grid;gap:4px;font-size:13px;font-weight:700}.n3-cc-k input{accent-color:#1a1210}`,
 html:`<div class="px-s n3-cc" data-js="x3_contrast"><div class="n3-top"><b>Nhãn trạng thái tự đổi màu chữ</b><span class="n3-sup"></span></div><div class="n3-cc-g"><span class="n3-cc-x" style="--c:#C81E16">Khẩn</span><span class="n3-cc-x" style="--c:#f2c14e">Chờ duyệt</span><span class="n3-cc-x" style="--c:#2f6f8f">Đang giao</span><span class="n3-cc-x" style="--c:#9be3c3">Đã nhận</span><span class="n3-cc-x" style="--c:#5b6b2e">Kho lạnh</span><span class="n3-cc-x" style="--c:#ffd6e0">Quà tặng</span><span class="n3-cc-x" style="--c:#1a1210">Lưu trữ</span><span class="n3-cc-x" style="--c:#e8e8e8">Nháp</span></div><div class="n3-cc-big"><b>Màu thương hiệu của bạn</b><small class="n3-cc-r"></small></div><div class="n3-cc-k"><label>Sắc độ <input type="range" min="0" max="360" value="4" data-v="h"></label><label>Độ sáng <input type="range" min="8" max="96" value="44" data-v="l"></label></div></div>`,
 js(r){
  const ok=!!(window.CSS&&CSS.supports&&CSS.supports('color','contrast-color(red)')),sup=r.querySelector('.n3-sup'),big=r.querySelector('.n3-cc-big'),out=r.querySelector('.n3-cc-r'),[hI,lI]=r.querySelectorAll('input');
  sup.dataset.ok=ok;sup.textContent=ok?'✓ contrast-color() chạy thật':'↺ Chưa hỗ trợ, JS tính độ sáng';
  const lin=c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4},lum=([R,G,B])=>.2126*lin(R)+.7152*lin(G)+.0722*lin(B);
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const hsl=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return [f(0),f(8),f(4)].map(x=>Math.round(x*255))};
  const pick=rgb=>{const L=lum(rgb),cw=1.05/(L+.05),cb=(L+.05)/.05;return cb>=cw?['#000',cb]:['#fff',cw]};
  r.querySelectorAll('.n3-cc-x').forEach(x=>{const[fg]=pick(hex(x.style.getPropertyValue('--c').trim()));if(!ok)x.style.setProperty('--fg',fg)});
  const upd=()=>{const h=+hI.value,l=+lI.value,c='hsl('+h+' 72% '+l+'%)',[fg,ratio]=pick(hsl(h,72,l));big.style.setProperty('--c',c);if(!ok)big.style.setProperty('--fg',fg);
   const q=ratio>=7?'đạt AAA':ratio>=4.5?'đạt AA':ratio>=3?'chỉ đủ cho chữ lớn':'chưa đạt';out.textContent='Chữ '+(fg==='#000'?'đen':'trắng')+' · tương phản '+ratio.toFixed(1).replace('.',',')+':1 · '+q};
  r.addEventListener('input',upd);upd()}
});
