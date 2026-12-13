/* 02 ── Khối code nhiều ngôn ngữ: chọn ngôn ngữ một chỗ thì mọi khối đổi theo, chép một chạm, tô màu tự viết */
(window.APPX3=window.APPX3||[]).push({g:'docs',
 n:'Khối code nhiều ngôn ngữ · chọn một lần đổi cả trang, chép một chạm',d:'Hai khối code trong một bài hướng dẫn API, mỗi khối có thẻ cURL, JavaScript, Python. Chọn ngôn ngữ ở một khối thì mọi khối trên trang đổi theo và lựa chọn được nhớ cho lần sau. Thẻ là tablist đúng chuẩn: mũi tên trái phải, Home, End. Nút Chép chép đúng code (không kèm số dòng), báo "Đã chép" ngay tại nút và cho trình đọc màn hình. Dòng quan trọng được tô nền. Tô màu cú pháp bằng một bộ tách từ vài chục dòng tự viết: chuỗi, chú thích, số, từ khoá. Code dài thì cuộn ngang trong khối, không làm vỡ trang.',b:X5DC,
 css:`.dc5-cd{display:grid;gap:14px}.dc5-cd figure{margin:0;border-radius:12px;overflow:hidden;background:#17120f;color:#ede6df}.dc5-cd figcaption{display:flex;align-items:center;gap:4px;padding:6px 6px 0 12px;background:#221b17}
.dc5-cd figcaption b{font:600 12.5px system-ui,sans-serif;color:#c9beb6;margin-right:auto}.dc5-cd [role=tab]{border:0;background:none;color:#b3a79f;font:600 12.5px system-ui,sans-serif;padding:8px 10px;border-radius:8px 8px 0 0;cursor:pointer}
.dc5-cd [role=tab][aria-selected=true]{background:#17120f;color:#fff}.dc5-cd [role=tab]:focus-visible,.dc5-cd .cp:focus-visible{outline:2px solid #8fb4ff;outline-offset:-2px}
.dc5-cd .cp{margin-left:6px;border:1px solid #ffffff30;background:none;color:#ede6df;border-radius:8px;min-height:30px;padding:0 10px;font:600 12px system-ui,sans-serif;cursor:pointer}.dc5-cd .cp.ok{border-color:#58c08b;color:#7fe0ad}
.dc5-cd pre{margin:0;padding:12px 0;overflow-x:auto;font:13px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;counter-reset:ln;tab-size:2}.dc5-cd code{display:block;min-width:max-content}
.dc5-cd .l{display:block;padding:0 14px 0 0}.dc5-cd .l::before{counter-increment:ln;content:counter(ln);display:inline-block;width:2.4em;margin-right:12px;text-align:right;color:#6f645d;user-select:none}.dc5-cd .l.hl{background:#2f6fe02e;box-shadow:inset 3px 0 #6f9cff}
.dc5-cd .s{color:#a6e3a1}.dc5-cd .c{color:#8d8279;font-style:italic}.dc5-cd .k{color:#f5a97f}.dc5-cd .n{color:#f9e2af}.dc5-cd .f{color:#89b4fa}.dc5-cd p{margin:0;font:14.5px/1.55 system-ui,sans-serif}`,
 html:`<div class="px-s dc5-cd" data-js="x5_codetabs"><p>1. Lấy mã truy cập bằng khoá ứng dụng:</p><figure data-b="0"></figure><p>2. Gửi số lượng vừa sản xuất của một line:</p><figure data-b="1"></figure><p class="dc5-sr" role="status" aria-live="polite"></p></div>`,
 js(r){
  const L=[['curl','cURL'],['js','JavaScript'],['py','Python']],KEY='dc5-lang';
  const B=[{t:'Lấy mã truy cập',hl:{curl:[3],js:[4],py:[4]},c:{
    curl:'curl -X POST https://api.example.vn/v1/token \\\n  -H "Content-Type: application/json" \\\n  -d \'{"app_id": "line-3", "secret": "<khoá>"}\'\n# Trả về {"token": "...", "expires_in": 3600}',
    js:'// Node 18 trở lên có sẵn fetch\nconst res = await fetch("https://api.example.vn/v1/token", {\n  method: "POST",\n  body: JSON.stringify({ app_id: "line-3", secret: process.env.SECRET }),\n  headers: { "Content-Type": "application/json" },\n});\nconst { token } = await res.json();',
    py:'import os, json, urllib.request\n\nreq = urllib.request.Request("https://api.example.vn/v1/token",\n  data=json.dumps({"app_id": "line-3", "secret": os.environ["SECRET"]}).encode(),\n  headers={"Content-Type": "application/json"})\ntoken = json.load(urllib.request.urlopen(req))["token"]  # hết hạn sau 3600 giây'}},
   {t:'Gửi sản lượng',hl:{curl:[2],js:[3],py:[3]},c:{
    curl:'curl -X POST https://api.example.vn/v1/lines/3/output \\\n  -H "Authorization: Bearer $TOKEN" \\\n  -d \'{"good": 480, "ng": 6, "at": "2026-12-13T09:00:00+07:00"}\'',
    js:'await fetch("https://api.example.vn/v1/lines/3/output", {\n  method: "POST",\n  body: JSON.stringify({ good: 480, ng: 6, at: new Date().toISOString() }),\n  headers: { Authorization: `Bearer ${token}` },\n});',
    py:'body = {"good": 480, "ng": 6, "at": "2026-12-13T09:00:00+07:00"}\nreq = urllib.request.Request("https://api.example.vn/v1/lines/3/output",\n  data=json.dumps(body).encode(),\n  headers={"Authorization": f"Bearer {token}"})\nurllib.request.urlopen(req)'}}];
  const KW={curl:/^(curl)$/,js:/^(const|let|await|async|new|return|function|import|from)$/,py:/^(import|from|def|return|as|for|in|if|else|with)$/};
  const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  /* Tách từ: chú thích, chuỗi, số, từ; còn lại giữ nguyên */
  const paint=(src,lang)=>{const cm=lang==='js'?'//':'#',re=new RegExp('('+cm.replace(/\//g,'\\/')+'.*$)|("(?:[^"\\\\]|\\\\.)*"|\'(?:[^\'\\\\]|\\\\.)*\'|`(?:[^`\\\\]|\\\\.)*`)|(\\b\\d+\\b)|([A-Za-z_$][\\w$]*)(?=\\s*\\()|([A-Za-z_$][\\w$]*)','gm');
   return src.split('\n').map(line=>{let o='',i=0;line.replace(re,(m,c,s,n,f,w,at)=>{o+=esc(line.slice(i,at));i=at+m.length;o+=c?'<span class="c">'+esc(c)+'</span>':s?'<span class="s">'+esc(s)+'</span>':n?'<span class="n">'+n+'</span>':f?'<span class="'+(KW[lang].test(f)?'k':'f')+'">'+f+'</span>':KW[lang].test(w)?'<span class="k">'+w+'</span>':esc(w);return m});return o+esc(line.slice(i))})};
  let lang;try{lang=localStorage.getItem(KEY)}catch(e){}if(!L.some(l=>l[0]===lang))lang='curl';
  const live=r.querySelector('[role=status]');
  r.querySelectorAll('figure').forEach(f=>{const b=B[+f.dataset.b],id='dc5cd'+Math.random().toString(36).slice(2,7);
   f.innerHTML='<figcaption><b>'+b.t+'</b><span role="tablist" aria-label="Ngôn ngữ cho: '+b.t+'">'+L.map(([k,n])=>'<button type="button" role="tab" id="'+id+k+'" aria-controls="'+id+'p" data-l="'+k+'">'+n+'</button>').join('')+'</span><button type="button" class="cp">Chép</button></figcaption><pre role="tabpanel" id="'+id+'p" tabindex="0"><code></code></pre>'});
  const show=(l,src)=>{lang=l;try{localStorage.setItem(KEY,l)}catch(e){}
   r.querySelectorAll('figure').forEach(f=>{const b=B[+f.dataset.b],code=f.querySelector('code'),hl=b.hl[l]||[];
    f.querySelectorAll('[role=tab]').forEach(t=>{const on=t.dataset.l===l;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});f.querySelector('pre').setAttribute('aria-labelledby',f.querySelector('[aria-selected=true]').id);
    code.innerHTML=paint(b.c[l],l).map((h,i)=>'<span class="l'+(hl.includes(i+1)?' hl':'')+'">'+(h||' ')+'</span>').join('\n')});
   if(src)live.textContent='Đã đổi mọi khối code sang '+L.find(x=>x[0]===l)[1]};
  r.addEventListener('click',e=>{const t=e.target.closest('[role=tab]');if(t)return show(t.dataset.l,1);const c=e.target.closest('.cp');if(!c)return;
   const txt=B[+c.closest('figure').dataset.b].c[lang],ok=()=>{c.textContent='Đã chép';c.classList.add('ok');live.textContent='Đã chép code '+L.find(x=>x[0]===lang)[1];clearTimeout(c._t);c._t=setTimeout(()=>{c.textContent='Chép';c.classList.remove('ok')},2000)};
   const fail=()=>{const s=getSelection(),g=document.createRange();g.selectNodeContents(c.closest('figure').querySelector('code'));s.removeAllRanges();s.addRange(g);live.textContent='Không chép được tự động. Code đã được chọn sẵn, bấm Ctrl+C hoặc Cmd+C.'};
   navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(ok,fail):fail()});
  r.addEventListener('keydown',e=>{const t=e.target.closest('[role=tab]');if(!t)return;const ts=[...t.parentNode.children],i=ts.indexOf(t),n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:ts.length-1}[e.key];
   if(n==null)return;e.preventDefault();const k=ts[(n+ts.length)%ts.length].dataset.l;show(k,1);t.parentNode.querySelector('[data-l='+k+']').focus()});
  show(lang);r.__lang=()=>lang;r.__paint=paint}});
