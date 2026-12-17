/* UX Patterns tab: wireframe renderer, search/filter, flows, page templates, agent export */
function wire(spec,cls){
  return '<div class="wf '+(cls||'')+'">'+spec.split('/').map(row=>{let h=6,cols='';const re=/\[([^\]]+)\]:(\d+)|([a-z0-9]+):(\d+)|=(\d+)/g;let m;
    while((m=re.exec(row))){if(m[5]){h=+m[5];continue}const span=+(m[2]||m[4]),kinds=(m[1]||m[3]).trim().split(/\s+/);
      cols+='<div class="wc" style="grid-column:span '+span+'">'+kinds.map(k=>'<i class="wk k-'+k+'"></i>').join('')+'</div>'}
    return '<div class="wr" style="height:calc(var(--u) * '+h+')">'+cols+'</div>'}).join('')+'</div>'}
const UXBY={};UXP.forEach(p=>UXBY[p.id]=p);
const TYPES=[['all','Tất cả'],['section','Section'],['component','Component'],['layout','Layout'],['mobile','Mobile'],['flow','Flow'],['page','Page template']];
let uxType='all',uxCat='Tất cả',uxInd='all';const indOk=o=>uxInd==='all'||(uxInd==='general'?!o.ind:o.ind===uxInd);
function uxCard(p){return '<article class="ux"><div class="ux-th'+(p.type==='mobile'?' mob':'')+'">'+wire(p.w)+'</div><div class="ux-b"><div class="ux-tg">'+(p.ind?'<span class="ind">'+esc(INDNAME(p.ind))+'</span>':'')+'<span>'+esc(p.cat)+'</span><span>'+esc(p.type)+'</span></div><h3>'+esc(p.name)+'</h3><p>'+esc(p.use)+'</p>'+
  '<details><summary>Quy tắc UX</summary><ul>'+p.ux.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+(p.avoid?'<p class="av"><b>Tránh:</b> '+esc(p.avoid)+'</p>':'')+(p.fx?'<p class="fxs"><b>Hiệu ứng gợi ý:</b> '+esc(p.fx)+'</p>':'')+'<p class="tg2">'+p.tags.map(t=>'#'+esc(t)).join(' ')+'</p></details>'+
  '<button class="ux-cp" data-uxcopy="'+esc(p.id)+'">Copy JSON</button></div></article>'}
function flowCard(f){return '<article class="ux uxf"><div class="ux-b"><div class="ux-tg"><span>Flow</span><span>'+f.steps.length+' bước</span></div><h3>'+esc(f.name)+'</h3><p>'+esc(f.goal)+'</p></div><div class="fl scroll">'+
  f.steps.map((s,i)=>{const p=UXBY[s[1]];return '<div class="fs"><b>'+(i+1)+'. '+esc(s[0])+'</b><div class="ux-th sm'+(p&&p.type==='mobile'?' mob':'')+'">'+(p?wire(p.w):'')+'</div><span class="fsn">'+esc(s[2])+'</span><small>'+esc(s[1])+'</small></div>'+(i<f.steps.length-1?'<i class="fa">→</i>':'')}).join('')+
  '</div><div class="ux-b"><button class="ux-cp" data-uxcopy="'+esc(f.id)+'">Copy JSON</button></div></article>'}
function pageCard(pg){return '<article class="ux uxp"><div class="ux-b"><div class="ux-tg"><span>Page template</span><span>'+pg.s.length+' section</span></div><h3>'+esc(pg.name)+'</h3><p>'+esc(pg.why)+'</p></div><div class="pgs">'+
  pg.s.map(([id,why])=>{const p=UXBY[id];return '<div class="pgr"><div class="ux-th xs">'+(p?wire(p.w):'')+'</div><span><b>'+esc(p?p.name:id)+'</b>'+(why?' · '+esc(why):'')+'</span></div>'}).join('')+'</div><div class="ux-b"><button class="ux-cp" data-uxcopy="'+esc(pg.id)+'">Copy JSON</button></div></article>'}
function uxDraw(){const q=(document.getElementById('uxQ').value||'').toLowerCase().trim(),hit=o=>!q||JSON.stringify(o).toLowerCase().includes(q);let html='';
  if(uxType==='all'||uxType==='page'){const L=UXPAGES.filter(p=>indOk(p.ind==='general'?{}:p)&&hit(p));if(L.length)html+='<h3 class="uxh">Page templates · bố cục cả trang <span>'+L.length+'</span></h3><div class="uxg wide">'+L.map(pageCard).join('')+'</div>'}
  if(uxType==='all'||uxType==='flow'){const L=UXFLOWS.filter(f=>indOk(f)&&hit(f));if(L.length)html+='<h3 class="uxh">Flows · luồng nhiều màn hình <span>'+L.length+'</span></h3><div class="uxg one">'+L.map(flowCard).join('')+'</div>'}
  if(uxType!=='flow'&&uxType!=='page'){const L=UXP.filter(p=>(uxType==='all'||p.type===uxType)&&(uxCat==='Tất cả'||p.cat===uxCat)&&indOk(p)&&hit(p));
    const cats=[...new Set(L.map(p=>p.cat))];html+=cats.map(c=>'<h3 class="uxh">'+esc(c)+' <span>'+L.filter(p=>p.cat===c).length+'</span></h3><div class="uxg">'+L.filter(p=>p.cat===c).map(uxCard).join('')+'</div>').join('')}
  document.getElementById('uxRes').innerHTML=html||'<p class="note">Không có mẫu khớp — thử từ khoá khác như "blog", "pricing", "mobile", "mes".</p>';
  document.getElementById('uxCount').textContent=UXP.length+' mẫu · '+UXFLOWS.length+' flow · '+UXPAGES.length+' page template'}
