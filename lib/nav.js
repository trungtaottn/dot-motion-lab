/* Thanh điều hướng + nhãn lọc cho cả thư viện.
   - Tab trên cùng gom theo 4 nhóm, có số mục.
   - Hàng thứ hai: nhảy nhanh tới từng nhóm của phần đang xem (mọi phần, không chỉ Components).
   - Hàng nhãn: lọc thẻ trong phần đang xem theo chủ đề (AND giữa các nhãn đã chọn). Nhãn cũng hiện trên từng thẻ.
   Lọc dùng data-nf thay vì hidden để không đè lên bộ lọc phong cách có sẵn của Components. */
const NAVG=[['Bắt đầu',['guide']],['Giao diện',['components','blocks','app-ui','templates']],['Trải nghiệm',['ux','diagrams','foundations']],['Chuyển động',['motion','video']]];
const NAVL={components:'Components',guide:'Chọn nhanh',blocks:'Blocks','app-ui':'Application UI',ux:'UX Patterns',templates:'Templates',diagrams:'Diagrams',foundations:'Foundations',motion:'Motion',video:'Video'};
const NAVCARD={components:'article.card',guide:'article.gd',blocks:'.blk','app-ui':'.blk',ux:'article.ux',templates:'article.ux',diagrams:'article.dg',foundations:'article.fd',motion:'article.mo',video:'.vcard'};
const NAVTXT='.info,.bh,.ux-b,header,.gd-c';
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
const NAV={sel:{},compSub:''};
function navNorm(s){return (s||'').toLowerCase()}
function navCards(v){const el=document.getElementById(v);return el?[...el.querySelectorAll(NAVCARD[v])]:[]}
function navTag(card,v){
 /* chỉ đọc tên + mô tả; bỏ dòng "Tránh", "Hợp", thông số và phần preview để nhãn không bị lệch */
 const box=[...card.querySelectorAll(NAVTXT)].filter(b=>!b.closest('.fig,.pv,.mst,.dgv,.fd-demo')).map(b=>{const c=b.cloneNode(true);
  c.querySelectorAll('small,.fit,.mb,.av,.ntag,.ux-tg,.stag,button,ol,table').forEach(x=>x.remove());
  c.querySelectorAll('p').forEach(x=>{if(/^\s*(tránh|hợp)\b/i.test(x.textContent))x.remove()});return c.textContent}).join(' ');
 const t=navNorm((card.dataset.name||'')+' '+(card.dataset.kind||'')+' '+(box||card.textContent.slice(0,400)));
 const tags=NTAGS.filter(([,,re])=>re.test(t)).map(x=>x[0]);
 if(card.dataset.s&&NSTY[card.dataset.s])tags.unshift('s-'+card.dataset.s);
 const mb=card.querySelector('.mb');if(mb)[...mb.querySelectorAll('span')].map(s=>s.textContent.trim()).filter(x=>/^(landing|webapp|mobile|website|app|video)$/.test(x)).forEach(x=>tags.push('p-'+x));
 return tags}
