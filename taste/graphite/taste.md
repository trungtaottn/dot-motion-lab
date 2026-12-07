---
name: graphite
mode: dark
source: https://polar.sh (đo ngày 2026-12-07)
motif: dither
gradient: false
---

# Gu "graphite"

Cảm giác: tiết chế và chính xác như bảng kế toán đẹp; đen tuyền, đơn sắc, chất liệu hạt.

## Chữ ký

Dải sóng dither xám tràn khung, ở giữa là một bảng sản phẩm đen ghi số thật. Mã: [signature.js](signature.js), xem ở [landing.html](landing.html). Hoạ tiết phụ cùng họ: ô vuông dither trong hàng ba ô.

## Bố cục

- Tiêu đề hai tông cùng cỡ: câu đầu trắng, câu sau xám, căn trái, không phóng to quá 36px.
- Section đánh số 01, 02 ở cột trái (5 cột), nội dung ở cột phải (7 cột), cách nhau bằng đường kẻ 1px.
- Dải chữ ký rộng hết khung, bảng sản phẩm nằm giữa dải, không nằm cạnh chữ.
- Hàng 3 ô bằng nhau chỉ chứa hình; chữ giải thích nằm dưới ô, không nằm trong ô.

## Luật

- Không có màu: chỉ trắng, xám `#858585` và đen. `--accent` là trắng.
- Mọi tiêu đề nét 400, lớn nhất 36px. Phân cấp bằng trắng và xám, không bằng độ đậm.
- Nút chính viên thuốc trắng chữ đen (999px); thẻ bo 12px, nền `#111111` trên `#090909`.
- Khoảng giữa các section 96px, ngăn bằng đường kẻ 1px trắng 10%.
- Hover đổi trong 120ms; hiện ra bằng dịch 8px và fade trong 700ms.

## Nên

- Số liệu thật canh phải trong bảng, `tabular-nums`.
- Chất liệu hạt bằng dither, đường sơ đồ nét 1px.

## Tránh

- Màu nhấn, gradient mịn, bóng đổ, tiêu đề khổng lồ.
- Nhồi chữ vào ô hình.

## Phông thay thế

Trang gốc dùng PP Neue Montreal (trả phí). Thay bằng Hanken Grotesk; mono là Geist Mono. Cả hai có tiếng Việt.
