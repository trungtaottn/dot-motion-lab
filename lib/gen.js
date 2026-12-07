/* Templates tab: layout generator + all page/app templates (general + industry) */
const ALLPAGES=()=>UXPAGES.map(p=>p.ind?p:Object.assign(p,{ind:'general'}));
const INDNAME=k=>k==='general'?'Chung':(INDS.find(x=>x[0]===k)||[,k])[1];
const GOALS=[['convert','Chuyển đổi / bán hàng'],['onboard','Onboarding người mới'],['retain','Giữ chân, dùng hằng ngày'],['ops','Vận hành, dữ liệu'],['content','Nội dung, đọc']];
const PLATS=[['landing','Landing page (web)'],['webapp','Web app'],['mobile','Mobile app']];
const GSTY=[['soft','Soft · dễ chịu'],['minimal','Tối giản'],['liquid','Liquid · kiểu Apple'],['dot','Dot · halftone'],['graphic','Graphic · táo bạo']];
const TOKSET={soft:{r:16,ratio:1.25,sh:'mềm, lan rộng'},minimal:{r:6,ratio:1.2,sh:'gần như không'},liquid:{r:24,ratio:1.25,sh:'kính mờ + bóng mềm'},dot:{r:8,ratio:1.333,sh:'phẳng'},graphic:{r:0,ratio:1.5,sh:'phẳng, viền dày'}};
function genBuild(){
  const tok='<h3 class="uxh">Token gợi ý theo phong cách</h3><table class="akt"><tr><th>Phong cách</th><th>Bo góc thẻ</th><th>Tỉ lệ chữ</th><th>Bóng</th><th>Nút</th></tr>'+GSTY.map(([k,l])=>{const t=TOKSET[k];return '<tr><td>'+esc(l)+'</td><td>'+t.r+'px</td><td>'+t.ratio+'</td><td>'+esc(t.sh)+'</td><td>'+(k==='soft'||k==='liquid'?'pill':Math.round(t.r/2)+'px')+'</td></tr>'}).join('')+'</table>'+
   '<table class="akt"><tr><th>Nền tảng</th><th>Chữ thân</th><th>Hàng (gọn / vừa / thoáng)</th><th>Khoảng section</th><th>Vùng chạm</th></tr><tr><td>Landing</td><td>16–18px</td><td>—</td><td>64 / 96 / 128px</td><td>≥ 44px</td></tr><tr><td>Web app</td><td>14px</td><td>32 / 44 / 56px</td><td>16 / 24 / 32px</td><td>≥ 24px (WCAG AA)</td></tr><tr><td>Mobile</td><td>16–17px</td><td>44 / 52 / 60px</td><td>16 / 24px</td><td>≥ 44px</td></tr></table>';
  document.getElementById('genBody').innerHTML='<div class="uxbar"><div class="uxf2 scroll" id="tpInd"></div></div><div id="tpList" class="uxg wide"></div>'+tok;
  const inds=['all','general',...INDS.map(x=>x[0])];let cur='all';const draw=()=>{const L=ALLPAGES().filter(p=>cur==='all'||p.ind===cur);document.getElementById('tpList').innerHTML=L.map(p=>pageCard(p).replace('<span>Page template</span>','<span>'+esc(INDNAME(p.ind))+'</span>').replace('</p></div><div class="pgs">','</p>'+(p.motion?'<p><b>Chuyển cảnh:</b> '+esc(p.motion)+'</p>':'')+(p.resp?'<p><b>Responsive:</b> '+esc(p.resp)+'</p>':'')+'</div><div class="pgs">')).join('')};
  document.getElementById('tpInd').innerHTML=inds.map(k=>'<button data-tpi="'+k+'" aria-pressed="'+(k==='all')+'">'+esc(k==='all'?'Tất cả':INDNAME(k))+'</button>').join('');
  document.getElementById('templates').addEventListener('click',ev=>{const b=ev.target.closest('[data-tpi]');if(b){cur=b.dataset.tpi;document.querySelectorAll('[data-tpi]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()}
    const c=ev.target.closest('#tpList [data-uxcopy]');if(c){const o=UXPAGES.find(p=>p.id===c.dataset.uxcopy);if(o)copy(JSON.stringify(o,null,2),o.id)}});draw()}
