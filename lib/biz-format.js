/* Bộ SME & doanh nghiệp · nền tảng dùng chung (không phụ thuộc phần còn lại của thư viện).
   - Định dạng kiểu Việt Nam: formatVND, vndWords, formatDateVN, định dạng số điện thoại.
   - VietQR: chuỗi EMVCo theo chuẩn NAPAS + bộ mã hoá QR tự viết (byte mode, mức sửa lỗi M, phiên bản 1–10) vẽ ra SVG.
   - Quy ước dữ liệu: gốc mỗi mục có data-biz="<id>", đọc el.data (hoặc <script type="application/json"> con),
     phát CustomEvent "biz:<tên>" nổi bọt, không gọi mạng. Xem plans/…/anatomy/index.md trên nhánh research-materials.
   - Token giao diện làm việc (.bz) có 3 vị: work (màn hình vận hành), shop (quán, tiệm), factory (xưởng, B2B);
     sáng, tối (ca đêm), tương phản cao (ngoài trời). Doanh nghiệp đổi màu thương hiệu bằng --bz-act. */

/* ---------- Định dạng ---------- */
function bzEsc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function formatVND(n,mode){n=Math.round(+n||0);const neg=n<0,a=Math.abs(n);
  if(mode==='short'){const f=(v,u)=>(Math.round(v*100)/100).toString().replace('.',',')+' '+u;
    const s=a>=1e9?f(a/1e9,'tỷ'):a>=1e6?f(a/1e6,'tr'):a>=1e3?(Math.round(a/100)/10).toString().replace('.',',')+'k':String(a);return (neg?'−':'')+s}
  const s=String(a).replace(/\B(?=(\d{3})+(?!\d))/g,'.');return (neg?'−':mode==='signed'&&n>0?'+':'')+s+(mode==='plain'?'':' ₫')}
const BZ_DIG=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
function bzRead3(n,full){const h=Math.floor(n/100),t=Math.floor(n/10)%10,u=n%10,w=[];
  if(full||h)w.push(BZ_DIG[h],'trăm');
  if(t===0){if(u&&(full||h))w.push('linh')}else if(t===1)w.push('mười');else w.push(BZ_DIG[t],'mươi');
  if(u){if(u===1&&t>1)w.push('mốt');else if(u===5&&t>0)w.push('lăm');else if(u===4&&t>1)w.push('tư');else w.push(BZ_DIG[u])}
  return w.join(' ')}
function vndWords(n,unit){n=Math.round(Math.abs(+n||0));unit=unit==null?'đồng':unit;if(n===0)return 'Không'+(unit?' '+unit:'');
  const under=(v,full)=>{const g=[v%1000,Math.floor(v/1000)%1000,Math.floor(v/1e6)],U=['','nghìn','triệu'],w=[];let top=2;while(top>0&&!g[top])top--;
    for(let i=top;i>=0;i--)if(g[i])w.push(bzRead3(g[i],full||i<top)+(i?' '+U[i]:''));return w.join(' ')};
  const read=(v,full)=>{if(v<1e9)return under(v,full);const hi=read(Math.floor(v/1e9),full)+' tỷ',lo=v%1e9;return lo?hi+' '+under(lo,true):hi};
  const s=read(n,false);return s[0].toUpperCase()+s.slice(1)+(unit?' '+unit:'')}
function formatDateVN(d,mode,now){d=d instanceof Date?d:new Date(d);now=now?new Date(now):new Date();const p=v=>String(v).padStart(2,'0');
  const ymd=x=>Date.UTC(x.getFullYear(),x.getMonth(),x.getDate());
  if(mode==='time')return p(d.getHours())+':'+p(d.getMinutes());
  if(mode==='month')return 'Tháng '+(d.getMonth()+1)+'/'+d.getFullYear();
  if(mode==='quarter')return 'Quý '+(Math.floor(d.getMonth()/3)+1)+'/'+d.getFullYear();
  if(mode==='weekday')return ['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'][d.getDay()];
  if(mode==='relative'){const k=Math.round((ymd(d)-ymd(now))/864e5);
    return k===0?'Hôm nay':k===-1?'Hôm qua':k===1?'Ngày mai':k<0?(-k)+' ngày trước':'Sau '+k+' ngày'}
  if(mode==='short')return p(d.getDate())+'/'+p(d.getMonth()+1);
  return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()}
