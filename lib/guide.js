/* "Chọn nhanh": deliverable → purpose → what to use (effects, patterns, motion, rules). Plus global search and the code drawer. */
const DELIV=[['landing','Landing page'],['website','Website nhiều trang'],['app','App web / dashboard'],['mobile','Mobile app'],['video','Video motion']];
const GUIDE=[
 {id:'hero-bg',for:['landing','website'],n:'Nền cho hero',need:'Tạo không khí trong 3 giây đầu mà không tranh với tiêu đề.',pick:['Soft gradient blobs','Aurora CSS','Grain gradient','Mesh','Grid mờ dần','Metaball'],motion:['reveal'],pat:['saas-hero-product','fin-landing'],rules:['Tương phản chữ trên nền ≥ 4.5:1','Chuyển động chậm (chu kỳ ≥ 8s)','Trên mobile dùng bản CSS, tắt WebGL'],avoid:'Nền nhấp nháy, nhiều màu cạnh tranh với CTA'},
 {id:'hero-title',for:['landing','website','video'],n:'Tiêu đề xuất hiện',need:'Câu chính được đọc trước, hiện ra có chủ đích.',pick:['Word blur-in','Rotating words','Gradient shimmer','Highlight vẽ tay','Typing cursor','Scramble'],motion:['stagger','reveal'],pat:['ai-empty-skills','dev-hero'],rules:['Chạy một lần, ≤ 1.2s','Không animate đoạn văn dài','Từ luân phiên tối đa 3–4 từ'],avoid:'Lặp vô hạn trên tiêu đề'},
 {id:'cta',for:['landing','website','app','mobile'],n:'Nút chính & CTA',need:'Nút quan trọng nổi bật và phản hồi ngay khi chạm.',pick:['Magnetic button','Border beam','Button loading morph','Halftone button','Spotlight'],motion:['press'],pat:['cta-band','price-3tier'],rules:['Phản hồi nhấn ≤ 100ms','Vùng chạm ≥ 44px','Chỉ một nút có hiệu ứng mạnh mỗi màn'],avoid:'Hiệu ứng hút chuột trên mobile'},
 {id:'cards',for:['landing','website','app'],n:'Lưới thẻ tính năng / sản phẩm',need:'Thẻ có chiều sâu, hover có thông tin.',pick:['Spotlight','Tilt 3D','Glass','Expandable card','Border beam'],motion:['hover','container'],pat:['feat-bento','saas-integrations'],rules:['Hover không được ẩn thông tin chính','Bo góc ngoài = bo trong + padding','Trên mobile: chạm để mở'],avoid:'Nghiêng 3D cho thẻ chứa nhiều chữ'},
 {id:'numbers',for:['landing','app','video'],n:'Số liệu & KPI',need:'Làm con số đáng tin và dễ nhớ.',pick:['Number ticker','Stat counter','Live sparkline','Progress ring','Instrument dial'],motion:['count'],pat:['proof-stats','fin-portfolio'],rules:['Đếm ≤ 1.5s, chỉ khi vào khung nhìn','Luôn kèm đơn vị và nguồn','Dashboard: cập nhật không giật layout (tabular-nums)'],avoid:'Đếm lại mỗi lần cuộn qua'},
 {id:'story',for:['landing','website','video'],n:'Kể chuyện khi cuộn',need:'Dẫn người xem qua từng bước giá trị.',pick:['Clip reveal','Stacked cards','Marquee','Scroll fill','Halftone divider'],motion:['reveal','sticky','parallax','progress'],pat:['feat-zigzag','saas-usecase'],rules:['Nội dung phải đọc được khi tắt chuyển động','Không chặn cuộn (scroll-jacking)','Mỗi màn một ý'],avoid:'Parallax mạnh trên mobile'},
 {id:'gallery',for:['landing','website','mobile'],n:'Ảnh & gallery',need:'Xem nhiều ảnh mượt, giữ ngữ cảnh.',pick:['Carousel snap','Pixel reveal','Comparison slider','Dot gallery','Loupe'],motion:['morph'],pat:['shop-pdp-mobile','tr-detail'],rules:['Ảnh mở ra từ chính thumbnail (shared element)','Vuốt được trên mobile','Có nút đóng rõ'],avoid:'Tự chạy carousel nhanh'},
 {id:'loading-short',for:['app','mobile','website'],n:'Loading ngắn (< 2s)',need:'Cho biết hệ thống đang làm, không gây sốt ruột.',pick:['Button loading morph','Bouncing dots','Spinner','Progress ring'],motion:['press'],pat:[],rules:['Dưới 300ms: không hiện gì','Giữ nguyên kích thước nút khi loading','Khoá nút để không bấm 2 lần'],avoid:'Spinner toàn màn hình cho thao tác nhỏ'},
 {id:'loading-long',for:['app','mobile','website'],n:'Tải nội dung / trang',need:'Giữ bố cục ổn định trong lúc tải.',pick:['Shimmer skeleton','Dot skeleton','Progress'],motion:['skeleton'],pat:['app-dashboard'],rules:['Skeleton đúng hình nội dung thật','Trên 10s: hiện tiến độ và cho huỷ','Không nhảy layout khi dữ liệu về'],avoid:'Skeleton khác hẳn layout thật'},
 {id:'feedback',for:['app','mobile','website'],n:'Thành công / lỗi',need:'Người dùng biết chắc việc đã xong hay hỏng.',pick:['Toast stack','Checkbox vẽ dấu','Success check','Error shake','Badge pop'],motion:['toast','shake'],pat:['fb-toast','fb-banner'],rules:['Lỗi: nói nguyên nhân + cách sửa, đặt cạnh chỗ lỗi','Toast tự ẩn 4–6s, có hoàn tác khi xoá','Không chỉ dùng màu để báo trạng thái'],avoid:'Rung màn hình mạnh, âm thanh tự phát'},
 {id:'danger',for:['app','mobile'],n:'Hành động nguy hiểm',need:'Tránh xoá/gửi nhầm mà không phiền.',pick:['Swipe to delete','Long-press menu','Toast stack'],motion:['modal'],pat:['fb-modal','fin-transfer'],rules:['Ưu tiên hoàn tác hơn hộp thoại xác nhận','Xác nhận khi không thể hoàn tác','Nút nguy hiểm không đặt ở vị trí nút mặc định'],avoid:'Hỏi xác nhận cho mọi thứ'},
 {id:'nav-mobile',for:['mobile'],n:'Điều hướng & cử chỉ mobile',need:'Thao tác bằng một tay, cảm giác tự nhiên.',pick:['Tab bar nảy','Bottom sheet kéo','Pull to refresh','FAB mở menu','Large title thu gọn','Segmented'],motion:['push','sheet','axisx'],pat:['fin-home','shop-home-mobile','so-feed'],rules:['3–5 tab, có nhãn chữ','Hành động chính trong vùng ngón cái','Cử chỉ luôn có nút thay thế'],avoid:'Cử chỉ ẩn không có gợi ý'},
 {id:'page-trans',for:['website','app','mobile','video'],n:'Chuyển trang / cảnh',need:'Giữ định hướng: người dùng biết mình đi đâu.',pick:['Diagonal wipe','Pixel dissolve','Ripple từ điểm chạm','Bayer wipe'],motion:['container','axisx','fadethrough','push'],pat:[],rules:['Đi sâu: trượt ngang; đổi mục ngang hàng: fade through','≤ 400ms trong app','Hiệu ứng phủ chấm chỉ cho landing/video'],avoid:'Chuyển cảnh trang trí trong app dùng hằng ngày'},
 {id:'ai-wait',for:['app','mobile','landing'],n:'AI đang xử lý',need:'Chờ lâu mà vẫn thấy tiến triển.',pick:['Thinking','Typing','Bouncing dots','Word blur-in','Orbit'],motion:['skeleton'],pat:['ai-chat','ai-agent-steps'],rules:['Stream chữ dần thay vì chờ toàn bộ','Hiện bước đang làm cho tác vụ dài','Luôn có nút dừng'],avoid:'Spinner im lặng hơn 3s'},
 {id:'dashboard',for:['app'],n:'Dashboard dữ liệu',need:'Đọc nhanh, so sánh được, không gây mỏi.',pick:['Live sparkline','Dot bar chart','Activity heatmap','Instrument dial','Radar'],motion:['count','skeleton'],pat:['app-dashboard','mes-oee','dev-dashboard'],rules:['Chuyển động chỉ khi dữ liệu đổi','Màu trạng thái kèm chữ/biểu tượng','Mật độ vừa: hàng 40–44px'],avoid:'Nền động sau biểu đồ'},
 {id:'empty',for:['app','mobile','website'],n:'Empty state & 404',need:'Biến màn trống thành bước tiếp theo.',pick:['Glitch','Ripple rings','Soft gradient blobs'],motion:['reveal'],pat:['app-empty'],rules:['Nói vì sao trống + một hành động','Minh hoạ nhẹ, không lặp nhanh',''],avoid:'Chỉ ghi "Không có dữ liệu"'},
 {id:'v-open',for:['video'],n:'Mở video (hook 0–3s)',need:'Giữ người xem trong 3 giây đầu.',pick:['Word blur-in','Scramble','Metaball','Halftone','Diagonal wipe'],motion:['stagger'],pat:[],rules:['Một câu ≤ 6 từ','Chữ chiếm ≥ 8% chiều cao khung','Chuyển động bắt đầu ngay khung đầu'],avoid:'Logo đứng yên 3 giây đầu'},
 {id:'v-explain',for:['video'],n:'Giải thích sản phẩm / tính năng',need:'Cho thấy giao diện thật làm việc.',pick:['Spotlight','Typing cursor','Number ticker','Progress ring'],motion:['container','morph','count'],pat:[],rules:['Mỗi cảnh một ý, 2–4s','Zoom vào vùng đang nói','Con trỏ giả di chuyển có easing'],avoid:'Quay màn hình nguyên, chữ quá nhỏ'},
 {id:'v-end',for:['video'],n:'Kết video & CTA',need:'Người xem biết làm gì tiếp.',pick:['Logo','LED','Border beam','Halftone'],motion:['reveal'],pat:[],rules:['Giữ khung cuối ≥ 2s','Logo + 1 dòng CTA + URL','Âm thanh kết thúc khớp chuyển động'],avoid:'Cắt đột ngột'}];
