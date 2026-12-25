# Dot Motion Lab

Thư viện thiết kế để **agent** (và người) tra cứu khi làm app, website, landing page và video motion: hiệu ứng, component, block, application UI, UX pattern theo 12 ngành, template trang, sơ đồ UX, foundations, motion và dữ liệu video. Toàn bộ là **HTML, CSS, JS thuần**, không build, không dependency.

## Xem và thử thư viện

Dùng Node.js 22 để chạy bản có mã truy cập trên máy:

```sh
node scripts/build-private.mjs
node scripts/serve-private.mjs
```

Mở http://localhost:4173 và nhập `dot-motion-local` (chỉ mặc định khi chạy trên máy). Sau khi mở khóa, `/` là trang giới thiệu tương tác và `/gallery` là thư viện mẫu. Có thể đặt `PORT` và `DOT_MOTION_PASSCODE` khi khởi động. Mở trực tiếp `index.html` vẫn chạy thư viện không khóa; không dùng cách đó để chia sẻ.

### Triển khai riêng trên Vercel

1. Import repo GitHub này vào Vercel (framework **Other**, thư mục gốc của repo). Giữ lệnh build trong `vercel.json` và không ghi đè Output Directory.
2. Trong **Settings → Environment Variables**, đặt `DOT_MOTION_PASSCODE` cho Production. Dùng một mã dài, ngẫu nhiên; không đưa mã vào Git. Triển khai lại sau khi đổi mã để vô hiệu hóa các phiên cũ.
3. Đặt **Production Branch** là `main`. Vercel chỉ tự triển khai nhánh `main`; `dev` và các nhánh PR không có bản triển khai tự động. Chia sẻ URL và mã với nhóm; nếu bật Vercel Authentication, cấp quyền Vercel cho thành viên cần xem. Bản triển khai thiếu mã sẽ không mở thư viện.

Mã chung được kiểm tra trên máy chủ; phiên truy cập hết hạn sau 6 giờ hoặc có thể kết thúc bằng **Khóa thư viện**. HTML, dữ liệu và demo đều đi qua cổng kiểm tra, không được xuất thành tài nguyên tĩnh công khai trên Vercel. `robots.txt` và `noindex` hỗ trợ tránh lập chỉ mục; quyền xem mã nguồn GitHub vẫn do cài đặt của repo quyết định.

### Quy trình đưa mã vào main

Mở PR vào `dev`. Khi phát hành, mở PR từ `dev` của chính kho này vào `main` và dùng **Create a merge commit** để giữ lịch sử phiên bản.

Trong GitHub, đặt nhánh mặc định là `dev`. Tạo ruleset **Active** cho riêng `main` (không chọn nhánh mặc định), không cho phép ngoại lệ, yêu cầu PR và trạng thái `main-from-dev` từ GitHub Actions, chặn xóa nhánh và force push. Nếu chưa thấy trạng thái này, mở PR từ `dev` vào `main` sau khi workflow đã có trên nhánh mặc định. Chỉ thêm workflow mà không bắt buộc trạng thái này thì GitHub chưa chặn merge.

### Phát hành tự động trên GitHub

Sau khi kiểm tra thành công trên mỗi lần đẩy mã, semantic-release phát hành bản ổn định từ `main` và bản thử nghiệm `vX.Y.Z-beta.N` từ `dev` (chỉ trên GitHub Releases). Dùng Conventional Commits: `fix:` cho bản vá, `feat:` cho bản nhỏ, và `BREAKING CHANGE:` cho bản lớn. Không tạo bản phát hành nếu không có commit yêu cầu tăng phiên bản.

Workflow dùng `GITHUB_TOKEN` với `contents: write`. Nếu đặt chính sách hạn chế token hoặc quy tắc cho tag `v*`, bảo đảm workflow được phép tạo tag và GitHub Release. PR chỉ chạy kiểm tra, không phát hành.

## Có gì trong kho

