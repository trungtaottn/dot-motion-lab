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

## Block (lib/blocks2.js)

`{k, n, d, use, avoid, ind:[ngành], css, html}` — dùng class kit `.s-*`, `.b1 .b2 .kin`.

## Pattern / template (lib/patterns.js, lib/industry.js, lib/found2.js)

Wireframe DSL: hàng cách nhau bằng `/`, `kind:span` trên lưới 12 cột, `[a b]:span` xếp chồng, `=n` chiều cao × 8px.

## Sau khi thêm

Chạy `python scripts/export-data.py` để cập nhật `data/catalog.json`, `data/patterns.json` và dữ liệu cho agent (`llms.txt`, `data/index`, `data/items`, `data/code`), rồi `node scripts/agent-data.mjs --check` (id không trùng, file không vượt trần, code đúng cú pháp).
