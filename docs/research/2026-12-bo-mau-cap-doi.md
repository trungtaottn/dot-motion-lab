# Bộ màu cặp đôi: công thức, hệ token và chỗ thiếu của kho (12/2026)

## 1. Công thức từ 6 thẻ cặp màu (chỉ đọc số, không dùng ảnh)

| Cặp | ΔL (OKLCH) | ΔH | Tương phản WCAG 2 | Kiểu |
|---|---|---|---|---|
| Lemon + Cobalt | 0,38 | 165° | 4,41:1 | lệch sáng tối |
| Fig + Aquamarine | 0,36 | 159° | 4,70:1 | lệch sáng tối |
| Dragon fruit + Hydrangea | 0,12 | 97° | 1,82:1 | cùng sáng khác sắc |
| Emerald + Blush | 0,43 | 140° | 5,17:1 | lệch sáng tối |
| Cherry + Cotton candy | 0,45 | 14° | 6,18:1 | cùng họ, khác sáng |
| Terracotta + Sage | 0,05 | 83° | 1,30:1 | cùng sáng khác sắc |

Rút ra:
- Một màu rực (thường từ đồ ăn), một màu lặng (từ chất liệu): độ bão hoà lệch 1,5–3 lần ở 5/6 cặp.
- Hai kiểu cặp. Lệch sáng tối (ΔL ≥ 0,35) đặt chữ được. Cùng sáng khác sắc (ΔL ≤ 0,12) gây rung mép khi đặt sát, chỉ làm mảng, bìa, chuyển động.
- Sắc độ gần bù (140–165°) nhưng không bù tuyệt đối nên không gắt.
- Video kèm theo (chỉ xem khung cắt): chồng banner xoay vòng, mỗi thẻ một thế giới màu, màu đổi theo thẻ chứ không chuyển dần.

## 2. Chuẩn dùng
- Tương phản: WCAG 2 vẫn là chuẩn (chữ 4,5:1, chữ lớn/nút/viền 3:1). APCA chưa có trong WCAG 3 (Adrian Roselli, 4/2026).
- Thang màu: 11 bậc 50–950 trong OKLCH, giữ sắc độ, giảm độ bão hoà ở hai đầu, kéo về gam sRGB. Trung tính pha sắc với C ≈ 0,012. Bản tối: nền L 0,17, nút sáng lên, giảm độ bão hoà khoảng 15%.
- Pantone 2027 là Aqua Splash (xanh nước), "màu quay lại" sau hai năm trung tính; cặp `bien-san-ho` đi theo hướng này.

## 3. Hệ màu hiện có của kho
- `lib/palettes.json`: 194 bảng, 18 nhóm, định dạng [nền, mực, nhấn] + màu chữ. Chỉ dùng cho nút chọn màu trong `lib/app.js`; không có trong `llms.txt` hay `data/index`.
- 62/194 bảng có mực < 4,5:1 trên nền (25 bảng < 3:1). Block dùng `--ink` làm chữ và nền nút nên sẽ trượt.
- "Gradient 3" (1,06:1) và "Dusk" (1,13:1): màu chữ #FAF8F2 trên nền rất sáng.
- Bộ SME dùng `--bz-*`, không nhận bảng màu chung. 59/382 file hiệu ứng ghi cứng `color:#fff`.

## 4. Đề xuất
- Dữ liệu nằm trong `lib/pal-viet.js` (PAL_VIET), nạp sau lib/palettes.js nên 77 bộ có trong bộ chọn màu của trang, nhóm "Bộ màu Việt". Mỗi bộ: màu gốc, câu chuyện chất liệu, kind, tương phản A với B, pal [nền, mực, accent], cards cho banner, vai trò bản sáng và tối (bg, surface, soft, line, ink, muted, action, onAction, field, onField, accent, onAccent, ok, warn, bad, info). Agent đọc bản gọn ở `foundation:bo-mau-viet`.
- Luật agent: chọn cặp theo ngành và cảm xúc; mỗi màn một cặp; cặp `hue` không đặt chữ; chữ lấy từ token.
- Script build sinh token và chặn khi có số đo trượt (cần viết bằng Node cho khớp `scripts/`; bản nháp hiện tính bằng Python ngoài repo).
- Soát 194 bảng cũ: gắn kiểu cặp, sửa 2 bảng lỗi, thêm mực an toàn cho block; đổi tên nhóm mang tên nguồn ngoài.
- Linh kiện mới: thẻ cặp màu (app-ui), chồng thẻ xoay màu (motion), halftone hai màu (dot), đổi cặp bằng View Transitions (màu không nảy).

