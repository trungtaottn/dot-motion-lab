/* shelf — chế độ thư viện: sidebar danh mục trái, chọn item xem lớn một mình (master-detail).
   Không clone/di chuyển node nên mọi demo sống giữ nguyên — chọn item chỉ ẩn các item anh em. */
/* từ điển gán nhãn: regex keyword (vi+en) → tag chuẩn. Item được gán tag từ tên + nhóm + chữ trong thẻ. */
const SHFLEX=[
 [/\bsheet\b|modal|dialog|drawer|lightbox/i,'overlay'],
 [/loading|spinner|skeleton|progress|tiến trình|tải|chờ/i,'loading'],
 [/button|nút bấm|\bbtn\b|ripple|bấm/i,'button'],
 [/^\s*tab|tabs|navbar|nav |menu|breadcrumb|điều hướng/i,'navigation'],
 [/spring|bounce|jelly|rubber|overshoot|lò xo|thạch|nảy|bật lại/i,'spring'],
 [/scroll|cuộn|parallax|sticky|snap/i,'scroll'],
 [/typograph|heading|chữ|odometer|đếm số|\btype\b|\bfont\b/i,'text'],
 [/drag|kéo thả|swipe|vuốt|gesture|pull|giữ|hold|chạm/i,'gesture'],
 [/table|data grid|\blist\b|danh sách|bảng|kanban/i,'data'],
 [/form|\binput\b|nhập|checkbox|toggle|switch|radio|\bselect\b|slider|textfield/i,'form'],
 [/image|ảnh|showcase|gallery|photo|carousel|orbit|cover flow|ticker/i,'media'],
 [/chart|biểu đồ|graph|sparkline|donut|waterfall|funnel/i,'chart'],
 [/stream|thinking|\bai\b|\bllm\b|chatbot|typing/i,'ai'],
 [/transition|chuyển màn|chuyển trang|morph|shared element|axis|container transform/i,'transition'],
 [/error|lỗi|empty|trống|success|thành công|\b404\b|trạng thái/i,'state'],
 [/màu|palette|\bcolor\b|theme|tông/i,'color'],
 [/\bicon\b|logo|illustration|minh họa/i,'icon'],
 [/pricing|checkout|payment|thanh toán|\bgiá\b|e-?commerce/i,'commerce'],
 [/footer|\bhero\b|landing|header/i,'layout'],
 [/onboard|wizard|stepper|bước/i,'flow'],
 [/notification|thông báo|\balert\b|banner|toast/i,'feedback'],
 [/search|tìm kiếm|filter|lọc/i,'search'],
 [/\bcard\b|thẻ|\btile\b|bento/i,'card']];
function shfTags(it){
 // chỉ lấy phần mô tả có chủ đích (ux-b: spec + dùng khi/tránh), loại nội dung demo gây nhiễu
 const meta=it.el.querySelector('.ux-b, .bh')||it.el;
 const spec=meta.textContent.slice(0,500);
 const hay=(it.nm+' '+it.grp+' '+spec).toLowerCase();
 const t=new Set();
 SHFLEX.forEach(([re,tag])=>{if(re.test(hay))t.add(tag)});
 return [...t]}
