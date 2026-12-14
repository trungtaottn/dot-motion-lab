/* 5 ── Lặp lại sự kiện */
(window.APPX3=window.APPX3||[]).push({g:'calendar',n:'Lặp lại sự kiện · câu tóm tắt dễ hiểu và 6 lần tới',d:'Chọn hằng ngày, hằng tuần hoặc hằng tháng; cách mấy tuần một lần; những thứ nào trong tuần; tháng thì theo ngày 31 hay theo "thứ Năm tuần thứ ba". Kết thúc: không bao giờ, sau mấy lần, hoặc tới ngày nào. Bên dưới là câu tóm tắt đọc như người nói ("Cách 2 tuần, vào Thứ Hai và Thứ Tư, 10 lần") và 6 lần tới tính sẵn. Tháng không có ngày 31 thì nói rõ là bỏ qua tháng đó, không tự dời.',
 b:X4C,css:`.c4-rr{max-width:460px;margin:auto}.c4-rr .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px}.c4-rr .row>span{font-weight:700;font-size:13.5px}
.c4-rr-wd{display:flex;gap:4px;border:0;padding:0;margin:0 0 12px}.c4-rr-wd legend{font-weight:700;font-size:13.5px;margin-bottom:6px;padding:0}.c4-rr-wd label{position:relative}.c4-rr-wd input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.c4-rr-wd span{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;border:1.5px solid #e2d8d2;font-weight:700;font-size:12.5px;background:#fff}.c4-rr-wd input:checked+span{background:#1a1210;color:#fff;border-color:#1a1210}.c4-rr-wd input:focus-visible+span{outline:2px solid #C81E16;outline-offset:2px}
.c4-rr-en{border:0;padding:0;margin:0 0 12px;display:grid;gap:6px}.c4-rr-en legend{font-weight:700;font-size:13.5px;padding:0;margin-bottom:4px}.c4-rr-en label{display:flex;gap:8px;align-items:center;min-height:36px}.c4-rr-en input[type=radio]{accent-color:#1a1210;width:17px;height:17px;margin:0}
.c4-rr-out{border-radius:12px;background:#faf6f3;padding:12px}.c4-rr-out p{margin:0 0 6px;font-weight:700}.c4-rr-out ol{margin:0;padding-left:20px;font-size:13.5px;font-variant-numeric:tabular-nums}.c4-rr-out .w{color:#7a4b00;font-size:12.5px;margin-top:6px}`,
 html:`<form class="px-s c4-rr" data-js="x4_rrule"><h4 style="margin:0 0 10px;font-size:17px">Lặp lại lịch "Giao ban sản xuất"</h4>
<div class="row"><span>Bắt đầu</span><label class="c4-sr" for="x4rr-s">Ngày bắt đầu</label><input class="px-in" type="date" id="x4rr-s" style="width:auto"></div>
<div class="row"><span id="x4rr-el">Lặp</span><label class="c4-sr" for="x4rr-n">Cách mấy</label><input class="px-in" type="number" id="x4rr-n" min="1" max="30" value="1" style="width:70px" aria-describedby="x4rr-el"><label class="c4-sr" for="x4rr-f">Đơn vị</label><select class="px-in" id="x4rr-f" style="width:auto"><option value="d">ngày</option><option value="w" selected>tuần</option><option value="m">tháng</option></select><span style="font-weight:500">một lần</span></div>
<fieldset class="c4-rr-wd"><legend>Vào các thứ</legend></fieldset>
<div class="row c4-rr-mo" hidden><label class="c4-sr" for="x4rr-mm">Trong tháng</label><select class="px-in" id="x4rr-mm" style="width:auto"></select></div>
<fieldset class="c4-rr-en"><legend>Kết thúc</legend><label><input type="radio" name="x4rr-e" value="n" checked>Không bao giờ</label><label><input type="radio" name="x4rr-e" value="c">Sau <input class="px-in" type="number" id="x4rr-c" min="1" max="99" value="10" style="width:64px" aria-label="Số lần"> lần</label><label><input type="radio" name="x4rr-e" value="u">Tới ngày <input class="px-in" type="date" id="x4rr-u" style="width:auto" aria-label="Ngày kết thúc"></label></fieldset>
<div class="c4-rr-out" aria-live="polite"><p></p><ol></ol><div class="w"></div></div></form>`,
 js(r){
  const W=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ Nhật'],S=['T2','T3','T4','T5','T6','T7','CN'],ORD=['thứ nhất','thứ hai','thứ ba','thứ tư','cuối cùng'];
  const $=s=>r.querySelector(s),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),parse=v=>{const [y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d)};
  const t=new Date();t.setHours(0,0,0,0);$('#x4rr-s').value=iso(t);const u=new Date(t);u.setMonth(u.getMonth()+3);$('#x4rr-u').value=iso(u);
  $('.c4-rr-wd').insertAdjacentHTML('beforeend',S.map((s,i)=>'<label><input type="checkbox" value="'+i+'"'+(i===(t.getDay()+6)%7?' checked':'')+' aria-label="'+W[i]+'"><span aria-hidden="true">'+s+'</span></label>').join(''));
  const dow=d=>(d.getDay()+6)%7;
  const mm=()=>{const s=parse($('#x4rr-s').value),n=Math.ceil(s.getDate()/7),last=s.getDate()+7>new Date(s.getFullYear(),s.getMonth()+1,0).getDate();
   const v=$('#x4rr-mm').value;$('#x4rr-mm').innerHTML='<option value="d">Vào ngày '+s.getDate()+'</option><option value="n">Vào '+W[dow(s)]+' tuần '+ORD[n-1>3?3:n-1]+'</option>'+(last?'<option value="l">Vào '+W[dow(s)]+' cuối cùng</option>':'');if(v&&$('#x4rr-mm option[value="'+v+'"]'))$('#x4rr-mm').value=v};
  const calc=()=>{const s=parse($('#x4rr-s').value),f=$('#x4rr-f').value,n=Math.max(1,parseInt($('#x4rr-n').value,10)||1),end=r.querySelector('[name=x4rr-e]:checked').value,cnt=Math.max(1,parseInt($('#x4rr-c').value,10)||1),until=parse($('#x4rr-u').value);
   let wd=[...r.querySelectorAll('.c4-rr-wd input:checked')].map(i=>+i.value);if(!wd.length)wd=[dow(s)];const mode=$('#x4rr-mm').value||'d';const out=[],skip=[];
   const ok=d=>!(end==='u'&&d>until)&&!(end==='c'&&out.length>=cnt);
   if(f==='d'){for(let d=new Date(s);out.length<6&&ok(d);d.setDate(d.getDate()+n))out.push(new Date(d))}
   else if(f==='w'){const m0=new Date(s);m0.setDate(s.getDate()-dow(s));for(let w=0;w<400&&out.length<6;w+=n){for(const k of wd.sort((a,b)=>a-b)){const d=new Date(m0);d.setDate(m0.getDate()+w*7+k);if(d<s)continue;if(!ok(d)||out.length>=6)break;out.push(d)}if(!ok(new Date(m0.getTime()+(w+n)*864e5*7)))break}}
   else{const D=s.getDate(),k=Math.ceil(D/7)-1,wk=dow(s);for(let i=0;i<120&&out.length<6;i+=n){const y=s.getFullYear(),m=s.getMonth()+i,ml=new Date(y,m+1,0).getDate();let d;
     if(mode==='d'){if(D>ml){if((end==='c'&&out.length>=cnt)||(end==='u'&&new Date(y,m,1)>until))break;skip.push((new Date(y,m,1).getMonth()+1)+'/'+new Date(y,m,1).getFullYear());continue}d=new Date(y,m,D)}
     else if(mode==='l'){d=new Date(y,m,ml);while(dow(d)!==wk)d.setDate(d.getDate()-1)}else{d=new Date(y,m,1);while(dow(d)!==wk)d.setDate(d.getDate()+1);d.setDate(d.getDate()+7*Math.min(k,3));if(d.getMonth()!==new Date(y,m,1).getMonth())continue}
     if(!ok(d))break;out.push(d)}}
   const unit={d:'ngày',w:'tuần',m:'tháng'}[f],every=n===1?{d:'Hằng ngày',w:'Hằng tuần',m:'Hằng tháng'}[f]:'Cách '+n+' '+unit+' một lần';
   const what=f==='w'?', vào '+(wd.length===5&&wd.every(x=>x<5)?'các ngày trong tuần':wd.map(i=>W[i]).join(wd.length>2?', ':' và ').replace(/, ([^,]*)$/,' và $1')):f==='m'?', '+$('#x4rr-mm').selectedOptions[0].textContent.replace(/^Vào/,'vào'):'';
   const fin=end==='c'?', '+cnt+' lần':end==='u'?', tới hết '+until.getDate()+'/'+(until.getMonth()+1)+'/'+until.getFullYear():', không kết thúc';
   $('.c4-rr-out p').textContent=every+what+fin+'.';
   $('.c4-rr-out ol').innerHTML=out.map(d=>'<li>'+W[dow(d)]+', '+d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear()+'</li>').join('')||'<li>Không còn lần nào, kiểm tra ngày kết thúc.</li>';
   $('.c4-rr-out .w').textContent=skip.length?'Bỏ qua tháng '+skip.slice(0,3).join(', ')+' vì không có ngày '+s.getDate()+'. Muốn ngày cuối tháng thì chọn "'+W[dow(s)]+' cuối cùng" hoặc đổi ngày bắt đầu.':'';
   $('.c4-rr-wd').hidden=f!=='w';$('.c4-rr-mo').hidden=f!=='m'};
  let touched=false;const sync=()=>{if(touched)return;const k=dow(parse($('#x4rr-s').value));r.querySelectorAll('.c4-rr-wd input').forEach(i=>i.checked=+i.value===k)};
  r.addEventListener('input',e=>{if(e.target.closest('.c4-rr-wd'))touched=true;if(e.target.id==='x4rr-s'){mm();sync()}if(e.target.id==='x4rr-c')r.querySelector('[name=x4rr-e][value=c]').checked=true;if(e.target.id==='x4rr-u')r.querySelector('[name=x4rr-e][value=u]').checked=true;calc()});
  r.addEventListener('change',e=>{if(e.target.closest('.c4-rr-wd'))touched=true;if(e.target.id==='x4rr-s'){mm();sync()}calc()});r.addEventListener('submit',e=>e.preventDefault());mm();calc()}
});