const findFx=s=>E.filter(e=>e.n.toLowerCase().includes(s.toLowerCase())).slice(0,1);
let gDel='landing';
function guideDraw(){const L=GUIDE.filter(g=>g.for.includes(gDel));
  document.getElementById('gdList').innerHTML=L.map(g=>{let fx=[...new Set(g.pick.flatMap(findFx))];if(gDel==='mobile'){const ok=fx.filter(e=>metaOf(e).platforms.includes('mobile'));if(ok.length)fx=ok}const mo=g.motion.map(id=>MO.find(m=>m.id===id)).filter(Boolean),pt=g.pat.map(id=>UXBY[id]).filter(Boolean);
    return '<article class="gd"><header><h3>'+esc(g.n)+'</h3><p>'+esc(g.need)+'</p></header><div class="gd-c"><div><h4>Hiệu ứng nên dùng</h4>'+(fx.length?fx.map(e=>{const m=metaOf(e);return '<a href="#components" data-gofx="'+E.indexOf(e)+'"><b>'+esc(e.n)+'</b><small>'+m.engine+' · tốn máy '+m.cost+(m.platforms.includes('mobile')?' · mobile ok':'')+'</small></a>'}).join(''):'<small>—</small>')+'</div>'+
      '<div><h4>Chuyển động chuẩn</h4>'+(mo.map(m=>'<p><b>'+esc(m.n)+'</b><small>'+esc(m.spec)+'</small></p>').join('')||'<small>—</small>')+(pt.length?'<h4>Mẫu bố cục</h4>'+pt.map(p=>'<p><b>'+esc(p.name)+'</b><small>'+esc(p.id)+'</small></p>').join(''):'')+'</div>'+
      '<div><h4>Quy tắc</h4><ul>'+g.rules.filter(Boolean).map(r=>'<li>'+esc(r)+'</li>').join('')+'</ul><p class="av"><b>Tránh:</b> '+esc(g.avoid)+'</p></div></div></article>'}).join('')}
