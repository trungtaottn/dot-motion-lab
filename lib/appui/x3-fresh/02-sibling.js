/* 2 ── sibling-index() / sibling-count() */
(window.APPX3=window.APPX3||[]).push({g:'fresh',full:1,n:'Xoè quạt và so le bằng sibling-index()',d:'Mỗi lá bài tự biết mình đứng thứ mấy và có bao nhiêu lá, nên thêm hay bớt lá là cả quạt tự xoè lại. Danh sách bên dưới hiện so le mà không cần đánh số --i bằng tay. Lá mới bay vào nhờ @starting-style. Trình duyệt cũ: JS đặt --i và --n một lần mỗi khi danh sách đổi.',
 b:X3FR,css:`.n3-sf{display:grid;gap:14px}.n3-sf-fan{list-style:none;margin:0;padding:0;height:200px;display:grid;justify-items:center;align-items:end}.n3-sf-fan li{grid-area:1/1;width:88px;height:128px;border-radius:12px;background:#fff;border:1.5px solid #d8ccc6;box-shadow:0 6px 16px rgba(26,18,16,.14);transform-origin:50% 165%;rotate:calc((var(--i,0) - (var(--n,1) - 1) / 2) * 9deg);transition:rotate .55s cubic-bezier(.3,1.35,.5,1),translate .25s,opacity .3s;display:grid;grid-template-rows:auto 1fr auto;padding:6px 8px;font-weight:800;font-size:18px;line-height:1;color:#1a1210}.n3-sf-fan li.r{color:#C81E16}.n3-sf-fan li span{align-self:center;justify-self:center;font-size:30px}.n3-sf-fan li i{font-style:normal;justify-self:end;rotate:180deg}.n3-sf-fan li:hover,.n3-sf-fan li:focus-visible{translate:0 -18px;outline:none;border-color:#1a1210;z-index:1}
@starting-style{.n3-sf-fan li{opacity:0;translate:0 60px}}
.n3-sf-l{list-style:none;margin:0;padding:0;display:grid;gap:6px}.n3-sf-l li{display:flex;gap:10px;align-items:center;padding:8px 12px;border-radius:10px;background:#f6f1ee;font-size:14px;animation:n3sfin .5s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0) * 70ms)}.n3-sf-l li b{font-variant-numeric:tabular-nums;color:#7a6a64;width:1.5em}
@keyframes n3sfin{from{opacity:0;translate:-18px 0}}
@supports (z-index:sibling-index()){.n3-sf-fan li,.n3-sf-l li{--i:calc(sibling-index() - 1);--n:sibling-count()}}`,
 html:`<div class="px-s n3-sf" data-js="x3_sibling"><div class="n3-top" style="margin:0"><b>Quạt bài tự xoè</b><span class="n3-sup"></span></div><ul class="n3-sf-fan" aria-label="Bộ lá bài"></ul><div class="n3-row"><button type="button" class="px-b" data-a="add">Thêm lá</button><button type="button" class="px-g" data-a="rm">Bớt lá</button><button type="button" class="px-g" data-a="mix">Xáo</button><span class="px-m n3-sf-c"></span></div><ol class="n3-sf-l"><li><b>1</b>Nhận hàng ở cửa B</li><li><b>2</b>Đếm và quét mã</li><li><b>3</b>Đối chiếu phiếu nhập</li><li><b>4</b>Xếp lên kệ theo khu</li><li><b>5</b>Chụp ảnh kệ, báo xong</li></ol><div><button type="button" class="px-g" data-a="play">Phát lại so le</button></div><p class="n3-sr" aria-live="polite"></p></div>`,
 js(r){
  const nat=!!(window.CSS&&CSS.supports&&CSS.supports('z-index','sibling-index()')),sup=r.querySelector('.n3-sup'),fan=r.querySelector('.n3-sf-fan'),lst=r.querySelector('.n3-sf-l'),live=r.querySelector('[aria-live]'),cnt=r.querySelector('.n3-sf-c');
  sup.dataset.ok=nat;sup.textContent=nat?'✓ sibling-index() chạy thật, không cần JS đánh số':'↺ Chưa hỗ trợ, JS đánh số --i --n';
  const RK=['A','K','Q','J','10','9','8','7','6'],SU=[['♠','bích'],['♥','cơ'],['♦','rô'],['♣','chuồn']];let k=0;
  const idx=()=>{if(nat)return;[fan,lst].forEach(p=>{const a=[...p.children];a.forEach((e,i)=>{e.style.setProperty('--i',i);e.style.setProperty('--n',a.length)})})};
  const card=()=>{const rk=RK[k%RK.length],[s,sn]=SU[k%4];k++;return '<li tabindex="0" class="'+(k%4===2||k%4===3?'r':'')+'" aria-label="'+rk+' '+sn+'">'+rk+'<span aria-hidden="true">'+s+'</span><i aria-hidden="true">'+rk+'</i></li>'};
  const say=()=>{cnt.textContent=fan.children.length+' lá';live.textContent=fan.children.length+' lá bài trên tay'};
  fan.innerHTML=Array.from({length:5},card).join('');idx();say();
  r.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const t=a.dataset.a;
   if(t==='add'){if(fan.children.length>=9){live.textContent='Tối đa 9 lá';return}fan.insertAdjacentHTML('beforeend',card())}
   else if(t==='rm'){if(fan.children.length<=1){live.textContent='Còn một lá thôi';return}fan.lastElementChild.remove()}
   else if(t==='mix'){const a2=[...fan.children];for(let i=a2.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a2[i],a2[j]]=[a2[j],a2[i]]}fan.append(...a2)}
   else if(t==='play'){const a2=[...lst.children];lst.replaceChildren();void lst.offsetWidth;lst.append(...a2);idx();return}
   idx();say()})}
});