function shelfBuild(){
 const SECS=[
  {id:'components',sel:'article.card, .card',name:'Components'},
  {id:'blocks',sel:'.blk',name:'Blocks'},
  {id:'app-ui',sel:'.blk',name:'Application UI'},
  {id:'ux',sel:'article',name:'UX Patterns'},
  {id:'templates',sel:'article',name:'Templates'},
  {id:'diagrams',sel:'.dg',name:'Diagrams'},
  {id:'foundations',sel:'.fd, article',name:'Foundations'},
  {id:'motion',sel:'article.mo',name:'Motion'},
  {id:'video',sel:'.vcard',name:'Video'}];
 const bar=document.createElement('aside');bar.id='shelf';bar.setAttribute('aria-label','Thư viện');
 let tree='';
 const index=[];
 SECS.forEach(sec=>{
  const v=document.getElementById(sec.id);if(!v)return;
  const items=[...v.querySelectorAll(sec.sel)].filter(el=>!el.closest('#shelf'));
  if(!items.length)return;
  // group theo heading gần nhất phía trước
  const groups={};let cur='Khác';
  const walker=[...v.querySelectorAll('.uxh, .sh h2, h3.uxh, '+sec.sel)];
  items.forEach(el=>{
   let g='Khác',p=el;
   while(p=p.previousElementSibling){if(p.classList&&(p.classList.contains('uxh')||p.classList.contains('sh'))){g=p.textContent.replace(/\d+$/,'').trim().slice(0,40)||g;break}}
   if(g==='Khác'){const h=el.parentElement&&el.parentElement.previousElementSibling;if(h&&/uxh|^H[23]$/.test(h.className||h.tagName))g=h.textContent.replace(/\d+$/,'').trim().slice(0,40)}
   const nm=(el.querySelector('h3')||el.querySelector('b')||el.querySelector('.bh')||el).textContent.trim().split('\n')[0].slice(0,46)||'(item)';
   const it={el,nm,sec:sec.id,grp:g};
   it.tags=shfTags(it);
   (groups[g]=groups[g]||[]).push(it);
   index.push(it)});
  tree+='<details class="shf-sec" data-sec="'+sec.id+'"><summary>'+sec.name+' <span>'+items.length+'</span></summary>'+
   Object.entries(groups).map(([g,its])=>'<div class="shf-grp"><b>'+g+'</b>'+its.map((it,i)=>{
    const id=sec.id+'-'+index.indexOf(it);it.el.dataset.shelf=id;it.id2=id;
    return '<a href="#'+sec.id+'" data-shitem="'+id+'" data-shtags="'+it.tags.join(' ')+'">'+it.nm+'</a>'}).join('')+'</div>').join('')+'</details>'});
 // đếm tag phổ biến → chip bấm được (để biết kho có gì mà lọc)
 const freq={};index.forEach(it=>it.tags.forEach(t=>freq[t]=(freq[t]||0)+1));
 const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,20);
 const chips='<div class="shf-chips">'+top.map(([t,n])=>'<button type="button" data-shtag="'+t+'">'+t+' <i>'+n+'</i></button>').join('')+'</div>';
 bar.innerHTML='<div class="shf-h"><b>Thư viện</b><input id="shfQ" type="search" placeholder="Lọc: spring, sheet, loading…" aria-label="Lọc mục"></div>'+chips+tree;
 document.body.appendChild(bar);
 // giao diện thư viện trên desktop: bỏ header hero + tab bar ngang, điều hướng qua sidebar
 if(matchMedia('(min-width:900px)').matches){
  document.body.classList.add('shf-lib');
  // palette picker + speed vẫn cần dùng: gắn cụm controls vào đỉnh sidebar
  const ctl=document.querySelector('.top .ctl');
  if(ctl){const holder=document.createElement('div');holder.className='shf-ctl';holder.appendChild(ctl);bar.querySelector('.shf-h').appendChild(holder)}
  // search toàn cục cũng đưa lên sidebar
  const gs=document.querySelector('.top .gs');
  if(gs){const h2=document.createElement('div');h2.className='shf-gs';h2.appendChild(gs);bar.querySelector('.shf-h').appendChild(h2)}
 }
 // back bar khi đang xem một item
 const back=document.createElement('button');back.id='shfBack';back.innerHTML='← Tất cả';back.hidden=true;
 back.onclick=()=>shelfShow(null);
 document.body.appendChild(back);
 window.shelfShow=id=>{
  // bỏ ẩn tất cả
  document.querySelectorAll('[data-shf-hide]').forEach(el=>{el.style.display='';delete el.dataset.shfHide});
  document.body.classList.remove('shf-one');
  back.hidden=true;
  if(!id)return;
  const it=index.find(x=>x.el.dataset.shelf===id);if(!it)return;
  // mở section chứa item theo cơ chế tab sẵn có
  const secEl=document.getElementById(it.sec);
  document.querySelectorAll('.view').forEach(v=>{v.hidden=v!==secEl});
  // ẩn mọi item khác trong section
  const sec=SECS.find(x=>x.id===it.sec);
  secEl.querySelectorAll(sec.sel).forEach(el=>{if(el!==it.el){el.style.display='none';el.dataset.shfHide='1'}});
  secEl.querySelectorAll('.uxh').forEach(h=>{h.style.display='none';h.dataset.shfHide='1'});
  document.body.classList.add('shf-one');
  back.hidden=false;
  back.textContent='← Tất cả / '+it.nm.slice(0,30);
  it.el.scrollIntoView({block:'start'});
  // mở rộng item ra full width
  document.querySelectorAll('.shf-flash').forEach(e=>e.classList.remove('shf-flash'));
  it.el.classList.add('shf-flash')};
 bar.addEventListener('click',e=>{
  const a=e.target.closest('[data-shitem]');if(!a)return;
  e.preventDefault();shelfShow(a.dataset.shitem)});
 // lọc
 const doFilter=q=>{
  q=(q||'').trim().toLowerCase();
  bar.querySelectorAll('[data-shitem]').forEach(a=>{
   const hit=!q||a.textContent.toLowerCase().includes(q)||(a.dataset.shtags||'').split(' ').some(t=>t.includes(q));
   a.hidden=!hit});
  bar.querySelectorAll('.shf-sec').forEach(d=>{if(q)d.open=true;
   d.querySelectorAll('.shf-grp').forEach(g=>{g.hidden=q&&![...g.querySelectorAll('[data-shitem]')].some(a=>!a.hidden)})});
  bar.querySelectorAll('[data-shtag]').forEach(c=>c.classList.toggle('on',c.dataset.shtag===q))};
 document.getElementById('shfQ').addEventListener('input',e=>doFilter(e.target.value));
 bar.addEventListener('click',e=>{
  const c=e.target.closest('[data-shtag]');if(!c)return;
  const inp=document.getElementById('shfQ');
  inp.value=inp.value===c.dataset.shtag?'':c.dataset.shtag;
  doFilter(inp.value)});
 // mở section hiện tại theo hash
 const sync=()=>{const h=(location.hash||'#components').slice(1);
  bar.querySelectorAll('.shf-sec').forEach(d=>{d.open=d.dataset.sec===h})};
 addEventListener('hashchange',sync);setTimeout(sync,100)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(shelfBuild,600));