| Phần | Số lượng | Nội dung |
|---|---:|---|
| Hiệu ứng / component | 483 | 12 nhóm mục đích × 11 phong cách: Soft, Dot, Liquid, Flow, Graphic và 6 chất liệu Glass, Clay, Metal, Grain, Neon, Holo. Tìm `Hybrid` để xem [4 mẫu kết hợp](docs/research/2026-12-hybrid.md). |
| Blocks | 64 | Header, hero, bằng chứng, tính năng, giá, CTA, FAQ, blog, đội ngũ, liên hệ, footer, TMĐT, banner và poster theo bộ màu |
| Application UI | 179 | Dashboard, form, primitives (combobox, date picker, OTP, kanban, data grid…), AI kit, 5 bố cục theo khung (bento, masonry, breakout, sticky stack, auto-grid có trần cột), 4 mẫu có script (command palette tìm mờ, tree view, splitter, hàng đợi toast), bộ icon riêng 86 icon, và đợt 3: 17 mục tính năng web rất mới & hiệu ứng vui (corner-shape, sibling-index, view transition trong khung, scroll-state, ::scroll-marker, interestfor, base-select, commandfor, kích hoạt theo cuộn, contrast-color; mắt nhìn theo, mascot che mắt, nút than thở, sticker bóc, lịch xé, dây đèn, thanh cảm xúc), 6 biểu đồ SVG, 4 mục chat & cộng đồng, 4 mục game hoá, 3 mục màn hình lớn & kiosk (có andon SMT), 4 mục khả năng tiếp cận, 3 mục chủ đề màu & dark mode, và đợt 4: 47 mục cho 8 nhóm việc hằng ngày (biểu mẫu và thanh toán, lịch và đặt phòng, báo cáo và in A4, trình phát media, đa ngôn ngữ và RTL, tooltip, menu, hộp thoại, khối trang web, giao diện Tết và theo mùa có lịch âm tự tính) |
| UX patterns | 206 | Section, component, layout, mobile — chung và theo 12 ngành |
| Flows / Templates | 27 / 43 | Luồng nhiều màn, bố cục cả trang (kể cả landing chiến dịch Tết/dịp lễ) |
| Foundations | 28 | Chữ, khoảng cách, bo góc, màu, mật độ… nội dung, nhấn mạnh, hình ảnh, nhịp, trang trí, art direction… và căn bảng, căn số, căn chữ, primitive bố cục, canonical layout, trạng thái component, hệ màu, bo góc lồng nhau |
| Motion | 50 | Chuyển màn, micro-interaction, cuộn, spring system, image showcase, trang trí + ngân sách chuyển động |
| Video | — | Storyboard mẫu, loại cảnh, quy tắc; dữ liệu khớp skill `ak-motion-video` (arc, hook, shot, camera, 70 style) |
| Bộ SME & doanh nghiệp | 122 | Mục `biz:*` cho quán, tiệm, xưởng Việt Nam: 12 phần nền (tiền VND và bằng chữ, mã số thuế, địa chỉ 2 cấp, VietQR, Zalo, in nhiệt, A4), 8 bố cục, 10 đặt món, 9 đặt lịch, 12 chứng từ gửi khách, 16 section website quán, 14 section website B2B, 10 màn hình chủ quán trên điện thoại, 12 màn hình nhân viên (bán hàng, bếp, ca, giao hàng, chấm công), 15 màn hình văn phòng (sổ quỹ, công nợ, kho, nhập Excel, quyền, nhật ký, lịch thuế), 4 màn hình sản xuất (lệnh sản xuất, định mức, báo cáo ca có OEE, xếp xe) |

[23 hiệu ứng tương tác theo chất liệu](docs/research/2026-12-tu-chat-lieu-den-thao-tac.md) — so sánh Dot, Glass, Liquid, Flow và tra 35 mẫu thuộc 7 nhóm từng ghi “Sắp nghiên cứu”.

[Xưởng in](docs/research/2026-12-press.md): 24 hiệu ứng, 12 block kèm wireframe và 8 bố cục cả trang. Tìm theo tên trong bảng tham chiếu hoặc theo tiền tố `press-` / `tp-press-` trong dữ liệu.

## Agent dùng thế nào

1. Đọc `llms.txt` (dưới 3 KB): cách đọc kho và danh sách chỉ mục theo loại.
2. Mở chỉ mục của loại cần dùng trong `data/index/` — mỗi mục một dòng `id | tên | nhãn | dùng khi`. Hiệu ứng chia theo 12 nhóm mục đích trong `data/index/fx/`.
3. Mở chi tiết đúng mục cần dùng: `data/items/<tiền tố id>/<phần sau dấu :>.json`; code chạy độc lập (một file HTML) ở trường `code`, nằm trong `data/code/`.
4. Bản đầy đủ `data/catalog.json` (một dòng mỗi mục) và `data/patterns.json` (mọi chi tiết) vẫn còn, nhưng quá lớn để nạp cả hai một lần.
5. Làm theo `docs/AGENT.md`: đọc foundations nội dung/hình ảnh/nhịp/trang trí/art direction và ngân sách chuyển động **trước khi dựng**, tự kiểm tra theo `docs/CHECKLIST-UI.md` **trước khi giao**.

