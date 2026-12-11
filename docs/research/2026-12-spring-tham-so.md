# Bộ thông số spring riêng của Dot Motion Lab

Ngày 2026-12-11. Thay bộ token spring trong `lib/mosys.js` (PR #4 của Devin) bằng một hệ riêng.

## 1. Bộ cũ trùng với trang tham khảo đến mức nào

Ghi chú pass 4 của Devin ở issue #2 nói rõ engine được "reverse-engineered verbatim" từ file component của designbookmark.com. Đối chiếu với bảng trong ghi chú đó:

| Phần | Bộ cũ trong PR #4 | Trang tham khảo (theo ghi chú của Devin) |
|---|---|---|
| Tên 7 token | follow, settle, soft, lead, trail, pop, fade | y hệt |
| Giá trị k/c | 900/50, 280/22, 260/24, 620/36, 190/19, 520/16, 420/32 | y hệt cả 7 cặp |
| Cách khai báo | CSS custom property `"<k> <c>"` đọc bằng JS | y hệt (`--spring-pop: 520 16`) |
| Tích phân | Euler bán ẩn, 4 bước con mỗi khung | y hệt |
| Giảm chuyển động | thay damping bằng 2√k | y hệt |
| Đồng hồ | hẹn giờ theo thời gian mô phỏng, chậm ×0.25 | y hệt |
| Hệ số "personality" (vui tươi damping×.75…) | có | không rõ nguồn |

Bản thân công thức lò xo, một vòng rAF chung hay giảm cản tới hạn là kiến thức chung, không ai sở hữu. Thứ trùng là tổ hợp tên + giá trị + cách khai báo: nhìn vào là nhận ra nguồn. Mình không tìm thấy điều khoản sử dụng công khai của trang đó, nên không khẳng định được chuyện bản quyền; đổi sang hệ riêng là cách chắc chắn nhất.

## 2. Các hệ mở định nghĩa spring thế nào

| Nguồn | Cách khai báo | Giá trị mẫu | Bài học |
|---|---|---|---|
| Apple SwiftUI `Spring` | thời lượng cảm nhận + độ nảy (hoặc response + dampingFraction, hoặc mass/stiffness/damping) | `Spring(duration: 0.5, bounce: 0.3)` = mass 1, stiffness 157.9, damping 17.6 (ví dụ trong tài liệu) | Hai con số dễ cảm hơn k/c. Quy đổi: k = (2π/d)², c = 4π(1−b)/d |
| Material 3 (Android, theme motion) | dampingRatio + stiffness, chia **không gian** (vị trí, kích thước, có thể vọt) và **hiệu ứng** (độ mờ, màu, không bao giờ vọt) × nhanh/mặc định/chậm | không gian 0.9 với 1400/700/300; hiệu ứng 1.0 với 3800/1600/800 | Độ mờ và màu không được nảy |
| react-spring | tension + friction | default 170/26, gentle 120/14, wobbly 180/12, stiff 210/20, slow 280/60 | Preset đặt tên theo cảm giác |
| Motion (motion.dev) | `visualDuration` + `bounce` (−1…1), hoặc stiffness/damping/mass | bounce mặc định 0.25 | Thời lượng "nhìn thấy" tính cả vận tốc đang có |

Kết luận cho kho: khai báo bằng **thời lượng + độ nảy** (dễ cho người thiết kế và cho agent), tách **vai trò** (cái gì đang chuyển động) khỏi **cảm giác** (phong cách của kho), và hiệu ứng độ mờ/màu không bao giờ nảy.

## 3. Hệ mới

Token: `--sp-<vai trò>: <thời lượng giây> <độ nảy>`. Độ nảy b cho tỉ số cản ζ = 1 − b. Hai số lớn hơn 5 vẫn được hiểu là `k c` thô.

7 vai trò:

- **hold**: đang bị ngón tay giữ (kéo slider, kéo thẻ). Không nảy, theo sát.
- **drop**: vừa thả ra, đáp xuống giá trị mới.
- **move**: mảng lớn: sheet, drawer, panel, ô bento đổi chỗ.
- **head / tail**: hai mép của thanh chỉ báo giãn. Tail chậm hơn head nên thanh giãn ra khi đi xa.
- **tap**: phản hồi khi chọn: dấu tick, công tắc, chữ số.
- **quiet**: độ mờ, màu, dịch rất nhỏ. Luôn 0 nảy, theo Material 3.

5 cảm giác, theo 5 phong cách hiệu ứng sẵn có của kho. Mỗi ô ghi thời lượng / độ nảy, rồi độ vọt quá đích và thời gian về sát đích (2%) đo bằng mô phỏng.

| Vai trò | Dot (mặc định) | Soft | Liquid | Flow | Graphic |
|---|---|---|---|---|---|
| hold | .16 / 0 · 0% · 133ms | .20 / 0 · 0% · 200ms | .20 / .14 · 0.5% · 150ms | .22 / 0 · 0% · 217ms | .12 / 0 · 0% · 117ms |
| drop | .40 / .25 · 2.8% · 367ms | .50 / .14 · 0.5% · 350ms | .52 / .39 · 8.9% · 500ms | .62 / 0 · 0% · 583ms | .28 / .11 · 0.2% · 217ms |
| move | .48 / .14 · 0.5% · 333ms | .60 / .05 · 0% · 517ms | .58 / .25 · 2.8% · 533ms | .72 / 0 · 0% · 683ms | .34 / 0 · 0% · 317ms |
| head | .22 / .17 · 0.9% · 150ms | .28 / .11 · 0.2% · 217ms | .26 / .28 · 3.8% · 250ms | .34 / 0 · 0% · 317ms | .16 / 0 · 0% · 150ms |
| tail | .46 / .28 · 3.8% · 450ms | .56 / .17 · 0.9% · 367ms | .62 / .47 · 14% · 583ms | .70 / .14 · 0.5% · 483ms | .30 / .17 · 0.9% · 200ms |
| tap | .30 / .47 · 13.9% · 283ms | .38 / .28 · 3.8% · 367ms | .40 / .60 · 25% · 550ms | .46 / .17 · 0.9% · 300ms | .22 / .33 · 5.9% · 217ms |
| quiet | .24 / 0 | .32 / 0 | .30 / 0 | .40 / 0 | .16 / 0 |

Vì sao từng cảm giác như vậy:

- **Dot**: chất in ấn, chính xác. Đáp gọn với một nhịp vọt nhỏ (khoảng 3%), chỉ phản hồi khi chọn mới nảy rõ (14%) để cú bấm có "tiếng".
- **Soft**: bề mặt mềm, bóng đổ dịu. Chậm hơn khoảng 25% và gần như không nảy; nảy mạnh trên bề mặt mềm trông như bị lỗi.
- **Liquid**: kính, giọt nước. Nảy nhiều nhất (tap 25%, tail 14%) nhưng thời lượng dài để dao động trông như chất lỏng chứ không như lò xo thép. Tail rất lỏng nên thanh chỉ báo giãn như giọt nước.
- **Flow**: dải màu, chuyển động liên tục. Không nảy, thời lượng dài nhất: chuyển động trôi tới chứ không bật lại.
- **Graphic**: poster, chữ to, cắt gắt. Nhanh nhất, dừng gần như ngay; chỉ cú bấm có một nhịp nhỏ như con dấu.

Khác với bộ cũ: bộ cũ có độ cứng 520 với damping 16 cho pop (vọt khoảng 31%) và fade có vọt (ζ 0.78). Bộ mới để quiet không bao giờ vọt, và mọi giá trị đi từ một công thức kiểm được.

## 4. Engine

- Tích phân bằng nghiệm giải tích của dao động tắt dần (đủ 3 trường hợp dưới tới hạn, tới hạn, quá tới hạn), không chia bước con. Kết quả giống nhau ở 30, 60 hay 144 khung hình mỗi giây (đã kiểm: chênh độ vọt dưới 1.5 điểm phần trăm).
- `MOSYS.feel('liquid')` đổi cảm giác cho cả trang và chỉnh lại mọi spring đang sống. Ở đầu trang có ô chọn **Cảm giác spring**, lưu vào localStorage.
- Copy code của mục motion giờ kèm bảng token của cảm giác đang chọn, nên code dán ra chạy đúng cảm giác đó.
- Giảm chuyển động: mọi spring về độ nảy 0 (giữ chuyển động, bỏ vọt).
- Sửa luôn một lỗi: thanh Tốc độ trước đây không chỉnh được spring vì `MOSYS` không nằm trên `window`.

## 5. Còn cần xem trên trình duyệt thật

Mình chỉ đo bằng mô phỏng và jsdom. Cần mở trên Chrome và Safari, đổi qua 5 cảm giác ở ô Cảm giác spring, rồi xem các mục nhóm Spring system và Showcase có đúng như mô tả ở trên không, nhất là Liquid (có thể quá lỏng) và Graphic (có thể quá cứng). Muốn chỉnh thì sửa số trong bảng `FEEL` ở đầu `lib/mosys.js`.

## Nguồn

- Apple, SwiftUI `Spring`: https://developer.apple.com/documentation/swiftui/spring
- Apple, WWDC23 Animate with springs: https://developer.apple.com/videos/play/wwdc2023/10158/
- Material Components Android, Motion: https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md
- react-spring, configs: https://react-spring.dev/common/configs
- Motion, spring: https://motion.dev/docs/spring
- Ghi chú pass 4 của Devin: issue #2 của repo này
