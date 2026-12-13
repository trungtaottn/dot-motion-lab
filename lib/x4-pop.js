/* Application UI · Tooltip, menu & hộp thoại thế hệ mới. Tự viết.
   Dùng thẳng tầng trên cùng của trình duyệt: popover (auto, hint, manual), dialog với closedby và requestClose,
   :open, @starting-style, định vị neo bằng CSS. Trình duyệt chưa có thì JS tự định vị, tự đóng khi bấm ra ngoài.
   Mọi mẫu: Esc đóng và trả focus về đúng nút đã mở; menu đi bằng mũi tên và gõ chữ cái đầu. */
const X4P=`.p4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.p4-pop{inset:auto;margin:0;border:1px solid #e2d8d2;border-radius:12px;background:#fff;color:#1a1210;box-shadow:0 10px 30px rgb(26 18 16/.16);padding:6px;font:400 14px/1.4 system-ui,sans-serif;position:fixed;
opacity:1;transition:opacity .15s,translate .15s,overlay .15s allow-discrete,display .15s allow-discrete}@starting-style{.p4-pop{opacity:0;translate:0 4px}}
@supports not selector(:popover-open){.p4-pop:not(.p4-on){display:none}}.p4-pop:not(:popover-open):not(.p4-on){opacity:0}
.p4-mi{display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;padding:8px 10px;border-radius:8px;font:inherit;color:inherit;text-align:start;cursor:pointer;white-space:nowrap}.p4-mi:hover,.p4-mi:focus-visible{background:#f4eeea;outline:none}.p4-mi:focus-visible{box-shadow:inset 0 0 0 2px #1a1210}
.p4-mi kbd{margin-inline-start:auto;font:600 11.5px/1 ui-monospace,monospace;color:#9a8a84}.p4-mi .ck{width:16px;text-align:center}.p4-mi.dg{color:#b3261e}.p4-hr{height:1px;background:#eee3dd;margin:4px 6px;border:0}
@media (prefers-reduced-motion:reduce){.p4-pop{transition:none}}`;

