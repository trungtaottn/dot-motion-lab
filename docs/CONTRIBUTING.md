# Thêm mục vào thư viện

Mọi mục đều là HTML/CSS/JS thuần và phải copy ra chạy được ngay.

## Component (lib/uic*.js)

```js
UIC.push({
  c: 'g-bg',          // nhóm: g-bg g-text g-card g-mobile g-scroll g-load g-fb g-trans g-img g-data g-3d g-cursor
  s: 'liquid',        // phong cách: soft | dot | liquid | flow | graphic
  m: 1,               // (tuỳ chọn) hiển thị trong khung điện thoại
  n: 'Tên ngắn',
  d: 'Một câu mô tả làm gì, cảm giác ra sao.',
  fit: ['Hợp với…', 'Tránh khi…'],
  html: '<div class="xx-..."></div>',
  css: '.xx-...{...}',          // tiền tố class riêng, không dùng tên chung (.pg, .tr, .ar…)
  run(stage) { /* tuỳ chọn */ } // canvas: dùng uLoop(stage,(ctx,S,dt)=>{…}); màu lấy từ S.col
});
```

Quy tắc:
- Màu chỉ dùng biến `--bg --ink --acc --paper --dark` để đổi bảng màu được.
- Hiệu ứng canvas dùng `uLoop` (tự dừng khi khuất màn hình, tôn trọng `prefers-reduced-motion`).
- Có bản dùng được bằng chạm; con trỏ chỉ dành cho desktop thì để nhóm `g-cursor`.
- Ghi rõ "Tránh" — đây là phần agent cần nhất.

## Application UI đợt 3–5 (lib/appui/<thư-mục>/NN-<khoá>.js)

Cách nhanh nhất là để lệnh tạo khung:

```bash
node scripts/new-item.mjs forms otp                         # thêm mục vào nhóm đã có (thư mục chứa nhóm forms: lib/appui/x4-forms/)
node scripts/new-item.mjs email digest --title "Email & thông báo đẩy" --desc "…" --name "Thư tổng hợp tuần"   # nhóm mới
```

Mỗi mục là một file `NN-<khoá>.js` (số thứ tự quyết định thứ tự trên trang); `00-chung.js` của thư mục giữ CSS dùng chung (`b`). Lệnh tạo file mục mẫu với số tiếp theo; với nhóm mới, nó tạo thư mục `lib/appui/x5-<nhóm>/` và `00-chung.js`, thêm `"lib/appui/x5-<nhóm>/*.js"` vào `manifest.json`, thêm section vào `X3SEC` và gỡ nhóm khỏi `PLANNED`. Tuỳ chọn: `--prefix` (tiền tố CSS, mặc định 2 chữ đầu của nhóm + 5), `--dir`, `--name`. Viết nội dung thật rồi chạy `node scripts/build.mjs && node scripts/test.mjs`.

Hình dạng một mục:

```js
(window.APPX3 = window.APPX3 || []).push({
  g: 'forms', full: 1,          // nhóm phải có trong X3SEC (lib/appx.js); full: 1 = chiếm cả hàng
  n: 'Tên ngắn · điểm chính', d: 'Mô tả: làm gì, khi nào dùng, khi nào tránh.',
  b: X4F,                        // CSS nền dùng chung của file (ghép trước css khi Copy)
  css: '.f4-ten{…}',             // tiền tố riêng mỗi file: f4 c4 r4 m4 i4 p4 w4 s4 (x3: n3 g4 k4 a4 t4 ch so cht)
  html: '<div class="f4-ten" data-js="x4_ten">…</div>',
  js(r) { /* r là phần tử data-js (khoá x4_ten); tự đủ, không gọi biến ngoài */ }
});
```

Quy tắc:
- `js` phải tự chạy được một mình: nút Copy dán nguyên hàm này ra trang trống. Hằng số dùng chung (lịch âm, định dạng) chép vào trong hàm.
- Không dùng `setInterval` chạy suốt: bật hẹn giờ khi khối hiện ra (IntersectionObserver) và tắt khi khuất, hoặc cập nhật theo sự kiện (visibilitychange, focusin).
- Chỉ animate transform và opacity; không `transition: all`, không keyframes đổi width/height.
- API còn mới (popover, anchor, `dialog.requestClose`, `closedby`) phải có đường dự phòng.
- Thư mục mới: thêm `"lib/appui/<thư-mục>/*.js"` vào `"scripts"` trong `manifest.json`, trước `lib/appx.js` (đừng sửa thẻ script trong `index.html`, khối đó sinh từ manifest), rồi gỡ nhóm đã làm khỏi `PLANNED` trong `lib/found2.js`. `new-item.mjs` làm sẵn các việc này.

## Block (lib/blocks2.js)

`{k, n, d, use, avoid, ind:[ngành], css, html}` — dùng class kit `.s-*`, `.b1 .b2 .kin`.

## Pattern / template (lib/patterns.js, lib/industry.js, lib/found2.js)

Wireframe DSL: hàng cách nhau bằng `/`, `kind:span` trên lưới 12 cột, `[a b]:span` xếp chồng, `=n` chiều cao × 8px.

## id của mục

id sinh từ tên (`appui:` + tên viết không dấu, nối bằng gạch). Agent và trang khác lưu id này, nên id đã công bố được ghi trong `data/ids.txt` và không được mất. Muốn đổi tên một mục đã có, giữ id cũ bằng trường `id`:

```js
{ id: 'command-palette-day-du-tim-mo-ctrl-k', n: 'Bảng lệnh · tìm mờ, Ctrl/⌘ K', … }
```

Trường `id` dùng được cho Application UI (`APPX`, `APPX3`), block (`BLOCKS2`) và hiệu ứng/component (`UIC`). Xoá hẳn một mục thì xoá dòng của nó trong `data/ids.txt`.

## Sau khi thêm

Chạy `node scripts/build.mjs`, rồi `node scripts/test.mjs` (chỉ cần Node, không trình duyệt, không cài gì). Lệnh này viết lại khối script trong `index.html`, `data/catalog.json`, `data/patterns.json`, `data/ids.txt` và dữ liệu cho agent (`llms.txt`, `data/index`, `data/items`, `data/code`). Commit cả các file đó. `node scripts/build.mjs --check` là phép kiểm GitHub Actions chạy ở mỗi PR.

`scripts/test.mjs` chạy từng file trong `data/code/` (đúng thứ nút Copy dán ra) trong trình duyệt giả tự viết, gọi thử mọi hàm xử lý sự kiện và hẹn giờ một lần. Báo lỗi khi code dùng tên không tự khai báo (vd quên chép hằng dùng chung vào trong `js`), khi có `transition: all`, keyframes đổi kích thước hay vị trí bố cục, nút không có chữ mà thiếu `aria-label`, ảnh thiếu `alt`. Phần cần trình duyệt thật (vẽ, đo, cuộn) vẫn phải xem trên trang.
