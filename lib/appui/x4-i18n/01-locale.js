/* 1 ── Định dạng theo ngôn ngữ */
(window.APPX3=window.APPX3||[]).push({g:'i18n',full:1,n:'Đổi ngôn ngữ · ngày, tiền, số nhiều theo Intl',d:'Chọn một ngôn ngữ, cả khối đổi lang và dir (tiếng Ả Rập lật sang phải sang trái). Ngày, giờ tương đối, số, tiền tệ, phần trăm, số gọn, danh sách và số nhiều đều do Intl của trình duyệt định dạng, không tự ghép chuỗi. Tiền đồng không có phần lẻ, yên Nhật cũng vậy, đô la có 2 số lẻ. Tên ngôn ngữ trong menu hiện bằng chính ngôn ngữ đó. Chuỗi nào chưa dịch thì hiện tiếng Anh và được đánh dấu để dễ thấy.',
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
});