(window.APPX3=window.APPX3||[]).push(

/* 1 ── Tooltip */
{g:'overlay',n:'Tooltip đúng chuẩn · popover="hint", neo bằng CSS, tự lật khi sát mép',d:'Rê chuột hoặc Tab vào nút là hiện tooltip sau nửa giây; đã hiện một cái thì cái kế tiếp hiện ngay như hệ điều hành. Rê chuột từ nút sang tooltip thì nó không tắt, Esc tắt mà không làm gì khác (đạt WCAG 1.4.13). Vị trí do CSS anchor và position-try lo, sát mép thì tự lật; trình duyệt chưa có thì JS tính. Tên nút và phím tắt đã nằm trong aria-label và aria-keyshortcuts nên trình đọc màn hình không phải nghe lặp.',
 b:X4P,css:`.p4-tt .bar{display:flex;gap:4px;padding:6px;border:1.5px solid #eee3dd;border-radius:12px;width:max-content;max-width:100%;flex-wrap:wrap}.p4-tt .bar button{width:38px;height:38px;border:0;border-radius:9px;background:none;cursor:pointer;display:grid;place-items:center}
.p4-tt .bar button:hover,.p4-tt .bar button:focus-visible{background:#f4eeea}.p4-tt svg{width:19px;height:19px;fill:none;stroke:#1a1210;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.p4-tt .tip{background:#1a1210;color:#fff;border:0;border-radius:8px;padding:6px 9px;font:600 12.5px/1.3 system-ui,sans-serif;box-shadow:none;max-width:220px;position-area:var(--pa,top);position-try-fallbacks:flip-block,flip-inline;margin:6px}
.p4-tt .tip kbd{font:600 11px/1 ui-monospace,monospace;opacity:.7;margin-inline-start:6px}.p4-tt .row{display:flex;gap:10px;align-items:center;margin-top:10px;font-size:13px;flex-wrap:wrap}`,
 html:`<div class="px-s p4-tt" data-js="x4_tooltip"><div class="bar" role="toolbar" aria-label="Định dạng"></div><div class="row"><label for="x4tt-s">Ưu tiên hiện ở</label><select class="px-in" id="x4tt-s" style="width:auto"><option value="top">trên</option><option value="bottom">dưới</option><option value="right">phải</option><option value="left">trái</option></select><span class="px-m x4tt-m"></span></div><div class="p4-pop tip" popover="hint" aria-hidden="true"></div></div>`,
 js(r){
  const B=[['Cắt','Ctrl+X','M6 6l12 12M6 18 18 6'],['Sao chép','Ctrl+C','M8 8h11v11H8zM5 16V5h11'],['Dán','Ctrl+V','M8 4h8v4H8zM6 6H5v14h14V6h-1'],['In đậm','Ctrl+B','M7 5h6a3.5 3.5 0 0 1 0 7H7zm0 7h7a3.5 3.5 0 0 1 0 7H7z'],['Căn trái','Ctrl+Shift+L','M4 6h16M4 10h10M4 14h16M4 18h10'],['Chèn liên kết','Ctrl+K','M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1']];
  const bar=r.querySelector('.bar'),tip=r.querySelector('.tip'),pref=r.querySelector('#x4tt-s'),anc=!!(window.CSS&&CSS.supports&&CSS.supports('anchor-name:--a'));
  r.querySelector('.x4tt-m').textContent=anc?'Vị trí: CSS anchor':'Vị trí: JS tính (trình duyệt chưa có CSS anchor)';
  bar.innerHTML=B.map(([n,k,d],i)=>'<button type="button" aria-label="'+n+'" aria-keyshortcuts="'+k.replace('Ctrl','Control')+'" data-i="'+i+'"'+(i?' tabindex="-1"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg></button>').join('');
  const show=()=>{try{tip.showPopover()}catch(_){tip.classList.add('p4-on')}},hide=()=>{try{tip.hidePopover()}catch(_){}tip.classList.remove('p4-on')},isOn=()=>tip.classList.contains('p4-on')||(tip.matches&&(()=>{try{return tip.matches(':popover-open')}catch(_){return false}})());
  const place=a=>{const s=pref.value;tip.style.setProperty('--pa',s);if(anc){a.style.setProperty('anchor-name','--p4tt');tip.style.setProperty('position-anchor','--p4tt');return}
   const A=a.getBoundingClientRect(),P=tip.getBoundingClientRect(),W=innerWidth,H=innerHeight,g=8;const fit={top:A.top-P.height-g>=0,bottom:A.bottom+P.height+g<=H,left:A.left-P.width-g>=0,right:A.right+P.width+g<=W},opp={top:'bottom',bottom:'top',left:'right',right:'left'};
   const side=fit[s]||!fit[opp[s]]?s:opp[s];let x=side==='left'?A.left-P.width-g:side==='right'?A.right+g:A.left+A.width/2-P.width/2,y=side==='top'?A.top-P.height-g:side==='bottom'?A.bottom+g:A.top+A.height/2-P.height/2;
   tip.style.left=Math.max(g,Math.min(W-P.width-g,x))+'px';tip.style.top=Math.max(g,Math.min(H-P.height-g,y))+'px';tip.dataset.side=side};
  let cur=null,tIn=0,tOut=0,lastHide=0;
  const open=(a,now)=>{clearTimeout(tOut);clearTimeout(tIn);const go=()=>{if(cur&&cur!==a)cur.style.removeProperty('anchor-name');cur=a;const [n,k]=B[+a.dataset.i];tip.innerHTML='';tip.append(n);const kb=document.createElement('kbd');kb.textContent=k;tip.append(kb);show();place(a)};
   now||Date.now()-lastHide<600||isOn()?go():tIn=setTimeout(go,500)};
  const close=(delay)=>{clearTimeout(tIn);clearTimeout(tOut);const go=()=>{if(isOn()){hide();lastHide=Date.now()}};delay?tOut=setTimeout(go,delay):go()};
  bar.addEventListener('pointerover',e=>{const a=e.target.closest('[data-i]');if(a&&e.pointerType!=='touch')open(a)});bar.addEventListener('pointerout',e=>{const a=e.target.closest('[data-i]');if(a&&!a.contains(e.relatedTarget))close(150)});
  tip.addEventListener('pointerenter',()=>clearTimeout(tOut));tip.addEventListener('pointerleave',()=>close(150));
  bar.addEventListener('focusin',e=>{const a=e.target.closest('[data-i]');a&&open(a,e.target.matches(':focus-visible')&&isOn())});bar.addEventListener('focusout',()=>close(0));
  bar.addEventListener('keydown',e=>{const bs=[...bar.querySelectorAll('button')],i=bs.indexOf(document.activeElement);
   if(e.key==='Escape'&&isOn()){e.preventDefault();e.stopPropagation();close(0);return}
   const j={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:bs.length-1}[e.key];if(j==null||i<0)return;e.preventDefault();const n=bs[(j+bs.length)%bs.length];bs.forEach(b=>b.tabIndex=b===n?0:-1);n.focus()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOn()&&!bar.contains(document.activeElement))close(0)});
  pref.addEventListener('change',()=>cur&&isOn()&&place(cur));r.__open=open;r.__isOn=isOn}
},

/* 2 ── Menu */
{g:'overlay',n:'Menu thả xuống · mũi tên, gõ chữ đầu, menu con tự lật',d:'Bấm "Thao tác" hoặc nhấn mũi tên xuống trên nút là mở menu, focus vào mục đầu. Mũi tên lên xuống, Home, End, gõ chữ cái đầu để nhảy. Có mục bật tắt (hiện lưới) và nhóm chọn một (mật độ) đọc đúng trạng thái. "Xuất ra" mở menu con bằng mũi tên phải, mũi tên trái quay về; sát mép phải thì menu con lật sang trái. Esc đóng từng tầng và trả focus về đúng chỗ, Tab hoặc bấm ra ngoài thì đóng hết.',
 b:X4P,css:`.p4-mn .trg{display:inline-flex;gap:6px;align-items:center}.p4-mn .trg::after{content:"";width:7px;height:7px;border:solid currentColor;border-width:0 2px 2px 0;rotate:45deg;translate:0 -2px;transition:rotate .2s}.p4-mn .trg[aria-expanded=true]::after{rotate:225deg;translate:0 2px}
.p4-mn [role=menu]{min-width:210px;position-area:bottom span-right;position-try-fallbacks:flip-block,flip-inline;margin-block:4px}.p4-mn .sub{position-area:right span-bottom;margin-inline:2px}.p4-mn .has::after{content:"›";margin-inline-start:auto;font-size:16px}
.p4-mn .out{margin-top:10px;font-size:13.5px;padding:10px;border-radius:10px;background:#faf6f3}.p4-mn .out.grid{background-image:linear-gradient(#e2d8d2 1px,transparent 1px),linear-gradient(90deg,#e2d8d2 1px,transparent 1px);background-size:16px 16px}`,
 html:`<div class="px-s p4-mn" data-js="x4_menu"><button type="button" class="px-b trg" aria-haspopup="menu" aria-expanded="false" aria-controls="x4mn-m">Thao tác</button>
<div class="p4-pop" id="x4mn-m" popover role="menu" aria-label="Thao tác"><button type="button" class="p4-mi" role="menuitem" tabindex="-1" data-a="Mở">Mở<kbd>Enter</kbd></button><button type="button" class="p4-mi" role="menuitem" tabindex="-1" data-a="Đổi tên">Đổi tên<kbd>F2</kbd></button><button type="button" class="p4-mi" role="menuitem" tabindex="-1" data-a="Nhân bản">Nhân bản<kbd>Ctrl+D</kbd></button><hr class="p4-hr">
<button type="button" class="p4-mi" role="menuitemcheckbox" aria-checked="true" tabindex="-1" data-c="grid"><span class="ck" aria-hidden="true">✓</span>Hiện lưới</button><hr class="p4-hr"><div role="group" aria-label="Mật độ"><button type="button" class="p4-mi" role="menuitemradio" aria-checked="false" tabindex="-1" data-r="Thoáng"><span class="ck" aria-hidden="true"></span>Thoáng</button><button type="button" class="p4-mi" role="menuitemradio" aria-checked="true" tabindex="-1" data-r="Vừa"><span class="ck" aria-hidden="true">●</span>Vừa</button><button type="button" class="p4-mi" role="menuitemradio" aria-checked="false" tabindex="-1" data-r="Gọn"><span class="ck" aria-hidden="true"></span>Gọn</button></div><hr class="p4-hr">
<button type="button" class="p4-mi has" role="menuitem" aria-haspopup="menu" aria-expanded="false" aria-controls="x4mn-s" tabindex="-1">Xuất ra</button><div class="p4-pop sub" id="x4mn-s" popover role="menu" aria-label="Xuất ra"><button type="button" class="p4-mi" role="menuitem" tabindex="-1" data-a="Xuất CSV">CSV</button><button type="button" class="p4-mi" role="menuitem" tabindex="-1" data-a="Xuất PDF">PDF</button><button type="button" class="p4-mi" role="menuitem" tabindex="-1" data-a="Xuất Excel">Excel</button></div>
<hr class="p4-hr"><button type="button" class="p4-mi dg" role="menuitem" tabindex="-1" data-a="Xoá">Xoá<kbd>Del</kbd></button></div><div class="out grid" role="status">Mật độ: Vừa · lưới bật</div></div>`,
 js(r){
  const trg=r.querySelector('.trg'),m=r.querySelector('#x4mn-m'),subT=r.querySelector('.has'),sub=r.querySelector('#x4mn-s'),out=r.querySelector('.out'),anc=!!(window.CSS&&CSS.supports&&CSS.supports('anchor-name:--a'));
  const on=p=>p.classList.contains('p4-on')||(()=>{try{return p.matches(':popover-open')}catch(_){return false}})();
  const show=p=>{try{p.showPopover()}catch(_){p.classList.add('p4-on')}},hide=p=>{try{p.hidePopover()}catch(_){}p.classList.remove('p4-on')};
  const items=p=>[...p.children].flatMap(c=>c.matches('[role=group]')?[...c.children]:[c]).filter(c=>c.matches('.p4-mi'));
  const place=(a,p,side)=>{if(anc){a.style.setProperty('anchor-name',side?'--p4ms':'--p4mn');p.style.setProperty('position-anchor',side?'--p4ms':'--p4mn');return}
   const A=a.getBoundingClientRect(),P=p.getBoundingClientRect(),W=innerWidth,H=innerHeight;let x,y;
   if(side){x=A.right+2;if(x+P.width>W-8)x=A.left-P.width-2;y=Math.min(A.top-6,H-P.height-8)}else{x=Math.min(A.left,W-P.width-8);y=A.bottom+4;if(y+P.height>H-8&&A.top-P.height-4>=8)y=A.top-P.height-4}
   p.style.left=Math.max(8,x)+'px';p.style.top=Math.max(8,y)+'px';p.dataset.flip=String(side&&x<A.left)};
  const say=s=>{out.textContent=s};const st={grid:true,den:'Vừa'};const sum=()=>'Mật độ: '+st.den+' · lưới '+(st.grid?'bật':'tắt');
  const openSub=f=>{show(sub);subT.setAttribute('aria-expanded','true');place(subT,sub,1);f&&items(sub)[0].focus()},closeSub=f=>{hide(sub);subT.setAttribute('aria-expanded','false');f&&subT.focus()};
  const openM=f=>{show(m);trg.setAttribute('aria-expanded','true');place(trg,m);const it=items(m);(f==='last'?it[it.length-1]:it[0]).focus()};
  const closeM=f=>{closeSub();hide(m);trg.setAttribute('aria-expanded','false');f&&trg.focus()};
  let shutAt=0;trg.addEventListener('click',()=>on(m)?closeM(true):Date.now()-shutAt<300?trg.focus():openM());trg.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();openM(e.key==='ArrowUp'?'last':0)}});
  m.addEventListener('toggle',e=>{if(e.newState==='closed'){shutAt=Date.now();trg.setAttribute('aria-expanded','false');subT.setAttribute('aria-expanded','false')}});
  let ta='',taT=0;
  m.addEventListener('keydown',e=>{const p=sub.contains(e.target)?sub:m,it=items(p),i=it.indexOf(document.activeElement);let j=null;
   if(e.key==='ArrowDown')j=i+1;else if(e.key==='ArrowUp')j=i-1;else if(e.key==='Home')j=0;else if(e.key==='End')j=it.length-1;
   else if(e.key==='ArrowRight'&&e.target===subT){e.preventDefault();openSub(true);return}else if((e.key==='ArrowLeft'||e.key==='Escape')&&p===sub){e.preventDefault();e.stopPropagation();closeSub(true);return}
   else if(e.key==='Escape'){e.preventDefault();closeM(true);return}else if(e.key==='Tab'){closeM();return}
   else if(e.key.length===1&&/\S/.test(e.key)){clearTimeout(taT);ta+=e.key.toLowerCase();taT=setTimeout(()=>ta='',500);const s=it.slice(i+1).concat(it.slice(0,i+1)).find(x=>x.textContent.replace(/^[^\p{L}\p{N}]+/u,'').toLowerCase().startsWith(ta));s&&s.focus();return}
   if(j!=null){e.preventDefault();it[(j+it.length)%it.length].focus()}});
  m.addEventListener('pointerover',e=>{const b=e.target.closest('.p4-mi');if(b&&b!==document.activeElement&&e.pointerType!=='touch')b.focus({preventScroll:true});if(b===subT&&!on(sub))openSub();else if(b&&!sub.contains(b)&&b!==subT&&on(sub))closeSub()});
  m.addEventListener('click',e=>{const b=e.target.closest('.p4-mi');if(!b)return;if(b===subT){on(sub)?closeSub():openSub(true);return}
   if(b.dataset.c){st.grid=!st.grid;b.setAttribute('aria-checked',String(st.grid));b.querySelector('.ck').textContent=st.grid?'✓':'';out.classList.toggle('grid',st.grid);say(sum());return}
   if(b.dataset.r){st.den=b.dataset.r;m.querySelectorAll('[data-r]').forEach(x=>{const c=x===b;x.setAttribute('aria-checked',String(c));x.querySelector('.ck').textContent=c?'●':''});say(sum());return}
   say('Đã chọn: '+b.dataset.a+' · '+sum());closeM(true)});
  document.addEventListener('pointerdown',e=>{if(on(m)&&!m.contains(e.target)&&!trg.contains(e.target)&&!('showPopover' in m))closeM()},true)}
},

