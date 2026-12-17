/* Shared gallery index, section jumps and per-view filters. */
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
const NAV={filters:{},labels:{},jumpId:0};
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
 const specs=card.querySelector(':scope > .ux-b > .ux-tg');
 return {tags,text:specs?t+' '+specs.textContent:t};
}
const navFacets={t:'Loại mẫu',i:'Ngành',c:'Chủ đề',s:'Phong cách',p:'Nền tảng',tag:'Nhãn'};
const navGroup=k=>k[1]==='-'?k[0]:'tag';
function navLabel(k){
 const id=k.slice(2);
 switch(navGroup(k)){
   case 's':return NSTY[id];
   case 'p':return ({mobile:'Di động',webapp:'Ứng dụng web',landing:'Landing page'})[id]||id;
   case 't':return uxTypes[id]||id;
   case 'i':return INDNAME(id);
   case 'c':return id;
   default:return NTAGS.find(x=>x[0]===k)?.[1]||k;
 }
}
function uxFacets(item,type){
 return ['t-'+type,'i-'+(item.ind||'general'),...(item.cat?['c-'+item.cat]:[])];
}
function uxSearchText(value){
 return value&&typeof value==='object'?Object.values(value).map(uxSearchText).join(' '):value;
}
function navState(v){
 const scope=v==='guide'?'guide:'+gDel:v;
 return NAV.filters[scope]??={keys:new Set(),query:''};
}
function navResults(rows,{keys,query}){
 const words=norm(query.trim()).split(/\s+/);
 const groups=new Map();
 for(const k of keys){
   const g=navGroup(k);
   if(!groups.has(g))groups.set(g,[]);
   groups.get(g).push(k);
 }
 const visible=new Set(),counts=new Map();
 // Count each option with other facets applied. Alternatives within a facet are additive.
 for(const row of rows){
   if(!words.every(w=>row.text.includes(w)))continue;
   const missing=[];
   for(const [g,options] of groups)if(!options.some(k=>row.tags.includes(k)))missing.push(g);
   if(!missing.length)visible.add(row);
   if(missing.length>1)continue;
   for(const k of row.tags)if(!missing.length||missing[0]===navGroup(k))counts.set(k,(counts.get(k)||0)+1);
 }
 return {visible,counts};
}
function navInit(counts){
 const tabs=document.querySelector('.lab-jumps');
 NAV.labels=Object.fromEntries([...tabs.querySelectorAll('a')].map(a=>[a.hash.slice(1),a.textContent]));
 const totals={components:counts.effect,guide:counts.guide,blocks:counts.block,'app-ui':counts['app-ui'],
   ux:UXP.length+UXPAGES.length+UXFLOWS.length,templates:UXPAGES.length,diagrams:DG_TYPES.length,
   foundations:counts.foundation,motion:counts.motion,video:counts.storyboard};
 tabs.innerHTML=NAVG.map(([g,vs])=>'<span class="tg">'+g+'</span>'+vs.map(v=>
   '<a href="#'+v+'">'+esc(NAV.labels[v])+'<small>'+totals[v]+'</small></a>').join('')).join('');
 document.querySelectorAll('.gallery-shell [data-icon],.gallery-layout [data-icon]:not(.view *)').forEach(el=>{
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
 navBindFilters();
 route();
 addEventListener('hashchange',navSync);
 navSync();
}
function navTagCards(v){
 const items=new Map();
 if(v==='ux'||v==='templates'){
   for(const [list,type] of [[UXP,null],[UXFLOWS,'flow'],[UXPAGES,'page']]){
     for(const item of list)items.set(item.id,{item,type:type||item.type});
   }
 }
 const state=navState(v);
 state.rows=navCards(v).map(c=>{
  const {tags,text}=navTag(c,v);
  const record=items.size&&items.get(c.querySelector('[data-uxcopy]')?.dataset.uxcopy);
  if(record)tags.push(...(v==='templates'?['i-'+record.item.ind]:uxFacets(record.item,record.type)));
  const extra=record?uxSearchText(record.item):'';
  const row={card:c,tags:[...new Set(tags)],text:norm([text,extra,...tags.map(navLabel)].join(' '))};
  const host=c.querySelector(NAVTXT)||c;
  const show=tags.filter(t=>navGroup(t)==='tag').slice(0,2);
  if(!show.length||host.querySelector('.ntag'))return row;
  const p=document.createElement('p');p.className='ntag';p.innerHTML=show.map(t=>'<button data-ntag="'+t+'" aria-label="Lọc nhãn '+navLabel(t)+'">'+navLabel(t)+'</button>').join('');
  const after=host.querySelector('h3,b');after&&after.parentElement===host?after.after(p):host.appendChild(p);
  return row;
 });
 const totals=navResults(state.rows,{keys:[],query:''}).counts;
 state.options=[...totals.keys()].sort((a,b)=>totals.get(b)-totals.get(a));
 for(const k of state.keys)if(!totals.has(k))state.keys.delete(k);
}
function navView(){const h=location.hash.slice(1);return Object.hasOwn(NAVCARD,h)?h:'components'}
function navReveal(v,query=''){
 mountView(v);
 const state=navState(v);
 state.keys.clear();
 state.query=query;
 if(v===navView()&&state.rows){
   navRefresh(v);
   if(query)window.scrollTo(0,0);
 }
 location.hash='#'+v;
}
function navSync(){
 document.getElementById('filter-dialog').close();
 const v=navView();
 mountView(v);
 document.getElementById('view-title').textContent=NAV.labels[v];
 document.querySelectorAll('.gallery-menu').forEach(m=>m.open=false);
 navRefresh(v);
}
function navRefresh(v){
 const state=navState(v);
 const {visible}=navResults(state.rows,state);
 navFilter(v,state.rows,visible);
 navSummary(v,state,visible.size);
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
function navFilter(v,rows,visible){
 const root=document.getElementById(v);
 for(const row of rows){
   if(visible.has(row))delete row.card.dataset.nf;
   else row.card.dataset.nf='0';
 }
 const selector=NAVCARD[v]+':not([data-nf="0"])';
 root.querySelectorAll('.sec').forEach(s=>{
   const count=s.querySelectorAll(selector).length;
   const badge=s.querySelector('.gc');
   if(badge)badge.textContent=count;
   s.classList.toggle('nf-empty',!count&&!!s.querySelector(NAVCARD[v]));
 });
 root.querySelectorAll('.sh,h3.uxh').forEach(h=>{
   if(h.closest('.sec,.pv,.blk,.ux'))return;
   const list=h.nextElementSibling;
   if(!list?.querySelector(NAVCARD[v]))return;
   const count=list.querySelectorAll(selector).length;
   const badge=h.querySelector('h2 > span,:scope > span');
   if(badge)badge.textContent=count;
   h.classList.toggle('nf-empty',!count);
   list.classList.toggle('nf-empty',!count);
 });
}
function navSummary(v,state,count){
 const {keys,query,options}=state;
 const active=keys.size+Number(!!query);
 const picks=document.getElementById('filter-picks');
 const quick={
   components:['p-mobile','loading','scroll','s-dot'],
   ux:['c-Thử tương tác','t-mobile','t-flow','t-page'],
   templates:['i-ecommerce','i-saas','i-edu','i-ai'],
   blocks:['bg','commerce','layout','nav'],
   'app-ui':['form','data','ai','feedback']
 };
 document.getElementById('filter-total').textContent=count+' kết quả';
 document.getElementById('filter-count').textContent=active||'';
 document.getElementById('filter-clear').hidden=!active;
 document.getElementById('filter-empty').hidden=count>0;
 picks.setAttribute('aria-label',active?'Đang lọc':'Lọc nhanh');
 const chip=(k,label)=>'<button data-pick="'+esc(k)+'" aria-label="'+(active?'Bỏ ':'Lọc theo ')+esc(label)+'">'+
   '<span>'+esc(label)+'</span><i aria-hidden="true">'+(active?'×':'+')+'</i></button>';
 if(active){
   picks.innerHTML=(query?chip('','“'+query+'”'):'')+[...keys].map(k=>chip(k,navLabel(k))).join('');
 }else{
   const choices=[...new Set([...(quick[v]||[]),...options])].filter(k=>options.includes(k));
   picks.innerHTML=choices.slice(0,4).map(k=>chip(k,navLabel(k))).join('');
 }
}
function navBindFilters(){
 const byId=name=>document.getElementById('filter-'+name);
 const dialog=byId('dialog'),trigger=byId('menu'),input=byId('query');
 const groups=byId('groups'),list=byId('options'),apply=byId('apply');
 let state,draft,group;
 function refresh(){
   draft.query=input.value.trim();
   const {visible,counts}=navResults(state.rows,draft);
   for(const button of groups.children){
     const g=button.dataset.group;
     button.setAttribute('aria-pressed',g===group);
     button.lastElementChild.textContent=[...draft.keys].filter(k=>navGroup(k)===g).length||'';
   }
   for(const box of list.querySelectorAll('input')){
     const count=counts.get(box.value)||0;
     box.checked=draft.keys.has(box.value);
     box.disabled=!count&&!box.checked;
     const badge=box.parentElement.lastElementChild;
     badge.textContent=count;
     if(!count&&box.checked)badge.textContent='Không khớp';
   }
   apply.disabled=!visible.size;
   apply.textContent=visible.size?'Xem '+visible.size+' kết quả':'Không có kết quả';
 }
 function showGroup(g){
   group=g;
   list.setAttribute('aria-label',navFacets[g]||'Bộ lọc');
   groups.parentElement.hidden=!g;
   list.innerHTML=state.options.filter(k=>navGroup(k)===g).map(k=>
     '<label><input type="checkbox" value="'+esc(k)+'"><span>'+esc(navLabel(k))+'</span><small></small></label>').join('');
   list.scrollTop=0;
   refresh();
 }
 trigger.addEventListener('click',()=>{
   const v=navView();
   state=navState(v);
   draft={keys:new Set(state.keys)};
   input.value=state.query;
   input.placeholder='Tìm trong '+NAV.labels[v]+'…';
   byId('title').textContent='Lọc · '+NAV.labels[v];
   const facets=Object.keys(navFacets).filter(g=>state.options.some(k=>navGroup(k)===g));
   groups.innerHTML=facets.map(g=>'<button data-group="'+g+'">'+navFacets[g]+'<small></small></button>').join('');
   showGroup(state.keys.size?navGroup([...state.keys][0]):facets[0]);
   dialog.showModal();
 });
 groups.addEventListener('click',ev=>{
   const button=ev.target.closest('[data-group]');
   if(button)showGroup(button.dataset.group);
 });
 list.addEventListener('change',ev=>{
   const box=ev.target;
   if(box.checked)draft.keys.add(box.value);
   else draft.keys.delete(box.value);
   refresh();
 });
 input.addEventListener('input',refresh);
 input.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.isComposing)apply.click()});
 byId('close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',ev=>{
   if(ev.target!==dialog)return;
   const {left,right,top,bottom}=dialog.getBoundingClientRect();
   if(ev.clientX<left||ev.clientX>right||ev.clientY<top||ev.clientY>bottom)dialog.close();
 });
 byId('reset').addEventListener('click',()=>{
   draft.keys.clear();
   input.value='';
   refresh();
 });
 function update(){
   navRefresh(navView());
   trigger.focus({preventScroll:true});
   window.scrollTo(0,0);
 }
 apply.addEventListener('click',()=>{
   Object.assign(state,draft);
   dialog.close();
   update();
 });
 document.addEventListener('click',ev=>{
   const button=ev.target.closest('[data-pick],[data-ntag],#filter-clear');
   if(!button)return;
   const active=navState(navView());
   const k=button.dataset.pick??button.dataset.ntag;
   if(k===undefined){active.keys.clear();active.query=''}
   else if(!k)active.query='';
   else if(active.keys.has(k))active.keys.delete(k);
   else active.keys.add(k);
   update();
 });
}
