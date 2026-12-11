# Rà chất lượng và hướng mở rộng kho (12/2026)

Tài liệu này ghi lại hai việc: (1) rà chất lượng PR thêm 23 mục motion và toàn kho theo Modern Web Guidance của Google (Chrome), WCAG 2.2 và Material; (2) nghiên cứu các mảng còn thiếu: bố cục, triển khai component, đặt chữ, màu, căn lề, bo góc, căn bảng, căn chữ, căn số. Phần (2) đã được đưa vào kho thành 9 mục Foundations mới (`lib/found3.js`) và 8 hiệu ứng mới (`lib/uic4.js`).

## 1. Rà PR 23 mục motion (spring kernel)

### Lỗi đã sửa trong nhánh này

| Nhóm | Vấn đề | Đã sửa |
|---|---|---|
| Hiệu năng | Vòng `requestAnimationFrame` của kernel chạy mãi, kể cả khi không spring nào chuyển động; mọi mục ghi style mỗi khung hình | Kernel ngủ khi mọi spring đứng yên, chỉ vẽ stage đang hiện trên màn hình (IntersectionObserver) |
| Hiệu năng | Spring theo từng chữ không được giải phóng (word roll rò ~10 spring mỗi 2,4 s, stream reply ~40 mỗi lần chạy) | Spring tạm tự huỷ khi tới đích; render trả `false` để tự gỡ |
| Hiệu năng | 4 `setInterval` chạy mãi; weight wave đọc layout từng chữ mỗi khung | `MOSYS.every()` dừng khi ẩn, khi rê chuột/focus; đo vị trí chữ một lần + ResizeObserver |
| Phụ thuộc | Weight wave tự chèn Google Fonts lúc chạy (trái nguyên tắc "không dependency") | Bỏ; dùng font đã nạp sẵn ở trang, có fallback |
| Truy cập (WCAG 2.2.2, 2.3) | Giảm chuyển động chỉ làm spring hết nảy; các vòng tự chạy (orbit, ticker, deck, spotlight, bento, iso, depth, word roll) vẫn chạy | Mọi vòng tự chạy đứng yên ở khung tĩnh khi bật giảm chuyển động, dừng khi rê chuột/focus |
| Truy cập | Jelly slider không dùng được bằng phím; ghost text nói "Tab để nhận" nhưng chưa nối; roll link chỉ chạy khi hover; nút coverflow "‹ ›" không nhãn, 28 px | `role="slider"` + phím mũi tên/Page/Home/End; Tab/Enter thật; chạy cả khi focus; `aria-label`, 40 px; ảnh coverflow dùng phím mũi tên |
| Truy cập | Odometer đọc số cũ; switch không có tên; depth scroll ghi sai "tự tắt" | `aria-label` cập nhật theo số mới (định dạng vi-VN); switch có tên; sửa mô tả |
| Đúng sai | Sheet và drawer dùng kernel nhưng thiếu `ker:1` nên code copy ra báo lỗi `MOSYS is not defined` | Thêm `ker:1`; thêm `role="dialog"`, Esc để đóng, trả focus về nút mở, `pointercancel` |
| Đúng sai | Code copy của mọi mục motion không kèm CSS | Copy giờ gom đúng các rule CSS của mục đó, kèm `@keyframes` và biến màu |
| Đồng nhất | Màu cứng (#7ddb9a, #2e7d4f, #fff), font không fallback | Theo biến bảng màu (`--acc`, `--ink`, `--paper`), có `sans-serif` |
| Dữ liệu | `data/catalog.json` chưa có 23 mục mới nên agent không thấy | Xuất lại dữ liệu |

### Điểm cần anh quyết định

Kiến trúc kernel và bộ giá trị spring (`follow 900/50`, `settle 280/22`, `soft 260/24`…) trùng với engine của designbookmark.com theo chính ghi chú của Devin ở issue #2 ("reverse-engineered verbatim"), danh sách mục cũng bám theo các component của trang đó. Công thức spring là kiến thức chung, nhưng nếu muốn kho mang chất riêng thì nên đổi bộ token và thiết kế lại hình thức các mục showcase. Đã đổi: xem [Bộ thông số spring riêng](2026-12-spring-tham-so.md).

## 2. Rà toàn kho theo Modern Web Guidance

Đếm tự động trên `index.html` và `lib/*.js` (trước khi sửa):

| Quy tắc (nguồn) | Hiện trạng | Mức |
|---|---|---|
| Không dùng `px` cho `font-size`, dùng `rem` (Typography) | ~500 chỗ khai báo font bằng px, ~25 chỗ rem/clamp | Cao: chữ không theo cỡ chữ người dùng chọn |
| Không đặt chiều cao cố định cho phần tử chứa chữ, dùng `min-block-size` (Typography) | ~56 nút có `height` px | Trung bình |
| Chỉ animate `transform`/`opacity` (Motion) | ~63 chỗ animate `left/top/width/height` | Trung bình: tốn layout, giật trên máy yếu |
| Mỗi vòng tự chạy > 5 s cần nút dừng; giảm chuyển động xử lý từng trường hợp, không tắt toàn cục (Motion) | Có một rule tắt mọi animation/transition toàn cục; nhiều hiệu ứng nền tự chạy không có nút dừng | Trung bình |
| `touch-action: pan-y` cho vuốt ngang, `none` chỉ cho vùng vẽ (Accessibility) | 12 chỗ `touch-action:none`, gồm khung điện thoại mẫu dùng chung | Trung bình: chặn cuộn trang trên mobile |
| Một `<main>` mỗi trang (Accessibility) | 3 `<main>` lồng trong mẫu dashboard, spotlight tour, storyboard | Đã sửa |
| `forced-colors`, `prefers-contrast` (Color) | Chưa có | Thấp |
| Thuộc tính logic, `text-wrap: pretty` (CSS Layout, Typography) | Gần như chưa dùng | Thấp |

Đề xuất làm tiếp (chưa làm trong nhánh này vì đụng hàng trăm mục): chuyển cỡ chữ sang rem theo từng file, thay `height` bằng `min-block-size`, đổi các animate `left/top` sang `translate`, thêm nút dừng cho hiệu ứng nền tự chạy, thay rule tắt animation toàn cục bằng xử lý từng mục.

## 3. Thư viện: điều hướng và nhãn

- Tab trên cùng gom thành 4 nhóm (Bắt đầu, Giao diện, Trải nghiệm, Chuyển động), mỗi tab có số mục.
- Hàng thứ hai nhảy nhanh tới từng nhóm của phần đang xem, cho cả 10 phần (trước chỉ có Components).
- Hàng nhãn lọc thẻ theo phong cách (Soft, Dot…), nền tảng và 21 chủ đề (Loading, Modal, Điều hướng, Form, Dữ liệu & số, Chữ, Cuộn, Cử chỉ…). Chọn nhiều nhãn là lọc giao (AND). Nhãn cũng hiện trên từng thẻ, bấm vào để lọc.
- Không làm sidebar, vì lần trước dạng kệ sidebar đã bị gỡ.
- Nhãn chủ đề được gán bằng từ khoá trên tên và mô tả, nên có thể lệch ở vài mục. Khi xuất dữ liệu cho agent nên chuyển sang trường `tags` khai báo tay.

## 4. Nghiên cứu các mảng còn thiếu (đã đưa vào Foundations)

| Mục mới | Quy tắc chính | Nguồn |
|---|---|---|
| Căn bảng dữ liệu | Chữ căn đầu, số căn cuối, tiêu đề cột căn theo dữ liệu, `tabular-nums`, đơn vị ở tiêu đề, `<caption>`, `<th scope>`, vùng cuộn có `tabindex="0"`, tiêu đề dính | Responsive tables, Accessibility |
| Định dạng & căn số | `Intl.NumberFormat("vi-VN")`, ₫ sau số, khoảng số bằng "–", `tabular-nums` cho số thay đổi | MDN font-variant-numeric |
| Căn chữ & xuống dòng tiếng Việt | `text-align:start`, không justify, 45–75 ký tự, `text-wrap: balance/pretty`, line-height tiêu đề ≥ 1.2 vì dấu chồng | Typography |
| Căn giữa quang học | `text-box: trim-both cap alphabetic` cho nút, badge, nhãn cạnh icon | Precise text alignment |
| Primitive bố cục | Stack, cluster, sidebar, switcher, center, cover, grid auto-fit, reel, frame; `gap` thay margin; container query cho thành phần | CSS Layouts |
| Bố cục màn hình | 3 canonical layout: danh sách–chi tiết, nội dung + ngăn phụ, feed; ngưỡng 600/840 dp; khoảng giữa nhóm ≥ 2× trong nhóm | Android canonical layouts, window size classes |
| Triển khai component | Đủ 7 trạng thái, `min-block-size`, vùng bấm ≥ 24 px (44 px cảm ứng), token 3 lớp | WCAG 2.5.8, Accessibility |
| Hệ màu | Thang tint/shade bằng `color-mix(in oklab)`, không dùng oklch khi trộn với trắng/xám, màu theo vai trò, 4.5:1 / 3:1, dark mode, forced-colors | Color |
| Bo góc lồng nhau | Góc trong = góc ngoài − đệm, thang 4/8/12/16/24/tròn | Thực hành chung |

## 5. Hiệu ứng mới lấp khoảng trống phong cách

Trước: Mobile & cử chỉ chỉ có Soft (18), 3D & xúc giác chỉ có Dot (4).

| Nhóm | Phong cách | Mục |
|---|---|---|
| Mobile | Dot | Tab bar chấm halftone (phím mũi tên) |
| Mobile | Liquid | Kéo làm mới dạng giọt (có nút Làm mới) |
| Mobile | Flow | Story có thanh tiến trình (giữ để dừng, nút Dừng) |
| Mobile | Graphic | Thẻ vuốt poster (có nút Chọn/Bỏ qua) |
| 3D | Soft | Thẻ nghiêng ánh sáng mềm |
| 3D | Liquid | Lớp kính lơ lửng |
| 3D | Flow | Dải lụa 3D (canvas) |
| 3D | Graphic | Khối isometric xếp tầng (chỉ CSS) |

## Giới hạn

- Kiểm thử bằng jsdom (không có trình duyệt thật trong môi trường này): không lỗi JS khi tải, khi bật giảm chuyển động, và khi thao tác phím/bấm ở các mục mới. Chưa kiểm hình ảnh và độ mượt thật, cần xem trên Chrome/Safari.
- Bản trên máy anh mới hơn GitHub (thư mục skills/, 3 taste profile chưa đẩy). Khi gộp cần trộn với phần chưa đẩy đó.

## Nguồn

- Chrome Modern Web Guidance: [Typography](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography), [Color](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/color), [Precise Text Alignment](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/precise-text-alignment), [CSS Layouts](https://developer.chrome.com/docs/modern-web-guidance/guides/css/css-layout), [Motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion), [Accessibility](https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessibility), [Responsive tables](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/responsive-table)
- W3C: [Understanding 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum), [What's new in WCAG 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- Android: [Canonical layouts](https://developer.android.com/develop/adaptive-apps/guides/canonical-layouts), [Window size classes](https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes?hl=en)
- MDN: [font-variant-numeric](https://developer.mozilla.org/docs/Web/CSS/font-variant-numeric)
