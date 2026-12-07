# Thêm mục vào thư viện

Mọi mục đều là HTML/CSS/JS thuần và phải copy ra chạy được ngay.

Mục phong cách **dot** làm theo hai việc: **viết mã chỉ đọc token của hồ sơ gu**, rồi **gắn nhãn**. Không cần sửa skill hay công thức nào. Các phong cách khác chưa chuyển sang token, xem [Phong cách khác](#phong-cách-khác).

## 1. Viết mã đọc token

Tên biến đầy đủ xem [taste/ink/tokens.css](../taste/ink/tokens.css), cách làm một hồ sơ xem [taste-profiles.md](taste-profiles.md).

### Hiệu ứng canvas (`lib/fx-*.js`, đăng ký trong `E` của `lib/app.js`)

```js
function fxTen(){
  let cell = 10;
  return {
    init(st) { cell = Math.max(8, Math.round(Math.min(st.w, st.h) / 30)); },
    frame(st) {
      const { ctx, w, h, pal } = st;      // pal = [--ground, --ink, --fx-accent hoặc --accent]
      ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, w, h);
      circ(ctx, w / 2, h / 2, cell, pal[1]);
    }
  };
}
// trong E:  {c:'c-bg', n:'Tên ngắn', d:'Một câu mô tả.', f:fxTen, a:[]}
```

| Cần | Dùng |
|---|---|
| Màu | `pal[0]`, `pal[1]`, `pal[2]`; sắc độ trung gian `mix(pal[0], pal[1], t)` hoặc `dimOf(pal)` |
| Màu nhấn | `pal[2]` cho điểm đang chạy hay đỉnh giá trị, chọn theo ngưỡng; không pha dần `pal[1]` sang `pal[2]` |
| Chữ trong canvas | `ctx.font = cvFont(px, 'display' \| 'strong' \| 'body' \| 'mono')`, từ 14px trở lên |
| Chữ ghép bằng chấm | `textMask(w, h, text)` (đã đọc phông của hồ sơ) |
| Ảnh vẽ bằng chấm mực | cỡ chấm theo `inkAmount(độSáng, pal)`, để nền sáng không ra ảnh âm bản |
| Ảnh mẫu | `makeScene(w, h, v, st.pal)` |

Ba quy ước cho mục mang nội dung của trang:

- **Số liệu và chữ đến từ tham số**, không viết cứng trong hàm. Giá trị mặc định ghi rõ là mẫu. Khai `in: 'số' | 'chữ' | 'hình'` trong `E` để `dml.py search --input` tìm được.
- **Vẽ xong thì đặt `st.idle = true`.** `run()` ngừng vẽ cho tới khi đổi cỡ, đổi màu hay có con trỏ; mục đứng yên không bị tính là đang chạy.
- **Cảnh theo cuộn** đọc nội dung từ DOM (xem `fxStory`: khối `[data-story]`, đoạn `[data-form]`), để chữ vẫn đọc được khi tắt JS.

Không viết mã màu hay tên phông cứng. Hàm dùng chung mới trong `lib/core.js` phải thêm vào danh sách `HELP` trong `lib/app.js`, nếu không mã chép ra sẽ thiếu hàm.

### Component DOM (`lib/uic*.js`) và block (`#blocks` trong `index.html`)

Component dot khai báo như mọi component (`s:'dot'`, xem bên dưới). Block dot đặt trong `<div class="pv dk">` và thêm một dòng vào `OLDMETA` (`lib/found2.js`).

- Chỉ đọc `var(--…)` của hồ sơ: màu, `--sans`, `--mono`, `--fs-*`, `--weight-*`, `--space-*`, `--radius`, `--radius-control`, `--ease`, `--dur*`.
- Bo góc chỉ nhận `0`, hai biến bo góc, hoặc `50%` cho hình tròn thật.
- Dùng sẵn kit `.dk` (`<style id="dotkit">`): `.b1 .b2 .kcard .kin .kdot .kmuted`, `h2`, `h3`.
- Chuyển động chỉ dùng `transform` và `opacity`, tắt khi `prefers-reduced-motion`.
- Luật còn lại: rào cứng trong [composition-grammar.md](composition-grammar.md).

## 2. Gắn nhãn

Thêm một dòng vào [lib/dot-tags.js](../lib/dot-tags.js), khoá là id trong catalog (`fx:ten-muc`, `block:ten-block`):

```js
'fx:ten-ngan':'halftone background vừa',
```

| Nhãn | Giá trị |
|---|---|
| `motif` | `halftone` (cỡ chấm theo giá trị) · `dither` (ma trận bật tắt) · `dot-grid` (lưới chấm đều) · `pixel` (ô vuông) · `point-cloud` (điểm 3D) · `stipple` (chấm rải tự do) |
| `role` | `hero` · `background` · `text` · `image` · `data` · `loader` · `transition` · `feedback` · `cursor` · `section` |
| `energy` | `thấp` · `vừa` · `cao` (mức giành chú ý) |
| `taste` | mặc định `ok`; thêm chữ `cut` ở cuối dòng để ẩn với agent. Không xoá mục |

Ghi rõ "Hợp / Tránh" cho mục (`fit` hoặc `lib/fit.js`): đây là phần agent cần nhất.

## 3. Kiểm tra

1. Mở `index.html?taste=ink`, `?taste=paper`, `?taste=graphite`: mục mới phải đọc được và đổi theo cả ba, ở 1440 và 375.
2. Bấm Copy, dán vào một file trống, chạy không lỗi console.
3. Tạo lại dữ liệu, không được có id trùng hay mục dot chưa nhãn:

```bash
python scripts/export-data.py
```

4. Kiểm rào cứng cho mục mới, lần lượt cả ba gu:

```bash
python tools/dml.py lint --items --taste ink fx:ten-muc
```

Với `prefers-reduced-motion`, `run()` tự tua tới một khung ổn định rồi dừng. Hiệu ứng phủ lên trang (chuyển cảnh, hover của nút) khai `overlay: true` để canvas để trống; đồng hồ khai `tick: 1000`; hiệu ứng gắn với cuộn đọc `st.still` để vẽ trạng thái cuối.

## Phong cách khác

Soft, liquid, flow, graphic vẫn dùng bảng màu của gallery:

```js
UIC.push({
  c: 'g-bg',          // g-bg g-text g-card g-mobile g-scroll g-load g-fb g-trans g-img g-data g-3d g-cursor
  s: 'liquid',        // soft | dot | liquid | flow | graphic
  m: 1,               // (tuỳ chọn) hiển thị trong khung điện thoại
  n: 'Tên ngắn',
  d: 'Một câu mô tả làm gì, cảm giác ra sao.',
  fit: ['Hợp với…', 'Tránh khi…'],
  html: '<div class="xx-..."></div>',
  css: '.xx-...{...}',          // tiền tố class riêng, không dùng tên chung (.pg, .tr, .ar…)
  run(stage) { /* tuỳ chọn */ } // canvas: dùng uLoop(stage,(ctx,S,dt)=>{…}); màu lấy từ S.col
});
```

- Màu chỉ dùng biến `--bg --ink --acc --paper --dark` (component dot thì dùng token ở mục 1).
- Canvas dùng `uLoop` (tự dừng khi khuất màn hình, tôn trọng `prefers-reduced-motion`).
- Có bản dùng được bằng chạm; con trỏ chỉ dành cho desktop thì để nhóm `g-cursor`.

Block của phong cách khác nằm ở `lib/blocks2.js`: `{k, n, d, use, avoid, ind:[ngành], css, html}`, dùng kit `.s-*`, `.b1 .b2 .kin`.

## Pattern / template (`lib/patterns.js`, `lib/industry.js`, `lib/found2.js`)

Wireframe DSL: hàng cách nhau bằng `/`, `kind:span` trên lưới 12 cột, `[a b]:span` xếp chồng, `=n` chiều cao × 8px.