function uxInit(){
  document.getElementById('uxT').innerHTML=TYPES.map(([k,l])=>'<button data-uxt="'+k+'" aria-pressed="'+(k===uxType)+'">'+l+'</button>').join('');
  const cats=['Tất cả',...new Set(UXP.map(p=>p.cat))];document.getElementById('uxC').innerHTML=cats.map(c=>'<button data-uxc="'+esc(c)+'" aria-pressed="'+(c===uxCat)+'">'+esc(c)+'</button>').join('');
  document.getElementById('uxI').innerHTML=[['all','Mọi ngành'],['general','Chung'],...INDS].map(([k,l])=>'<button data-uxi="'+k+'" aria-pressed="'+(k===uxInd)+'">'+esc(l)+'</button>').join('');
  document.getElementById('uxQ').addEventListener('input',uxDraw);
  document.getElementById('ux').addEventListener('click',ev=>{const t=ev.target.closest('[data-uxt]'),c=ev.target.closest('[data-uxc]'),cp=ev.target.closest('[data-uxcopy]'),a=ev.target.closest('[data-uxall]'),ib=ev.target.closest('[data-uxi]');
    if(ib){uxInd=ib.dataset.uxi;document.querySelectorAll('[data-uxi]').forEach(x=>x.setAttribute('aria-pressed',x===ib));uxDraw()}
    if(t){uxType=t.dataset.uxt;document.querySelectorAll('[data-uxt]').forEach(x=>x.setAttribute('aria-pressed',x===t));uxDraw()}
    if(c){uxCat=c.dataset.uxc;document.querySelectorAll('[data-uxc]').forEach(x=>x.setAttribute('aria-pressed',x===c));uxDraw()}
    if(cp){const id=cp.dataset.uxcopy,o=UXBY[id]||UXFLOWS.find(f=>f.id===id)||UXPAGES.find(p=>p.id===id);copy(JSON.stringify(o,null,2),id)}
    if(a){const k=a.dataset.uxall;copy(k==='json'?JSON.stringify(uxExport(),null,1):AGENT_PROMPT,k==='json'?'toàn bộ kho JSON':'prompt cho agent')}});
  uxDraw()}