## Vòng 2 (17/12/2026): 77 bộ màu và banner chồng thẻ

- Mở rộng lên 77 bộ trong lib/pal-viet.js: 33 cặp đôi, 12 bộ ba, 12 theo mùa và dịp, 20 theo ngành SME. Bộ ba có thêm nền tối, nền sáng; mỗi bộ có cards[] (thế giới màu cho từng thẻ banner, chữ ≥4,5:1) và matrix tương phản. Script sinh và kiểm: 0 bộ trượt.
- Một vài bộ chỉ mượn hướng màu 2027 (Pantone Aqua Splash; WGSN/Coloro Luminous Blue, Energy Orange, Pop Pink, Meadowland Green, Clay); mã màu tự pha.
- Bố cục banner trong video (chỉ xem khung hình): thẻ 3:1 rộng 2/3 khung; lớp ±1 thu 0,86 lệch 22% chiều cao thẻ; lớp ±2 thu 0,73 lệch 40%; khoảng 0,6 s một thẻ; mỗi thẻ một màu chủ đạo, chữ đen hoặc kem; nhãn mono nhỏ, tiêu đề rất to; dấu cộng, đường đứt mờ.
- Mẫu tương tự đã xem trên Mobbin để rút nguyên tắc: Apollo (thẻ số liệu chồng lệch), Cassette (dải màu đậm + nhãn mono), Tines (một thẻ chuyển màu lớn + hai thẻ nhỏ), Hermes Agent (một màu coban + bán sắc + mono).
- Linh kiện mới block:banner-chong-the-quay-vong, tự viết: nút dừng (WCAG 2.2.2), phím mũi tên, dừng khi rê chuột hoặc tab ẩn hoặc ra khỏi màn hình, tôn trọng giảm chuyển động, màu không chuyển dần.
- Luật chọn bộ màu cho agent: lọc theo ngành hoặc dịp trước, đọc kind, màn làm việc dùng cặp đôi còn bộ ba cho landing/banner/poster, 60-30-10, giữ nghĩa màu trạng thái, kiểm 4,5 và 3:1, bản tối làm riêng.

## Vòng 3: bố cục poster hai mảng chất liệu

- Vì sao vòng 2 khó thấy: banner nằm trong khung nhúng, đặt dưới phần đầu cao gần hết màn hình. Vòng 3 đưa poster lên màn hình đầu và bỏ khung nhúng.
- Bố cục rút từ ảnh tham khảo (chỉ đo tỉ lệ, không lấy ảnh): poster 4:5, nửa trên chất liệu màu A, nửa dưới chất liệu màu B, thẻ màu ở giữa rộng khoảng 61%, đè lên ranh giới; mỗi nửa thẻ có số thứ tự, tên lớn, HEX, bảng HEX/RGB/CMYK. CMYK tính bằng công thức đơn giản từ RGB, chỉ để tham khảo, không thay cho hồ sơ in.
- Chất liệu tự vẽ bằng canvas, chọn theo từ khoá trong tên màu: lát quả, hạt, lá, men rạn, gạch, vải, nước, viên tròn, kẹo.
- Biến thể bố cục: chồng poster quay vòng (3:1), poster ngang 21:9, dải màu xếp tầng (ý từ các trang dùng dải màu toàn bề ngang kèm nhãn chữ mono), bento một thẻ lớn hai thẻ nhỏ (ý từ các trang tính năng dạng lưới), poster đứng 4:5.
- Linh kiện mới trong `lib/pal-blocks.js`: block:banner-chong-the-quay-vong, block:poster-cap-mau-chat-lieu (biến thể pcm--wide 21:9, pcm--strip 3:1). Code chạy độc lập do scripts/build.mjs sinh ra.
