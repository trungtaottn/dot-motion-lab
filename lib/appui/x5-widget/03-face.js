/* 03 ── Mặt đồng hồ đeo tay: 4 ô thông tin bấm để đổi, chế độ luôn sáng thì tối và bớt chi tiết */
(window.APPX3=window.APPX3||[]).push({g:'widget',
 n:'Mặt đồng hồ đeo tay · ô thông tin đổi được, chế độ luôn sáng',d:'Mặt đồng hồ tròn cho người đi xưởng: giờ kim ở giữa, 4 ô thông tin quanh mặt (ngày, số bước, pin, việc tiếp theo). Bấm một ô để đổi sang loại khác (OEE, nhiệt độ, tin nhắn chưa đọc…), có thông báo cho trình đọc màn hình. Nút "Luôn sáng" giả lập chế độ màn hình nghỉ: nền đen hẳn, chữ xám, bỏ kim giây, chỉ vẽ lại mỗi phút và dịch cả mặt 1–2 điểm ảnh mỗi lần để màn hình OLED không bị lưu ảnh. Dùng khi thiết kế app đi kèm cho đồng hồ.',b:X5WG,
 css:`.wg5-fc{display:grid;justify-items:center;gap:10px}.wg5-fc .w{width:min(240px,100%);aspect-ratio:1;border-radius:50%;background:#111;padding:10px;box-shadow:0 0 0 8px #2b2523,0 10px 24px #0005;transition:filter .4s}
.wg5-fc svg{width:100%;height:100%;display:block;transition:transform .6s}.wg5-fc .bg{fill:#17110f}.wg5-fc .tk{stroke:#fff8;stroke-width:2.2;stroke-linecap:round}.wg5-fc .h,.wg5-fc .m{stroke:#fff;stroke-linecap:round}
.wg5-fc .s{stroke:#ff7a3d;stroke-width:1.6;stroke-linecap:round}.wg5-fc .hub{fill:#ff7a3d}.wg5-fc .cx rect{fill:#ffffff12;stroke:transparent;stroke-width:2}.wg5-fc .cx text{fill:#fff;font:700 13px system-ui,sans-serif;text-anchor:middle}
.wg5-fc .cx .l{fill:#ffffffa0;font-size:8.5px;font-weight:600;letter-spacing:.04em}.wg5-fc .cx{cursor:pointer}.wg5-fc .cx:focus{outline:none}.wg5-fc .cx:focus-visible rect{stroke:#ff7a3d}
.wg5-fc.aod .bg{fill:#000}.wg5-fc.aod .cx rect{fill:none}.wg5-fc.aod .cx text,.wg5-fc.aod .tk{fill:#888;stroke:#555}.wg5-fc.aod .cx text{stroke:none}.wg5-fc.aod .h,.wg5-fc.aod .m{stroke:#aaa}.wg5-fc.aod .s{display:none}.wg5-fc.aod .hub{fill:#888}
@media (prefers-reduced-motion:reduce){.wg5-fc svg{transition:none}}`,
 html:`<div class="px-s wg5-fc" data-js="x5_face"><div class="w"><svg viewBox="0 0 200 200" role="img" aria-label="Mặt đồng hồ"><circle class="bg" cx="100" cy="100" r="100"/><g class="tks"></g><g class="cxs"></g><line class="h" x1="100" y1="100" x2="100" y2="58" stroke-width="6"/><line class="m" x1="100" y1="100" x2="100" y2="36" stroke-width="4"/><line class="s" x1="100" y1="112" x2="100" y2="30"/><circle class="hub" cx="100" cy="100" r="4"/></svg></div><div class="wg5-bar"><button type="button" class="wg5-chip x5fc-a" aria-pressed="false">Luôn sáng</button></div><p class="wg5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const svg=r.querySelector('svg'),live=r.querySelector('[role=status]'),NS='http://www.w3.org/2000/svg',el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
  let tk='';for(let i=0;i<12;i++){const a=i*Math.PI/6,o=i%3?88:84;tk+='<line class="tk" x1="'+(100+o*Math.sin(a))+'" y1="'+(100-o*Math.cos(a))+'" x2="'+(100+93*Math.sin(a))+'" y2="'+(100-93*Math.cos(a))+'"/>'}svg.querySelector('.tks').innerHTML=tk;
  const KIND={date:['NGÀY',d=>['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]+' '+d.getDate(),d=>'Hôm nay '+['Chủ nhật','thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy'][d.getDay()]+' ngày '+d.getDate()],
   step:['BƯỚC',()=>'8.214',()=>'8.214 bước'],bat:['PIN',()=>'64%',()=>'Pin 64 phần trăm'],next:['TIẾP',()=>'14:00',()=>'Việc tiếp theo lúc 14 giờ, họp OEE'],
   oee:['OEE',()=>'82%',()=>'OEE line 3 là 82 phần trăm'],temp:['NHIỆT',()=>'31°',()=>'Nhiệt độ xưởng 31 độ'],msg:['TIN',()=>'3',()=>'3 tin nhắn chưa đọc']},
   ORDER=Object.keys(KIND),POS=[[100,52],[148,100],[100,148],[52,100]],slot=['date','step','bat','next'];
  const cx=svg.querySelector('.cxs');POS.forEach((p,i)=>{const g=el('g',{class:'cx',tabindex:'0',role:'button','data-i':i});g.append(el('rect',{x:p[0]-22,y:p[1]-17,width:44,height:34,rx:10}),el('text',{class:'l',x:p[0],y:p[1]-4}),el('text',{class:'v',x:p[0],y:p[1]+11}));cx.append(g)});
  const fill=()=>{const d=new Date();cx.querySelectorAll('.cx').forEach((g,i)=>{const k=KIND[slot[i]];g.querySelector('.l').textContent=k[0];g.querySelector('.v').textContent=k[1](d);g.setAttribute('aria-label',k[2](d)+'. Bấm để đổi')})};
  const turn=(g)=>{const i=+g.dataset.i;let n=ORDER.indexOf(slot[i]);do{n=(n+1)%ORDER.length}while(slot.includes(ORDER[n]));slot[i]=ORDER[n];fill();live.textContent='Ô '+(i+1)+': '+KIND[slot[i]][2](new Date())};
  cx.addEventListener('click',e=>{const g=e.target.closest('.cx');g&&turn(g)});cx.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();turn(e.target.closest('.cx'))}});
  const H=svg.querySelector('.h'),M=svg.querySelector('.m'),S=svg.querySelector('.s');let aod=false,t=0,vis=false,shift=0;
  const rot=(e,deg)=>{const p=e.dataset.a!=null?+e.dataset.a:deg;const a=deg+Math.round((p-deg)/360)*360;e.dataset.a=a;e.setAttribute('transform','rotate('+a+' 100 100)')};
  const draw=()=>{const d=new Date(),s=d.getSeconds(),m=d.getMinutes()+s/60;rot(H,(d.getHours()%12+m/60)*30);rot(M,m*6);rot(S,s*6);
   svg.setAttribute('aria-label','Mặt đồng hồ, '+d.getHours()+' giờ '+d.getMinutes()+(aod?', chế độ luôn sáng':''));if(d.getSeconds()===0||aod)fill();
   if(aod){shift=(shift+1)%4;svg.style.transform='translate('+[1,-1,-1,1][shift]+'px,'+[1,1,-1,-1][shift]+'px)'}};
  const tick=()=>{clearTimeout(t);if(!vis)return;draw();const now=Date.now();t=setTimeout(tick,aod?60000-now%60000:1000-now%1000)};
  const ab=r.querySelector('.x5fc-a');ab.addEventListener('click',()=>{aod=!aod;ab.setAttribute('aria-pressed',aod);r.classList.toggle('aod',aod);if(!aod)svg.style.transform='';live.textContent=aod?'Bật luôn sáng: mỗi phút vẽ lại một lần, không có kim giây.':'Tắt luôn sáng.';tick()});
  fill();draw();new IntersectionObserver(es=>{vis=es[0].isIntersecting;vis?tick():clearTimeout(t)}).observe(r);
  r.__slot=()=>slot.slice();r.__aod=()=>aod}});