function guideBuild(){document.getElementById('gdBody').innerHTML='<div class="stf scroll" id="gdDel">'+DELIV.map(([k,l])=>'<button data-gdel="'+k+'" aria-pressed="'+(k===gDel)+'">'+l+' <span>'+GUIDE.filter(g=>g.for.includes(k)).length+'</span></button>').join('')+'</div><div id="gdList" class="gdl"></div>';
  document.getElementById('guide').addEventListener('click',ev=>{const b=ev.target.closest('[data-gdel]');if(b){gDel=b.dataset.gdel;document.querySelectorAll('[data-gdel]').forEach(x=>x.setAttribute('aria-pressed',x===b));guideDraw()}
    const f=ev.target.closest('[data-gofx]');if(f){ev.preventDefault();goFx(+f.dataset.gofx)}});guideDraw()}
function goFx(i){navReveal('components');setTimeout(()=>{const el=document.getElementById('e-'+i);if(el){el.hidden=false;el.closest('.sec').hidden=false;el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1600)}},60)}

/* Global search across every part of the library */
function searchIndex(){const I=[];
  E.forEach((e,i)=>{const m=metaOf(e);I.push({k:'Component',n:e.n,d:(e.d||'')+' '+m.purposes.map(p=>PURPOSES[p]).join(' ')+' '+m.platforms.join(' ')+' '+e.s,go:()=>goFx(i)})});
  // Index titles without constructing the hundreds of offscreen app and block demos.
  for(const [view,k,items] of [['blocks','Block',BLOCKS2],['app-ui','App UI',APPX]]){
    const names=new Set([...document.querySelectorAll('#'+view+' .blk')].map(b=>b.dataset.name));
    items.forEach(item=>names.add(item.n));
    BIZ.filter(x=>BZG[x.g].host==='#'+view).forEach(x=>names.add(x.n));
    names.forEach(n=>I.push({k,n,d:'',go:()=>{
      navReveal(view);
      const card=navCards(view).find(b=>b.dataset.name===n);
      setTimeout(()=>card?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}),60);
    }}));
  }
  const toUx=q=>()=>navReveal('ux',q);
  UXP.forEach(p=>I.push({k:'Pattern',n:p.name,d:p.use+' '+p.cat+' '+(p.ind||'')+' '+p.tags.join(' '),go:toUx(p.name)}));
  UXFLOWS.forEach(f=>I.push({k:'Flow',n:f.name,d:f.goal,go:toUx(f.name)}));
  UXPAGES.forEach(p=>I.push({k:'Template',n:p.name,d:uxSearchText(p),go:toUx(p.name)}));
  MO.forEach(m=>I.push({k:'Motion',n:m.n,d:m.use+' '+m.spec,go:()=>{navReveal('motion')}}));
  GUIDE.forEach(g=>I.push({k:'Chọn nhanh',n:g.n,d:g.need+' '+g.for.join(' '),go:()=>{gDel=g.for[0];navReveal('guide');document.querySelectorAll('[data-gdel]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.gdel===gDel));guideDraw();setTimeout(()=>{const el=[...document.querySelectorAll('.gd h3')].find(h=>h.textContent===g.n);el&&el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})},80)}}));
  if(typeof VID_STORY!=='undefined')VID_STORY.forEach(s=>I.push({k:'Video',n:s.n,d:s.use,go:()=>{navReveal('video')}}));
  return I}
let SIDX=null;const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
function searchHits(index,query){
  const words=query.split(/\s+/);
  const score=x=>words.filter(w=>x.title.includes(w)).length;
  return index.filter(x=>words.every(w=>x.h.includes(w))).sort((a,b)=>score(b)-score(a)).slice(0,24);
}
function searchable(x){return {...x,title:norm(x.n),h:norm(x.k+' '+x.n+' '+x.d)}}
function searchInit(){const q=document.getElementById('gq'),out=document.getElementById('gqr');let hits=[];
  const draw=()=>{SIDX=SIDX||searchIndex().map(searchable);const t=norm(q.value.trim());if(!t){out.hidden=true;return}
    hits=searchHits(SIDX,t);
    out.hidden=false;out.innerHTML=hits.length?hits.map((x,i)=>'<button data-hit="'+i+'"><span>'+esc(x.k)+'</span>'+esc(x.n)+'</button>').join(''):'<p>Không có kết quả.</p>'};
  q.addEventListener('input',draw);q.addEventListener('focus',draw);
  q.addEventListener('keydown',e=>{if(e.key==='Enter'&&!out.hidden&&hits[0]){hits[0].go();out.hidden=true}if(e.key==='Escape'){out.hidden=true;q.blur()}});
  out.addEventListener('click',e=>{const b=e.target.closest('[data-hit]');if(b){hits[+b.dataset.hit].go();out.hidden=true}});
  document.addEventListener('click',e=>{if(!e.target.closest('.gs'))out.hidden=true});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();q.focus()}})}

/* Code drawer: "Xem code" opens the exact code the Copy button would produce */
const _copy=copy;copy=function(text,label){if(window.__peek){window.__peek=false;const d=document.getElementById('cd');d.querySelector('h3').textContent=label;d.querySelector('pre').textContent=text;d.querySelector('[data-cdcopy]').onclick=()=>_copy(text,label);d.querySelector('[data-cdclose]').onclick=()=>d.close();d.showModal();return}_copy(text,label)};
document.addEventListener('click',ev=>{const p=ev.target.closest('[data-peek]');if(!p)return;const b=p.parentNode.querySelector('[data-copy],[data-copyblk]');if(b){window.__peek=true;b.click()}});

/* Compact catalog for agents: one row per item across the whole library (read this first, then open details in patterns.json) */
function buildCatalog(){const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');const R=[];
  E.forEach(e=>{const m=metaOf(e),f=fitOf(e);R.push({id:'fx:'+(e.id||slug(e.n)),kind:'effect',name:e.n,group:(GCATS.find(c=>c.id===e.g)||{}).t,style:e.s,purposes:m.purposes,platforms:m.platforms,engine:m.engine,cost:m.cost,touch:m.touch,use:f[0]||e.d||'',avoid:f[1]||''})});
  BLOCKS2.forEach(b=>R.push({id:'block:'+(b.id||slug(b.n)),kind:'block',name:b.n,group:b.k,industries:b.ind,use:b.use,avoid:b.avoid,desc:b.d}));
  document.querySelectorAll('#blocks .blk[data-old]').forEach(b=>{const m=(typeof OLDMETA!=='undefined'&&OLDMETA[b.dataset.name])||[];R.push({id:'block:'+slug(b.dataset.name),kind:'block',name:b.dataset.name,group:b.dataset.kind||'',style:'dot',industries:['mes','saas','devtools'],use:m[1]||'',avoid:m[2]||'',desc:(b.querySelector('.bh p:not(.ntag)')||{}).firstChild.textContent||''})});
  APPX.forEach(x=>R.push({id:'appui:'+(x.id||slug(x.n)),kind:'app-ui',name:x.n,group:x.ai?'ai':(x.g||'primitive'),desc:x.d}));
  document.querySelectorAll('#app-ui .blk:not([data-pxi])').forEach(b=>R.push({id:'appui:'+slug(b.dataset.name),kind:'app-ui',name:b.dataset.name,group:'dashboard',desc:(b.querySelector('.bh p:not(.ntag)')||{}).textContent||''}));
  UXP.forEach(p=>R.push({id:'pattern:'+p.id,kind:'pattern',name:p.name,group:p.cat,type:p.type,industry:p.ind||'general',use:p.use,avoid:p.avoid||'',fx:p.fx||''}));
  UXFLOWS.forEach(f=>R.push({id:'flow:'+f.id,kind:'flow',name:f.name,industry:f.ind||'general',use:f.goal,steps:f.steps.map(s=>s[1])}));
  UXPAGES.forEach(p=>R.push({id:'template:'+p.id,kind:'template',name:p.name,industry:p.ind||'general',use:p.why,sections:p.s.map(s=>s[0])}));
  MO.forEach(m=>R.push({id:'motion:'+m.id,kind:'motion',name:m.n,group:m.g,spec:m.spec,use:m.use,avoid:m.avoid||''}));
  GUIDE.forEach(g=>R.push({id:'guide:'+g.id,kind:'guide',name:g.n,for:g.for,use:g.need,avoid:g.avoid}));
  VID_STORY.forEach(s=>R.push({id:'video:'+s.id,kind:'storyboard',name:s.n,ratio:s.ar,use:s.use}));if(typeof FD!=='undefined')FD.forEach(f=>R.push({id:'foundation:'+f.id,kind:'foundation',name:f.title,use:f.rule,do:f.dos,avoid:(f.donts||[]).join('; ')}));if(typeof PLANNED!=='undefined')PLANNED.forEach(p=>R.push({id:'planned:'+p[1],kind:'planned',name:p[0],status:'chưa có nội dung'}));
  return {name:'Dot Motion Lab · catalog',version:2,howTo:'1) Lọc theo kind + purposes/platforms/industry. 2) Lấy id rồi mở chi tiết (html/css/js, quy tắc) trong patterns.json theo tên. 3) Ưu tiên mục có platforms chứa nền tảng đích và cost thấp cho mobile.',counts:R.reduce((a,r)=>(a[r.kind]=(a[r.kind]||0)+1,a),{}),items:R}}
