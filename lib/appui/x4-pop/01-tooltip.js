/* 1 ── Tooltip */
(window.APPX3=window.APPX3||[]).push({g:'overlay',n:'Tooltip đúng chuẩn · popover="hint", neo bằng CSS, tự lật khi sát mép',d:'Rê chuột hoặc Tab vào nút là hiện tooltip sau nửa giây; đã hiện một cái thì cái kế tiếp hiện ngay như hệ điều hành. Rê chuột từ nút sang tooltip thì nó không tắt, Esc tắt mà không làm gì khác (đạt WCAG 1.4.13). Vị trí do CSS anchor và position-try lo, sát mép thì tự lật; trình duyệt chưa có thì JS tính. Tên nút và phím tắt đã nằm trong aria-label và aria-keyshortcuts nên trình đọc màn hình không phải nghe lặp.',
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
});