/* 3 ── Ngăn kéo / bảng trượt */
{g:'overlay',full:1,n:'Bảng trượt bộ lọc · kéo xuống để đóng, chặn mất thay đổi',d:'Màn rộng là bảng trượt bên phải, màn hẹp là bảng từ dưới lên có tay nắm. Bấm ra ngoài, Esc hoặc kéo tay nắm xuống đều đi qua requestClose (closedby="any"), nên nếu đã sửa mà chưa áp dụng sẽ hỏi lại thay vì mất. Tay nắm cũng là nút: bấm hoặc Enter để chuyển giữa nửa màn và toàn màn. Kiểu dáng lúc mở dùng :open, hiệu ứng vào ra bằng @starting-style, giảm chuyển động thì chỉ mờ.',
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
},

/* 4 ── Xác nhận xoá */
{g:'overlay',n:'Xác nhận xoá · gõ tên để xoá, hoàn tác 8 giây',d:'Việc không lấy lại được thì hỏi kỹ: hộp thoại alertdialog nói rõ mất gì, nút Huỷ được focus sẵn, nút Xoá chỉ bật khi gõ đúng tên. Xoá xong dòng biến mất, focus về tiêu đề danh sách thay vì rơi vào khoảng trống, và có 8 giây để hoàn tác; hoàn tác thì dòng quay lại đúng chỗ và focus về dòng đó. Việc nhẹ như ẩn hay lưu trữ thì không cần hỏi, chỉ cần hoàn tác.',
 b:X4P,css:`.p4-cf h5{margin:0 0 8px;font-size:15px}.p4-cf h5:focus{outline:none}.p4-cf ul{list-style:none;margin:0;padding:0;border:1px solid #eee3dd;border-radius:12px}.p4-cf li{display:flex;align-items:center;gap:10px;padding:8px 12px}.p4-cf li+li{border-top:1px solid #f1e9e4}.p4-cf li span{flex:1;font-size:14px}.p4-cf li small{color:#7a6a64}
.p4-cf dialog{border:0;border-radius:16px;padding:20px;max-width:min(420px,92vw);box-shadow:0 20px 50px rgb(26 18 16/.25);color:#1a1210}.p4-cf dialog::backdrop{background:rgb(26 18 16/.45)}.p4-cf dialog h6{margin:0 0 6px;font-size:17px}.p4-cf dialog p{margin:0 0 10px;font-size:14px;color:#4a3d38}
.p4-cf dialog code{background:#f4eeea;padding:1px 5px;border-radius:5px;font-weight:700}.p4-cf .act{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}.p4-cf .del{background:#b3261e;color:#fff;border-color:#b3261e}.p4-cf .del:disabled{opacity:.45;cursor:not-allowed}
.p4-cf .toast{margin-top:10px;display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;background:#1a1210;color:#fff;font-size:14px}.p4-cf .toast[hidden]{display:none}.p4-cf .toast button{background:none;border:0;color:#ffb347;font:700 14px/1 inherit;cursor:pointer;margin-inline-start:auto;padding:6px}
.p4-cf .toast i{height:3px;background:#ffb347;position:absolute;inset:auto 0 0 0;transform-origin:0 50%;animation:p4cd 8s linear forwards}@keyframes p4cd{to{transform:scaleX(0)}}.p4-cf .toast{position:relative;overflow:hidden}@media (prefers-reduced-motion:reduce){.p4-cf .toast i{animation:none}}`,
 html:`<div class="px-s p4-cf" data-js="x4_confirm"><h5 tabindex="-1">Dây chuyền (<span class="n">4</span>)</h5><ul></ul><div class="toast" role="status" hidden><span></span><button type="button">Hoàn tác</button><i aria-hidden="true"></i></div>
<dialog role="alertdialog" aria-labelledby="x4cf-t" aria-describedby="x4cf-d"><h6 id="x4cf-t"></h6><p id="x4cf-d"></p><label for="x4cf-i" style="font-size:13px;font-weight:600">Gõ <code class="nm"></code> để xác nhận</label><input class="px-in" id="x4cf-i" autocomplete="off" spellcheck="false" style="margin-top:4px">
<div class="act"><button type="button" class="px-g x4cf-c" autofocus>Huỷ</button><button type="button" class="px-b del" disabled>Xoá vĩnh viễn</button></div></dialog></div>`,
 js(r){
  let L=[{n:'SMT 1',j:142},{n:'SMT 2',j:96},{n:'Lắp ráp A',j:58},{n:'Lắp ráp B',j:31}];const ul=r.querySelector('ul'),d=r.querySelector('dialog'),inp=r.querySelector('#x4cf-i'),del=r.querySelector('.del'),toast=r.querySelector('.toast'),h=r.querySelector('h5');let tgt=null,last=null,tT=0;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),dc=()=>{if(d.close)d.close();else if(d.hasAttribute('open')){d.removeAttribute('open');d.dispatchEvent(new Event('close'))}};
  const draw=()=>{ul.innerHTML=L.map((x,i)=>'<li><span>'+esc(x.n)+' <small>· '+x.j+' lệnh sản xuất</small></span><button type="button" class="px-g" data-i="'+i+'" aria-label="Xoá '+esc(x.n)+'">Xoá</button></li>').join('');r.querySelector('.n').textContent=L.length};
  ul.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;tgt=+b.dataset.i;const x=L[tgt];r.querySelector('#x4cf-t').textContent='Xoá dây chuyền '+x.n+'?';r.querySelector('#x4cf-d').textContent='Sẽ xoá cả '+x.j+' lệnh sản xuất và lịch sử dừng máy. Việc này không hoàn tác được sau 8 giây.';r.querySelector('.nm').textContent=x.n;inp.value='';del.disabled=true;
   try{d.showModal()}catch(_){d.setAttribute('open','')}r.querySelector('.x4cf-c').focus()});
  inp.addEventListener('input',()=>{del.disabled=inp.value.trim().toLowerCase()!==L[tgt].n.toLowerCase()});inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!del.disabled)del.click()});
  r.querySelector('.x4cf-c').addEventListener('click',()=>dc());d.addEventListener('close',()=>{if(tgt!=null){const b=ul.querySelector('[data-i="'+tgt+'"]');b&&b.focus()}});
  del.addEventListener('click',()=>{const i=tgt,x=L[i];last={i,x};L.splice(i,1);tgt=null;dc();draw();h.focus();toast.hidden=false;toast.querySelector('span').textContent='Đã xoá '+x.n+'.';const bar=toast.querySelector('i');bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';clearTimeout(tT);tT=setTimeout(()=>{toast.hidden=true;last=null},8000)});
  toast.querySelector('button').addEventListener('click',()=>{if(!last)return;L.splice(last.i,0,last.x);const i=last.i;last=null;clearTimeout(tT);toast.hidden=true;draw();ul.querySelector('[data-i="'+i+'"]').focus();r.querySelector('.toast span').textContent=''});
  draw()}
},