## Cấu trúc

```
index.html            trang thư viện (10 tab, gom 4 nhóm; lọc theo nhãn)
lib/                  mã nguồn từng phần
  core.js             engine canvas cho hiệu ứng dot
  fx-*.js             hiệu ứng canvas/WebGL (nền, chữ, ảnh, UI, flow, shader)
  uic*.js             component DOM/CSS — mỗi mục {c,s,n,d,fit,html,css,run}; uic-studies.js cho 11 phong cách
  mat-*.js            chất liệu: glass, clay, metal, grain, neon, holo — 12 component mỗi chất liệu, cùng khuôn với uic*.js
  blocks2.js          block landing/website
  appx.js             application UI primitives + AI kit
  appx2.js            application UI: bố cục theo khung, mẫu có script, trang bộ icon
  appui/<đợt-nhóm>/    application UI đợt 3–5 (đẩy vào APPX3), mỗi mục một file NN-<khoá>.js, 00-chung.js giữ CSS dùng chung
                      x3: fresh tính năng web rất mới & hiệu ứng vui, chart biểu đồ, social chat & cộng đồng, game game hoá & kiosk, a11y khả năng tiếp cận & chủ đề màu; x4: forms biểu mẫu & thanh toán, cal lịch, report báo cáo & in, media trình phát, i18n đa ngôn ngữ & RTL, pop tooltip/menu/hộp thoại, web khối trang web, season Tết & theo mùa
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
llms.txt              cửa vào cho agent: cách đọc + chỉ mục theo loại
data/                 catalog.json, patterns.json (bản đầy đủ)
  index/              chỉ mục ngắn theo loại (fx/ theo nhóm mục đích, appui/ theo nhóm)
  items/              chi tiết từng mục, một file JSON mỗi id
  code/               code chạy độc lập, một file HTML mỗi mục hiệu ứng, block, app UI, SME, motion
manifest.json         thứ tự nạp file lib/ và các hàm dựng trang; khối script trong index.html sinh từ đây
data/ids.txt          id đã công bố, chỉ thêm, không tự bớt
scripts/build.mjs     dựng lại mọi phần sinh ra (khối script, catalog, patterns, file cho agent) chỉ bằng Node; --check để kiểm
scripts/test.mjs      chạy thử code độc lập của mọi mục trong trình duyệt giả tự viết, kiểm hình dạng mục và quy tắc viết
scripts/new-item.mjs  tạo khung mục Application UI mới (và nhóm mới): sửa file nhóm, manifest, X3SEC, PLANNED
scripts/lib/vm-lib.mjs  nạp lib/ trong node:vm với DOM giả tự viết
docs/                 AGENT.md, CHECKLIST-UI.md, CONTRIBUTING.md, research/ (ghi chép nghiên cứu)
```

## Cập nhật dữ liệu

Sau khi thêm/sửa mục trong `lib/` hoặc `manifest.json`, chỉ cần Node 18 trở lên, không trình duyệt, không cài gì:

```bash
node scripts/build.mjs           # viết lại khối script trong index.html, data/catalog.json, data/patterns.json, data/ids.txt, llms.txt, data/index, data/items, data/code
node scripts/build.mjs --check   # chỉ kiểm, GitHub Actions chạy lệnh này ở mỗi PR
node scripts/test.mjs            # chạy thử code độc lập, CI cũng chạy
```

`--check` báo lỗi khi: file sinh ra chưa khớp mã nguồn (quên chạy build), một id trong `data/ids.txt` không còn (đổi tên mục mà không giữ `id`), file trong `lib/` chưa có trong manifest, hai mục viết cùng một selector CSS khác nội dung, vượt trần dung lượng (llms.txt 4 KB, chỉ mục 32 KB, chi tiết 64 KB, code 256 KB), id trùng, script trong code sai cú pháp, hoặc có lại bản trùng `lib/catalog.json`, `lib/patterns.json`. `node scripts/agent-data.mjs` là tên cũ, vẫn chạy như `build.mjs`.
