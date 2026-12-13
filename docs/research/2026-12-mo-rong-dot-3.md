# Mở rộng kho đợt 3 (12/2026): tính năng web rất mới, hiệu ứng vui và 6 nhóm đã đặt chỗ

Đợt này thêm 41 mục Application UI, tự viết hết, không thư viện, không lấy mã hay hình của ai:

| Nhóm (`g`) | File | Số mục | Nội dung |
|---|---|---:|---|
| fresh | `lib/x3-fresh.js` | 17 | 10 mục dùng tính năng trình duyệt vừa ra, 7 mục vui có tính cách |
| dataviz | `lib/x3-chart.js` | 6 | Đường, cột, vành khuyên, bullet, phễu, Pareto |
| community | `lib/x3-social.js` | 4 | Chat nhóm, bình luận có nhắc tên, bình chọn, hỏi đáp |
| game | `lib/x3-game.js` | 4 | Chuỗi ngày có ngày nghỉ, tủ huy hiệu, bảng xếp hạng FLIP, thanh XP |
| kiosk | `lib/x3-game.js` | 3 | Andon chuyền SMT, màn gọi số, kiosk gọi món có hẹn giờ vắng khách |
| a11y | `lib/x3-a11y.js` | 4 | Link bỏ qua và vùng mốc, form tóm tắt lỗi, thông báo polite/assertive, giảm chuyển động theo khối |
| theme | `lib/x3-a11y.js` | 3 | Sáng/Tối/Theo máy không nháy, bộ màu thương hiệu OKLCH, bề mặt theo độ cao |

7 nhóm trong "Sắp nghiên cứu" đã được làm nên bị gỡ khỏi danh sách: dataviz, community, gamification, kiosk, a11y, dark, theming.

## 1. Mức hỗ trợ trình duyệt của các tính năng mới

Tra trên ghi chú phát hành Chrome, MDN, web.dev Baseline và blog WebKit trong tháng 12/2026. **Chưa kiểm trên trình duyệt thật**: kho chỉ chạy thử bằng jsdom (xem mục 4).

| Tính năng | Chrome | Safari | Firefox | Mục dùng |
|---|---|---|---|---|
| `corner-shape` (squircle, bevel, scoop, notch, superellipse) | 139 | chưa | chưa | Góc kiểu mới |
| `sibling-index()` / `sibling-count()` | 138 | 26.2 | 154 (Baseline 08/2026) | Xoè quạt, thông báo xếp chồng |
| View transition trong một phần tử `el.startViewTransition()` | 147 | chưa | chưa | View transition trong một khung |
| Truy vấn `scroll-state` (stuck, snapped) | 133 | chưa | chưa | Thanh tiêu đề biết hướng cuộn |
| `scroll-state(scrolled)` biết hướng cuộn | 144 | chưa | chưa | như trên |
| `::scroll-marker`, `::scroll-button` | 135 | chưa | chưa | Băng chuyền thuần CSS |
| `interestfor` + `popover="hint"` | khoảng 142 | chưa | chưa | Thẻ hồ sơ khi rê |
| `appearance: base-select` | 135 | chưa | chưa | Select tự trang trí |
| `commandfor` / `command`, `<dialog closedby>` | có | một phần | một phần | Hộp thoại mở bằng commandfor |
| Kích hoạt theo cuộn `timeline-trigger` | 145–146 | chưa | chưa | Hiện khi cuộn tới |
| Animation theo cuộn `animation-timeline` | 115 | 26 | 159 (Baseline 10/2026) | Hiện khi cuộn tới (thanh tiến độ) |
| `contrast-color()` | 147 | có ở bản mới | chưa | Chữ tự chọn đen hay trắng |
| `@starting-style`, `transition-behavior: allow-discrete`, `@property`, `linear()` | có | có | có | nhiều mục |

Còn thử nghiệm, chưa dùng: `text-fit`, `border-shape`, HTML trong canvas.

Lưu ý khi dùng animation theo cuộn: bọc trong `@supports`, đặt `animation-timeline` sau shorthand `animation`, Firefox cần `animation-duration` khác 0.

## 2. Cách viết để nhẹ và nhanh

Ghi ở đầu `lib/x3-fresh.js`, áp dụng cho cả đợt:

