/* Video motion: deterministic HTML/CSS/JS scenes (render(t) → same frame every time), storyboards, timing rules, player with scrub + export. */
const VEZ={out:t=>1-Math.pow(1-t,3),inout:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,back:t=>{const c=1.7;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},lin:t=>t};
const vc=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
/* scene types: build(el,s) once, draw(el,s,p,T) every frame; p = 0..1 within scene, T = seconds within scene */
const VSCENE={
 title:{n:'Tiêu đề động',use:'Hook mở đầu, chương mới.',build(el,s){el.innerHTML='<div class="vs-c"><small class="vs-k">'+esc(s.kicker||'')+'</small><h1 class="vs-h">'+s.text.split(' ').map(w=>'<span><i>'+esc(w)+'</i></span>').join(' ')+'</h1></div>'},
  draw(el,s,p){el.querySelectorAll('.vs-h i').forEach((w,i)=>{const q=VEZ.out(vc(p,.04+i*.05,.3+i*.05));w.style.transform='translateY('+(1-q)*110+'%)';w.style.opacity=q});const k=el.querySelector('.vs-k');k.style.opacity=vc(p,0,.2);el.querySelector('.vs-c').style.transform='scale('+(1+p*.04)+')'}},
 stat:{n:'Con số lớn',use:'Kết quả, KPI, bằng chứng.',build(el,s){el.innerHTML='<div class="vs-c"><b class="vs-n">0</b><p class="vs-p">'+esc(s.label)+'</p><i class="vs-bar"></i></div>'},
  draw(el,s,p){const q=VEZ.out(vc(p,.05,.6));el.querySelector('.vs-n').textContent=(s.prefix||'')+Math.round(s.value*q).toLocaleString('vi-VN')+(s.suffix||'');el.querySelector('.vs-p').style.opacity=vc(p,.3,.5);el.querySelector('.vs-bar').style.transform='scaleX('+q+')'}},
 list:{n:'Danh sách xuất hiện dần',use:'3–4 lợi ích, bước.',build(el,s){el.innerHTML='<div class="vs-c left"><h2>'+esc(s.title)+'</h2><ul class="vs-l">'+s.items.map(x=>'<li><i></i>'+esc(x)+'</li>').join('')+'</ul></div>'},
  draw(el,s,p){el.querySelector('h2').style.opacity=vc(p,0,.15);el.querySelectorAll('.vs-l li').forEach((li,i)=>{const q=VEZ.back(vc(p,.12+i*.14,.32+i*.14));li.style.opacity=Math.min(1,q);li.style.transform='translateX('+(1-q)*-40+'px)'})}},
 ui:{n:'Giao diện zoom + con trỏ',use:'Demo tính năng sản phẩm.',build(el,s){el.innerHTML='<div class="vs-ui"><div class="vs-win"><div class="vs-top"><i></i><i></i><i></i></div><div class="vs-body"><aside></aside><div class="vsm"><div class="vs-kpis"><b></b><b></b><b></b></div><div class="vs-chart">'+Array.from({length:12},(_,i)=>'<i style="--h:'+(30+((i*37)%60))+'%"></i>').join('')+'</div><button class="vs-btn">'+esc(s.button||'Tạo báo cáo')+'</button></div></div></div><span class="vs-cur"></span><p class="vs-cap">'+esc(s.caption||'')+'</p></div>'},
  draw(el,s,p){const z=1+VEZ.inout(vc(p,.35,.7))*.35,w=el.querySelector('.vs-win');w.style.transform='scale('+z+') translate('+(-VEZ.inout(vc(p,.35,.7))*5)+'%,'+(-VEZ.inout(vc(p,.35,.7))*4)+'%)';
   el.querySelectorAll('.vs-chart i').forEach((b,i)=>b.style.transform='scaleY('+VEZ.out(vc(p,.05+i*.02,.3+i*.02))+')');
   const c=el.querySelector('.vs-cur'),cp=VEZ.inout(vc(p,.1,.45));c.style.left=(20+cp*52)+'%';c.style.top=(70-cp*8)+'%';const press=vc(p,.47,.5)-vc(p,.52,.56);c.style.transform='scale('+(1-press*.25)+')';
   el.querySelector('.vs-btn').classList.toggle('on',p>.5);el.querySelector('.vs-cap').style.opacity=vc(p,.55,.7)}},
 split:{n:'So sánh trước / sau',use:'Vấn đề → giải pháp.',build(el,s){el.innerHTML='<div class="vs-sp"><div><small>Trước</small><p>'+esc(s.a)+'</p></div><div><small>Sau</small><p>'+esc(s.b)+'</p></div><i class="vs-div"></i></div>'},
  draw(el,s,p){const q=VEZ.inout(vc(p,.25,.6));el.querySelector('.vs-sp').style.setProperty('--x',(100-q*50)+'%');el.querySelectorAll('.vs-sp>div')[1].style.opacity=q}},
 quote:{n:'Trích dẫn',use:'Lời khách hàng, tuyên bố.',build(el,s){el.innerHTML='<div class="vs-c"><blockquote class="vs-q">'+[...s.text].map(ch=>'<i>'+esc(ch)+'</i>').join('')+'</blockquote><p class="vs-p">'+esc(s.by)+'</p></div>'},
  draw(el,s,p){const ch=el.querySelectorAll('.vs-q i'),n=Math.floor(vc(p,.05,.65)*ch.length);ch.forEach((c,i)=>c.style.opacity=i<n?1:.12);el.querySelector('.vs-p').style.opacity=vc(p,.65,.8)}},
 logo:{n:'Logo + CTA kết',use:'Đóng video.',build(el,s){el.innerHTML='<div class="vs-c"><div class="vs-logo">'+Array.from({length:25},()=>'<i></i>').join('')+'</div><h2 class="vs-brand">'+esc(s.brand)+'</h2><p class="vs-p">'+esc(s.cta)+'</p></div>'},
  draw(el,s,p){el.querySelectorAll('.vs-logo i').forEach((d,i)=>{const x=i%5,y=Math.floor(i/5),dd=Math.hypot(x-2,y-2)/2.9,q=VEZ.back(vc(p,dd*.25,dd*.25+.25));d.style.transform='scale('+q+')'});el.querySelector('.vs-brand').style.opacity=vc(p,.35,.5);el.querySelector('.vs-brand').style.letterSpacing=(0.3-vc(p,.35,.6)*.28)+'em';el.querySelector('.vs-p').style.opacity=vc(p,.55,.7)}}
};
/* transition between scenes (last N seconds of a scene) */
const VTRANS={cut:{n:'Cắt (cut)',d:0},fade:{n:'Mờ dần',d:.4},dots:{n:'Phủ chấm',d:.7},slide:{n:'Trượt ngang',d:.5},zoom:{n:'Zoom qua',d:.5}};
const VID_STORY=[
 {id:'v-promo15',n:'Promo sản phẩm 15s',ar:'16:9',use:'Quảng cáo ngắn, đầu landing page, LinkedIn.',bpm:110,scenes:[{t:'title',dur:2.6,kicker:'Giới thiệu',text:'Báo cáo xong trong 30 giây',tr:'dots'},{t:'ui',dur:4.2,button:'Tạo báo cáo',caption:'Một chạm, đủ số liệu cả tuần',tr:'zoom'},{t:'stat',dur:2.8,value:12000,suffix:'+',label:'đội ngũ đang dùng mỗi ngày',tr:'fade'},{t:'logo',dur:3.4,brand:'DOTLINE',cta:'Dùng thử miễn phí · dotline.vn'}]},
 {id:'v-reel20',n:'Reel mạng xã hội 20s',ar:'9:16',use:'TikTok, Reels, Shorts.',bpm:120,scenes:[{t:'title',dur:2,text:'3 mẹo dùng app nhanh gấp đôi',tr:'slide'},{t:'list',dur:6,title:'Mẹo hôm nay',items:['Nhấn giữ để xem trước','Vuốt trái để lưu trữ','Gõ / để ra lệnh'],tr:'slide'},{t:'ui',dur:5,button:'Thử ngay',caption:'Lệnh nhanh có sẵn mọi màn hình',tr:'dots'},{t:'logo',dur:3,brand:'DOTLINE',cta:'Theo dõi để xem mẹo mới'}]},
 {id:'v-explain30',n:'Giải thích tính năng 30s',ar:'16:9',use:'Onboarding, trang tính năng, sales.',bpm:96,scenes:[{t:'split',dur:4,a:'Tổng hợp tay từ 5 file Excel',b:'Dữ liệu tự đồng bộ mỗi 2 giây',tr:'fade'},{t:'ui',dur:6,button:'Xem chi tiết',caption:'Mọi chỉ số trên một màn hình',tr:'zoom'},{t:'list',dur:6,title:'Bạn nhận được',items:['Cảnh báo trước khi máy dừng','Báo cáo tự gửi cuối ca','Truy vết từng lô hàng'],tr:'fade'},{t:'stat',dur:4,value:27,suffix:'%',label:'giảm thời gian dừng máy trung bình',tr:'fade'},{t:'quote',dur:5,text:'Ca đêm giờ chủ động hơn hẳn.',by:'Trưởng ca, nhà máy bao bì',tr:'dots'},{t:'logo',dur:4,brand:'DOTLINE',cta:'Đặt lịch demo'}]},
 {id:'v-data20',n:'Câu chuyện số liệu 20s',ar:'1:1',use:'Báo cáo năm, kết quả chiến dịch.',bpm:100,scenes:[{t:'title',dur:2.5,kicker:'Năm 2026',text:'Một năm nhìn lại',tr:'fade'},{t:'stat',dur:3.5,value:1250000,label:'đơn hàng được xử lý',tr:'slide'},{t:'stat',dur:3.5,value:98,suffix:'%',label:'giao đúng hẹn',tr:'slide'},{t:'quote',dur:5,text:'Cảm ơn vì đã đồng hành.',by:'Đội ngũ Dotline',tr:'dots'},{t:'logo',dur:3,brand:'DOTLINE',cta:'Hẹn gặp năm sau'}]},
 {id:'v-sting5',n:'Logo sting 5s',ar:'16:9',use:'Mở/đóng mọi video của thương hiệu.',bpm:0,scenes:[{t:'logo',dur:5,brand:'DOTLINE',cta:'Nhà máy hiển thị theo thời gian thực'}]}];
