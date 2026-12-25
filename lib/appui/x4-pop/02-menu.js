/* 2 ── Menu */
(window.APPX3=window.APPX3||[]).push({g:'overlay',n:'Menu thả xuống · mũi tên, gõ chữ đầu, menu con tự lật',d:'Bấm "Thao tác" hoặc nhấn mũi tên xuống trên nút là mở menu, focus vào mục đầu. Mũi tên lên xuống, Home, End, gõ chữ cái đầu để nhảy. Có mục bật tắt (hiện lưới) và nhóm chọn một (mật độ) đọc đúng trạng thái. "Xuất ra" mở menu con bằng mũi tên phải, mũi tên trái quay về; sát mép phải thì menu con lật sang trái. Rê chuột chéo về phía menu con thì menu con không đóng giữa đường. Esc đóng từng tầng và trả focus về đúng chỗ, Tab hoặc bấm ra ngoài thì đóng hết.',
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
  const closeM=f=>{drop();closeSub();hide(m);trg.setAttribute('aria-expanded','false');f&&trg.focus()};
  let shutAt=0;trg.addEventListener('click',()=>on(m)?closeM(true):Date.now()-shutAt<300?trg.focus():openM());trg.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();openM(e.key==='ArrowUp'?'last':0)}});
  m.addEventListener('toggle',e=>{if(e.newState==='closed'){shutAt=Date.now();trg.setAttribute('aria-expanded','false');subT.setAttribute('aria-expanded','false')}});
  let ta='',taT=0;
  m.addEventListener('keydown',e=>{const p=sub.contains(e.target)?sub:m,it=items(p),i=it.indexOf(document.activeElement);let j=null;
   if(e.key==='ArrowDown')j=i+1;else if(e.key==='ArrowUp')j=i-1;else if(e.key==='Home')j=0;else if(e.key==='End')j=it.length-1;
   else if(e.key==='ArrowRight'&&e.target===subT){e.preventDefault();openSub(true);return}else if((e.key==='ArrowLeft'||e.key==='Escape')&&p===sub){e.preventDefault();e.stopPropagation();closeSub(true);return}
   else if(e.key==='Escape'){e.preventDefault();closeM(true);return}else if(e.key==='Tab'){closeM();return}
   else if(e.key.length===1&&/\S/.test(e.key)){clearTimeout(taT);ta+=e.key.toLowerCase();taT=setTimeout(()=>ta='',500);const s=it.slice(i+1).concat(it.slice(0,i+1)).find(x=>x.textContent.replace(/^[^\p{L}\p{N}]+/u,'').toLowerCase().startsWith(ta));s&&s.focus();return}
   if(j!=null){e.preventDefault();it[(j+it.length)%it.length].focus()}});
  /* Vùng an toàn: từ điểm rời mục cha tới hai góc gần của menu con là một tam giác. Chuột còn nằm trong đó thì đang đi tới menu con,
     nên mục lướt qua phải chờ; ra khỏi tam giác hoặc đứng yên 300ms mới tính là đổi mục. */
  let P=[0,0],tri=null,wait=null,wT=0;
  const side=(p,a,b)=>(p[0]-b[0])*(a[1]-b[1])-(a[0]-b[0])*(p[1]-b[1]),inTri=(p,[a,b,c])=>{const x=side(p,a,b),y=side(p,b,c),z=side(p,c,a);return!((x<0||y<0||z<0)&&(x>0||y>0||z>0))};
  const drop=()=>{clearTimeout(wT);wait=tri=null},pick=b=>{drop();b.focus({preventScroll:true});if(b===subT){if(!on(sub))openSub()}else if(!sub.contains(b)&&on(sub))closeSub()};
  const hold=b=>{wait=b;clearTimeout(wT);wT=setTimeout(()=>wait&&pick(wait),300)};
  m.addEventListener('pointerover',e=>{const b=e.target.closest('.p4-mi');if(!b||e.pointerType==='touch')return;
   if(on(sub)&&b!==subT&&!sub.contains(b)){if(!tri){const S=sub.getBoundingClientRect(),x=S.left+S.width/2>P[0]?S.left:S.right;tri=[P,[x,S.top-8],[x,S.bottom+8]]}if(inTri([e.clientX,e.clientY],tri)){hold(b);return}}
   pick(b)});
  m.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;P=[e.clientX,e.clientY];if(wait)inTri(P,tri)?hold(wait):pick(wait)});
  m.addEventListener('click',e=>{const b=e.target.closest('.p4-mi');if(!b)return;if(b===subT){on(sub)?closeSub():openSub(true);return}
   if(b.dataset.c){st.grid=!st.grid;b.setAttribute('aria-checked',String(st.grid));b.querySelector('.ck').textContent=st.grid?'✓':'';out.classList.toggle('grid',st.grid);say(sum());return}
   if(b.dataset.r){st.den=b.dataset.r;m.querySelectorAll('[data-r]').forEach(x=>{const c=x===b;x.setAttribute('aria-checked',String(c));x.querySelector('.ck').textContent=c?'●':''});say(sum());return}
   say('Đã chọn: '+b.dataset.a+' · '+sum());closeM(true)});
  document.addEventListener('pointerdown',e=>{if(on(m)&&!m.contains(e.target)&&!trg.contains(e.target)&&!('showPopover' in m))closeM()},true)}
});
