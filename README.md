# Dot Motion Lab

Thư viện thiết kế để **agent** (và người) tra cứu khi làm app, website, landing page và video motion: hiệu ứng, component, block, application UI, UX pattern theo 12 ngành, template trang, sơ đồ UX, foundations, motion và dữ liệu video. Toàn bộ là **HTML, CSS, JS thuần**, không build, không dependency.

Mở `index.html` bằng trình duyệt là chạy.

## Có gì trong kho

| Phần | Số lượng | Nội dung |
|---|---:|---|
| Hiệu ứng / component | 382 | 12 nhóm mục đích × 11 phong cách: Soft, Dot, Liquid, Flow, Graphic và 6 chất liệu Glass, Clay, Metal, Grain, Neon, Holo |
| Blocks | 50 | Header, hero, bằng chứng, tính năng, giá, CTA, FAQ, blog, đội ngũ, liên hệ, footer, TMĐT |
| Application UI | 139 | Dashboard, form, primitives (combobox, date picker, OTP, kanban, data grid…), AI kit, 5 bố cục theo khung (bento, masonry, breakout, sticky stack, auto-grid có trần cột), 4 mẫu có script (command palette tìm mờ, tree view, splitter, hàng đợi toast), bộ icon riêng 86 icon, và đợt 3: 17 mục tính năng web rất mới & hiệu ứng vui (corner-shape, sibling-index, view transition trong khung, scroll-state, ::scroll-marker, interestfor, base-select, commandfor, kích hoạt theo cuộn, contrast-color; mắt nhìn theo, mascot che mắt, nút than thở, sticker bóc, lịch xé, dây đèn, thanh cảm xúc), 6 biểu đồ SVG, 4 mục chat & cộng đồng, 4 mục game hoá, 3 mục màn hình lớn & kiosk (có andon SMT), 4 mục khả năng tiếp cận, 3 mục chủ đề màu & dark mode, và đợt 4: 47 mục cho 8 nhóm việc hằng ngày (biểu mẫu và thanh toán, lịch và đặt phòng, báo cáo và in A4, trình phát media, đa ngôn ngữ và RTL, tooltip, menu, hộp thoại, khối trang web, giao diện Tết và theo mùa có lịch âm tự tính) |
| UX patterns | 191 | Section, component, layout, mobile — chung và theo 12 ngành |
| Flows / Templates | 27 / 27 | Luồng nhiều màn, bố cục cả trang (kể cả landing chiến dịch Tết/dịp lễ) |
| Foundations | 27 | Chữ, khoảng cách, bo góc, màu, mật độ… nội dung, nhấn mạnh, hình ảnh, nhịp, trang trí, art direction… và căn bảng, căn số, căn chữ, primitive bố cục, canonical layout, trạng thái component, hệ màu, bo góc lồng nhau |
| Motion | 50 | Chuyển màn, micro-interaction, cuộn, spring system, image showcase, trang trí + ngân sách chuyển động |
| Video | — | Storyboard mẫu, loại cảnh, quy tắc; dữ liệu khớp skill `ak-motion-video` (arc, hook, shot, camera, 70 style) |
| Bộ SME & doanh nghiệp | 122 | Mục `biz:*` cho quán, tiệm, xưởng Việt Nam: 12 phần nền (tiền VND và bằng chữ, mã số thuế, địa chỉ 2 cấp, VietQR, Zalo, in nhiệt, A4), 8 bố cục, 10 đặt món, 9 đặt lịch, 12 chứng từ gửi khách, 16 section website quán, 14 section website B2B, 10 màn hình chủ quán trên điện thoại, 12 màn hình nhân viên (bán hàng, bếp, ca, giao hàng, chấm công), 15 màn hình văn phòng (sổ quỹ, công nợ, kho, nhập Excel, quyền, nhật ký, lịch thuế), 4 màn hình sản xuất (lệnh sản xuất, định mức, báo cáo ca có OEE, xếp xe) |
| Sắp nghiên cứu | 7 | Nhóm đã đặt chỗ, chưa có nội dung |

## Agent dùng thế nào

1. Đọc `data/catalog.json` — mỗi mục một dòng: `id`, `kind`, `purposes`, `platforms`, `industry`, `use`, `avoid`, `cost`.
2. Lọc theo việc cần làm, rồi mở chi tiết (html/css/js, quy tắc UX, layout) trong `data/patterns.json`.
3. Làm theo `docs/AGENT.md`: đọc foundations nội dung/hình ảnh/nhịp/trang trí/art direction và ngân sách chuyển động **trước khi dựng**, tự kiểm tra theo checklist **trước khi giao**.

## Cấu trúc

```
index.html            trang thư viện (10 tab, gom 4 nhóm; lọc theo nhãn)
lib/                  mã nguồn từng phần
  core.js             engine canvas cho hiệu ứng dot
  fx-*.js             hiệu ứng canvas/WebGL (nền, chữ, ảnh, UI, flow, shader)
  uic*.js             component DOM/CSS (soft, liquid, flow, graphic) — mỗi mục {c,s,n,d,fit,html,css,run}
  mat-*.js            chất liệu: glass, clay, metal, grain, neon, holo — 12 component mỗi chất liệu, cùng khuôn với uic*.js
  blocks2.js          block landing/website
  appx.js             application UI primitives + AI kit
  appx2.js            application UI: bố cục theo khung, mẫu có script, trang bộ icon
  x3-*.js             application UI đợt 3 (đẩy vào APPX3): x3-fresh tính năng web rất mới & hiệu ứng vui, x3-chart biểu đồ, x3-social chat & cộng đồng, x3-game game hoá & kiosk, x3-a11y khả năng tiếp cận & chủ đề màu
  x4-*.js             application UI đợt 4 (đẩy vào APPX3): x4-forms biểu mẫu & thanh toán, x4-cal lịch, x4-report báo cáo & in, x4-media trình phát, x4-i18n đa ngôn ngữ & RTL, x4-pop tooltip/menu/hộp thoại, x4-web khối trang web, x4-season Tết & theo mùa
  icons.js            bộ icon tự vẽ: dmIconKit() → DMI.svg(tên, {size, corner, weight})
  patterns.js, industry.js   UX pattern, flow, template
  found.js, found2.js, found3.js   foundations
  motion.js           motion
  mosys*.js           spring kernel + 23 mục spring/showcase
  nav.js              thanh điều hướng, nhảy nhóm, nhãn lọc
  video.js, akvideo.js, akstyles.js   dữ liệu video
  guide.js            "Chọn nhanh", tìm kiếm chung, catalog
  ux.js               tab UX + export patterns.json
  biz-format.js       bộ SME: định dạng VN, VietQR + mã QR tự viết, nhãn trạng thái, bizMount
  biz-ui.js, biz-order.js, biz-docs.js, biz-blocks.js   bộ SME: phần nền, bố cục, đặt món, đặt lịch, chứng từ, section website
  biz-owner.js, biz-staff.js, biz-office.js, biz-ops.js   bộ SME: màn hình chủ quán, nhân viên, văn phòng, sản xuất
  biz-gallery.js      bộ SME: thẻ xem trước, đổi trạng thái/vị/chế độ, Copy chạy độc lập, đưa vào catalog
data/                 catalog.json, patterns.json (bản cho agent)
scripts/export-data.py  tạo lại data từ thư viện
docs/                 AGENT.md, CONTRIBUTING.md, research/ (ghi chép nghiên cứu)
```

## Cập nhật dữ liệu

Sau khi thêm/sửa mục trong `lib/`:

```bash
pip install playwright && playwright install chromium
python scripts/export-data.py
```