function bzPhone(v){const d=String(v||'').replace(/\D/g,'').replace(/^84/,'0');
  const ok=/^0(3|5|7|8|9)\d{8}$/.test(d)||/^02\d{9}$/.test(d);
  const f=d.length===11?d.replace(/^(\d{3})(\d{4})(\d{4})/,'$1 $2 $3'):d.replace(/^(\d{4})(\d{0,3})(\d{0,3})/,(m,a,b,c)=>[a,b,c].filter(Boolean).join(' '));
  return {digits:d,text:f.trim(),ok}}

/* ---------- VietQR (EMVCo, NAPAS) ---------- */
function bzCrc16(s){let c=0xFFFF;for(const ch of new TextEncoder().encode(s)){c^=ch<<8;for(let i=0;i<8;i++)c=c&0x8000?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')}
function bzTlv(id,v){v=String(v);return id+String(new TextEncoder().encode(v).length).padStart(2,'0')+v}
/* bin: mã BIN 6 số của ngân hàng (vd. 970436 Vietcombank), account: số tài khoản, amount: số tiền (bỏ trống = QR tĩnh), note: nội dung chuyển khoản (không dấu cho chắc). */
function vietqrPayload(o){const acc=bzTlv('00','A000000727')+bzTlv('01',bzTlv('00',o.bin)+bzTlv('01',o.account))+bzTlv('02','QRIBFTTA');
  const note=String(o.note||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[^\w .-]/g,'').slice(0,50);
  let s=bzTlv('00','01')+bzTlv('01',o.amount?'12':'11')+bzTlv('38',acc)+bzTlv('53','704')+(o.amount?bzTlv('54',Math.round(o.amount)):'')+bzTlv('58','VN')+(note?bzTlv('62',bzTlv('08',note)):'')+'6304';
  return s+bzCrc16(s)}

/* ---------- QR encoder: byte mode, ECC M, phiên bản 1–10 (theo thuật toán của Nayuki) ---------- */
const BZQ_ECC=[0,10,16,26,18,24,16,18,22,22,26],BZQ_BLK=[0,1,1,1,2,2,4,4,4,5,5];
function bzqRaw(v){let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r}
function bzqData(v){return Math.floor(bzqRaw(v)/8)-BZQ_ECC[v]*BZQ_BLK[v]}
function bzqMul(x,y){let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z&0xFF}
function bzqDiv(deg){const r=new Array(deg).fill(0);r[deg-1]=1;let root=1;for(let i=0;i<deg;i++){for(let j=0;j<deg;j++){r[j]=bzqMul(r[j],root);if(j+1<deg)r[j]^=r[j+1]}root=bzqMul(root,2)}return r}
function bzqRem(data,div){const r=new Array(div.length).fill(0);for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=bzqMul(c,f))}return r}
function qrMatrix(text,forceMask){const bytes=[...new TextEncoder().encode(text)];let v=1;
  for(;v<=10;v++)if(4+(v<10?8:16)+bytes.length*8<=bzqData(v)*8)break;if(v>10)throw new Error('QR quá dài');
  const cap=bzqData(v)*8,bits=[],put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>>i)&1)};
  put(4,4);put(bytes.length,v<10?8:16);bytes.forEach(b=>put(b,8));put(0,Math.min(4,cap-bits.length));put(0,(8-bits.length%8)%8);
  for(let p=0xEC;bits.length<cap;p^=0xEC^0x11)put(p,8);
  const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(''),2));
  const nb=BZQ_BLK[v],el=BZQ_ECC[v],raw=Math.floor(bzqRaw(v)/8),ns=nb-raw%nb,sl=Math.floor(raw/nb),dv=bzqDiv(el),bl=[];
  for(let i=0,k=0;i<nb;i++){const d=cw.slice(k,k+sl-el+(i<ns?0:1));k+=d.length;const e=bzqRem(d,dv);if(i<ns)d.push(0);bl.push(d.concat(e))}
  const all=[];for(let i=0;i<bl[0].length;i++)bl.forEach((b,j)=>{if(i!==sl-el||j>=ns)all.push(b[i])});
  const N=v*4+17,M=[...Array(N)].map(()=>new Array(N).fill(false)),F=[...Array(N)].map(()=>new Array(N).fill(false));
  const set=(x,y,d)=>{M[y][x]=d;F[y][x]=true};
  for(let i=0;i<N;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
  const finder=(x,y)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<N&&yy>=0&&yy<N)set(xx,yy,d!==2&&d!==4)}};
  finder(3,3);finder(N-4,3);finder(3,N-4);
  if(v>1){const na=Math.floor(v/7)+2,st=Math.ceil((v*4+4)/(na*2-2))*2,ps=[6];for(let p=N-7;ps.length<na;p-=st)ps.splice(1,0,p);
    ps.forEach((a,i)=>ps.forEach((b,j)=>{if((i===0&&j===0)||(i===0&&j===na-1)||(i===na-1&&j===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(a+dx,b+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}))}
  const fmt=m=>{const d=(0<<3)|m;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412,g=i=>((b>>>i)&1)===1;
    for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));
    for(let i=0;i<8;i++)set(N-1-i,8,g(i));for(let i=8;i<15;i++)set(8,N-15+i,g(i));set(8,N-8,true)};
  fmt(0);
  if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(v<<12)|r;for(let i=0;i<18;i++){const t=((b>>>i)&1)===1,a=N-11+i%3,c=Math.floor(i/3);set(a,c,t);set(c,a,t)}}
  let i=0;for(let r=N-1;r>=1;r-=2){if(r===6)r=5;for(let vt=0;vt<N;vt++)for(let j=0;j<2;j++){const x=r-j,up=((r+1)&2)===0,y=up?N-1-vt:vt;
    if(!F[y][x]&&i<all.length*8){M[y][x]=((all[i>>>3]>>>(7-(i&7)))&1)===1;i++}}}
  const MK=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
  const mask=m=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!F[y][x]&&MK[m](x,y))M[y][x]=!M[y][x]};
  const pen=()=>{let s=0,dark=0;const line=g=>{let p=0,run=1;for(let k=1;k<=N;k++){if(k<N&&g(k)===g(k-1))run++;else{if(run>=5)p+=run-2;run=1}}
      for(let k=0;k+10<N;k++){const w=[];for(let t=0;t<11;t++)w.push(g(k+t)?1:0);const z=w.join('');if(z==='10111010000'||z==='00001011101')p+=40}return p};
    for(let y=0;y<N;y++)s+=line(x=>M[y][x]);for(let x=0;x<N;x++)s+=line(y=>M[y][x]);
    for(let y=0;y<N-1;y++)for(let x=0;x<N-1;x++){const c=M[y][x];if(c===M[y][x+1]&&c===M[y+1][x]&&c===M[y+1][x+1])s+=3}
    M.forEach(r=>r.forEach(c=>dark+=c));s+=Math.floor(Math.abs(dark*20-N*N*10)/(N*N))*10;return s};
  let best=forceMask;if(best==null){let low=1/0;for(let m=0;m<8;m++){mask(m);fmt(m);const p=pen();if(p<low){low=p;best=m}mask(m)}}
  mask(best);fmt(best);return M}