/* 5 ── Hướng dẫn từng bước */
{g:'overlay',full:1,n:'Hướng dẫn từng bước · soi sáng đúng chỗ, đi bằng phím',d:'Bốn bước giới thiệu một màn hình. Mỗi bước làm tối phần còn lại, khoét sáng đúng thành phần đang nói tới và đặt khung giải thích bên cạnh, sát mép thì tự đổi phía. Focus nhảy vào khung, Esc để bỏ qua, mũi tên trái phải để lùi tới. Kết thúc thì focus về nút đã bấm. Có "Không hiện lại" lưu trong máy. Khung chỉ nằm trong vùng demo nên không che cả trang.',
 b:X4P,css:`.p4-co{position:relative}.p4-co .app{display:grid;grid-template-columns:140px 1fr;gap:10px;border:1.5px solid #eee3dd;border-radius:14px;padding:10px;min-height:230px}.p4-co nav{display:grid;gap:4px;align-content:start}.p4-co nav span{padding:7px 9px;border-radius:8px;background:#faf6f3;font-size:13px}
.p4-co .top{display:flex;gap:8px;align-items:center;margin-bottom:10px}.p4-co .top .q{flex:1;height:34px;border-radius:9px;background:#faf6f3;display:flex;align-items:center;padding:0 10px;font-size:13px;color:#9a8a84}.p4-co .kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.p4-co .kp div{height:64px;border-radius:10px;background:#faf6f3;padding:8px;font-size:12px}
.p4-co .hole{position:absolute;border-radius:10px;box-shadow:0 0 0 9999px rgb(26 18 16/.55);pointer-events:none;transition:left .3s cubic-bezier(.2,0,0,1),top .3s cubic-bezier(.2,0,0,1),width .3s cubic-bezier(.2,0,0,1),height .3s cubic-bezier(.2,0,0,1);z-index:5}.p4-co .stage{position:absolute;inset:0;overflow:hidden;border-radius:14px;pointer-events:none;z-index:4}
.p4-co .card{position:absolute;z-index:6;width:min(260px,80%);background:#fff;border-radius:14px;padding:14px;box-shadow:0 14px 36px rgb(26 18 16/.3);transition:left .3s,top .3s}.p4-co .card h6{margin:0 0 4px;font-size:15px}.p4-co .card h6:focus{outline:none}.p4-co .card p{margin:0 0 10px;font-size:13.5px;color:#4a3d38}
.p4-co .card .ft{display:flex;align-items:center;gap:6px}.p4-co .card .ft small{flex:1;color:#7a6a64}.p4-co .dots{display:flex;gap:4px;margin-bottom:8px}.p4-co .dots i{width:6px;height:6px;border-radius:50%;background:#e2d8d2}.p4-co .dots i.on{background:#1a1210;width:16px;border-radius:3px}
@media (prefers-reduced-motion:reduce){.p4-co .hole,.p4-co .card{transition:none}}@container (max-width:460px){.p4-co .app{grid-template-columns:1fr}}`,
 html:`<div class="px-s p4-co" data-js="x4_coach" style="container-type:inline-size"><div class="r4-row" style="display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap"><button type="button" class="px-b x4co-go">Xem hướng dẫn</button><label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" class="x4co-no" style="accent-color:#1a1210;width:17px;height:17px;margin:0">Không tự hiện lại</label></div>
<div class="wrap" style="position:relative"><div class="app"><nav data-s="0"><span>Tổng quan</span><span>Dây chuyền</span><span>Báo cáo</span></nav><div><div class="top"><div class="q" data-s="1">Tìm máy, lệnh, mã hàng…</div><button type="button" class="px-g" data-s="3" tabindex="-1">Xuất</button></div><div class="kp" data-s="2"><div>OEE<br><b>83%</b></div><div>Sản lượng<br><b>241k</b></div><div>Lỗi<br><b>0,9%</b></div></div></div></div></div><p class="p4-sr" role="status"></p></div>`,
 js(r){
  const S=[['Thanh điều hướng','Chuyển giữa tổng quan, dây chuyền và báo cáo. Phím tắt G rồi chữ cái đầu.'],['Tìm nhanh','Gõ tên máy, số lệnh hay mã hàng; kết quả hiện ngay khi gõ.'],['Chỉ số chính','Ba chỉ số cập nhật mỗi 30 giây. Bấm vào để xem chi tiết.'],['Xuất báo cáo','Xuất ra PDF hoặc Excel theo bộ lọc đang chọn.']],KEY='x4coach-off';
  const wrap=r.querySelector('.wrap'),go=r.querySelector('.x4co-go'),no=r.querySelector('.x4co-no'),live=r.querySelector('[role=status]');let i=-1,card,hole,stage,ro;
  try{no.checked=localStorage.getItem(KEY)==='1'}catch(_){}no.addEventListener('change',()=>{try{no.checked?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}catch(_){}});
  const place=()=>{if(i<0)return;const t=wrap.querySelector('[data-s="'+i+'"]'),W=wrap.getBoundingClientRect(),T=t.getBoundingClientRect(),p=6,x=T.left-W.left-p,y=T.top-W.top-p,w=T.width+p*2,h=T.height+p*2;
   Object.assign(hole.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});const C=card.getBoundingClientRect(),cw=C.width||260,ch=C.height||150,g=10;
   let cx=x+w+g,cy=y;if(cx+cw>W.width){cx=x-cw-g;if(cx<0){cx=Math.max(0,Math.min(W.width-cw,x));cy=y+h+g;if(cy+ch>W.height)cy=Math.max(0,y-ch-g)}}card.style.left=cx+'px';card.style.top=Math.max(0,Math.min(W.height-ch,cy))+'px'};
  const end=(done)=>{if(i<0)return;i=-1;[card,hole,stage].forEach(x=>x&&x.remove());ro&&ro.disconnect();document.removeEventListener('keydown',key,true);live.textContent=done?'Đã xem xong hướng dẫn':'Đã bỏ qua hướng dẫn';go.focus()};
  const step=n=>{i=n;card.querySelector('h6').textContent=S[i][0];card.querySelector('p').textContent=S[i][1];card.querySelector('small').textContent='Bước '+(i+1)+' trên '+S.length;card.querySelector('.dots').innerHTML=S.map((_,j)=>'<i'+(j===i?' class="on"':'')+'></i>').join('');
   card.querySelector('.bk').disabled=i===0;card.querySelector('.nx').textContent=i===S.length-1?'Xong':'Tiếp';place();card.querySelector('h6').focus()};
  const key=e=>{if(i<0||!card.contains(document.activeElement))return;if(e.key==='Escape'){e.preventDefault();end(false)}else if(e.key==='ArrowRight'){e.preventDefault();i<S.length-1?step(i+1):end(true)}else if(e.key==='ArrowLeft'&&i>0){e.preventDefault();step(i-1)}
   else if(e.key==='Tab'){const f=[...card.querySelectorAll('button:not(:disabled)')],a=f.indexOf(document.activeElement);if(e.shiftKey&&a<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f.length-1){e.preventDefault();f[0].focus()}}};
  go.addEventListener('click',()=>{if(i>=0)return;stage=document.createElement('div');stage.className='stage';hole=document.createElement('div');hole.className='hole';stage.append(hole);card=document.createElement('div');card.className='card';card.setAttribute('role','dialog');card.setAttribute('aria-labelledby','x4co-h');
   card.innerHTML='<div class="dots" aria-hidden="true"></div><h6 id="x4co-h" tabindex="-1"></h6><p></p><div class="ft"><small></small><button type="button" class="px-g sk">Bỏ qua</button><button type="button" class="px-g bk">Lùi</button><button type="button" class="px-b nx">Tiếp</button></div>';
   wrap.append(stage,card);card.querySelector('.sk').onclick=()=>end(false);card.querySelector('.bk').onclick=()=>step(i-1);card.querySelector('.nx').onclick=()=>i<S.length-1?step(i+1):end(true);
   document.addEventListener('keydown',key,true);if('ResizeObserver' in window){ro=new ResizeObserver(place);ro.observe(wrap)}step(0)})}
},