function staticDetails(rows,kind){
  return rows.filter(r=>r.kind===kind&&staticPreviews.has(r.name)&&!r.id.startsWith('biz:')).map(r=>{
    const inner=staticPreviews.get(r.name);
    const css=[...inner.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n');
    const html=inner.replace(/<style[^>]*>[\s\S]*?<\/style>/g,'').trim();
    const k=(html.match(/data-js="(\w+)"/)||[])[1];
    const js=k?'function '+String(UIJS[k]):undefined;
    return kind==='block'
      ?{kind:r.group,name:r.name,desc:r.desc,use:r.use,avoid:r.avoid,industries:r.industries,css,html,js}
      :{name:r.name,desc:r.desc,group:r.group,css,html,js};
  });
}
function uxExport(){const rows=buildCatalog().items;return {name:'Dot Motion Lab · UX pattern library',version:1,dsl:'w: rows "/" ; "kind:span" on 12-col grid ; "[a b]:span" stacked ; "=n" row height ×8px',
  industries:INDS.map(([id,name])=>({id,name})),patterns:UXP,flows:UXFLOWS,pages:UXPAGES,diagrams:DG_TYPES,purposes:PURPOSES,guide:GUIDE.map(g=>Object.assign({},g,{effects:[...new Set(g.pick.flatMap(findFx))].map(e=>e.n)})),video:{scenes:Object.fromEntries(Object.entries(VSCENE).map(([k,v])=>[k,{name:v.n,use:v.use}])),transitions:VTRANS,storyboards:VID_STORY,rules:VID_RULES,agentkit:{note:'Khớp ak-motion-video: data/script.json (silent) {arc,hook,ending,bpm,scenes[{id,type,title,shot{size,camera,cutIn?},seconds,marks}]} và data/style.json {base,layers}',arcs:AKV.arcs.map(a=>({id:a[0],use:a[1],scenes:a[2],cameraRhythm:a[3].split(' ')})),hooks:AKV.hooks,endings:AKV.endings,shotSizes:AKV.sizes,cameraMoves:AKV.moves,sceneTypes:AKV.types,energyJuice:AKV.energy,principles:AKV.principles,directorsPass:AKV.director,techniques:AKV.tech,sceneCount:AKV.counts,timing:AKV.timing,styles:AK_STYLES.map(s=>({id:s[0],name:s[1],family:s[2],energy:s[3],best_for:s[4],summary:s[5]}))}},styleTokens:TOKSET,motionBudget:[['Hiệu ứng chữ ký',1],['Hiệu ứng phụ (loại)',2],['Lớp trang trí liên tục',1],['Hạt bay desktop',12],['Hạt bay mobile',6],['Hiệu ứng mở đầu (giây, một lần)',1.2],['Chuyển động trên vùng chữ đang đọc',0]],planned:typeof PLANNED!=='undefined'?PLANNED.map(p=>({id:p[1],name:p[0],status:'chưa có nội dung'})):[],blocks:{kitCss:document.getElementById('kit').textContent,items:BLOCKS2.map(b=>({kind:b.k,name:b.n,desc:b.d,use:b.use,avoid:b.avoid,industries:b.ind,css:b.css,html:b.html})).concat(staticDetails(rows,'block'))},appUI:APPX.map(x=>({name:x.n,desc:x.d,group:x.ai?'ai':(x.g||'primitive'),css:PXBASE+(x.b||'')+x.css,html:x.html,js:String(x.js).replace(/^js/,'function')})).concat(staticDetails(rows,'app-ui')),effects:E.map(e=>({name:e.n,group:(GCATS.find(c=>c.id===e.g)||{}).t,desc:e.d||'',fit:fitOf(e)[0],avoid:fitOf(e)[1],factory:e.f?e.f.name:'dom',args:e.a,style:e.s,meta:metaOf(e),html:e.u?e.u.html:undefined,css:e.u?e.u.css:undefined})),foundations:FD,motion:MO.map(m=>({id:m.id,name:m.n,group:m.g,spec:m.spec,use:m.use,avoid:m.avoid}))}}
const AGENT_PROMPT=`Bạn là agent thiết kế (app, website, landing page, video motion). Dùng kho "Dot Motion Lab": đọc llms.txt trước, mở chỉ mục data/index/<loại>.md (mỗi mục một dòng: id | tên | nhãn | dùng khi) để chọn, rồi mở chi tiết data/items/<tiền tố id>/<phần sau dấu :>.json và code chạy độc lập ở trường code. Bản đầy đủ data/catalog.json, data/patterns.json chỉ mở khi cần tra một khối lớn. Code đầu ra chỉ HTML, CSS, JS thuần.
0. Xác định deliverable: landing | website | app | mobile | video. Lấy các mục trong "guide" có for chứa deliverable đó: mỗi mục cho biết hiệu ứng nên dùng (effects + meta: engine, cost, platforms, touch, reduced), chuyển động chuẩn (motion), mẫu bố cục (pat), quy tắc và điều cần tránh. Lọc effects theo meta.platforms và meta.cost (mobile: tránh cost "cao", tránh input "chuột").
   Nếu là video: dùng "video.agentkit" (arc → hook → scene types → shot size + camera move không lặp → energy của style quyết định juice → director's pass), xuất data/script.json + data/style.json cho ak-motion-video; hoặc chọn storyboard trong "video.storyboards" gần nhất theo tỉ lệ và mục đích, sửa scenes (type trong video.scenes, dur, tr trong video.transitions), tuân thủ "video.rules" (thời gian đọc, vùng an toàn, cắt theo phách BPM). Mỗi cảnh là render(t) tất định để xuất từng khung.
0b. Trước khi dựng bất kỳ trang nào: đọc các foundation id copy, emph, image, rhythm, decor, art và motionBudget. Viết art direction 3 dòng (ý tưởng · 3 từ khoá · hình tượng + bảng màu có vai trò + cặp font có dấu tiếng Việt chuẩn). Landing theo dịp lễ dùng template tp-campaign-tet và guide id campaign.
   Kiểm tra trước khi giao: mỗi section ≤ 60 từ thân bài và có một hình neo thật (không phải khối gradient); tối đa 1 cụm nhấn mỗi đoạn; bố cục đổi kiểu mỗi 1–2 section; 1 hiệu ứng chữ ký; hoạ tiết rơi ≤ 12 hạt, nằm dưới chữ; không xếp dọc chữ tiếng Việt.
1. Xác định loại sản phẩm, ngành ("industries") và flow người dùng cần (ví dụ: onboarding SaaS, mua hàng, đọc blog, MES cảnh báo máy).
2. Chọn flow phù hợp trong "flows"; với mỗi bước, lấy pattern theo id trong "patterns".
3. Với mỗi trang, bắt đầu từ "pages" (page template) gần nhất, rồi thay/bớt section theo mục tiêu; giải thích lý do thứ tự.
4. Với từng section: nêu layout (theo w), quy tắc ux, điều cần tránh, và hiệu ứng gợi ý (fx) lấy từ "effects".
5. Trả về: sitemap, flow từng bước, bố cục từng trang (danh sách section theo thứ tự), component dùng lại (header, footer, form, feedback), và checklist UX.
Ưu tiên quy tắc trong "ux"; không bịa số liệu hay testimonial.`;
