/* Shared gallery index, section jumps and per-view tag intersections. */
const NAVG=[['Bắt đầu',['guide']],['Giao diện',['components','blocks','app-ui','templates']],['Trải nghiệm',['ux','diagrams','foundations']],['Hoạt ảnh',['motion','video']]];
const NAVCARD={components:'article.card',guide:'article.gd',blocks:'.blk','app-ui':'.blk',ux:'article.ux',templates:'article.ux',diagrams:'article.dg',foundations:'article.fd',motion:'article.mo',video:'.vcard'};
const NAVTXT=':scope > .info,:scope > .bh,:scope > .ux-b,:scope > header,:scope > .gd-c';
/* Nhãn chủ đề: regex trên tên + mô tả của thẻ (không đọc phần preview). Thứ tự = thứ tự ưu tiên khi chỉ hiện 3 nhãn trên thẻ. */
const NTAGS=[
 ['loading','Loading',/loading|\bload|tải|skeleton|spinner|progress|tiến trình|đang chờ/],
 ['overlay','Modal & lớp phủ',/modal|dialog|bottom sheet|\bsheet|drawer|popover|tooltip|overlay|lớp phủ|hộp thoại|command palette/],
 ['nav','Điều hướng',/\bnav|menu|\btabs?\b|breadcrumb|sidebar|điều hướng|header|footer|thanh tab/],
 ['button','Nút & công tắc',/button|\bnút|\bcta\b|toggle|switch|công tắc|bấm/],
 ['form','Form & nhập liệu',/\bform|input|ô nhập|field|otp|combobox|select|slider|đăng nhập|đăng ký|login|sign ?up|mật khẩu|tìm kiếm|search/],
 ['data','Dữ liệu & số',/chart|biểu đồ|dashboard|kpi|số liệu|bảng|table|metric|odometer|con số|đếm|thống kê|data/],
 ['text','Chữ & tiêu đề',/\btext|chữ|tiêu đề|typo|headline|title|font|kerning|câu/],
 ['scroll','Cuộn',/scroll|cuộn|parallax|sticky|reveal|lướt/],
 ['gesture','Cử chỉ & kéo',/swipe|vuốt|\bkéo|drag|gesture|cử chỉ|pinch|chạm|fling/],
 ['media','Ảnh & video',/\bảnh|image|gallery|video|photo|carousel|cover|thumbnail|reel/],
 ['feedback','Phản hồi & trạng thái',/toast|thông báo|\blỗi|error|success|thành công|empty|trống|feedback|phản hồi|trạng thái|xác nhận|undo|hoàn tác/],
 ['transition','Chuyển cảnh',/transition|chuyển trang|chuyển màn|chuyển cảnh|morph|container transform|shared element|page/],
 ['ai','AI & chat',/\bai\b|chat|prompt|stream|trợ lý|llm|copilot|agent/],
 ['commerce','Bán hàng & giá',/giỏ hàng|\bcart|checkout|thanh toán|bảng giá|pricing|cửa hàng|\bshop|e-?commerce|đơn hàng/],
 ['layout','Bố cục & lưới',/layout|bố cục|\bgrid|lưới|bento|\bcột|column|căn lề|khoảng cách|spacing/],
 ['bg','Nền & hero',/\bnền|background|\bhero|gradient|blob|backdrop/],
 ['color','Màu',/bảng màu|màu sắc|phối màu|hệ màu|colou?r|palette|tương phản|contrast|oklch/],
 ['depth','3D & chiều sâu',/\b3d\b|depth|chiều sâu|tilt|nghiêng|isometric|phối cảnh|perspective/],
 ['cursor','Con trỏ & hover',/cursor|con trỏ|hover|rê chuột|magnetic/],
 ['onboard','Onboarding',/onboarding|hướng dẫn|tour|checklist|bắt đầu/],
 ['a11y','Truy cập',/a11y|accessib|truy cập|bàn phím|keyboard|screen reader|reduced motion|giảm chuyển động|wcag|aria/]];
