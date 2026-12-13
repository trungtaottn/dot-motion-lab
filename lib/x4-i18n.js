/* Application UI · Đa ngôn ngữ & RTL. Tự viết trên Intl có sẵn trong trình duyệt, không thư viện dịch.
   Nguyên tắc: không ghép chuỗi theo thứ tự tiếng Việt; số, ngày, tiền, số nhiều, sắp xếp đều để Intl lo;
   bố cục dùng thuộc tính logic (inline-start/end) nên đổi dir là lật đúng; tên người lạ bọc bdi. */
const X4I=`.i4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.i4-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}.i4-hd h4{margin:0;font-size:17px}
.i4-seg{display:inline-flex;border:1.5px solid #e2d8d2;border-radius:10px;overflow:hidden;flex-wrap:wrap}.i4-seg button{border:0;background:#fff;padding:6px 11px;font:600 13px/1 inherit;cursor:pointer;color:#1a1210}.i4-seg button+button{border-inline-start:1.5px solid #e2d8d2}.i4-seg [aria-pressed=true]{background:#1a1210;color:#fff}
.i4-tb{width:100%;border-collapse:collapse;font-size:13.5px}.i4-tb th,.i4-tb td{padding:7px 8px;border-bottom:1px solid #f1e9e4;text-align:start;vertical-align:top}.i4-tb th{font-size:12px;color:#6b5c56;font-weight:600;width:34%}`;