1. CSS làm chính, JS chỉ là bản dự phòng. Mỗi mục kiểm `CSS.supports(...)` đúng một lần và hiện nhãn "bản gốc" hoặc "bản dự phòng".
2. Không bao giờ giấu nội dung khi hiệu ứng không chạy được. Ví dụ "Hiện khi cuộn tới" chỉ ẩn phần tử khi đã chắc có cách hiện lại.
3. Chỉ animate `transform`, `opacity`, `scale`, `translate`, `rotate`. Biến số dùng `@property` để trình duyệt tự nội suy, không cần vòng lặp JS (sticker bóc, dây đèn, số đếm cuộn).
4. Sự kiện chuột gắn `passive`, gom vào một `requestAnimationFrame`; đọc vị trí trước rồi mới ghi style (đôi mắt nhìn theo, bảng xếp hạng FLIP).
5. Ngừng làm việc khi không ai xem: IntersectionObserver và `visibilitychange` dừng hẹn giờ (andon, đôi mắt).
6. Tái sử dụng DOM thay vì tạo mới (lịch xé chỉ có 3 tờ, tờ rơi xong quay xuống đáy).
7. Tôn trọng giảm chuyển động: kho có quy tắc chung tắt hết chuyển động; riêng mục "Giảm chuyển động theo khối" chỉ ra cách đổi sang mờ dần thay vì tắt sạch.

## 3. Quy tắc lấy từ nghiên cứu cho từng nhóm

**Màn hình lớn, andon:** chữ từ 24 px trở lên khi treo TV, số liệu chính 36–48 px, tối đa 6 chỉ số trên một màn, nền tối, trạng thái xanh/cam/đỏ luôn kèm chữ và hình dấu (tròn, tam giác, vuông), làm mới mỗi 10–30 giây và có nút dừng. Mục andon dùng đơn vị `cqi` nên chữ lớn theo khung.

**Chuỗi ngày, game hoá:** có ngày nghỉ (freeze) và thời gian ân hạn; giữ kỷ lục cũ; mốc 7/30/50/100/365; không dùng câu gây áy náy kiểu "bạn sắp mất chuỗi". Bảng xếp hạng có chế độ chỉ xem quanh hạng của mình.

**Biểu đồ dễ tiếp cận:** có câu tóm tắt và bảng số, một điểm dừng Tab rồi dùng mũi tên để dò, màu không bao giờ là tín hiệu duy nhất.

**Form báo lỗi:** tóm tắt lỗi ở đầu nhận focus, mỗi lỗi là link tới ô; ô có `aria-invalid` và câu lỗi gắn bằng `aria-describedby`; câu lỗi nói cách sửa.

**Màu thương hiệu:** sinh bậc theo OKLCH để các bậc cách đều theo mắt nhìn, kéo độ rực về trong dải sRGB khi vượt, đo tương phản WCAG 2.x với chữ trắng và đen cho từng bậc.

## 4. Đã kiểm thế nào

- Chạy thử bằng jsdom: nạp cả trang (không lỗi, không trùng tên), bấm, gõ, phím, kéo chuột trên từng mục; chạy riêng bản dự phòng bằng cách giả `CSS.supports` luôn trả về false.
- Mỗi mục được chép ra và chạy độc lập (nút Copy) để chắc mã không phụ thuộc phần còn lại của kho.
- **Chưa kiểm** trên Chrome, Safari, Firefox thật và trên điện thoại thật; chưa đo hiệu năng thật. Cần mở `index.html` trên ít nhất Chrome bản mới và Safari để xem hình.

## 5. Nguồn

- Ghi chú phát hành Chrome: https://developer.chrome.com/release-notes
- Blog Chrome for Developers: https://developer.chrome.com/blog
- Baseline: https://web.dev/baseline
- MDN Web Docs: https://developer.mozilla.org/
- Blog WebKit: https://webkit.org/blog/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Bản nháp CSS: https://drafts.csswg.org/

Chỉ tham khảo ý tưởng và thông số; toàn bộ mã, hình SVG, câu chữ trong mục là tự viết.

## 6. Tối ưu sau khi rà lại (13/12/2026)

Đo bằng jsdom trên trang Application UI, trước và sau:

| Chỉ số | Trước | Sau | Giảm |
|---|---|---|---|
| CSS của khu Application UI | 337.832 ký tự | 117.752 ký tự | 65% |
| CSS toàn trang | 679.694 ký tự | 459.614 ký tự | 32% |
| Số thẻ `<style>` | 163 | 90 | 45% |
| Số luật CSS | 7.714 | 5.061 | 34% |
| HTML của trang sau khi dựng | 2,82 MB | 2,60 MB | 8% |
| Mẫu khởi động lúc mở trang | 73 / 73 | chỉ mẫu gần màn hình | |

Đã làm:

