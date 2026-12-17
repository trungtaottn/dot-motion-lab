/* UX Patterns tab: wireframe renderer, search/filter, flows, page templates, agent export */
const wireLabels={
  avatar:'ảnh đại diện',banner:'biểu ngữ',btn:'nút',card:'thẻ',chart:'biểu đồ',code:'mã',
  form:'biểu mẫu',gap:'khoảng trống',img:'ảnh',input:'ô nhập',kpi:'chỉ số',list:'danh sách',
  map:'bản đồ',nav:'điều hướng',phone:'điện thoại',price:'giá',progress:'tiến độ',
  search:'tìm kiếm',steps:'các bước',sub:'phụ đề',tab:'thẻ chọn',table:'bảng',text:'văn bản',
  title:'tiêu đề',toc:'mục lục',toggle:'công tắc',video:'video'
};
function wire(spec,cls,device){
  const description=[];
  const rows=spec.split('/').map((row,index)=>{let h=6,cols='';const re=/\[([^\]]+)\]:(\d+)|([a-z0-9]+):(\d+)|=(\d+)/g;let m;
    const blocks=[];
    while((m=re.exec(row))){if(m[5]){h=+m[5];continue}const span=+(m[2]||m[4]),kinds=(m[1]||m[3]).trim().split(/\s+/);
      if(device)blocks.push(span+' cột: '+kinds.map(k=>wireLabels[k]||k).join(', rồi '));
      cols+='<div class="wc" style="grid-column:span '+span+'">'+kinds.map(k=>'<i class="wk k-'+k+'"></i>').join('')+'</div>'}
    if(device)description.push('Hàng '+(index+1)+'. '+blocks.join('; '));
    return '<div class="wr" style="height:calc(var(--u) * '+h+')">'+cols+'</div>'}).join('');
  const label=device?' role="img" aria-label="'+esc(device+'. '+description.join('. '))+'"':'';
  return '<div class="wf '+(cls||'')+'"'+label+'>'+rows+'</div>';
}
const UXBY={};UXP.forEach(p=>UXBY[p.id]=p);
const TYPES=[['all','Tất cả'],['section','Section'],['component','Component'],['layout','Layout'],['mobile','Mobile'],['flow','Flow'],['page','Page template']];
const uxIndustries=()=>[['all','Mọi ngành'],['general','Chung'],...INDS];
function uxOptions(items){
  return items.map(([key,name])=>'<option value="'+esc(key)+'">'+esc(name)+'</option>').join('');
}
const uxDemos=new Map(E.filter(e=>e.u?.pattern).map(e=>[e.id,e]));
function uxCard(p){
  const demo=uxDemos.get(p.id),i=demo?E.indexOf(demo):-1;
  const preview=demo?figHTML(demo,i):'<div class="ux-th'+(p.type==='mobile'?' mob':'')+'">'+wire(p.w)+'</div>';
  const code=demo?'<div class="act"><button data-copy="'+i+'">Sao chép mã</button><button class="peek" data-peek>Xem mã</button></div>':'';
  return '<article class="ux">'+preview+'<div class="ux-b"><div class="ux-tg">'+(p.ind?'<span class="ind">'+esc(INDNAME(p.ind))+'</span>':'')+'<span>'+esc(p.cat)+'</span><span>'+esc(p.type)+'</span></div><h3>'+esc(p.name)+'</h3><p>'+esc(p.use)+'</p>'+
  '<details><summary>Quy tắc UX</summary><ul>'+p.ux.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+(p.avoid?'<p class="av"><b>Tránh:</b> '+esc(p.avoid)+'</p>':'')+(p.fx?'<p class="fxs"><b>Hiệu ứng gợi ý:</b> '+esc(p.fx)+'</p>':'')+'<p class="tg2">'+p.tags.map(t=>'#'+esc(t)).join(' ')+'</p></details>'+
  code+'<button class="ux-cp" data-uxcopy="'+esc(p.id)+'">Copy JSON</button></div></article>'}
