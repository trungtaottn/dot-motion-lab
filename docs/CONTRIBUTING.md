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

## Application UI đợt 3–4 (lib/x3-*.js, lib/x4-*.js)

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
- Thêm thẻ script vào `index.html` trước `lib/appx.js`, rồi gỡ nhóm đã làm khỏi `PLANNED` trong `lib/found2.js`.

## Block (lib/blocks2.js)

`{k, n, d, use, avoid, ind:[ngành], css, html}` — dùng class kit `.s-*`, `.b1 .b2 .kin`.

## Pattern / template (lib/patterns.js, lib/industry.js, lib/found2.js)

Wireframe DSL: hàng cách nhau bằng `/`, `kind:span` trên lưới 12 cột, `[a b]:span` xếp chồng, `=n` chiều cao × 8px.

## Sau khi thêm

Chạy `python scripts/export-data.py` để cập nhật `data/catalog.json`, `data/patterns.json` và dữ liệu cho agent (`llms.txt`, `data/index`, `data/items`, `data/code`), rồi `node scripts/agent-data.mjs --check` (id không trùng, file không vượt trần, code đúng cú pháp).