const NSTY={soft:'Soft',dot:'Dot',liquid:'Liquid',flow:'Flow',graphic:'Graphic',glass:'Glass',clay:'Clay',metal:'Metal',grain:'Grain',neon:'Neon',holo:'Holo'};
const NAV={sel:{},labels:{},jumpId:0};
function navNorm(s){return (s||'').toLowerCase()}
function navCards(v){const el=document.getElementById(v);return el?[...el.querySelectorAll(NAVCARD[v])]:[]}
function navTag(card,v){
 /* chỉ đọc tên + mô tả; bỏ dòng "Tránh", "Hợp", thông số và phần preview để nhãn không bị lệch */
 const box=[...card.querySelectorAll(NAVTXT)].filter(b=>!b.closest('.fig,.pv,.mst,.dgv,.fd-demo')).map(b=>{const c=b.cloneNode(true);
  c.querySelectorAll('small,details,.fit,.mb,.av,.ntag,.ux-tg,.stag,button,ol,table').forEach(x=>x.remove());
  c.querySelectorAll('p').forEach(x=>{if(/^\s*(tránh|hợp)\b/i.test(x.textContent))x.remove()});return c.textContent}).join(' ');
 const t=navNorm((card.dataset.name||'')+' '+(card.dataset.kind||'')+' '+(box||card.textContent.slice(0,400)));
 const tags=NTAGS.filter(([,,re])=>re.test(t)).map(x=>x[0]);
 if(card.dataset.s&&NSTY[card.dataset.s])tags.unshift('s-'+card.dataset.s);
 const mb=card.querySelector('.mb');if(mb)[...mb.querySelectorAll('span')].map(s=>s.textContent.trim()).filter(x=>/^(landing|webapp|mobile|website|app|video)$/.test(x)).forEach(x=>tags.push('p-'+x));
 return tags}
