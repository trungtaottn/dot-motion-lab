---
name: ink
mode: dark
source: https://www.agentmail.to (đo ngày 2026-12-07)
motif: dot-grid
gradient: false
---

# Gu "ink"

Cảm giác: kỹ thuật và điềm tĩnh; nền gần đen ấm, chữ trắng nét mảnh, một màu cam làm tín hiệu.

## Chữ ký

Sân khấu rộng hết khung: lưới điểm mờ, vành quỹ đạo nét mảnh, vài điểm cam đang chạy kèm toạ độ mono; giữa sân khấu là một khối cam đặc ghi đoạn mã thật. Mã: [signature.js](signature.js), xem ở [landing.html](landing.html). Hoạ tiết phụ cùng họ: bản đồ chấm trong ô số liệu.

## Bố cục

- Hero chia lệch: tiêu đề cột trái, đoạn dẫn và nút từ cột 7, sân khấu chữ ký nằm ngay dưới cả hai.
- Nhãn mono và tiêu đề ở 5 cột trái, danh sách đánh số có đường kẻ hoặc biểu đồ chiếm từ cột 6.
- Ba ô số liệu bằng nhau, đỉnh và đáy thẳng hàng; số, chữ và hình trong ba ô nằm cùng độ cao.
- Kết bằng đoạn mã thật cạnh tiêu đề ngắn.

## Luật

- Tiêu đề dùng nét 400, giãn dòng 1.1, tracking -0.01em. Không có chữ nào đậm hơn 500.
- Chữ có 3 mức: `--ink`, `--ink-soft` (khoảng 64% trắng trên nền) và nhãn mono `--fs-sm` viết HOA.
- Nút chính là nền kem `--action` bo 6px, không phải màu cam. Cam chỉ ở điểm đang chạy và đúng 1 khối lớn mỗi trang.
- Phân lớp bằng nền `--surface` và đường kẻ 1px trắng 12%, không dùng bóng đổ. Panel bo 16px.
- Khoảng giữa các section 80px, trong section tối đa 32px. Chữ thân 18px: nội dung phải đủ lớn để lấp khung 1440.
- Hover đổi màu trong 150ms; khối hiện ra trong 700ms, chỉ dùng opacity và dịch chuyển.

## Nên

- Chấm, lưới điểm, halftone màu `--ink` mờ làm nền kỹ thuật, điểm cam đánh dấu chỗ đang hoạt động.
- Đoạn mã, toạ độ, số đếm bằng `--mono`.

## Tránh

- Gradient, glow, màu nhấn thứ hai.
- Tiêu đề đậm 700–900, chữ in hoa cỡ lớn.

## Phông thay thế

Trang gốc dùng Aeonik Soft Pro (trả phí). Thay bằng Geist; mono là JetBrains Mono. Cả hai có tiếng Việt.
