/* 3 ── Ngăn kéo / bảng trượt */
(window.APPX3=window.APPX3||[]).push({g:'overlay',full:1,n:'Bảng trượt bộ lọc · kéo xuống để đóng, chặn mất thay đổi',d:'Màn rộng là bảng trượt bên phải, màn hẹp là bảng từ dưới lên có tay nắm. Bấm ra ngoài, Esc hoặc kéo tay nắm xuống đều đi qua requestClose (closedby="any"), nên nếu đã sửa mà chưa áp dụng sẽ hỏi lại thay vì mất. Tay nắm cũng là nút: bấm hoặc Enter để chuyển giữa nửa màn và toàn màn. Kiểu dáng lúc mở dùng :open, hiệu ứng vào ra bằng @starting-style, giảm chuyển động thì chỉ mờ.',
 b:X4P,css:`.p4-sh{border:0;padding:0;background:#fff;color:#1a1210;max-width:none;max-height:none;margin:0;inset:0 0 0 auto;height:100dvh;width:min(380px,92vw);box-shadow:-10px 0 40px rgb(26 18 16/.2);display:flex;flex-direction:column;
translate:100% 0;transition:translate .28s cubic-bezier(.2,0,0,1),overlay .28s allow-discrete,display .28s allow-discrete}.p4-sh[open]{translate:0 0}@starting-style{.p4-sh[open]{translate:100% 0}}
.p4-sh::backdrop{background:rgb(26 18 16/0);transition:background .28s,overlay .28s allow-discrete,display .28s allow-discrete}.p4-sh[open]::backdrop{background:rgb(26 18 16/.4)}@starting-style{.p4-sh[open]::backdrop{background:rgb(26 18 16/0)}}
@media (max-width:640px){.p4-sh{inset:auto 0 0 0;width:100%;height:var(--sh,55dvh);border-radius:18px 18px 0 0;translate:0 100%}.p4-sh[open]{translate:0 var(--dy,0px)}@starting-style{.p4-sh[open]{translate:0 100%}}.p4-sh.full{--sh:92dvh}.p4-sh.drag{transition:none}}
@supports selector(:open){.p4-sh:open .hd h5::after{content:" ·";color:#ff5a4f}}
.p4-sh .hdl{display:none;border:0;background:none;padding:10px;cursor:grab;touch-action:none}.p4-sh .hdl i{display:block;width:40px;height:5px;border-radius:3px;background:#d4c8c1;margin:auto}@media (max-width:640px){.p4-sh .hdl{display:block}}
.p4-sh .hd{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #eee3dd}.p4-sh .hd h5{margin:0;font-size:16px}.p4-sh .bd{padding:14px 16px;overflow:auto;flex:1;display:grid;gap:14px;align-content:start}
.p4-sh fieldset{border:0;padding:0;margin:0;display:grid;gap:6px}.p4-sh legend{font-weight:700;font-size:13px;margin-bottom:4px}.p4-sh label{display:flex;gap:8px;align-items:center;font-size:14px}.p4-sh input[type=checkbox],.p4-sh input[type=radio]{accent-color:#1a1210;width:17px;height:17px;margin:0}
.p4-sh .ft{display:flex;gap:8px;padding:12px 16px;border-top:1px solid #eee3dd}.p4-sh .ft .px-b{flex:1}.p4-sh .warn{margin:0;padding:10px 16px;background:#fff3d6;display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:13.5px}.p4-sh .warn[hidden]{display:none}
@media (prefers-reduced-motion:reduce){.p4-sh,.p4-sh[open],.p4-sh::backdrop{transition:opacity .2s,overlay .2s allow-discrete,display .2s allow-discrete;translate:none!important}.p4-sh{opacity:0}.p4-sh[open]{opacity:1}@starting-style{.p4-sh[open]{opacity:0}}}`,
 html:`<div class="px-s p4-sd" data-js="x4_sheet"><button type="button" class="px-b x4sh-o">Bộ lọc</button> <span class="px-m x4sh-s" role="status" style="font-size:13.5px">Đang lọc: tất cả</span>
<dialog class="p4-sh" closedby="any" aria-labelledby="x4sh-t"><button type="button" class="hdl" aria-label="Mở rộng bảng" aria-expanded="false"><i></i></button><div class="hd"><h5 id="x4sh-t">Bộ lọc</h5><button type="button" class="px-g x4sh-x" aria-label="Đóng">✕</button></div>
<p class="warn" role="alert" hidden>Bạn có thay đổi chưa áp dụng. <button type="button" class="px-g x4sh-k">Tiếp tục sửa</button><button type="button" class="px-g x4sh-d">Bỏ thay đổi</button></p>
<form class="bd" method="dialog"><fieldset><legend>Trạng thái</legend><label><input type="checkbox" name="st" value="Đang chạy">Đang chạy</label><label><input type="checkbox" name="st" value="Dừng máy">Dừng máy</label><label><input type="checkbox" name="st" value="Bảo trì">Bảo trì</label></fieldset>
<fieldset><legend>Ca</legend><label><input type="radio" name="ca" value="" checked>Mọi ca</label><label><input type="radio" name="ca" value="Sáng">Sáng</label><label><input type="radio" name="ca" value="Chiều">Chiều</label><label><input type="radio" name="ca" value="Đêm">Đêm</label></fieldset></form>
<div class="ft"><button type="button" class="px-g x4sh-r">Xoá lọc</button><button type="button" class="px-b x4sh-a">Áp dụng</button></div></dialog></div>`,
 js(r){
  const d=r.querySelector('dialog'),f=r.querySelector('form'),warn=r.querySelector('.warn'),stat=r.querySelector('.x4sh-s'),hdl=r.querySelector('.hdl'),opener=r.querySelector('.x4sh-o');
  let saved=new FormData(f),dirty=false,force=false;const snap=()=>JSON.stringify([...new FormData(f)]);let base=snap();
  const restore=()=>{f.querySelectorAll('input').forEach(i=>{i.checked=[...saved].some(([k,v])=>k===i.name&&v===i.value)})};
  const dc=()=>{if(d.close)d.close();else if(d.hasAttribute('open')){d.removeAttribute('open');d.dispatchEvent(new Event('close'))}};
  const reqClose=()=>{if(d.requestClose){try{d.requestClose();return}catch(_){}}const ev=new Event('cancel',{cancelable:true});if(d.dispatchEvent(ev))dc()};
  const shut=()=>{force=true;dc();force=false};
  d.addEventListener('cancel',e=>{if(force)return;if(snap()!==base){e.preventDefault();warn.hidden=false;d.style.removeProperty('--dy');r.querySelector('.x4sh-k').focus()}});
  d.addEventListener('close',()=>{warn.hidden=true;d.classList.remove('full');hdl.setAttribute('aria-expanded','false');d.style.removeProperty('--dy');opener.focus()});
  opener.addEventListener('click',()=>{base=snap();warn.hidden=true;try{d.showModal()}catch(_){d.setAttribute('open','')}});
  d.addEventListener('click',e=>{if(e.target===d&&!('closedBy' in d))reqClose()});
  r.querySelector('.x4sh-x').addEventListener('click',reqClose);r.querySelector('.x4sh-k').addEventListener('click',()=>{warn.hidden=true;(f.querySelector('input:checked')||f.querySelector('input')).focus()});
  r.querySelector('.x4sh-d').addEventListener('click',()=>{restore();shut()});r.querySelector('.x4sh-r').addEventListener('click',()=>{f.reset()});
  r.querySelector('.x4sh-a').addEventListener('click',()=>{saved=new FormData(f);base=snap();const st=saved.getAll('st'),ca=saved.get('ca');stat.textContent='Đang lọc: '+([...st,ca?'ca '+ca:''].filter(Boolean).join(', ')||'tất cả');shut()});
  hdl.addEventListener('click',()=>{if(moved)return;const full=d.classList.toggle('full');hdl.setAttribute('aria-expanded',String(full));hdl.setAttribute('aria-label',full?'Thu nhỏ bảng':'Mở rộng bảng')});
  let y0=0,t0=0,dy=0,moved=false;
  hdl.addEventListener('pointerdown',e=>{y0=e.clientY;t0=performance.now();dy=0;moved=false;d.classList.add('drag');hdl.setPointerCapture&&hdl.setPointerCapture(e.pointerId)});
  hdl.addEventListener('pointermove',e=>{if(!d.classList.contains('drag'))return;dy=Math.max(0,e.clientY-y0);if(dy>4)moved=true;d.style.setProperty('--dy',dy+'px')});
  const up=()=>{if(!d.classList.contains('drag'))return;d.classList.remove('drag');const v=dy/Math.max(1,performance.now()-t0),h=d.getBoundingClientRect().height||400;if(dy>h*.3||v>.6)reqClose();else d.style.removeProperty('--dy');setTimeout(()=>moved=false,0)};
  hdl.addEventListener('pointerup',up);hdl.addEventListener('pointercancel',up)}
});
