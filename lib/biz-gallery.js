/* Bộ SME & doanh nghiệp · gắn vào thư viện.
   - Thêm các section vào tab Application UI (phần nền, bố cục, đặt lịch, chứng từ) và Blocks (website quán, website doanh nghiệp).
   - Mỗi thẻ có bộ chọn trạng thái, vị giao diện, chế độ sáng/tối/tương phản cao; Copy cho ra một file HTML chạy độc lập.
   - Bổ sung mục biz:* vào catalog (buildCatalog) và chi tiết vào patterns (uxExport) bằng cách bọc hàm, không sửa guide.js/ux.js.
   Phần gắn nhãn tra cứu (surface, models, levels, roles, needs) do agent khác làm theo phase 1 của kế hoạch, ở đây chỉ có group và layout. */
const BZG={
  found:{t:'SME · phần nền tiếng Việt',d:'Số tiền VND và bằng chữ, mã số thuế, địa chỉ 2 cấp, số điện thoại, VietQR, gửi Zalo, nhãn trạng thái, ngày, khổ in nhiệt và A4, vị giao diện làm việc. Mọi mục SME khác dùng lại các phần này.',host:'#app-ui',kind:'app-ui',grp:'foundation'},
  layout:{t:'SME · 8 bố cục dùng chung',d:'Trang quán, trang khách xem chứng từ, luồng từng bước, màn hình chủ, quầy, văn phòng, A4, in nhiệt. Mỗi mục SME ghi rõ nó nằm trong bố cục nào.',host:'#app-ui',kind:'template',grp:'layout'},
  order:{t:'SME · đặt món, đặt hàng',d:'Menu gọi món tại bàn qua QR, chọn tuỳ chọn món, giỏ hàng, thanh toán (giao, lấy tại quán, ăn tại chỗ; tiền mặt hoặc VietQR), theo dõi đơn, giờ đặt trước, chi tiết sản phẩm, giá sỉ theo số lượng, đặt qua Zalo, đặt lại đơn cũ.',host:'#app-ui',kind:'app-ui',grp:'ordering'},
  book:{t:'SME · đặt lịch',d:'Luồng đặt lịch kiểu Fresha cho tiệm tóc, spa, phòng khám, homestay: chọn dịch vụ, người làm, giờ, xem lại và đặt cọc, xác nhận, chi tiết lịch hẹn, tin nhắc.',host:'#app-ui',kind:'app-ui',grp:'booking'},
  doc:{t:'SME · chứng từ gửi khách',d:'Báo giá, xác nhận đơn, yêu cầu thanh toán, hoá đơn, phiếu thu, phiếu giao, đối chiếu công nợ, nhắc nợ, chấp nhận hợp đồng, lịch thanh toán theo mốc, bảng giá. Mặt điện thoại và mặt in dùng chung một dữ liệu.',host:'#app-ui',kind:'app-ui',grp:'document'},
  site:{t:'SME · website quán, tiệm',d:'Section cho trang một trang của quán: đang mở cửa, thực đơn, dịch vụ, giờ và chỉ đường, chi nhánh, đánh giá, khuyến mãi, thanh hành động trên điện thoại… Dữ liệu vào là một object nội dung.',host:'#blocks',kind:'block',grp:'sme-site'},
  owner:{t:'SME · điện thoại của chủ quán',d:'Trang chủ và 9 thẻ trả lời câu hỏi của chủ: tiền đang có, hôm nay bán bao nhiêu, ai nợ, hàng sắp hết, ca hôm nay, chờ duyệt, huỷ món, hạn thuế, món bán chạy. Một khung thẻ chung: câu hỏi, một câu trả lời lớn, một dòng so sánh, một hành động.',host:'#app-ui',kind:'app-ui',grp:'owner'},
  staff:{t:'SME · nhân viên ở quầy và ngoài đường',d:'Màn bán hàng ở quầy (ô món, đơn, thu tiền, xác nhận đã thu), sơ đồ bàn, phiếu và màn hình bếp, mở và đóng ca, huỷ món có lý do, đặt hàng ngoài thị trường, chuyến giao hàng, chấm công. Vùng chạm 56 px.',host:'#app-ui',kind:'app-ui',grp:'staff'},
  office:{t:'SME · văn phòng trên máy tính',d:'Sổ quỹ, ghi chi phí kèm ảnh, công nợ, ghi nhận trả một phần, hạn mức nợ, tồn kho, nhập hàng, kiểm kê, gộp mặt hàng trùng, nhập từ Excel, hồ sơ khách, xin duyệt, phân quyền, nhật ký thao tác, lịch thuế. Dùng bàn phím được, xuất Excel ở mọi bảng.',host:'#app-ui',kind:'app-ui',grp:'back-office'},
  ops:{t:'SME · sản xuất và giao hàng',d:'Lệnh sản xuất (bảng kanban và màn hình dưới xưởng), định mức vật tư có cộng giá thành, báo cáo sản lượng theo ca có OEE, kế hoạch xếp xe có cảnh báo quá tải.',host:'#app-ui',kind:'app-ui',grp:'operations'},
  b2b:{t:'SME · website doanh nghiệp B2B',d:'Section cho xưởng, nhà máy, nhà phân phối: năng lực, catalog không giá, bảng thông số, chứng nhận, khách hàng, quy trình, yêu cầu báo giá, đại lý, thị trường xuất khẩu, tuyển dụng.',host:'#blocks',kind:'block',grp:'b2b-site'}
};
const BZTASTE={site:'shop',b2b:'factory',order:'shop',book:'shop',ops:'factory'};
function bzEvents(x){const s=String(x.render)+String(x.run||''),o=new Set();s.replace(/bizEmit\(root,'([\w-]+)'/g,(m,n)=>o.add('biz:'+n));return [...o]}
function bzCode(x,data,taste,mode){const src='{id:'+JSON.stringify(x.id)+(x.states?',states:'+JSON.stringify(x.states):'')+',render:'+String(x.render)+(x.run?',run:'+String(x.run):'')+'}';
  const json=JSON.stringify(data).replace(/</g,'\\u003c');
  return '<!-- '+x.n+' — Dot Motion Lab · bộ SME (biz:'+x.id+'). Đổi dữ liệu: el.data = {...}. Sự kiện: '+(bzEvents(x).join(', ')||'không')+' -->\n<style>\n'+BZBASE+'\n'+BZKIT+'\n'+x.css+'\n</style>\n'+
   '<div data-biz="'+x.id+'"'+(taste&&taste!=='work'?' data-taste="'+taste+'"':'')+(mode&&mode!=='light'?' data-mode="'+mode+'"':'')+'><script type="application/json">'+json+'<\/script></div>\n'+
   '<script>\n'+bzLib(src+' bizMount')+'\nconst ITEM='+src+';\nbizMount(document.querySelector(\'[data-biz="'+x.id+'"]\'),ITEM);\n<\/script>\n'}
const BZSTN={light:'Sáng',dark:'Ca đêm',hc:'Tương phản cao'};
function bzStateName(s,x){if(x&&x.sn&&x.sn[s])return x.sn[s];const t=BZ_STATUS[s];return t?t[0]:({empty:'Trống',invalid:'Nhập sai',looking:'Đang tra cứu',found:'Tìm thấy',notfound:'Không thấy',closed:'Ngừng hoạt động',edit:'Đang sửa',read:'Chỉ xem',waiting:'Chờ chuyển',checking:'Đang kiểm tra',idle:'Chưa gửi',failed:'Lỗi',portrait:'Khổ dọc',landscape:'Khổ ngang','58':'58 mm','80':'80 mm',light:'Sáng',dark:'Ca đêm',hc:'Tương phản cao',open:'Đang mở',closing:'Sắp đóng',holiday:'Ngày lễ',none:'Chưa chọn',selected:'Đã chọn',loading:'Đang tải',full:'Hết chỗ',taken:'Vừa có người đặt',nodeposit:'Không cần cọc',deposit:'Chờ cọc',received:'Đã nhận cọc',approval:'Chờ quán duyệt',daybefore:'Trước 1 ngày',twohours:'Trước 2 giờ',simple:'Đơn giản',intro:'Có giới thiệu',gentle:'Nhẹ nhàng',firm:'Dứt khoát',final:'Lần cuối',current:'Hiện hành',outdated:'Đã cũ',filling:'Đang điền',sending:'Đang gửi',none2:'Không có',active:'Đang chạy',ending:'Sắp hết',expiredv:'Hết hạn',few:'Ít',many:'Nhiều',nojobs:'Không tuyển',nodealer:'Không có đại lý',nolocation:'Chưa cho vị trí',noresult:'Không có kết quả',unavailable:'Không làm hôm đó',minstay:'Chưa đủ số đêm'})[s]||(typeof BZSN!=='undefined'&&BZSN[s])||s}
function bizBuild(view){
  if(!document.getElementById('bzcss')){
  const st=document.createElement('style');st.id='bzcss';st.textContent=BZBASE+BZKIT+BIZ.map(x=>x.css).join('\n')+
   '.bzg-ctl{display:flex;flex-wrap:wrap;gap:6px 12px;padding:8px 14px;border-top:1px solid rgba(127,127,127,.25);font-size:13px;align-items:center}.bzg-ctl label{display:inline-flex;gap:6px;align-items:center}.bzg-ctl select{font:inherit;font-size:13px;min-height:32px;border-radius:8px;border:1px solid rgba(127,127,127,.45);background:transparent;color:inherit;padding:0 6px}.bzg-ctl select option{color:#111}.bzg-pv{padding:0!important;display:block!important;min-height:0!important;overflow:hidden;position:relative}.bzg-pv .bzs-gl .fs{position:absolute}.bzg-pv>.bz{border-radius:0 0 12px 12px}';
  document.head.appendChild(st);
  }
  const opt=(k,L,cur)=>'<label>'+k+'<select data-bzsel="'+(k==='Trạng thái'?'state':k==='Vị'?'taste':'mode')+'">'+L.map(([v,t])=>'<option value="'+v+'"'+(v===cur?' selected':'')+'>'+t+'</option>').join('')+'</select></label>';
  Object.entries(BZG).forEach(([g,G])=>{if(G.host!=='#'+view)return;const host=document.querySelector(G.host),L=BIZ.filter(x=>x.g===g);if(!host||!L.length)return;
    host.insertAdjacentHTML('beforeend','<div class="sh" style="margin-top:36px" id="bz-'+g+'"><h2>'+G.t+' <span>'+L.length+'</span></h2><p>'+G.d+'</p></div><div class="blks two">'+L.map(x=>{const ta=BZTASTE[g]||'work';
      return '<div class="blk'+(x.full?' full':'')+'" data-name="'+bzEsc(x.n)+'" data-pxi="bz" data-bzitem="'+x.id+'"><div class="bh"><h3>'+bzEsc(x.n)+'</h3><p>'+bzEsc(x.d)+'<br><small><b>Bố cục:</b> '+bzEsc(x.lay)+' · <b>id:</b> biz:'+x.id+'</small></p><button data-copyblk>Copy</button></div>'+
       '<div class="bzg-ctl">'+(x.states?opt('Trạng thái',x.states.map(s=>[s,bzStateName(s,x)]),x.states[0]):'')+(x.g==='found'&&x.id==='taste-work'?'':opt('Vị',[['work','Làm việc'],['shop','Quán, tiệm'],['factory','Xưởng, B2B']],ta)+opt('Chế độ',[['light','Sáng'],['dark','Ca đêm'],['hc','Tương phản cao']],'light'))+'</div>'+
       '<div class="pv bzg-pv"><div class="bzg-root"'+(ta!=='work'?' data-taste="'+ta+'"':'')+'></div></div></div>'}).join('')+'</div>');
    L.forEach(x=>{const card=host.querySelector('[data-bzitem="'+x.id+'"]'),root=card.querySelector('.bzg-root');
      try{bizMount(root,x,JSON.parse(JSON.stringify(Object.assign({},x.sample,x.states?{state:x.states[0]}:{}))));if(x.demo)x.demo(root)}catch(e){console.warn('biz:'+x.id,e)}
      card.querySelectorAll('[data-bzsel]').forEach(s=>s.onchange=()=>{const k=s.dataset.bzsel;
        if(k==='state')root.data=Object.assign({},root.data,{state:s.value});
        else if(k==='taste'){if(s.value==='work')delete root.dataset.taste;else root.dataset.taste=s.value}
        else{if(s.value==='light')delete root.dataset.mode;else root.dataset.mode=s.value}})})});
  ['countA','countB'].forEach((id,i)=>{const c=document.getElementById(id);if(c)c.textContent=document.querySelectorAll((i?'#blocks':'#app-ui')+' .blk').length})}
  document.addEventListener('click',ev=>{const b=ev.target.closest('.blk[data-bzitem] [data-copyblk]');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();
    const card=b.closest('.blk'),x=BIZ.find(i=>i.id===card.dataset.bzitem),root=card.querySelector('.bzg-root');
    copy(bzCode(x,root.data,root.dataset.taste,root.dataset.mode),x.n)},true);
/* catalog + patterns: thêm mục biz:* (chưa có nhãn surface/models/levels/roles/needs: phần đó của agent gắn nhãn). */
if(typeof buildCatalog==='function'){const _bc=buildCatalog;buildCatalog=function(){const c=_bc();
  BIZ.forEach(x=>c.items.push({id:'biz:'+x.id,kind:BZG[x.g].kind,name:x.n,group:BZG[x.g].grp,layout:x.lay,states:x.states||[],events:bzEvents(x),desc:x.d}));
  c.counts=c.items.reduce((a,r)=>(a[r.kind]=(a[r.kind]||0)+1,a),{});return c}}
if(typeof uxExport==='function'){const _ux=uxExport;uxExport=function(){const o=_ux();
  o.biz={note:'Bộ SME & doanh nghiệp. Gốc mỗi mục có data-biz="<id>", đọc el.data hoặc <script type="application/json"> con, phát CustomEvent "biz:<tên>" nổi bọt, không gọi mạng. CSS nền: base. Hàm dùng chung: formatVND, vndWords, formatDateVN, bzPhone, vietqrPayload, qrSvg, bzTag, bizMount. Lấy code chạy được bằng nút Copy trên thẻ.',
   base:BZBASE+BZKIT,status:BZ_STATUS,groups:Object.fromEntries(Object.entries(BZG).map(([k,v])=>[k,{name:v.t,kind:v.kind,group:v.grp,desc:v.d}])),
   items:BIZ.map(x=>({id:'biz:'+x.id,name:x.n,group:BZG[x.g].grp,layout:x.lay,states:x.states||[],events:bzEvents(x),desc:x.d,css:x.css,sample:x.sample}))};return o}}