function navLabel(k){if(k.startsWith('s-'))return NSTY[k.slice(2)];if(k.startsWith('p-'))return k.slice(2)[0].toUpperCase()+k.slice(3);const t=NTAGS.find(x=>x[0]===k);return t?t[1]:k}
function navInit(){
 const css=document.createElement('style');css.textContent=`
.tabs .tg{align-self:center;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.6;padding:0 4px 0 14px;white-space:nowrap}
.tabs .tg:first-child{padding-left:0}
.tabs a small{font-size:12px;font-weight:700;margin-left:6px;padding:1px 6px;border-radius:99px;background:color-mix(in srgb,var(--txt) 12%,transparent);font-variant-numeric:tabular-nums}
.tabs a:focus-visible,.subn button:focus-visible,.nf button:focus-visible{outline:3px solid var(--ink);outline-offset:-3px}
.subn button span{opacity:.6;margin-left:4px;font-variant-numeric:tabular-nums}
.nf{display:flex;gap:6px;align-items:center;padding:0 0 10px;overflow-x:auto;scrollbar-width:thin}
.nf[hidden]{display:none}
.nf>b{flex:none;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.7;margin-right:4px}
.nf button{flex:none;font:600 14px Archivo,sans-serif;min-height:36px;padding:0 12px;border-radius:99px;border:1.5px solid color-mix(in srgb,var(--txt) 28%,transparent);background:transparent;color:var(--txt);cursor:pointer;white-space:nowrap}
.nf button span{opacity:.6;margin-left:5px;font-variant-numeric:tabular-nums}
.nf button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.nf button[aria-pressed=true] span{opacity:.8}
.nf .nfx{border-style:dashed}
.nf output{flex:none;font-size:13px;opacity:.8;margin-left:auto;padding-left:8px;font-variant-numeric:tabular-nums}
[data-nf="0"]{display:none!important}.nf-empty{display:none!important}
.ntag{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 0}
.ntag button{font:600 11px Archivo,sans-serif;min-height:24px;padding:0 8px;border-radius:99px;border:0;background:color-mix(in srgb,currentColor 10%,transparent);color:inherit;cursor:pointer}
.ntag button:hover{background:color-mix(in srgb,currentColor 18%,transparent)}
.ntag button:focus-visible{outline:2px solid currentColor;outline-offset:1px}`;
 document.head.appendChild(css);
 const tabs=document.querySelector('.tabs');
 const labels=Object.fromEntries([...tabs.querySelectorAll('a')].map(a=>[a.getAttribute('href').slice(1),a.textContent]));
 tabs.innerHTML=NAVG.map(([g,vs])=>'<span class="tg" aria-hidden="true">'+g+'</span>'+vs.map(v=>'<a href="#'+v+'">'+esc(labels[v]||NAVL[v])+' <small aria-label="'+navCards(v).length+' mục">'+navCards(v).length+'</small></a>').join('')).join('');
 const bar=tabs.closest('.bar');
 if(bar)new ResizeObserver(()=>document.documentElement.style.scrollPaddingTop=bar.offsetHeight+'px').observe(bar);
 const sub=document.getElementById('sub');NAV.compSub=sub.innerHTML;
 const nf=document.createElement('div');nf.className='nf scroll';nf.id='nf';nf.setAttribute('role','group');nf.setAttribute('aria-label','Lọc theo nhãn');sub.after(nf);
 /* gắn nhãn lên thẻ */
 Object.keys(NAVCARD).forEach(v=>navCards(v).forEach(c=>{const tags=navTag(c,v);c.dataset.tags=tags.join(' ');
  const host=c.querySelector('.info,.bh,.ux-b,header,.gd-c')||c;const show=tags.filter(t=>!t.startsWith('p-')).slice(0,3);if(!show.length||host.querySelector('.ntag'))return;
  const p=document.createElement('p');p.className='ntag';p.innerHTML=show.map(t=>'<button data-ntag="'+t+'" aria-label="Lọc nhãn '+navLabel(t)+'">'+navLabel(t)+'</button>').join('');
  const after=host.querySelector('h3,b');after&&after.parentElement===host?after.after(p):host.appendChild(p)}));
 document.addEventListener('click',ev=>{
  const t=ev.target.closest('[data-ntag]');if(t){ev.preventDefault();ev.stopPropagation();const v=navView(),s=NAV.sel[v]||(NAV.sel[v]=new Set());s.add(t.dataset.ntag);navFilter(v);navChips(v);document.getElementById('nf').scrollIntoView({block:'nearest'});return}
  const c=ev.target.closest('[data-nchip]');if(c){const v=navView(),s=NAV.sel[v]||(NAV.sel[v]=new Set()),k=c.dataset.nchip;s.has(k)?s.delete(k):s.add(k);navFilter(v);navChips(v);return}
  if(ev.target.closest('.nfx')){NAV.sel[navView()]=new Set();navFilter(navView());navChips(navView());return}
  const j=ev.target.closest('[data-njump]');if(j){const h=document.getElementById(j.dataset.njump);h&&h.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}},true);
 addEventListener('hashchange',navSync);navSync()}