(window.APPX3=window.APPX3||[]).push(

/* 1 ── Định dạng theo ngôn ngữ */
{g:'i18n',full:1,n:'Đổi ngôn ngữ · ngày, tiền, số nhiều theo Intl',d:'Chọn một ngôn ngữ, cả khối đổi lang và dir (tiếng Ả Rập lật sang phải sang trái). Ngày, giờ tương đối, số, tiền tệ, phần trăm, số gọn, danh sách và số nhiều đều do Intl của trình duyệt định dạng, không tự ghép chuỗi. Tiền đồng không có phần lẻ, yên Nhật cũng vậy, đô la có 2 số lẻ. Tên ngôn ngữ trong menu hiện bằng chính ngôn ngữ đó. Chuỗi nào chưa dịch thì hiện tiếng Anh và được đánh dấu để dễ thấy.',
 b:X4I,css:`.i4-lc{container-type:inline-size}.i4-lc .card{border:1.5px solid #eee3dd;border-radius:14px;padding:14px;display:grid;gap:4px;margin-bottom:12px}.i4-lc .card b{font-size:16px}.i4-lc .card p{margin:0;color:#6b5c56;font-size:13.5px}
.i4-lc mark{background:#fff3d6;color:#5c3d00;border-radius:4px;padding:0 3px}.i4-lc mark::after{content:" ⚑";font-size:11px}.i4-lc .ctl{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.i4-lc .ctl input{width:110px}
.i4-lc td{font-variant-numeric:tabular-nums}.i4-lc .tag{font:600 11px/1 ui-monospace,monospace;color:#9a8a84;display:block;margin-top:2px}`,
 html:`<div class="px-s i4-lc" data-js="x4_locale"><div class="i4-hd"><h4>Định dạng theo ngôn ngữ</h4><div class="ctl"><label class="px-m" for="x4lc-l" style="font-size:13px">Ngôn ngữ</label><select class="px-in" id="x4lc-l" style="width:auto"></select><label class="px-m" for="x4lc-n" style="font-size:13px">Số tệp</label><input class="px-in" id="x4lc-n" type="number" min="0" max="999999" value="3"></div></div>
<div class="i4-box"><div class="card"><b class="g"></b><p class="u"></p></div><table class="i4-tb"><tbody></tbody></table></div><p class="i4-sr" role="status"></p></div>`,
 js(r){
  const L=[['vi','vi-VN','VND'],['en','en-US','USD'],['ja','ja-JP','JPY'],['de','de-DE','EUR'],['ar','ar-EG','EGP']];
  const S={en:{hi:'Hello, {name}',up:'Updated {when} · {files}',row:['Date','Relative time','Number','Currency','Percent','Compact','List','Plural rule']},vi:{hi:'Xin chào, {name}',up:'Cập nhật {when} · {files}',row:['Ngày','Thời gian tương đối','Số','Tiền tệ','Phần trăm','Số gọn','Danh sách','Quy tắc số nhiều']},
   ja:{hi:'こんにちは、{name}さん',up:'{when}に更新 · {files}',row:['日付','相対時間','数値','通貨','パーセント','短縮表記','リスト']},de:{hi:'Hallo, {name}',up:'Aktualisiert {when} · {files}',row:['Datum','Relative Zeit','Zahl','Währung','Prozent','Kurzform','Liste','Pluralregel']},ar:{hi:'مرحبًا يا {name}',up:'تم التحديث {when} · {files}',row:['التاريخ','الوقت النسبي','رقم','العملة','نسبة مئوية','مختصر','قائمة','قاعدة الجمع']}};
  const FILE={vi:{other:'{n} tệp'},en:{one:'{n} file',other:'{n} files'},ja:{other:'{n} 件のファイル'},de:{one:'{n} Datei',other:'{n} Dateien'},ar:{zero:'لا ملفات',one:'ملف واحد',two:'ملفان',few:'{n} ملفات',many:'{n} ملفًا',other:'{n} ملف'}};
  const NAMES={vi:['Lan','Minh','Hà'],en:['Lan','Minh','Ha'],ja:['ラン','ミン','ハー'],de:['Lan','Minh','Ha'],ar:['لان','مين','ها']};
  const sel=r.querySelector('#x4lc-l'),nIn=r.querySelector('#x4lc-n'),box=r.querySelector('.i4-box'),live=r.querySelector('[role=status]');
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  sel.innerHTML=L.map(([k,tag])=>{let n=k;try{n=new Intl.DisplayNames([k],{type:'language'}).of(k)}catch(_){}return '<option value="'+k+'" lang="'+k+'">'+esc(n.charAt(0).toLocaleUpperCase(k)+n.slice(1))+'</option>'}).join('');
  const now=new Date(),ago=new Date(now-3*864e5);
  const t=(k,key,i)=>{const own=S[k]&&(i==null?S[k][key]:S[k][key]&&S[k][key][i]);if(own!=null)return [own,false];const en=i==null?S.en[key]:S.en[key][i];return [en,true]};
  const draw=()=>{const k=sel.value,[,tag,cur]=L.find(x=>x[0]===k),n=Math.max(0,Math.min(999999,parseInt(nIn.value,10)||0));let dir='ltr';try{const lc=new Intl.Locale(tag);dir=(lc.getTextInfo?lc.getTextInfo():lc.textInfo||{}).direction||(k==='ar'?'rtl':'ltr')}catch(_){dir=k==='ar'?'rtl':'ltr'}
   box.lang=tag;box.dir=dir;const pr=new Intl.PluralRules(tag).select(n),nf=new Intl.NumberFormat(tag),files=(FILE[k][pr]||FILE[k].other).replace('{n}',nf.format(n));
   let rel='';try{rel=new Intl.RelativeTimeFormat(tag,{numeric:'auto'}).format(-3,'day')}catch(_){rel=ago.toLocaleDateString(tag)}
   let list='';try{list=new Intl.ListFormat(tag,{type:'conjunction'}).format(NAMES[k])}catch(_){list=NAMES[k].join(', ')}
   const show=(arr)=>{const [s,miss]=arr;return miss?'<mark title="Chưa dịch, đang dùng tiếng Anh">'+esc(s)+'</mark>':esc(s)};
   const [hi,hm]=t(k,'hi'),[up,um]=t(k,'up');
   r.querySelector('.g').innerHTML=show([hi.replace('{name}',NAMES[k][0]),hm]);r.querySelector('.u').innerHTML=show([up.replace('{when}',rel).replace('{files}',files),um]);
   const V=[new Intl.DateTimeFormat(tag,{dateStyle:'full',timeStyle:'short'}).format(now),rel,nf.format(1234567.891),new Intl.NumberFormat(tag,{style:'currency',currency:cur}).format(1250000),new Intl.NumberFormat(tag,{style:'percent',maximumFractionDigits:1}).format(.8547),new Intl.NumberFormat(tag,{notation:'compact'}).format(1250000),list,nf.format(n)+' → '+pr];
   r.querySelector('tbody').innerHTML=V.map((v,i)=>'<tr><th scope="row">'+show(t(k,'row',i))+'</th><td>'+esc(v)+'<span class="tag" dir="ltr">'+['DateTimeFormat','RelativeTimeFormat','NumberFormat','NumberFormat currency '+cur,'NumberFormat percent','NumberFormat compact','ListFormat','PluralRules'][i]+'</span></td></tr>').join('')};
  sel.addEventListener('change',()=>{draw();live.textContent='Đã đổi sang '+sel.selectedOptions[0].textContent+(box.dir==='rtl'?', bố cục phải sang trái':'')});nIn.addEventListener('input',draw);draw()}
},

/* 2 ── Lật bố cục RTL */
{g:'i18n',full:1,n:'Bố cục hai chiều · thuộc tính logic, icon nào lật icon nào không',d:'Cùng một thẻ đơn hàng xem ở trái sang phải và phải sang trái. Mọi khoảng cách, viền, góc bo dùng thuộc tính logic (inline-start, inline-end) nên đổi dir là lật đúng mà không cần CSS riêng. Mũi tên quay lại, tiếp theo và thanh tiến độ phải lật; nút phát, dấu tích, đồng hồ, logo thì không. Số điện thoại và mã đơn luôn để trái sang phải. Bấm "Chỉ ra chỗ lật" để thấy phần nào đổi.',
 b:X4I,css:`.i4-rt .pane{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}.i4-rt figure{margin:0}.i4-rt figcaption{font:600 12px/1 ui-monospace,monospace;color:#7a6a64;margin-bottom:6px}
.i4-rt .od{border:1.5px solid #eee3dd;border-radius:14px;border-start-start-radius:4px;padding-block:12px;padding-inline:14px 12px;display:grid;gap:8px;border-inline-start:4px solid #ff5a4f;font-size:13.5px}
.i4-rt .top{display:flex;align-items:center;gap:8px}.i4-rt .top b{flex:1;font-size:14.5px}.i4-rt .ib{border:0;background:#f4eeea;border-radius:8px;width:32px;height:32px;display:grid;place-items:center;cursor:pointer}.i4-rt svg{width:18px;height:18px;fill:none;stroke:#1a1210;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.i4-rt [dir=rtl] .flip{transform:scaleX(-1)}.i4-rt .meta{display:flex;gap:12px;flex-wrap:wrap;color:#6b5c56}.i4-rt .pg{height:6px;border-radius:6px;background:#f4eeea;position:relative;overflow:hidden}.i4-rt .pg i{position:absolute;inset-block:0;inset-inline-start:0;width:65%;background:#2e6b3f;border-radius:6px}
.i4-rt .badge{position:relative}.i4-rt .badge::after{content:"";position:absolute;inset-block-start:-3px;inset-inline-end:-3px;width:9px;height:9px;border-radius:50%;background:#ff5a4f}.i4-rt .ltr{unicode-bidi:isolate;direction:ltr;font-variant-numeric:tabular-nums}
.i4-rt.show .flip,.i4-rt.show .pg i,.i4-rt.show .badge::after{outline:2px dashed #3d6b8a;outline-offset:2px}`,
 html:`<div class="px-s i4-rt" data-js="x4_rtl"><div class="i4-hd"><h4>Một thẻ, hai chiều</h4><label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" class="x4rt-sh" style="accent-color:#1a1210;width:17px;height:17px;margin:0">Chỉ ra chỗ lật</label></div><div class="pane"></div></div>`,
 js(r){
  const P=[['ltr','vi','Trái sang phải (tiếng Việt)',{t:'Đơn #DH-2612',st:'Đang giao',ph:'Gọi tài xế',back:'Quay lại',next:'Tiếp',eta:'Dự kiến 15:30'}],['rtl','ar','Phải sang trái (tiếng Ả Rập)',{t:'طلب #DH-2612',st:'قيد التوصيل',ph:'اتصل بالسائق',back:'رجوع',next:'التالي',eta:'المتوقع 15:30'}]];
  const I={back:'<svg class="flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',next:'<svg class="flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#1a1210"/></svg>',ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',clk:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',bell:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4"/></svg>'};
  r.querySelector('.pane').innerHTML=P.map(([d,l,cap,s])=>'<figure><figcaption>dir="'+d+'" · '+cap+'</figcaption><div class="od" dir="'+d+'" lang="'+l+'"><div class="top"><button type="button" class="ib" aria-label="'+s.back+'">'+I.back+'</button><b>'+s.t+'</b><span class="ib badge" role="img" aria-label="Có thông báo mới">'+I.bell+'</span></div>'+
   '<div class="meta"><span>'+I.ok+' '+s.st+'</span><span>'+I.clk+' '+s.eta+'</span></div><div class="pg" role="progressbar" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100" aria-label="'+s.st+'"><i></i></div>'+
   '<div class="top"><button type="button" class="px-g" style="display:inline-flex;gap:6px;align-items:center">'+I.play+' '+s.ph+' <span class="ltr">0912 345 678</span></button><button type="button" class="ib" aria-label="'+s.next+'">'+I.next+'</button></div></div></figure>').join('');
  r.querySelector('.x4rt-sh').addEventListener('change',e=>r.classList.toggle('show',e.target.checked))}
},

/* 3 ── Cô lập chữ hai chiều */
{g:'i18n',n:'Tên người lạ trong câu · bdi chống đảo dấu câu',d:'Khi chèn tên người dùng viết bằng chữ Ả Rập hoặc Do Thái vào câu tiếng Việt, dấu câu và con số bên cạnh có thể bị kéo sang sai chỗ. Bên trái là cách ghép thường, bên phải bọc tên trong bdi. Gõ thử tên khác để xem. Đây là lỗi hay gặp ở danh sách bình luận, thông báo và bảng xếp hạng.',
 b:X4I,css:`.i4-bd .cmp{display:grid;grid-template-columns:1fr 1fr;gap:10px}.i4-bd .cmp>div{border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.6}.i4-bd .bad{background:#fdecea}.i4-bd .good{background:#e8f3ec}.i4-bd .cmp h5{margin:0 0 4px;font-size:12px}
.i4-bd ul{margin:0;padding-inline-start:18px}.i4-bd .row{display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap}@container (max-width:460px){.i4-bd .cmp{grid-template-columns:1fr}}`,
 html:`<div class="px-s i4-bd" data-js="x4_bidi" style="container-type:inline-size"><div class="row"><label for="x4bd-n" style="font-weight:700;font-size:13px">Tên người dùng</label><input class="px-in" id="x4bd-n" value="علي" style="width:160px" dir="auto"><button type="button" class="px-g" data-v="علي">علي</button><button type="button" class="px-g" data-v="דנה">דנה</button><button type="button" class="px-g" data-v="Lan">Lan</button></div>
<div class="cmp"><div class="bad"><h5>Ghép thường</h5><ul class="a"></ul></div><div class="good"><h5>Bọc bdi</h5><ul class="b"></ul></div></div></div>`,
 js(r){
  const n=r.querySelector('#x4bd-n'),a=r.querySelector('.a'),b=r.querySelector('.b');const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const T=[x=>x+': 3 bình luận',x=>'Hạng 1. '+x+' (1.250 điểm)',x=>'Bạn và '+x+' đã kết nối!'];
  const draw=()=>{const v=esc(n.value.slice(0,40)||'—');a.innerHTML=T.map(f=>'<li>'+f(v)+'</li>').join('');b.innerHTML=T.map(f=>'<li>'+f('<bdi>'+v+'</bdi>')+'</li>').join('')};
  n.addEventListener('input',draw);r.querySelectorAll('[data-v]').forEach(x=>x.addEventListener('click',()=>{n.value=x.dataset.v;draw()}));draw()}
},

/* 4 ── Câu có số nhiều và chọn */
{g:'i18n',full:1,n:'Chuỗi dịch có số nhiều · tự viết bộ đọc kiểu ICU',d:'Người dịch viết một chuỗi cho mọi trường hợp: {n, plural, one {...} other {...}} và {gioi, select, ...}. Bộ đọc nhỏ tự viết, hỗ trợ =0, one, two, few, many, other theo PluralRules của từng ngôn ngữ, và # là số đã định dạng. Sửa chuỗi bên trái, xem kết quả với n = 0, 1, 2, 5, 11, 21 ngay bên phải. Dấu nháy đơn để viết ký tự đặc biệt: \'{\' ra dấu ngoặc, \'#\' ra dấu thăng, hai dấu nháy liền nhau ra một dấu nháy. Chuỗi sai cú pháp thì báo vị trí lỗi thay vì vỡ trang. Kết quả được thoát HTML.',
 b:X4I,css:`.i4-mf{container-type:inline-size}.i4-mf .g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.i4-mf textarea{width:100%;min-height:120px;font:13px/1.5 ui-monospace,monospace;resize:vertical}.i4-mf .er{color:#b3261e;font-size:13px;margin:4px 0 0;min-height:1.2em}
.i4-mf ol{margin:0;padding:0;list-style:none;display:grid;gap:4px}.i4-mf li{display:grid;grid-template-columns:44px 1fr;gap:8px;padding:6px 8px;border-radius:8px;background:#faf6f3;font-size:14px}.i4-mf li b{font:700 12px/1.7 ui-monospace,monospace;color:#7a6a64}
.i4-mf .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px}@container (max-width:520px){.i4-mf .g{grid-template-columns:1fr}}`,
 html:`<div class="px-s i4-mf" data-js="x4_msgfmt"><div class="row"><div class="i4-seg" role="group" aria-label="Mẫu chuỗi"><button type="button" data-k="vi" aria-pressed="true">Tiếng Việt</button><button type="button" data-k="en" aria-pressed="false">English</button><button type="button" data-k="ru" aria-pressed="false">Русский</button><button type="button" data-k="ar" aria-pressed="false">العربية</button></div>
<label style="font-size:13px;display:flex;gap:6px;align-items:center">Giới tính<select class="px-in x4mf-g" style="width:auto"><option value="female">nữ</option><option value="male">nam</option><option value="other">khác</option></select></label></div>
<div class="g"><div><label for="x4mf-t" style="font-weight:700;font-size:13px">Chuỗi dịch</label><textarea class="px-in" id="x4mf-t" spellcheck="false" aria-describedby="x4mf-e"></textarea><p class="er" id="x4mf-e" role="alert"></p></div><div><span style="font-weight:700;font-size:13px">Kết quả</span><ol aria-live="polite"></ol></div></div></div>`,
 js(r){
  const SAMP={vi:['vi-VN','{gioi, select, female {Chị Lan} male {Anh Minh} other {Bạn Hà}} {n, plural, =0 {chưa có tin nhắn nào} other {có # tin nhắn mới}}.'],en:['en-US','{gioi, select, female {She has} male {He has} other {They have}} {n, plural, =0 {no new messages} one {one new message} other {# new messages}}.'],
   ru:['ru-RU','У вас {n, plural, one {# новое сообщение} few {# новых сообщения} many {# новых сообщений} other {# нового сообщения}}.'],ar:['ar-EG','{n, plural, zero {لا رسائل} one {رسالة واحدة} two {رسالتان} few {# رسائل} many {# رسالة} other {# رسالة}}']};
  const ta=r.querySelector('#x4mf-t'),er=r.querySelector('.er'),ol=r.querySelector('ol'),gs=r.querySelector('.x4mf-g');let k='vi';
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const parse=src=>{let i=0;const fail=m=>{const e=new Error(m+' (ký tự '+(i+1)+')');throw e};
   const ws=()=>{while(/\s/.test(src[i]||''))i++},id=()=>{ws();const s=i;while(/[\w=]/.test(src[i]||''))i++;if(s===i)fail('Thiếu tên');return src.slice(s,i)};
   const msg=(inner)=>{const out=[];let txt='';while(i<src.length){const c=src[i];if(c==='{'){if(txt)out.push(txt),txt='';i++;out.push(arg())}else if(c==='}'){if(!inner)fail('Thừa dấu }');break}else if(c==="'"&&src[i+1]==="'"){txt+="'";i+=2}else if(c==="'"&&/[{}#]/.test(src[i+1]||'')){i++;while(i<src.length&&src[i]!=="'")txt+=src[i]==='#'?'\u0000':src[i],i++;i++}else{txt+=c;i++}}if(txt)out.push(txt);return out};
   const arg=()=>{const name=id();ws();if(src[i]==='}'){i++;return {v:name}}if(src[i]!==',')fail('Thiếu dấu phẩy sau '+name);i++;const type=id();if(type!=='plural'&&type!=='select')fail('Chỉ hỗ trợ plural hoặc select, gặp "'+type+'"');ws();if(src[i]!==',')fail('Thiếu dấu phẩy sau '+type);i++;
    const opt={};for(;;){ws();if(src[i]==='}'){i++;break}if(i>=src.length)fail('Thiếu dấu } đóng '+name);const key=id();ws();if(src[i]!=='{')fail('Thiếu { sau '+key);i++;opt[key]=msg(true);if(src[i]!=='}')fail('Thiếu } đóng nhánh '+key);i++}
    if(!opt.other)fail('Nhánh other là bắt buộc trong '+name);return {v:name,type,opt}};
   const tree=msg(false);if(i<src.length)fail('Thừa ký tự');return tree};
  const fmt=(tree,vals,tag,num)=>tree.map(p=>{if(typeof p==='string')return p.replace(/#/g,num!=null?new Intl.NumberFormat(tag).format(num):'#').replace(/\u0000/g,'#');const v=vals[p.v];if(!p.type)return v==null?'{'+p.v+'}':String(v);
   if(p.type==='select')return fmt(p.opt[v]||p.opt.other,vals,tag,num);const ex=p.opt['='+v];return fmt(ex||p.opt[new Intl.PluralRules(tag).select(v)]||p.opt.other,vals,tag,v)}).join('');
  r.__fmt=(src,vals,tag)=>fmt(parse(src),vals,tag);
  const draw=()=>{const tag=SAMP[k][0];r.querySelector('.g').lang=tag;r.querySelector('.g ol').dir=k==='ar'?'rtl':'ltr';let tree;try{tree=parse(ta.value);er.textContent='';ta.removeAttribute('aria-invalid')}catch(e){er.textContent='Chuỗi chưa đúng: '+e.message;ta.setAttribute('aria-invalid','true');return}
   ol.innerHTML=[0,1,2,5,11,21].map(n=>'<li><b>n='+n+'</b><span>'+esc(fmt(tree,{n,gioi:gs.value},tag))+'</span></li>').join('')};
  const pick=nk=>{k=nk;ta.value=SAMP[k][1];r.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));draw()};
  r.querySelector('.i4-seg').addEventListener('click',e=>{const b=e.target.closest('[data-k]');b&&pick(b.dataset.k)});ta.addEventListener('input',draw);gs.addEventListener('change',draw);pick('vi')}
},

/* 5 ── Bản dịch giả để kiểm tra giao diện */
{g:'i18n',full:1,n:'Bản dịch giả · tìm chỗ vỡ chữ trước khi dịch thật',d:'Bật bản dịch giả: mọi chữ trên giao diện mẫu được thêm dấu lạ và kéo dài thêm khoảng 40% như tiếng Đức hay tiếng Phần Lan, có ngoặc hai đầu để thấy chữ nào bị cắt mất. Phần tử nào bị tràn chữ được viền đỏ và đếm ra. Bật "Từ dài" để thử ngắt dòng có gạch nối với lang="de". Cuối cùng là ô chữ cố định chiều rộng nên vỡ thật, để thấy cách sửa.',
 b:X4I,css:`.i4-ps .ui{border:1.5px solid #eee3dd;border-radius:14px;padding:12px;display:grid;gap:10px;margin-top:10px}.i4-ps nav{display:flex;gap:6px;flex-wrap:wrap}.i4-ps nav a{padding:6px 10px;border-radius:8px;background:#f4eeea;color:#1a1210;text-decoration:none;font-size:13.5px;white-space:nowrap}
.i4-ps .btns{display:flex;gap:8px}.i4-ps .fixw{width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.i4-ps .tag{display:inline-block;max-width:140px;padding:3px 8px;border-radius:99px;background:#e8f3ec;font-size:12.5px;white-space:nowrap;overflow:hidden}
.i4-ps .ovf{outline:2px solid #C81E16;outline-offset:1px}.i4-ps .lw{hyphens:auto;overflow-wrap:break-word;max-width:220px;font-size:14px;margin:0}.i4-ps .row{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
.i4-ps .row label{display:flex;gap:6px;align-items:center;font-size:13px}.i4-ps .row input{accent-color:#1a1210;width:17px;height:17px;margin:0}.i4-ps .cnt{font-weight:700;font-size:13px}`,
 html:`<div class="px-s i4-ps" data-js="x4_pseudo"><div class="row"><label><input type="checkbox" class="x4ps-on">Bản dịch giả (+40%)</label><label><input type="checkbox" class="x4ps-lw">Từ dài tiếng Đức</label><span class="cnt" role="status"></span></div>
<div class="ui"><nav aria-label="Menu mẫu"><a href="#" data-t>Tổng quan</a><a href="#" data-t>Đơn hàng</a><a href="#" data-t>Khách hàng</a><a href="#" data-t>Cài đặt</a></nav>
<p class="lw" data-t data-de="Die Qualitätssicherungsabteilung hat die Produktionsplanungssoftware überprüft.">Phòng đảm bảo chất lượng đã kiểm tra phần mềm lập kế hoạch sản xuất.</p>
<div class="row"><span class="tag" data-t>Đã thanh toán</span><span class="tag" data-t>Chờ xác nhận</span></div><div class="btns"><button type="button" class="px-b fixw" data-t>Lưu thay đổi</button><button type="button" class="px-g" data-t>Huỷ</button></div></div></div>`,
 js(r){
  const MAP={a:'à',e:'é',i:'î',o:'ô',u:'ü',y:'ý',c:'ç',n:'ñ',s:'š',z:'ž',g:'ĝ',h:'ĥ',A:'Å',E:'Ë',O:'Ö',U:'Û',C:'Ç',D:'Ð',T:'Ŧ',K:'Ķ',L:'Ļ'};
  const pseudo=s=>{const t=[...s].map(c=>MAP[c]||c).join(''),pad=Math.ceil(s.length*.4);return '['+t+' '+'·'.repeat(Math.max(1,pad-2))+']'};r.__pseudo=pseudo;
  const els=[...r.querySelectorAll('[data-t]')];els.forEach(e=>e.dataset.src=e.textContent);const on=r.querySelector('.x4ps-on'),lw=r.querySelector('.x4ps-lw'),cnt=r.querySelector('.cnt');
  const check=()=>{let n=0;els.forEach(e=>{const o=e.scrollWidth>e.clientWidth+1;e.classList.toggle('ovf',o);if(o)n++});cnt.textContent=n?n+' chỗ bị tràn chữ':'Không chỗ nào tràn chữ'};
  const draw=()=>{els.forEach(e=>{const de=lw.checked&&e.dataset.de;e.lang=de?'de':'';e.textContent=de?e.dataset.de:on.checked?pseudo(e.dataset.src):e.dataset.src});requestAnimationFrame(check)};
  on.addEventListener('change',draw);lw.addEventListener('change',draw);r.querySelector('nav').addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
  if('ResizeObserver' in window)new ResizeObserver(()=>requestAnimationFrame(check)).observe(r.querySelector('.ui'));draw()}
},

/* 6 ── Sắp xếp và tìm tiếng Việt */
{g:'i18n',n:'Sắp xếp và tìm tiếng Việt · Collator, bỏ dấu đúng cả chữ đ',d:'Sắp xếp kiểu thường so mã ký tự nên "Đà Nẵng" nhảy xuống cuối và chữ có dấu nằm sai chỗ. Intl.Collator("vi") xếp đúng a, ă, â, b, c, d, đ… Ô tìm không phân biệt dấu: gõ "da nang" ra "Đà Nẵng" (chữ đ không tự tách dấu khi chuẩn hoá nên phải đổi riêng). Kết quả tô đúng chỗ khớp trên chữ gốc có dấu.',
 b:X4I,css:`.i4-vs .g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.i4-vs ol{margin:0;padding-inline-start:22px;font-size:14px;line-height:1.7}.i4-vs h5{margin:0 0 4px;font-size:12.5px}.i4-vs .bad h5{color:#b3261e}.i4-vs .good h5{color:#2e6b3f}
.i4-vs mark{background:#fff3d6;border-radius:3px}.i4-vs .row{display:flex;gap:8px;align-items:center;margin-bottom:10px}`,
 html:`<div class="px-s i4-vs" data-js="x4_vnsort"><div class="row"><label for="x4vs-q" style="font-weight:700;font-size:13px">Tìm</label><input class="px-in" id="x4vs-q" type="search" placeholder="thử: da nang, uong, dong" autocomplete="off"><span class="px-m x4vs-c" role="status" style="font-size:13px;white-space:nowrap"></span></div>
<div class="g"><div class="bad"><h5>sort() thường</h5><ol class="a"></ol></div><div class="good"><h5>Intl.Collator("vi")</h5><ol class="b"></ol></div></div></div>`,
 js(r){
  const W=['Đà Nẵng','Ăn Khê','An Giang','Ấp Bắc','Bắc Ninh','Cà Mau','Đồng Nai','Dĩ An','Huế','Hà Nội','Ông Ích Khiêm','Uông Bí','Yên Bái','Ô Môn','Ơn Thành','Ứng Hoà'];
  const q=r.querySelector('#x4vs-q'),c=r.querySelector('.x4vs-c');const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  const fold=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();r.__fold=fold;
  const coll=new Intl.Collator('vi',{sensitivity:'base'});const A=W.slice().sort(),B=W.slice().sort(coll.compare);
  const hl=(s,k)=>{if(!k)return esc(s);const chars=[...s],f=chars.map(ch=>fold(ch));const joined=f.join(''),at=joined.indexOf(k);if(at<0)return esc(s);let pos=0,a=-1,b=-1;f.forEach((x,i)=>{if(a<0&&pos+x.length>at)a=i;if(b<0&&pos+x.length>=at+k.length)b=i;pos+=x.length});
   return esc(chars.slice(0,a).join(''))+'<mark>'+esc(chars.slice(a,b+1).join(''))+'</mark>'+esc(chars.slice(b+1).join(''))};
  const draw=()=>{const k=fold(q.value.trim());const m=s=>!k||fold(s).includes(k);r.querySelector('.a').innerHTML=A.filter(m).map(s=>'<li>'+hl(s,k)+'</li>').join('');r.querySelector('.b').innerHTML=B.filter(m).map(s=>'<li>'+hl(s,k)+'</li>').join('');c.textContent=k?B.filter(m).length+' kết quả':''};
  q.addEventListener('input',draw);draw()}
}
);