function navLabel(k){if(k.startsWith('s-'))return NSTY[k.slice(2)];if(k.startsWith('p-'))return k.slice(2)[0].toUpperCase()+k.slice(3);const t=NTAGS.find(x=>x[0]===k);return t?t[1]:k}
function navInit(counts){
 const tabs=document.querySelector('.lab-jumps');
 NAV.labels=Object.fromEntries([...tabs.querySelectorAll('a')].map(a=>[a.hash.slice(1),a.textContent]));
 const totals={components:counts.effect,guide:counts.guide,blocks:counts.block,'app-ui':counts['app-ui'],
   ux:counts.pattern,templates:counts.template,diagrams:DG_TYPES.length,foundations:counts.foundation,motion:counts.motion,video:counts.storyboard};
 tabs.innerHTML=NAVG.map(([g,vs])=>'<span class="tg">'+g+'</span>'+vs.map(v=>
   '<a href="#'+v+'">'+esc(NAV.labels[v])+'<small>'+totals[v]+'</small></a>').join('')).join('');
 document.querySelectorAll('.gallery-shell [data-icon],.gallery-layout [data-icon]:not(.view *),.uxbar [data-icon]').forEach(el=>{
   el.innerHTML=DMI.svg(el.dataset.icon,{size:18,title:false});
 });
 const toggle=document.getElementById('index-toggle');
 const menus=[...document.querySelectorAll('.gallery-menu')];
 const closeMenus=except=>{
   menus.forEach(menu=>{if(menu!==except)menu.open=false});
   if(!except?.closest('.gallery-index'))toggle.setAttribute('aria-expanded','false');
 };
 toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',toggle.getAttribute('aria-expanded')!=='true'));
 document.addEventListener('keydown',ev=>{
   if(ev.key!=='Escape'||ev.defaultPrevented)return;
   const open=menus.find(m=>m.open);
   if(open)open.querySelector('summary').focus();
   else if(toggle.getAttribute('aria-expanded')==='true')toggle.focus();
   closeMenus();
 });
 document.addEventListener('click',ev=>{
   closeMenus(ev.target.closest('.gallery-menu,#index-toggle'));
   const tag=ev.target.closest('[data-ntag],[data-nchip],.nfx');
   if(tag){
     const v=navView(),sel=NAV.sel[v]??=new Set();
     const key=tag.dataset.nchip||tag.dataset.ntag;
     if(!key)sel.clear();
     else if(sel.has(key))sel.delete(key);
     else sel.add(key);
     navRefresh(v);
     if(tag.dataset.ntag)document.querySelector('.gallery-tools').scrollIntoView();
     else (document.querySelector('[data-nchip="'+key+'"]')||document.querySelector('#filter-menu summary')).focus({preventScroll:true});
   }
   const jump=ev.target.closest('[data-njump]');
   if(jump){
     const heading=document.getElementById(jump.dataset.njump);
     closeMenus();
     NAV.destination=jump;
     heading.tabIndex=-1;
     heading.focus({preventScroll:true});
     // Don't mount every intervening preview during long jumps.
     heading.scrollIntoView({behavior:'instant',block:'start'});
     navSchedule();
   }
 });
 const tools=document.querySelector('.gallery-tools');
 const size=new ResizeObserver(()=>{
   document.documentElement.style.setProperty('--gallery-inset',tools.getBoundingClientRect().bottom+'px');
   navSchedule();
 });
 size.observe(tools);
 size.observe(document.getElementById('library'));
 addEventListener('scroll',navSchedule,{passive:true});
 addEventListener('resize',navSchedule);
 document.getElementById('jump-menu').addEventListener('toggle',navShowCurrent);
 route();
 addEventListener('hashchange',navSync);
 navSync();
}
function navTagCards(v){
 navCards(v).forEach(c=>{const tags=navTag(c,v);c.dataset.tags=tags.join(' ');
  const host=c.querySelector(NAVTXT)||c;
  const show=tags.filter(t=>!t.startsWith('p-')&&!t.startsWith('s-')).slice(0,2);
  if(!show.length||host.querySelector('.ntag'))return;
  const p=document.createElement('p');p.className='ntag';p.innerHTML=show.map(t=>'<button data-ntag="'+t+'" aria-label="Lọc nhãn '+navLabel(t)+'">'+navLabel(t)+'</button>').join('');
  const after=host.querySelector('h3,b');after&&after.parentElement===host?after.after(p):host.appendChild(p);
 });
}
function navView(){const h=location.hash.slice(1);return Object.hasOwn(NAVCARD,h)?h:'components'}
function navReveal(v){
 mountView(v);
 if(NAV.sel[v]?.size){
   NAV.sel[v].clear();
   navRefresh(v);
 }
 location.hash='#'+v;
}
function navSync(){
 const v=navView();
 mountView(v);
 document.getElementById('view-title').textContent=NAV.labels[v];
 document.querySelectorAll('.gallery-menu').forEach(m=>m.open=false);
 navRefresh(v);
}
function navRefresh(v){
 navFilter(v);
 navChips(v);
 const root=document.getElementById(v);
 const targets={
   guide:'.gd > header h3',diagrams:'.dg > header h3',foundations:'.fd > header h3',
   templates:'#tpList .ux-b h3,h3.uxh',blocks:':scope > .sh','app-ui':':scope > .sh'
 };
 const headings=[...root.querySelectorAll(targets[v]||'.sh h2,h3.uxh')].filter(h=>
   !h.closest('.nf-empty,[data-nf="0"],.pv,.fig,.mst,.dgv,.blk,.mo,.vcard')&&!h.matches('.view > .sh:first-child h2'));
 const sub=document.getElementById('sub');
 sub.innerHTML=headings.map(h=>{
   if(!h.id)h.id='nj-'+v+'-'+(++NAV.jumpId);
   const title=h.querySelector('h2')||h;
   const name=title.firstChild?.textContent.trim()||title.textContent.trim();
   return '<button data-njump="'+h.id+'">'+esc(name)+'</button>';
 }).join('');
 NAV.groups=headings.map((heading,i)=>({heading,button:sub.children[i]}));
 NAV.current=NAV.destination=null;
 document.getElementById('jump-menu').hidden=headings.length<2;
 navSchedule();
}
function navSchedule(){
 if(NAV.pending)return;
 NAV.pending=true;
 requestAnimationFrame(()=>{
   NAV.pending=false;
   if(!NAV.groups||NAV.groups.length<2)return;
   const edge=document.querySelector('.gallery-tools').getBoundingClientRect().bottom;
   const limit=document.documentElement.scrollHeight-innerHeight;
   const tops=NAV.groups.map(g=>g.heading.getBoundingClientRect().top);
   const target=NAV.groups.findIndex(g=>g.button===NAV.destination);
   const index=navActiveIndex(tops,edge,innerHeight,limit>1&&scrollY>=limit-1,target);
   const {button}=NAV.groups[index];
   if(button===NAV.current)return;
   NAV.current?.removeAttribute('aria-current');
   NAV.current=button;
   button.setAttribute('aria-current','location');
   const label=document.getElementById('jump-label');
   label.textContent=button.textContent;
   label.title='Đến nhóm · '+button.textContent;
   navShowCurrent();
 });
}
// A short last section may never reach the reading line. Keep explicit jumps
// within the same grid row selected instead of picking its rightmost card.
function navActiveIndex(tops,edge,height,atEnd,target){
 const line=edge+Math.max(16,Math.min(100,(height-edge)*.16));
 let active=0;
 for(let i=1;i<tops.length;i++){
   if(tops[i]>line&&!atEnd)break;
   if(tops[i]>tops[active]+2)active=i;
 }
 if(target>=0&&(Math.abs(tops[target]-tops[active])<=2||
   (atEnd&&tops[target]>=edge-1&&tops[target]<height)))return target;
 return active;
}
function navShowCurrent(){
 const cur=NAV.current;
 if(!cur||!document.getElementById('jump-menu').open)return;
 const sub=cur.parentElement,top=cur.offsetTop;
 if(top<sub.scrollTop||top+cur.offsetHeight>sub.scrollTop+sub.clientHeight)
   sub.scrollTop=top-(sub.clientHeight-cur.offsetHeight)/2;
}
function navChips(v){
 const nf=document.getElementById('nf'),cards=navCards(v),sel=NAV.sel[v]||new Set();
 const cnt={};
 cards.forEach(c=>(c.dataset.tags||'').split(' ').filter(Boolean).forEach(t=>cnt[t]=(cnt[t]||0)+1));
 const keys=Object.keys(cnt).filter(k=>k.startsWith('s-')||cnt[k]>=2&&cnt[k]<cards.length);
 const order=k=>k.startsWith('s-')?0:k.startsWith('p-')?1:2;
 keys.sort((a,b)=>order(a)-order(b)||cnt[b]-cnt[a]);
 const vis=cards.filter(c=>c.dataset.nf!=='0').length;
 document.getElementById('filter-label').textContent=v==='ux'?'Nhãn':'Bộ lọc';
 if(v==='ux')document.getElementById('uxCount').textContent=vis+' kết quả';
 document.getElementById('filter-menu').hidden=!keys.length&&!sel.size;
 document.getElementById('filter-count').textContent=sel.size||'';
 const state=document.getElementById('filter-state');
 state.hidden=!sel.size;
 state.innerHTML=sel.size?vis+' / '+cards.length+' mục · '+[...sel].map(navLabel).join(' + ')+' <button class="nfx">Xóa lọc</button>':'';
 nf.innerHTML=keys.map(k=>'<button data-nchip="'+k+'" aria-pressed="'+sel.has(k)+'">'+navLabel(k)+' <span>'+cnt[k]+'</span></button>').join('')+
   (sel.size?'<button class="nfx">Xóa lọc</button>':'')+'<output aria-live="polite">'+vis+' mục</output>';
}
function navFilter(v){const sel=[...(NAV.sel[v]||[])],root=document.getElementById(v);
 navCards(v).forEach(c=>{const tg=(c.dataset.tags||'').split(' ');if(!sel.length||sel.every(k=>tg.includes(k)))delete c.dataset.nf;else c.dataset.nf='0'});
 root.querySelectorAll('.nf-empty').forEach(e=>e.classList.remove('nf-empty'));root.querySelectorAll('.sec').forEach(section=>{
   const count=section.querySelector('.gc');
   if(count)count.textContent=section.querySelectorAll('.card:not([data-nf="0"])').length;
 });
 if(!sel.length)return;
 root.querySelectorAll('.sec').forEach(s=>{if(!s.querySelector(NAVCARD[v]+':not([data-nf="0"])'))s.classList.add('nf-empty')});
 root.querySelectorAll('.sh,h3.uxh').forEach(h=>{if(h.closest('.sec,.pv,.blk,.ux'))return;const n=h.nextElementSibling;if(n&&n.querySelector(NAVCARD[v])&&!n.querySelector(NAVCARD[v]+':not([data-nf="0"])')){h.classList.add('nf-empty');n.classList.add('nf-empty')}})}