function navView(){const h=(location.hash||'#components').slice(1);return NAVCARD[h]?h:'components'}
function navSync(){const v=navView(),sub=document.getElementById('sub');
 const tabs=document.querySelector('.tabs'),active=tabs?.querySelector('[aria-current=page]');
 if(active){
  const frame=tabs.getBoundingClientRect(),item=active.getBoundingClientRect();
  if(item.left<frame.left)tabs.scrollLeft+=item.left-frame.left;
  else if(item.right>frame.right)tabs.scrollLeft+=item.right-frame.right;
 }
 if(v==='components'){sub.innerHTML=NAV.compSub;sub.hidden=false}
 else{const root=document.getElementById(v);let i=0;
  const hs=[...root.querySelectorAll('.sh h2,h3.uxh')].filter(h=>!h.closest('.pv,.fig,.mst,.dgv,.blk,.ux,.fd,.dg,.mo,.vcard'));
  const items=hs.map(h=>{const box=h.closest('.sh')||h,next=box.nextElementSibling,n=next?next.querySelectorAll(NAVCARD[v]).length:0;
   if(!h.id)h.id='nj-'+v+'-'+(i++);const name=[...h.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join('').trim()||h.textContent.trim();
   return name===NAVL[v]||!name?'':'<button data-njump="'+h.id+'">'+name+(n?'<span>'+n+'</span>':'')+'</button>'}).filter(Boolean);
  sub.innerHTML=items.join('');sub.hidden=items.length<2}
 navChips(v);navFilter(v)}
function navChips(v){const nf=document.getElementById('nf'),cards=navCards(v),sel=NAV.sel[v]||new Set();
 if(cards.length<6){nf.hidden=true;return}
 const cnt={};cards.forEach(c=>(c.dataset.tags||'').split(' ').filter(Boolean).forEach(t=>cnt[t]=(cnt[t]||0)+1));
 const keys=Object.keys(cnt).filter(k=>(cnt[k]>=2&&cnt[k]<cards.length)||sel.has(k));
 const order=k=>(k.startsWith('s-')?0:k.startsWith('p-')?1:2);
 keys.sort((a,b)=>order(a)-order(b)||cnt[b]-cnt[a]);
 const vis=cards.filter(c=>c.dataset.nf!=='0').length;
 nf.hidden=!keys.length;
 nf.innerHTML='<b>Nhãn</b>'+keys.map(k=>'<button data-nchip="'+k+'" aria-pressed="'+sel.has(k)+'">'+navLabel(k)+'<span>'+cnt[k]+'</span></button>').join('')+(sel.size?'<button class="nfx">Xoá lọc</button>':'')+'<output aria-live="polite">'+(sel.size?vis+'/'+cards.length+' mục':cards.length+' mục')+'</output>'}
function navFilter(v){const sel=[...(NAV.sel[v]||[])],root=document.getElementById(v);
 navCards(v).forEach(c=>{const tg=(c.dataset.tags||'').split(' ');if(!sel.length||sel.every(k=>tg.includes(k)))delete c.dataset.nf;else c.dataset.nf='0'});
 root.querySelectorAll('.nf-empty').forEach(e=>e.classList.remove('nf-empty'));if(!sel.length)return;
 root.querySelectorAll('.sec').forEach(s=>{if(!s.querySelector(NAVCARD[v]+':not([data-nf="0"])'))s.classList.add('nf-empty')});
 root.querySelectorAll('.sh,h3.uxh').forEach(h=>{if(h.closest('.sec,.pv,.blk,.ux'))return;const n=h.nextElementSibling;if(n&&n.querySelector(NAVCARD[v])&&!n.querySelector(NAVCARD[v]+':not([data-nf="0"])')){h.classList.add('nf-empty');n.classList.add('nf-empty')}})}
