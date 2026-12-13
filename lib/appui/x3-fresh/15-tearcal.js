/* 15 ── Lịch xé */
(window.APPX3=window.APPX3||[]).push({g:'fresh',n:'Lịch xé ngày · mỗi tờ một lời nhắn',d:'Bấm nút hoặc kéo tờ lịch xuống là tờ hôm nay bị xé, xoay rồi rơi, tờ ngày mai lộ ra kèm một lời nhắn công sở. Chỉ có 3 tờ trong DOM: tờ rơi xong được ghi ngày mới rồi xếp xuống dưới cùng, xé bao nhiêu cũng không phình trang. Chủ nhật in số đỏ như lịch thật.',
 b:X3FR,css:`.n3-tc{display:grid;justify-items:center;gap:12px}.n3-tc-s{position:relative;width:220px;height:256px;cursor:grab;touch-action:pan-x}.n3-tc-p{position:absolute;inset:0;border-radius:6px 6px 14px 14px;background:#fff;box-shadow:0 2px 0 #e2d8d2,0 10px 24px rgba(26,18,16,.14);display:grid;grid-template-rows:auto 1fr auto;overflow:hidden;transform-origin:8% 0;text-align:center;transition:translate .25s,scale .25s}.n3-tc-p:nth-last-child(2){translate:0 4px;scale:.985}.n3-tc-p:nth-last-child(3){translate:0 8px;scale:.97}
.n3-tc-p header{background:#C81E16;color:#fff;font-weight:800;font-size:13px;letter-spacing:.12em;padding:13px 0 8px;position:relative}.n3-tc-p header::before{content:'';position:absolute;left:0;right:0;top:0;height:6px;background:radial-gradient(circle at 6px 0,#1a1210 2.5px,transparent 3px) 0 0/12px 6px}.n3-tc-p div{align-self:center}.n3-tc-p b{display:block;font-size:92px;line-height:1;font-weight:900;color:#1a1210;font-variant-numeric:tabular-nums}.n3-tc-p.sun b{color:#C81E16}.n3-tc-p span{display:block;font-weight:700;font-size:14px}.n3-tc-p p{margin:0;padding:10px 14px 14px;font-size:12.5px;color:#5b4c47;line-height:1.4;border-top:1px dashed #eee3dd}
.n3-tc-p.pull{translate:0 calc(var(--d,0) * 1px);transition:none}.n3-tc-p.torn{animation:n3tcf .75s cubic-bezier(.5,0,.75,.5) forwards}@keyframes n3tcf{0%{transform:none}22%{transform:rotate(-7deg)}100%{transform:translate(-30px,300px) rotate(-42deg);opacity:0}}`,
 html:`<div class="px-s n3-tc" data-js="x3_tearcal"><div class="n3-tc-s" aria-hidden="true"><div class="n3-tc-p"></div><div class="n3-tc-p"></div><div class="n3-tc-p"></div></div><p class="n3-sr n3-tc-now" aria-live="polite"></p><button type="button" class="px-b">Xé tờ này</button></div>`,
 js(r){
  const st=r.querySelector('.n3-tc-s'),now=r.querySelector('.n3-tc-now'),btn=r.querySelector('button'),RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const WD=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
  const TIP=['Hôm nay hợp để đóng bớt 3 tab trình duyệt.','Họp 15 phút thì đừng để thành 50 phút.','Uống một ly nước trước ly cà phê thứ hai.','Đặt tên file đừng có _final_final2.','Commit nhỏ, ngủ ngon.','Trả lời nốt tin nhắn tồn từ thứ Hai.','Đứng dậy vươn vai, ghế không giận đâu.','Ghi lại một việc làm tốt hôm qua.','Kiểm kho trước, lướt mạng sau.','Hỏi đồng nghiệp một câu không dính tới công việc.','Dọn bàn 5 phút, tìm đồ nhanh gấp đôi.','Sau 5 giờ chiều đừng sửa gì trên hệ thống thật.'];
  const base=new Date();base.setHours(12,0,0,0);let k=0,busy=0;
  const day=n=>{const d=new Date(base);d.setDate(d.getDate()+n);return d};
  const tip=d=>TIP[Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)%TIP.length];
  const fill=(el,n)=>{const d=day(n);el.classList.toggle('sun',d.getDay()===0);el.innerHTML='<header>THÁNG '+(d.getMonth()+1)+' · '+d.getFullYear()+'</header><div><b>'+d.getDate()+'</b><span>'+WD[d.getDay()]+(n===0?' · hôm nay':'')+'</span></div><p>'+tip(d)+'</p>'};
  const say=()=>{const d=day(k);now.textContent=WD[d.getDay()]+' ngày '+d.getDate()+' tháng '+(d.getMonth()+1)+(k===0?', hôm nay':'')+'. '+tip(d)};
  const P=[...st.children];P.forEach((el,i)=>fill(el,2-i));now.textContent='';say();
  const tear=()=>{if(busy)return;busy=1;const top=st.lastElementChild;top.classList.remove('pull');top.style.removeProperty('--d');
   const done=()=>{top.classList.remove('torn');k++;fill(top,k+2);st.prepend(top);busy=0;say()};
   if(RM){done();return}top.classList.add('torn');let ok=0;const fin=()=>{if(ok)return;ok=1;done()};top.addEventListener('animationend',fin,{once:true});setTimeout(fin,820)};
  btn.addEventListener('click',tear);
  let y0=null;st.addEventListener('pointerdown',e=>{if(busy)return;y0=e.clientY;st.setPointerCapture&&st.setPointerCapture(e.pointerId);st.lastElementChild.classList.add('pull')});
  st.addEventListener('pointermove',e=>{if(y0===null)return;st.lastElementChild.style.setProperty('--d',Math.max(0,Math.min(40,(e.clientY-y0)*.6)).toFixed(1))});
  const up=e=>{if(y0===null)return;const d=e.clientY-y0;y0=null;const top=st.lastElementChild;if(d>40)tear();else{top.classList.remove('pull');top.style.removeProperty('--d')}};
  st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up)}
});
