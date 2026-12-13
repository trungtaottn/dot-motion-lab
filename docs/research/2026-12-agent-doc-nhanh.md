# Cho agent đọc kho nhanh và rẻ (12/2026)

## Vì sao

Trước đây agent được dặn nạp `data/catalog.json` (314 KB) và `data/patterns.json` (1,2 MB; riêng `effects` 400 KB) cùng lúc. Code chạy được của hiệu ứng nằm trong `lib/` (3,1 MB) và chỉ lấy được bằng nút Copy trên trình duyệt.

Ý tưởng tham khảo (tự viết lại, không lấy code của ai):
- Bài "I tested 540 AI startups for agent readiness" (TheCoderBTW, 12/12/2026): file cho agent phải nhỏ; trang chỉ có khung JS thì agent không đọc được; file trả 200 nhưng sai nội dung (soft-404) làm agent nạp rác; đưa vài phép kiểm vào CI. Tác giả tự tìm ra lỗi trong công cụ chấm của mình, nên công cụ kiểm cũng phải được kiểm.
- Đặc tả llms.txt (llmstxt.org): H1, một câu tóm tắt, danh sách link theo H2; file "đủ nhỏ để vừa ngữ cảnh", chi tiết để sau link.
- Agent Skills của Anthropic: nạp theo tầng (mô tả ngắn, rồi nội dung, rồi file kèm khi cần).

## Đã làm

| | Trước | Sau |
|---|---|---|
| Cửa vào | catalog.json 314 KB | `llms.txt` ~2,7 KB |
| Chọn mục | đọc cả catalog | `data/index/<loại>.md`, lớn nhất ~19 KB; hiệu ứng chia 12 nhóm, mỗi nhóm 2–10 KB |
| Chi tiết | patterns.json 1,2 MB | `data/items/<tiền tố>/<id>.json`, lớn nhất ~20 KB |
| Code chạy được | chỉ qua nút Copy | `data/code/…html`: 605 file cho mọi hiệu ứng, block, app UI, mục SME |

`scripts/agent-data.mjs` sinh tất cả từ dữ liệu đã xuất và mã nguồn `lib/` (nạp bằng `node:vm` với DOM giả tự viết), không cần Chromium. `--check` chạy trong GitHub Actions.

## Lỗi tìm thấy khi làm

Nút Copy của các block có script (`UIJS` trong `lib/app.js`) ghép hàm viết kiểu method rút gọn `rating(root){…}` vào `(…)(el)`, ra JS sai cú pháp: 14 mục viết thẳng trong `index.html` (12 app UI như Rating, Modal, Toasts, Chat; 2 block Hero · split globe, Newsletter). Bộ sinh trong `agent-data.mjs` đã thêm `function`; nút Copy trên trang vẫn còn lỗi này, sửa sau khi PR #11 gộp để tránh xung đột.

## Giới hạn

- Code sinh ra mới được kiểm cú pháp và chạy phần khai báo trong `vm` với DOM giả, chưa mở trên trình duyệt thật.
- 33 mục cũ viết thẳng trong `index.html` (bộ dot đầu tiên, dashboard) chưa có chi tiết dạng dữ liệu, chỉ có code.