else setTimeout(shelfBuild,600);
const SHFCSS=`@media(min-width:900px){body{padding-left:272px}#shelf{position:fixed;left:0;top:0;bottom:0;width:272px;overflow-y:auto;background:color-mix(in srgb,var(--bg) 92%,#000);color:var(--txt);padding:14px 10px 40px;z-index:30;border-right:2px solid color-mix(in srgb,var(--txt) 18%,transparent)}}
#shelf{font:500 14px Archivo}
.shf-h{position:sticky;top:0;background:inherit;padding:4px 4px 10px;z-index:2}
.shf-h b{font-size:18px;display:block;margin-bottom:8px}
.shf-h input{width:100%;min-height:36px;border-radius:8px;border:1.5px solid color-mix(in srgb,var(--txt) 30%,transparent);background:transparent;color:inherit;padding:0 10px;font:inherit}
.shf-sec{border-top:1px solid color-mix(in srgb,var(--txt) 12%,transparent)}
.shf-sec summary{cursor:pointer;font-weight:800;padding:10px 4px;list-style:none}
.shf-sec summary::-webkit-details-marker{display:none}
.shf-sec summary span{opacity:.55;font-weight:500;font-size:12px}
.shf-sec[open] summary{color:var(--ink)}
.shf-grp{margin:0 0 8px}
.shf-grp>b{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.05em;opacity:.5;padding:4px}
.shf-grp a{display:block;color:inherit;text-decoration:none;padding:4px 4px 4px 12px;border-radius:6px;opacity:.85;line-height:1.3}
.shf-grp a:hover{opacity:1;background:color-mix(in srgb,var(--txt) 10%,transparent)}
#shfBack{position:fixed;left:284px;top:64px;z-index:40;min-height:38px;border-radius:8px;border:0;background:var(--ink);color:var(--bg);font:700 13px Archivo;cursor:pointer;padding:0 14px}
@media(max-width:899px){#shelf{display:none}#shfBack{left:10px}}
body.shf-one .shf-flash{outline:3px solid var(--ink);outline-offset:-3px;max-width:860px}
body.shf-one .shf-flash .mst,body.shf-one .shf-flash .fig{height:380px}
body.shf-one .view .grid,body.shf-one .mog{display:block}
@media(min-width:900px){
 body.shf-lib .top>div:first-child h1,body.shf-lib .top>div:first-child>p{display:none}
 body.shf-lib .top{padding:10px 0 0;display:block}
 body.shf-lib .bar{position:static;border:0}
 body.shf-lib .tabs{display:none}
 body.shf-lib .subn{position:sticky;top:0;z-index:20;background:var(--bg);padding:6px 0}
 body.shf-lib .wrap{padding:0 max(3vw,16px)}
 .shf-ctl{margin:8px 0;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--txt) 12%,transparent)}
 .shf-ctl .ctl{display:grid;gap:8px}.shf-ctl .pkw{display:grid;gap:6px}.shf-ctl .pkb{width:100%;text-align:left}.shf-ctl .spd input{width:100%}.shf-gs input{width:100%;box-sizing:border-box}
 .shf-ctl .lbl{font-size:11px}
 .shf-gs .gqr{position:relative}
}
.shf-chips{display:flex;flex-wrap:wrap;gap:4px;padding:2px 4px 10px}
.shf-chips button{border:1px solid color-mix(in srgb,var(--txt) 25%,transparent);background:transparent;color:inherit;border-radius:99px;font:600 11px Archivo;padding:3px 8px;cursor:pointer;opacity:.8}
.shf-chips button i{font-style:normal;opacity:.55;margin-left:2px}
.shf-chips button.on{background:var(--ink);color:var(--bg);border-color:var(--ink);opacity:1}
body.shf-one .view{padding-top:50px}
`;
{const st=document.createElement('style');st.textContent=SHFCSS;document.head.appendChild(st)}