function qrSvg(text,label){const M=qrMatrix(text),n=M.length,q=4;let d='';M.forEach((r,y)=>r.forEach((c,x)=>{if(c)d+='M'+(x+q)+' '+(y+q)+'h1v1h-1z'}));
  return '<svg class="bz-qr" viewBox="0 0 '+(n+q*2)+' '+(n+q*2)+'" role="img" aria-label="'+bzEsc(label||'Mã QR')+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>'}

/* ---------- Trạng thái nghiệp vụ dùng chung ---------- */
const BZ_STATUS={draft:['Nháp','○','mut'],awaiting:['Chờ thanh toán','◷','warn'],pending:['Chờ xử lý','◷','warn'],claimed:['Đang kiểm tra','◷','info'],partial:['Trả một phần','◑','info'],paid:['Đã thanh toán','✓','ok'],overdue:['Quá hạn','!','bad'],approved:['Đã duyệt','✓','ok'],rejected:['Từ chối','✕','bad'],cancelled:['Đã huỷ','–','mut'],done:['Hoàn tất','✓','ok'],sent:['Đã gửi','↗','info'],viewed:['Đã xem','◉','info'],accepted:['Đã chấp nhận','✓','ok'],changes:['Cần chỉnh sửa','✎','warn'],expired:['Hết hạn','–','mut'],confirmed:['Đã xác nhận','✓','ok'],upcoming:['Sắp tới','◷','info'],today:['Hôm nay','●','act'],noshow:['Không đến','✕','bad'],signed:['Đã ký','✓','ok'],declined:['Đã từ chối','✕','bad'],disputed:['Có sai lệch','!','warn'],issued:['Đã phát hành','✓','ok'],adjusted:['Đã điều chỉnh','✎','info'],replaced:['Đã thay thế','↻','mut'],refunded:['Đã hoàn tiền','↺','mut'],delivered:['Đã giao','✓','ok'],todeliver:['Chờ giao','◷','warn'],partdelivered:['Giao một phần','◑','info'],refused:['Bị từ chối nhận','✕','bad']};
function bzTag(s,solid,label){const t=BZ_STATUS[s]||[s,'•','mut'];return '<span class="bz-tag bz-t-'+t[2]+(solid?' solid':'')+'"><i aria-hidden="true">'+t[1]+'</i>'+bzEsc(label||t[0])+'</span>'}
function bzMoney(n,mode){const s=formatVND(n,mode==='large'?'plain':mode);return mode==='large'?'<span class="bz-money lg">'+s+'<small>₫</small></span>':'<span class="bz-money">'+s+'</span>'}

/* ---------- Gắn dữ liệu và phát sự kiện ---------- */
function bizEmit(el,name,detail){el.dispatchEvent(new CustomEvent('biz:'+name,{bubbles:true,detail:detail||{}}))}
function bizMount(root,item,data){root.dataset.biz=item.id;root.classList.add('bz');
  const js=root.querySelector(':scope>script[type="application/json"]');if(data==null&&js)try{data=JSON.parse(js.textContent)}catch(e){}
  let cur=data==null?item.sample:data;
  const draw=()=>{root.innerHTML=item.render(cur,root);if(item.run)item.run(root,cur)};
  Object.defineProperty(root,'data',{configurable:true,get:()=>cur,set:v=>{cur=v;draw()}});
  if(!root.__bz){root.__bz=1;root.addEventListener('click',ev=>{const b=ev.target.closest('[data-bzcopy]');if(!b||!root.contains(b))return;
    const t=b.dataset.bzcopy,done=()=>{const o=b.innerHTML;b.innerHTML=bzI('check')+'Đã sao chép';b.disabled=true;setTimeout(()=>{b.innerHTML=o;b.disabled=false},1500)};
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(done,done);bizEmit(root,'copy',{text:t})})}
  draw();return root}
/* Đổi một phần dữ liệu rồi vẽ lại, giữ nguyên ô đang được chọn bằng phím (theo data-k). */
function bzSet(root,patch){const a=document.activeElement,k=a&&root.contains(a)&&a.dataset?a.dataset.k:null;root.data=Object.assign({},root.data,patch);
  if(k){const n=root.querySelector('[data-k="'+k+'"]');if(n)n.focus()}}
const BZ_ICO={phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',chat:'M4 5h16v11H9l-5 4z',pin:'M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
 clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',check:'M5 12.5l4.5 4.5L19 7.5',x:'M6 6l12 12M18 6L6 18',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',dl:'M12 4v11M7 10l5 5 5-5M5 20h14',
 copy:'M9 9h11v11H9zM5 15H4V4h11v1',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',mail:'M3 6h18v12H3zM3 7l9 6 9-6',
 nav:'M3 11l18-8-8 18-2-8z',plus:'M12 5v14M5 12h14',minus:'M5 12h14',home:'M4 11l8-7 8 7v9H4z',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',bell:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
 file:'M6 3h9l4 4v14H6zM14 3v5h5',search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',upload:'M12 20V9M7 14l5-5 5 5M5 4h14',chart:'M5 20V11M11 20V5M17 20v-7M3 20h18',
 box:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',tag:'M3 12V4h8l10 10-8 8zM7.5 8.5h.01',globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
 shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',truck:'M2 6h12v10H2zM14 10h4l3 3v3h-7zM6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
 cart:'M3 4h3l2.5 11h10L21 7H7M10 20h.01M17 20h.01',menu:'M4 7h16M4 12h16M4 17h16',pen:'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',img:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01'};
function bzI(n,s){return '<svg class="bz-i" width="'+(s||20)+'" height="'+(s||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(BZ_ICO[n]||'')+'"/></svg>'}
/* ---------- Token giao diện làm việc + phần tử nền dùng chung ---------- */
const BZBASE='.bz{--bz-bg:#fff;--bz-fg:#1b1d21;--bz-mut:#5b6170;--bz-line:#dfe2e8;--bz-soft:#f4f5f8;--bz-act:#0b57d0;--bz-on:#fff;--bz-ok:#17663f;--bz-warn:#8a4b00;--bz-bad:#b3261e;--bz-info:#1d5aa8;--bz-r:12px;--bz-tap:44px;--bz-f:Archivo,system-ui,sans-serif;--bz-fd:var(--bz-f);display:block;container-type:inline-size;background:var(--bz-bg);color:var(--bz-fg);font:400 16px/1.5 var(--bz-f);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}'+
 '.bz[data-taste=shop]{--bz-bg:#fbf7f1;--bz-fg:#2a1d14;--bz-mut:#6b5a4c;--bz-line:#e7dccd;--bz-soft:#f3ebdf;--bz-act:#a3401c;--bz-r:16px;--bz-fd:Georgia,"Times New Roman",serif}'+
 '.bz[data-taste=factory]{--bz-bg:#f5f6f7;--bz-fg:#15191e;--bz-mut:#525b66;--bz-line:#d5d9de;--bz-soft:#e9ecef;--bz-act:#1f4e79;--bz-r:6px}'+
 '.bz[data-mode=dark]{--bz-bg:#14161a;--bz-fg:#eceef2;--bz-mut:#a3a9b5;--bz-line:#2d3139;--bz-soft:#1d2026;--bz-act:#8ab4ff;--bz-on:#0b1a33;--bz-ok:#6fd39b;--bz-warn:#f2b45c;--bz-bad:#ff8a80;--bz-info:#8ab4ff}'+
 '.bz[data-mode=hc]{--bz-bg:#fff;--bz-fg:#000;--bz-mut:#222;--bz-line:#000;--bz-soft:#fff;--bz-act:#0033a0;--bz-ok:#004d26;--bz-warn:#5c3200;--bz-bad:#8b0000;--bz-info:#0033a0}'+
 '.bz-i{flex:none}.bz a{color:var(--bz-act)}.bz *{box-sizing:border-box}.bz button,.bz input,.bz select,.bz textarea{font:inherit;color:inherit}.bz h1,.bz h2,.bz h3,.bz h4,.bz p{margin:0}'+
 '.bz-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:var(--bz-tap);padding:0 18px;border-radius:calc(var(--bz-r) - 2px);border:1.5px solid var(--bz-act);background:var(--bz-act);color:var(--bz-on);font-weight:700;cursor:pointer;text-decoration:none}'+
 '.bz-b.o{background:transparent;color:var(--bz-act)}.bz-b.q{border-color:var(--bz-line);background:var(--bz-bg);color:var(--bz-fg)}.bz-b.w{width:100%}.bz-b:disabled{opacity:.45;cursor:not-allowed}.bz-b:focus-visible,.bz-in:focus-visible,.bz [tabindex]:focus-visible,.bz-chip:focus-visible{outline:2px solid var(--bz-act);outline-offset:2px}'+
 '.bz-in{width:100%;min-height:var(--bz-tap);padding:0 12px;border:1.5px solid var(--bz-line);border-radius:calc(var(--bz-r) - 4px);background:var(--bz-bg)}.bz-in[aria-invalid=true]{border-color:var(--bz-bad)}textarea.bz-in{padding:10px 12px;min-height:84px;resize:vertical}'+
 '.bz-lb{display:grid;gap:6px;font-size:14px;font-weight:600}.bz-hint{font-size:13px;color:var(--bz-mut);font-weight:400}.bz-err{font-size:13px;color:var(--bz-bad);font-weight:600}'+
 '.bz-m{color:var(--bz-mut);font-size:14px}.bz-card{background:var(--bz-bg);border:1px solid var(--bz-line);border-radius:var(--bz-r);padding:16px}.bz-soft{background:var(--bz-soft);border-radius:var(--bz-r);padding:14px}'+
 '.bz-row{display:flex;align-items:center;gap:10px}.bz-sp{margin-left:auto}.bz-st{display:grid;gap:12px}.bz-h{font:800 20px/1.25 var(--bz-fd)}.bz-hx{font:800 clamp(26px,5vw,40px)/1.1 var(--bz-fd)}'+
 '.bz-tag{display:inline-flex;align-items:center;gap:5px;padding:2px 10px 2px 8px;border-radius:99px;font-size:13px;font-weight:700;line-height:22px;white-space:nowrap;color:var(--c);background:color-mix(in srgb,var(--c) 12%,var(--bz-bg))}.bz-tag i{font-style:normal}.bz-tag.solid{background:var(--c);color:var(--bz-bg)}'+
 '.bz-t-ok{--c:var(--bz-ok)}.bz-t-warn{--c:var(--bz-warn)}.bz-t-bad{--c:var(--bz-bad)}.bz-t-info{--c:var(--bz-info)}.bz-t-mut{--c:var(--bz-mut)}.bz-t-act{--c:var(--bz-act)}'+
 '.bz-money{white-space:nowrap;font-variant-numeric:tabular-nums}.bz-money.lg{font:800 32px/1.1 var(--bz-f);letter-spacing:-.01em}.bz-money.lg small{font-size:.5em;vertical-align:.7em;margin-left:3px}'+
 '.bz-chip{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border:1.5px solid var(--bz-line);border-radius:99px;background:var(--bz-bg);cursor:pointer;font-size:14px;font-weight:600;white-space:nowrap}.bz-chip[aria-pressed=true],.bz-chip[aria-checked=true],.bz-chip[aria-selected=true]{border-color:var(--bz-act);background:color-mix(in srgb,var(--bz-act) 10%,var(--bz-bg));color:var(--bz-act)}.bz-chip:disabled{opacity:.4;text-decoration:line-through;cursor:not-allowed}'+
 '.bz-scr{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.bz-scr::-webkit-scrollbar{display:none}'+
 '.bz-tbl{width:100%;border-collapse:collapse;font-size:14px}.bz-tbl th{text-align:left;font-weight:700;color:var(--bz-mut);font-size:12px;text-transform:uppercase;letter-spacing:.04em;padding:8px 6px;border-bottom:1.5px solid var(--bz-fg)}.bz-tbl td{padding:8px 6px;border-bottom:1px solid var(--bz-line);vertical-align:top}.bz-tbl .n{text-align:right;white-space:nowrap}'+
 '.bz-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.bz-qr{display:block;width:100%;height:auto;image-rendering:pixelated}'+
 '.bz-sk{background:linear-gradient(90deg,var(--bz-soft),var(--bz-line),var(--bz-soft));background-size:200% 100%;animation:bzsk 1.2s linear infinite;border-radius:6px;min-height:14px}@keyframes bzsk{to{background-position:-200% 0}}'+
 '.bz-pic{background:linear-gradient(135deg,color-mix(in srgb,var(--bz-act) 22%,var(--bz-soft)),var(--bz-soft));border-radius:var(--bz-r);display:grid;place-items:center;color:var(--bz-mut);font-size:13px;overflow:hidden}'+
 '@media (prefers-reduced-motion:reduce){.bz *,.bz *::before,.bz *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}';

/* ---------- Đóng gói để Copy chạy độc lập: chỉ lấy các hàm mà mục thật sự gọi tới ---------- */
const BZFN=[bzEsc,formatVND,bzRead3,vndWords,formatDateVN,bzPhone,bzCrc16,bzTlv,vietqrPayload,bzqRaw,bzqData,bzqMul,bzqDiv,bzqRem,qrMatrix,qrSvg,bzTag,bzMoney,bizEmit,bizMount,bzSet,bzI];
const BZK={BZ_DIG,BZQ_ECC,BZQ_BLK,BZ_STATUS,BZ_ICO};
function bzLib(code){const fn=new Map(BZFN.map(f=>[f.name,String(f)])),use=new Set(),ks=new Set();let txt=code,grew=true;
  while(grew){grew=false;fn.forEach((src,n)=>{if(!use.has(n)&&new RegExp('\\b'+n+'\\b').test(txt)){use.add(n);txt+='\n'+src;grew=true}});
    Object.keys(BZK).forEach(k=>{if(!ks.has(k)&&new RegExp('\\b'+k+'\\b').test(txt)){ks.add(k);grew=true}})}
  return [...ks].map(k=>'const '+k+'='+JSON.stringify(BZK[k])+';').join('\n')+'\n'+BZFN.filter(f=>use.has(f.name)).map(String).join('\n')}
