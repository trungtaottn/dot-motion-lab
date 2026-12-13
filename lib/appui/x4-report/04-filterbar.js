/* 4 ── Thanh lọc báo cáo */
(window.APPX3=window.APPX3||[]).push({g:'reporting',full:1,n:'Thanh lọc báo cáo · khoảng ngày nhanh, so kỳ, lưu bộ lọc',d:'Chọn nhanh Hôm nay, 7 ngày, Tháng này, Quý này hoặc tự chọn; khoảng ngày luôn ghi ra cụ thể để không ai hiểu nhầm "tháng này" là tới hôm nay hay hết tháng. Bật so sánh thì tự tính kỳ trước cùng độ dài. Chọn nhiều dây chuyền bằng nút bật tắt. Mỗi bộ lọc đang bật là một thẻ có nút bỏ. Lưu bộ lọc thành chế độ xem để mở lại nhanh, và có đường dẫn để gửi người khác.',
 b:X4R,css:`.r4-fb .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}.r4-fb .lab{font-size:12.5px;font-weight:700;color:#6b5c56;min-width:72px}
.r4-fb .tg{border:1.5px solid #e2d8d2;background:#fff;border-radius:99px;padding:6px 12px;font:600 13px/1 inherit;cursor:pointer;color:#1a1210}.r4-fb .tg[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}
.r4-fb .rg{font-size:13px;font-variant-numeric:tabular-nums}.r4-fb .chips{display:flex;gap:6px;flex-wrap:wrap;min-height:30px;align-items:center;padding:8px 10px;border-radius:10px;background:#faf6f3;margin-bottom:10px}
.r4-fb .chip{display:inline-flex;align-items:center;gap:2px;border-radius:99px;background:#fff;border:1px solid #e2d8d2;padding:2px 2px 2px 10px;font-size:12.5px}.r4-fb .chip button{border:0;background:none;width:24px;height:24px;border-radius:50%;cursor:pointer;color:#6b5c56;font-size:14px}.r4-fb .chip button:hover{background:#f4eeea}
.r4-fb select.px-in{width:auto}.r4-fb .cus{display:flex;gap:6px;align-items:center}`,
 html:`<div class="px-s r4-fb" data-js="x4_filterbar"><div class="r4-hd"><h4>Bộ lọc báo cáo</h4><div style="display:flex;gap:6px;align-items:center"><label class="r4-sr" for="x4fb-v">Chế độ xem đã lưu</label><select class="px-in" id="x4fb-v"><option value="">Chế độ xem…</option></select><button type="button" class="px-g r4-fb-save">Lưu</button></div></div>
<div class="row" role="group" aria-labelledby="x4fb-l1"><span class="lab" id="x4fb-l1">Thời gian</span><span class="r4-fb-pr"></span></div>
<div class="row cus" hidden><label class="r4-sr" for="x4fb-a">Từ ngày</label><input class="px-in" type="date" id="x4fb-a" style="width:auto"><span>tới</span><label class="r4-sr" for="x4fb-b">Tới ngày</label><input class="px-in" type="date" id="x4fb-b" style="width:auto"></div>
<div class="row"><span class="lab">Khoảng</span><span class="rg r4-fb-rg"></span><label style="display:flex;gap:6px;align-items:center;font-size:13px;margin-left:auto"><input type="checkbox" class="r4-fb-cmp" style="accent-color:#1a1210;width:17px;height:17px;margin:0">So với kỳ trước</label></div>
<div class="row" role="group" aria-labelledby="x4fb-l2"><span class="lab" id="x4fb-l2">Dây chuyền</span><span class="r4-fb-ln"></span></div>
<div class="chips" aria-live="polite"></div><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><span class="px-m r4-fb-sum" style="font-size:13px"></span><span style="display:flex;gap:6px"><button type="button" class="px-g r4-fb-link">Chép đường dẫn</button><button type="button" class="px-g r4-fb-reset">Đặt lại</button></span></div><p class="r4-sr" role="status"></p></div>`,
 js(r){
  const PR=[['today','Hôm nay'],['7d','7 ngày qua'],['mtd','Tháng này'],['qtd','Quý này'],['cus','Tự chọn']],LN=['SMT 1','SMT 2','SMT 3','Lắp ráp A','Lắp ráp B'];
  const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),dm=d=>d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear(),day=864e5;
  const t=new Date();t.setHours(0,0,0,0);let st={p:'mtd',l:[],c:false,a:iso(t),b:iso(t)};const views=[];const live=r.querySelector('[role=status]');
  r.querySelector('.r4-fb-pr').innerHTML=PR.map(([k,n])=>'<button type="button" class="tg" data-p="'+k+'">'+n+'</button> ').join('');
  r.querySelector('.r4-fb-ln').innerHTML=LN.map(n=>'<button type="button" class="tg" data-l="'+n+'">'+n+'</button> ').join('');
  const range=()=>{const e=new Date(t);let s=new Date(t);if(st.p==='7d')s=new Date(t-6*day);if(st.p==='mtd')s=new Date(t.getFullYear(),t.getMonth(),1);if(st.p==='qtd')s=new Date(t.getFullYear(),Math.floor(t.getMonth()/3)*3,1);
   if(st.p==='cus'){const p=v=>{const [y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d)};s=p(st.a);const b=p(st.b);return b<s?[b,s]:[s,b]}return [s,e]};
  const draw=()=>{const [s,e]=range(),n=Math.round((e-s)/day)+1;r.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.p===st.p)));r.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',String(st.l.includes(b.dataset.l))));
   r.querySelector('.cus').hidden=st.p!=='cus';r.querySelector('.r4-fb-cmp').checked=st.c;
   const ps=new Date(s-n*day),pe=new Date(s-day);r.querySelector('.r4-fb-rg').textContent=dm(s)+' – '+dm(e)+' ('+n+' ngày'+(st.p==='mtd'||st.p==='qtd'?', tính tới hôm nay':'')+')'+(st.c?' · so với '+dm(ps)+' – '+dm(pe):'');
   const C=[[PR.find(p=>p[0]===st.p)[1]+(st.p==='cus'?' '+dm(s)+'–'+dm(e):''),'p'],...(st.c?[['So kỳ trước','c']]:[]),...st.l.map(l=>[l,'l:'+l])];
   r.querySelector('.chips').innerHTML=C.map(([n,k])=>'<span class="chip">'+n+(k==='p'?'':'<button type="button" data-x="'+k+'" aria-label="Bỏ lọc '+n+'">×</button>')+'</span>').join('');
   const cnt=C.length-1;r.querySelector('.r4-fb-sum').textContent=(st.l.length?st.l.length+' dây chuyền':'Tất cả dây chuyền')+' · '+cnt+' bộ lọc thêm';};
  const url=()=>'?ky='+st.p+(st.p==='cus'?'&tu='+st.a+'&den='+st.b:'')+(st.c?'&so=1':'')+(st.l.length?'&dc='+encodeURIComponent(st.l.join(',')):'');
  r.addEventListener('click',e=>{const p=e.target.closest('[data-p]'),l=e.target.closest('[data-l]'),x=e.target.closest('[data-x]');
   if(p){st.p=p.dataset.p;draw();if(st.p==='cus')r.querySelector('#x4fb-a').focus()}
   if(l){const n=l.dataset.l;st.l=st.l.includes(n)?st.l.filter(v=>v!==n):[...st.l,n];draw()}
   if(x){const k=x.dataset.x;if(k==='c')st.c=false;else st.l=st.l.filter(v=>'l:'+v!==k);draw();live.textContent='Đã bỏ một bộ lọc';(r.querySelector('.chips button')||r.querySelector('.r4-fb-reset')).focus()}});
  r.querySelector('.r4-fb-cmp').addEventListener('change',e=>{st.c=e.target.checked;draw()});
  r.querySelectorAll('.cus input').forEach(i=>{i.value=i.id==='x4fb-a'?st.a:st.b;i.addEventListener('change',()=>{st[i.id==='x4fb-a'?'a':'b']=i.value||iso(t);if(st.a>st.b){[st.a,st.b]=[st.b,st.a];r.querySelector('#x4fb-a').value=st.a;r.querySelector('#x4fb-b').value=st.b;live.textContent='Đã đổi chỗ hai ngày cho đúng thứ tự'}draw()})});
  r.querySelector('.r4-fb-reset').addEventListener('click',()=>{st={p:'mtd',l:[],c:false,a:iso(t),b:iso(t)};draw();live.textContent='Đã đặt lại bộ lọc'});
  const sel=r.querySelector('#x4fb-v');
  r.querySelector('.r4-fb-save').addEventListener('click',()=>{const name=(st.l.length?st.l.join(', '):'Tất cả')+' · '+PR.find(p=>p[0]===st.p)[1];views.push({name,s:JSON.parse(JSON.stringify(st))});sel.insertAdjacentHTML('beforeend','<option value="'+(views.length-1)+'"></option>');sel.lastChild.textContent=name;sel.value=String(views.length-1);live.textContent='Đã lưu chế độ xem "'+name+'"'});
  sel.addEventListener('change',()=>{const v=views[+sel.value];if(v){st=JSON.parse(JSON.stringify(v.s));draw();live.textContent='Đã mở chế độ xem "'+v.name+'"'}});
  r.querySelector('.r4-fb-link').addEventListener('click',()=>{const u=url(),ok=()=>{live.textContent='Đã chép đường dẫn bộ lọc'};r.__url=u;try{navigator.clipboard.writeText(location.origin+location.pathname+u).then(ok,ok)}catch(_){ok()}});
  draw()}
});
