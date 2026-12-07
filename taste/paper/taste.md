---
name: paper
mode: light
source: https://www.cosmos.so (đo ngày 2026-12-07)
motif: halftone
gradient: false
---

# Gu "paper"

Cảm giác: phòng trưng bày sáng; giao diện gần như đơn sắc, để nội dung và hình mang màu.

## Chữ ký

Hơn hai chục bản in chấm nhỏ, mỗi bản một mực, trôi nghiêng thành vòng quanh tiêu đề; vùng giữa để trống. Mã: [signature.js](signature.js), xem ở [landing.html](landing.html). Hoạ tiết phụ cùng họ: bản in lớn trong hàng thẻ.

## Bố cục

- Hero căn giữa cao gần 1 màn: tiêu đề, đoạn dẫn, ô tìm kiếm viên thuốc; hình bao quanh chứ không nằm cạnh.
- Hàng thẻ hình vuông ở trên, chữ ở dưới, không viền thẻ. Từ 5 thẻ thì cuộn ngang tràn mép phải; 4 thẻ trở xuống thì chia đều vừa khung.
- Danh sách tên cỡ h2: 1 dòng đen, các dòng khác xám, rê vào thì đen.
- Khối kết nền trắng tràn viền, tiêu đề lớn bên trái, đoạn ngắn bên phải.

## Luật

- Tiêu đề lớn nét 700, giãn dòng 1.0, tracking -0.04em; tiêu đề nhỏ nét 500.
- Nút và ô tìm kiếm bo tròn hẳn (999px), thẻ bo 16px. Nút chính nền đen chữ trắng.
- Hai lớp nền: giấy `#f7f5f3` và trắng. Viền 1px đen 12% hoặc bóng rất nhạt 0 1px 8px 5%.
- Xanh `#0700ff` chỉ dành cho liên kết và trạng thái chọn, dưới 2% diện tích màn.
- Lề ngang 32px, khoảng giữa các section 88px, hàng thẻ cách nhau 16px. Chữ thân 18px, tiêu đề lớn tới 108px.
- Hover 150ms, hiện ra 400ms ease-out; phóng to tối đa từ 0.95 lên 1.

## Nên

- Chấm trên giấy: stipple, halftone, dither như bản in; ảnh và bản in trưng bày được mang màu `--art-*`.
- Chữ căn giữa ở hero, căn trái ở phần còn lại.

## Tránh

- Gradient, glow, nền màu cho cả section.
- Chữ phụ nhạt hơn `--ink-soft`.

## Phông thay thế

Trang gốc dùng Cosmos Oracle (phông riêng). Thay bằng Inter Tight; mono là Geist Mono. Cả hai có tiếng Việt.