/* 6 ── Menu chuột phải */
{g:'overlay',full:1,n:'Menu chuột phải · Shift+F10, nhấn giữ trên điện thoại, đổi tên tại chỗ',d:'Chuột phải vào một tệp là mở menu đúng chỗ con trỏ, không tràn khỏi màn hình. Bàn phím: focus vào tệp rồi Shift+F10 hoặc phím Menu. Điện thoại: nhấn giữ nửa giây. Mũi tên đi trong menu, Esc đóng và focus về tệp. Đổi tên sửa ngay trên ô (Enter lưu, Esc huỷ, không cho tên trống hoặc trùng). Xoá thì focus sang tệp kế bên. Ô tệp đi bằng mũi tên như một lưới.',
 b:X4P,css:`.p4-cx .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;padding:10px;border:1.5px dashed #e2d8d2;border-radius:14px;min-height:140px;user-select:none;-webkit-touch-callout:none}
.p4-cx .f{display:grid;justify-items:center;gap:6px;padding:10px 6px;border-radius:10px;border:0;background:none;cursor:default;font:500 13px/1.3 inherit;color:#1a1210;text-align:center}.p4-cx .f:hover{background:#faf6f3}.p4-cx .f:focus-visible,.p4-cx .f[aria-selected=true]{background:#fff3d6;outline:2px solid #1a1210;outline-offset:-2px}
.p4-cx .f i{width:40px;height:48px;border-radius:6px;background:linear-gradient(135deg,var(--c) 0 70%,color-mix(in srgb,var(--c),#000 20%) 70%);display:grid;place-items:end center;padding-bottom:4px;font:800 9px/1 ui-monospace,monospace;color:#fff;font-style:normal}.p4-cx .f input{width:100%;font:inherit;text-align:center;border:1.5px solid #1a1210;border-radius:6px;padding:2px}`,
 html:`<div class="px-s p4-cx" data-js="x4_ctxmenu"><p class="px-m" style="margin:0 0 8px;font-size:13px">Chuột phải, Shift+F10 hoặc nhấn giữ một tệp.</p><div class="grid" role="grid" aria-label="Tệp"><div role="row" style="display:contents"></div></div>
<div class="p4-pop" popover role="menu" aria-label="Tệp"><button type="button" class="p4-mi" role="menuitem" tabindex="-1" data-a="open">Mở</button><button type="button" class="p4-mi" role="menuitem" tabindex="-1" data-a="ren">Đổi tên<kbd>F2</kbd></button><button type="button" class="p4-mi" role="menuitem" tabindex="-1" data-a="dup">Nhân bản</button><hr class="p4-hr"><button type="button" class="p4-mi dg" role="menuitem" tabindex="-1" data-a="del">Xoá<kbd>Del</kbd></button></div><p class="p4-sr" role="status"></p></div>`,
 js(r){
  let F=[['Bao-cao-T12','PDF','#C81E16'],['San-luong','XLSX','#2e6b3f'],['Quy-trinh-SMT','DOCX','#3d6b8a'],['Anh-AOI','PNG','#8a5a3d'],['Lenh-SX','CSV','#2e6b3f'],['Ghi-chu','TXT','#6b5c56']];
  const row=r.querySelector('[role=row]'),m=r.querySelector('[role=menu]'),live=r.querySelector('[role=status]');let cur=0,ctx=-1,lp=0;
  const on=()=>m.classList.contains('p4-on')||(()=>{try{return m.matches(':popover-open')}catch(_){return false}})();const show=()=>{try{m.showPopover()}catch(_){m.classList.add('p4-on')}},hide=()=>{try{m.hidePopover()}catch(_){}m.classList.remove('p4-on')};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const draw=()=>{cur=Math.max(0,Math.min(cur,F.length-1));row.innerHTML=F.map((f,i)=>'<button type="button" class="f" role="gridcell" data-i="'+i+'" tabindex="'+(i===cur?0:-1)+'" aria-haspopup="menu" aria-label="'+esc(f[0])+'.'+f[1]+'"><i style="--c:'+f[2]+'">'+f[1]+'</i><span>'+esc(f[0])+'</span></button>').join('')};
  const tile=i=>row.querySelector('[data-i="'+i+'"]');const focus=i=>{cur=i;row.querySelectorAll('.f').forEach(b=>b.tabIndex=+b.dataset.i===i?0:-1);tile(i)&&tile(i).focus()};
  const open=(i,x,y)=>{ctx=i;cur=i;row.querySelectorAll('.f').forEach(b=>b.setAttribute('aria-selected',String(+b.dataset.i===i)));show();const P=m.getBoundingClientRect(),W=innerWidth,H=innerHeight;
   m.style.left=Math.max(8,Math.min(W-(P.width||200)-8,x))+'px';m.style.top=Math.max(8,Math.min(H-(P.height||180)-8,y))+'px';m.querySelector('.p4-mi').focus()};
  const close=back=>{hide();row.querySelectorAll('[aria-selected]').forEach(b=>b.removeAttribute('aria-selected'));if(back&&ctx>=0)focus(ctx)};
  const rename=i=>{const b=tile(i),sp=b.querySelector('span'),inp=document.createElement('input');inp.value=F[i][0];inp.setAttribute('aria-label','Tên mới cho '+F[i][0]);sp.replaceWith(inp);inp.focus();inp.select();
   let done=false;const fin=ok=>{if(done)return;const v=inp.value.trim();if(ok&&(!v||F.some((f,j)=>j!==i&&f[0].toLowerCase()===v.toLowerCase()))){live.textContent=v?'Đã có tệp tên '+v:'Tên không được để trống';inp.setAttribute('aria-invalid','true');inp.focus();return}
    done=true;if(ok&&v!==F[i][0]){live.textContent='Đã đổi tên thành '+v;F[i][0]=v}draw();focus(i)};
   inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();fin(true)}if(e.key==='Escape'){e.preventDefault();fin(false)}});inp.addEventListener('blur',()=>setTimeout(()=>fin(true),0))};
  const act=(a,i)=>{const f=F[i];if(a==='open')live.textContent='Đang mở '+f[0]+'.'+f[1];if(a==='ren'){rename(i);return}if(a==='dup'){F.splice(i+1,0,[f[0]+'-ban-sao',f[1],f[2]]);draw();focus(i+1);live.textContent='Đã nhân bản '+f[0];return}
   if(a==='del'){F.splice(i,1);draw();live.textContent='Đã xoá '+f[0]+'.'+f[1];if(F.length)focus(Math.min(i,F.length-1));return}focus(i)};
  row.addEventListener('contextmenu',e=>{const b=e.target.closest('.f');if(!b)return;e.preventDefault();open(+b.dataset.i,e.clientX,e.clientY)});
  row.addEventListener('keydown',e=>{const b=e.target.closest('.f');if(!b||e.target.tagName==='INPUT')return;const i=+b.dataset.i,cols=Math.max(1,Math.round(row.parentNode.clientWidth/((b.offsetWidth||110)+8))||1);
   if((e.key==='F10'&&e.shiftKey)||e.key==='ContextMenu'){e.preventDefault();const R=b.getBoundingClientRect();open(i,R.left+8,R.bottom-8);return}
   if(e.key==='F2'){e.preventDefault();rename(i);return}if(e.key==='Delete'){e.preventDefault();act('del',i);return}if(e.key==='Enter'){act('open',i);return}
   const j={ArrowRight:i+1,ArrowLeft:i-1,ArrowDown:i+cols,ArrowUp:i-cols,Home:0,End:F.length-1}[e.key];if(j!=null){e.preventDefault();focus(Math.max(0,Math.min(F.length-1,j)))}});
  row.addEventListener('click',e=>{const b=e.target.closest('.f');b&&focus(+b.dataset.i)});
  row.addEventListener('pointerdown',e=>{const b=e.target.closest('.f');if(!b||e.pointerType==='mouse')return;clearTimeout(lp);const x=e.clientX,y=e.clientY;lp=setTimeout(()=>open(+b.dataset.i,x,y),500)});['pointerup','pointercancel','pointermove'].forEach(t=>row.addEventListener(t,e=>{if(t!=='pointermove'||Math.abs(e.movementX)+Math.abs(e.movementY)>4)clearTimeout(lp)}));
  m.addEventListener('keydown',e=>{const it=[...m.querySelectorAll('.p4-mi')],k=it.indexOf(document.activeElement);if(e.key==='Escape'){e.preventDefault();close(true)}else if(e.key==='Tab'){e.preventDefault();close(true)}
   else{const j={ArrowDown:k+1,ArrowUp:k-1,Home:0,End:it.length-1}[e.key];if(j!=null){e.preventDefault();it[(j+it.length)%it.length].focus()}}});
  m.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const i=ctx;close(false);act(b.dataset.a,i)});
  m.addEventListener('toggle',e=>{if(e.newState==='closed')row.querySelectorAll('[aria-selected]').forEach(b=>b.removeAttribute('aria-selected'))});
  document.addEventListener('pointerdown',e=>{if(on()&&!m.contains(e.target)&&!('showPopover' in m))close(false)},true);draw()}
}
);