function flowCard(f){return '<article class="ux uxf"><div class="ux-b"><div class="ux-tg"><span>Flow</span><span>'+f.steps.length+' bước</span></div><h3>'+esc(f.name)+'</h3><p>'+esc(f.goal)+'</p></div><div class="fl scroll">'+
  f.steps.map((s,i)=>{const p=UXBY[s[1]];return '<div class="fs"><b>'+(i+1)+'. '+esc(s[0])+'</b><div class="ux-th sm'+(p&&p.type==='mobile'?' mob':'')+'">'+(p?wire(p.w):'')+'</div><span class="fsn">'+esc(s[2])+'</span><small>'+esc(s[1])+'</small></div>'+(i<f.steps.length-1?'<i class="fa">→</i>':'')}).join('')+
  '</div><div class="ux-b"><button class="ux-cp" data-uxcopy="'+esc(f.id)+'">Copy JSON</button></div></article>'}
function pageStudy(design){
  const {style,desktop,mobile}=design;
  return `<div class="tp-plan" style="--bg:${esc(style.accent)}">
    <div>${wire(desktop,'','Máy tính')}<span aria-hidden="true">Máy tính</span></div>
    <div>${wire(mobile,'','Di động')}<span aria-hidden="true">Di động</span></div>
  </div>`;
}
function pageDemo(effect){
  const i=E.findIndex(e=>e.id&&'fx:'+e.id===effect);
  if(i<0)return '';
  const e=E[i];
  return `<details class="tp-demo"><summary>Thử: ${esc(e.n)}</summary>
    ${figHTML(e,i)}
    <p><b>Tránh:</b> ${esc(e.fit[1])}</p>
    <div class="act"><button data-copy="${i}">Sao chép hiệu ứng</button><button class="peek" data-peek>Xem mã</button></div>
  </details>`;
}
function runUxDemos(selector){
  document.querySelectorAll(selector+' .fig[data-u]').forEach(root=>E[+root.dataset.u].u.run?.(root));
}
function pageGuidance(pg){
  const d=pg.design;
  const sample=lang=>`<p lang="${lang}"><b>${lang.toUpperCase()}</b> · ${esc(d.copy[lang][0])} → ${esc(d.copy[lang][1])}</p>`;
  return `<details><summary>Ngôn ngữ thiết kế và câu chữ</summary>
    <p>${esc(d.style.art)}</p><p>${esc(d.voice)}</p>
    <div class="tp-copy">${sample('vi')}${sample('en')}</div>
  </details>
  <details><summary>Chuyển động</summary>
    <p>${esc(pg.motion)}</p><p><b>Giảm chuyển động:</b> ${esc(d.reduced)}</p>
  </details>
  ${d.effect?pageDemo(d.effect):''}`;
}
function pageCard(pg){
  const d=pg.design;
  const sections=pg.s.map(([id,why])=>{
    const p=UXBY[id];
    return `<li class="pgr"><div aria-hidden="true" class="ux-th xs">${p?wire(p.w):''}</div>
      <span><b>${esc(p?p.name:id)}</b>${why?' · '+esc(why):''}</span></li>`;
  }).join('');
  return `<article class="ux uxp">
    ${d?pageStudy(d):''}
    <div class="ux-b">
      <div class="ux-tg"><span>${esc(INDNAME(pg.ind||'general'))}</span><span>${pg.s.length} khối</span>${d?'<span>'+esc(d.style.name)+'</span>':''}</div>
      <h3>${esc(pg.name)}</h3><p>${esc(pg.why)}</p>
      ${d?'<p><b>Bố cục:</b> '+esc(d.placement)+'</p>':''}
      ${pg.resp?'<p><b>Thích ứng:</b> '+esc(pg.resp)+'</p>':''}
      <details><summary>Thứ tự và lý do đặt khối</summary><ol class="pgs">${sections}</ol></details>
      ${d?pageGuidance(pg):pg.motion?'<p><b>Chuyển động:</b> '+esc(pg.motion)+'</p>':''}
      <button class="ux-cp" data-uxcopy="${esc(pg.id)}" aria-label="Sao chép JSON: ${esc(pg.name)}">Sao chép JSON</button>
    </div>
  </article>`;
}
function uxMatches({query,industry,type,topic}){
  const q=query.trim().toLowerCase();
  const hit=o=>(industry==='all'||(o.ind||'general')===industry)&&(!q||JSON.stringify(o).toLowerCase().includes(q));
  return {
    patterns:UXP.filter(p=>(type==='all'||type===p.type)&&(!topic||topic===p.cat)&&hit(p)),
    flows:!topic&&(type==='all'||type==='flow')?UXFLOWS.filter(hit):[],
    pages:!topic&&(type==='all'||type==='page')?UXPAGES.filter(hit):[],
  };
}
function uxDraw(){
  const input=document.getElementById('uxQ');
  const fields=[...document.querySelectorAll('#uxFields select')];
  const {patterns,flows,pages}=uxMatches({
    query:input.value,industry:document.getElementById('uxI').value||'all',
    type:document.getElementById('uxT').value||'all',topic:document.getElementById('uxC').value,
  });
  const group=(label,list,layout,render)=>list.length?
    '<h3 class="uxh">'+esc(label)+' <span>'+list.length+'</span></h3><div class="uxg '+layout+'">'+list.map(render).join('')+'</div>':'';
  const cats=[...new Set(patterns.map(p=>p.cat))];
  const html=group('Thử tương tác',patterns.filter(p=>uxDemos.has(p.id)),'',uxCard)+
    group('Bố cục cả trang',pages,'wide',pageCard)+group('Luồng nhiều màn hình',flows,'one',flowCard)+
    cats.map(c=>group(c,patterns.filter(p=>p.cat===c&&!uxDemos.has(p.id)),'',uxCard)).join('');
  document.getElementById('uxRes').innerHTML=html||'<p class="note">Không tìm thấy mẫu. Thử bỏ một điều kiện hoặc đổi từ khóa.</p>';
  runUxDemos('#uxRes');
  const active=fields.filter(el=>el.selectedIndex>0);
  document.getElementById('uxChosen').innerHTML=active.map(el=>{
    const label=esc(el.selectedOptions[0].textContent);
    return '<button data-remove="'+el.id+'" aria-label="Bỏ '+label+'">'+label+' <span aria-hidden="true">×</span></button>';
  }).join('');
  document.getElementById('uxReset').hidden=!input.value&&!active.length;
  document.getElementById('uxCount').textContent=(patterns.length+flows.length+pages.length)+' kết quả';
}
function uxReset(query=''){
  document.getElementById('uxQ').value=query;
  document.querySelectorAll('#uxFields select').forEach(el=>el.selectedIndex=0);
  uxTopics();
  NAV.sel.ux?.clear();
  uxDraw();
}
function uxTopics(){
  const type=document.getElementById('uxT').value||'all';
  const select=document.getElementById('uxC'),prev=select.value;
  const cats=[...new Set(UXP.filter(p=>type==='all'||p.type===type).map(p=>p.cat))];
  select.innerHTML=uxOptions([['',cats.length?'Mọi chủ đề':'Không áp dụng'],...cats.map(c=>[c,c])]);
  select.disabled=!cats.length;
  if(cats.includes(prev))select.value=prev;
}
function uxInit(){
  const input=document.getElementById('uxQ'),toggle=document.getElementById('uxToggle');
  document.getElementById('uxT').innerHTML=uxOptions(TYPES);
  document.getElementById('uxI').innerHTML=uxOptions(uxIndustries());
  uxTopics();
  input.addEventListener('input',uxDraw);
  toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',toggle.getAttribute('aria-expanded')!=='true'));
  document.getElementById('uxFields').addEventListener('change',ev=>{
    if(ev.target.id==='uxT')uxTopics();
    uxDraw();
  });
  document.getElementById('uxReset').addEventListener('click',()=>{uxReset();input.focus({preventScroll:true})});
  document.getElementById('uxChosen').addEventListener('click',ev=>{
    const chip=ev.target.closest('[data-remove]');
    if(!chip)return;
    const field=document.getElementById(chip.dataset.remove);
    field.selectedIndex=0;
    if(field.id==='uxT')uxTopics();
    uxDraw();
    (field.offsetWidth?field:toggle).focus({preventScroll:true});
  });
  document.getElementById('ux').addEventListener('click',ev=>{
    const cp=ev.target.closest('[data-uxcopy]'),a=ev.target.closest('[data-uxall]');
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