const VID_RULES=[
 ['Khung hình','30fps cho UI/chữ, 60fps cho chuyển động nhanh, 24fps cho cảm giác điện ảnh. Render theo thời gian (t), không theo số khung.'],
 ['Tỉ lệ','16:9 (1920×1080) web/YouTube · 9:16 (1080×1920) Reels/TikTok · 1:1 (1080×1080) feed · 4:5 (1080×1350) Instagram.'],
 ['Vùng an toàn','Chữ cách mép ≥ 5% (16:9). 9:16: tránh 14% trên và 20% dưới (giao diện app che).'],
 ['Thời gian đọc','Mỗi dòng chữ trên màn hình ≥ (số từ ÷ 3) + 1 giây. Hook ≤ 6 từ, xuất hiện trong 0.5s đầu.'],
 ['Nhịp & âm nhạc','Cắt cảnh theo phách: 60 / BPM giây mỗi phách. Cảnh chính dài 4–8 phách. Khớp điểm nhấn (số, logo) với phách mạnh.'],
 ['Easing','Vào: ease-out (cubic). Ra: ease-in, nhanh hơn vào ~30%. Di chuyển trong khung: in-out. Nảy chỉ cho chi tiết nhỏ.'],
 ['Chuyển cảnh','Mặc định cắt hoặc mờ 0.3–0.4s. Chuyển cảnh trang trí (phủ chấm, zoom) tối đa 1–2 lần/video, ở chỗ đổi chương.'],
 ['Chữ','Tiêu đề ≥ 8% chiều cao khung, thân ≥ 4%. Một font, 2 độ đậm. Phụ đề luôn có (85% xem không tiếng).'],
 ['Màu','Giữ bảng màu của kho (nền, mực, accent). Accent chỉ cho điểm nhấn; tương phản chữ ≥ 4.5:1.'],
 ['Xuất video','Vì render(t) tất định: dùng Puppeteer/Playwright đặt t = i/fps, chụp từng khung, ghép bằng ffmpeg (-c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p). Hoặc ghi trực tiếp bằng MediaRecorder khi xem trước.']];