- **Bỏ CSS chép hai lần.** Trước đây mỗi mẫu có CSS ở bảng chung và chép thêm một lần trong khung xem, kèm PXBASE và phần CSS chung của nhóm. Giờ CSS nằm một chỗ; phần chung của nhóm khai bằng trường `b` (ví dụ `b:X3FR`) và chỉ ghi một lần. Nút Copy và bản xuất dữ liệu tự ghép lại PXBASE + `b` + `css`, nên đoạn chép ra vẫn chạy độc lập.
- **Khởi động lười.** Script của từng mẫu chỉ chạy khi mẫu cách màn hình dưới 600px (IntersectionObserver). Timer, listener, vòng rAF của mẫu ở xa không chạy. Trình duyệt không có IntersectionObserver thì chạy hết như cũ.
- **`content-visibility:auto`** cho khung xem của Application UI, kèm `contain-intrinsic-size:auto 360px`, để trình duyệt bỏ qua dựng hình các mẫu ngoài màn hình. Khung xem vốn đã `overflow:hidden` nên không cắt thêm gì.
- **Từng mẫu:** mắt 404 chỉ gắn listener `pointermove` lên document khi đang nhìn thấy; chồng thông báo chỉ chạy đồng hồ khi đang có thông báo; bỏ `will-change` thừa ở bảng xếp hạng.

Chưa đo được trên trình duyệt thật (máy này không có trình duyệt), nên chưa có số về thời gian vẽ thật.

## 7. Rà toàn kho: còn thiếu gì

Kho có 1008 mục. Nhóm mỏng nhất:

- **Khối trang web:** blog 1, liên hệ 1, đội ngũ 1, FAQ 2, thương mại điện tử 2, header 3, bảng giá 3.
- **Pattern:** onboarding 1, trust 1, form 3, đăng nhập 4.
- **Application UI đợt 3:** kiosk 3, theme 3, a11y 4, game 4, chat 4, biểu đồ 6.
- **15 nhóm đang chờ:** bản đồ, form nhiều bước, đặt chỗ, checkout, email, minh hoạ động, media, âm thanh, mùa vụ & lễ, báo cáo, in ấn, widget, đa ngôn ngữ, tài liệu, quản trị.

Tính năng web mới nên đưa vào (Interop 2026 và Chrome bản mới):

- `popover="hint"`, `closedby`, `:open` cho tooltip và hộp thoại.
- Container style queries, `attr()` có kiểu, `contrast-color()`.
- Custom Highlight API để tô chữ tìm kiếm, lỗi chính tả mà không thêm thẻ.
- Pseudo-class cho media (`:playing`, `:paused`, `:buffering`, `:muted`) cho trình phát video tự viết.
- `shape()` cho clip-path cong mềm, `corner-shape` theo từng góc.
- View transition giữa hai trang (cross-document).
- `margin-trim`, `symbols()`, `text-decoration-skip-spaces`.

Xu hướng giao diện 2026: kính lỏng có khúc xạ, chuyển động làm ngôn ngữ chính, điều hướng hiện dần theo ngữ cảnh, chiều sâu không gian trên màn phẳng, giao diện tự cá nhân hoá, nhiều cách nhập (chạm, giọng nói, cử chỉ).

### Thứ tự đề xuất

1. **Form nhiều bước & checkout:** SME nào cũng cần, đã có nền form và báo lỗi từ đợt 3.
2. **Đặt chỗ & lịch:** ghép với nhóm booking đã có 9 mẫu.
3. **Báo cáo nâng cao & in ấn/PDF:** nối tiếp biểu đồ, phục vụ MES (báo cáo ca, phiếu in).
4. **Media player tự viết:** dùng pseudo-class media mới của Interop 2026.
5. **Đa ngôn ngữ & RTL:** kiểm cả kho bằng thuộc tính logic, có công tắc vi/en/ar.
6. **Tooltip & hộp thoại thế hệ mới:** `popover=hint`, `closedby`, `:open`, `contrast-color()`.
7. **Bổ sung khối trang web mỏng:** blog, liên hệ, đội ngũ, FAQ, bảng giá.
8. **Mùa vụ & lễ:** Tết, Trung thu, Noel, Black Friday, làm trước Tết 2027.
9. **Quản trị & phân quyền, tài liệu & trợ giúp, widget, email, bản đồ, minh hoạ, âm thanh.**

Nguồn thêm: Interop 2026 https://web.dev/blog/interop-2026 · Chrome 155 beta https://developer.chrome.com/blog/chrome-155-beta · CSS Wrapped 2026 https://developer.chrome.com/blog/css-wrapped-2026 · Xu hướng UI 2026 https://www.pixelmatters.com/insights/7-UI-design-trends-to-watch-in-2026