const VCSS=`.vp-stage{position:relative;overflow:hidden;background:var(--bg);color:var(--ink);container-type:size;font-family:Archivo,system-ui,sans-serif}
.vp-stage.ar-16x9{width:min(100%,960px);aspect-ratio:16/9}.vp-stage.ar-9x16{height:min(70vh,640px);aspect-ratio:9/16}.vp-stage.ar-1x1{height:min(70vh,560px);aspect-ratio:1}
.vsc{position:absolute;inset:0;display:grid;place-items:center;opacity:0}
.vs-c{text-align:center;padding:0 8cqw;width:100%;box-sizing:border-box}.vs-c.left{text-align:left}
.vs-k{display:block;font-size:3.4cqh;letter-spacing:.2em;text-transform:uppercase;opacity:.75;margin-bottom:2cqh}
.vs-h{font-size:min(10cqh,11cqw);line-height:1.18;font-weight:800;margin:0;letter-spacing:-.02em}.vs-h span{display:inline-block;overflow:hidden;vertical-align:top;line-height:1.18}.vs-h i{display:inline-block;font-style:normal}
.vs-n{display:block;font-size:min(22cqh,18cqw);font-weight:800;letter-spacing:-.04em;font-variant-numeric:tabular-nums;line-height:1}.vs-p{font-size:min(4.2cqh,5cqw);margin:2cqh 0 0;opacity:.85}
.vs-bar{display:block;height:1.2cqh;background:var(--acc);margin:3cqh auto 0;width:40%;transform-origin:left}
.vs-c h2{font-size:min(7cqh,8cqw);margin:0 0 4cqh;font-weight:800}.vs-l{list-style:none;margin:0;padding:0;display:grid;gap:3cqh}.vs-l li{font-size:min(5cqh,6cqw);font-weight:600;display:flex;gap:2cqh;align-items:center}.vs-l li i{width:2.4cqh;height:2.4cqh;border-radius:50%;background:var(--acc);flex:none}
.vs-ui{position:absolute;inset:0;display:grid;place-items:center}.vs-win{width:min(74cqw,110cqh);aspect-ratio:16/10;background:#fff;border-radius:1.6cqh;box-shadow:0 3cqh 8cqh rgba(0,0,0,.35);overflow:hidden;transform-origin:70% 75%;display:flex;flex-direction:column}
.vs-top{display:flex;gap:.8cqh;padding:1.4cqh;background:#f1ece8}.vs-top i{width:1.4cqh;height:1.4cqh;border-radius:50%;background:#d6ccc6}
.vs-body{flex:1;display:flex}.vs-body aside{width:18%;background:#f7f3f0}.vs-body .vsm{flex:1;padding:2.4cqh;display:flex;flex-direction:column;gap:2cqh}
.vs-kpis{display:flex;gap:1.6cqh}.vs-kpis b{flex:1;height:6cqh;border-radius:1cqh;background:#f1ece8}.vs-chart{flex:1;display:flex;align-items:flex-end;gap:1cqh}.vs-chart i{flex:1;height:var(--h);background:var(--bg);border-radius:.6cqh .6cqh 0 0;transform-origin:bottom}
.vs-btn{align-self:flex-end;border:0;border-radius:1cqh;padding:1.4cqh 2.6cqh;font:700 2.6cqh Archivo,sans-serif;background:#1a1210;color:#fff}.vs-btn.on{background:var(--acc);color:#1a1210}
.vs-cur{position:absolute;width:3.4cqh;height:3.4cqh;background:#fff;border:.4cqh solid #1a1210;border-radius:0 50% 50% 50%;transform-origin:0 0;z-index:3}
.vs-cap{position:absolute;bottom:6cqh;left:0;right:0;text-align:center;font-size:min(4.4cqh,5cqw);font-weight:700;margin:0;padding:0 6cqw}
.vs-sp{position:absolute;inset:0;--x:100%}.vs-sp>div{position:absolute;inset:0;display:grid;align-content:center;padding:0 8cqw}.vs-sp>div:first-child{clip-path:inset(0 calc(100% - var(--x)) 0 0);background:color-mix(in srgb,var(--ink) 12%,var(--bg))}
.vs-sp>div:last-child{clip-path:inset(0 0 0 var(--x));padding-left:calc(var(--x) + 4cqw)}.vs-sp small{font-size:3.4cqh;text-transform:uppercase;letter-spacing:.15em;opacity:.7}.vs-sp p{font-size:min(6.4cqh,4.4cqw);font-weight:800;margin:1cqh 0 0;max-width:38cqw}
.vs-div{position:absolute;top:0;bottom:0;left:var(--x);width:.6cqh;background:var(--acc)}
.vs-q{font-size:min(7.4cqh,8cqw);font-weight:800;line-height:1.15;margin:0}.vs-q i{font-style:normal}
.vs-logo{display:grid;grid-template-columns:repeat(5,4cqh);gap:1.4cqh;justify-content:center;margin-bottom:4cqh}.vs-logo i{width:4cqh;height:4cqh;border-radius:50%;background:var(--ink)}.vs-logo i:nth-child(13){background:var(--acc)}
.vs-brand{font-size:min(9cqh,12cqw);font-weight:800;margin:0}
.vp-dots{position:absolute;inset:0;display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:repeat(8,1fr);pointer-events:none;z-index:5}.vp-dots i{background:var(--acc);border-radius:50%;transform:scale(0)}`;
function vidBuild(){const B=document.getElementById('vdBody');
  B.innerHTML='<h3 class="uxh">Storyboard mẫu <span>'+VID_STORY.length+'</span></h3><div class="vsb">'+VID_STORY.map((s,i)=>'<div class="vcard"><b>'+esc(s.n)+' · '+s.ar+'</b><small>'+esc(s.use)+(s.bpm?' · '+s.bpm+' BPM':'')+' · '+(+s.scenes.reduce((a,x)=>a+x.dur,0).toFixed(1))+'s</small><ol>'+s.scenes.map(x=>'<li><b>'+esc(VSCENE[x.t].n)+'</b> · '+x.dur+'s'+(x.tr&&x.tr!=='cut'?' → '+esc(VTRANS[x.tr].n):'')+'</li>').join('')+'</ol><button class="px-g" data-vsb="'+i+'">Copy JSON</button></div>').join('')+'</div>'+
   '<h3 class="uxh">Loại cảnh <span>'+Object.keys(VSCENE).length+'</span></h3><div class="vgrid">'+Object.entries(VSCENE).map(([k,v])=>'<div class="vcard"><b>'+esc(v.n)+'</b><code>'+k+'</code><small>'+esc(v.use)+'</small></div>').join('')+'</div>'+
   '<h3 class="uxh">Chuyển cảnh <span>'+Object.keys(VTRANS).length+'</span></h3><div class="vgrid">'+Object.entries(VTRANS).map(([k,v])=>'<div class="vcard"><b>'+esc(v.n)+'</b><code>'+k+'</code><small>'+(v.d?v.d+'s ở cuối cảnh':'tức thì')+'</small></div>').join('')+'</div>'+
   '<h3 class="uxh">Quy tắc làm video motion</h3><div class="vrules">'+VID_RULES.map(([a,b])=>'<div><b>'+esc(a)+'</b><p>'+esc(b)+'</p></div>').join('')+'</div>';
  B.addEventListener('click',e=>{const b=e.target.closest('[data-vsb]');if(b)copy(JSON.stringify(VID_STORY[+b.dataset.vsb],null,2),'storyboard')})}
