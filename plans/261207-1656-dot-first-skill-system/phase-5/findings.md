# Phase 5: ghi nhận khi dựng hai trang demo

Hai trang: [ink.html](../../../demo/ink.html), [paper.html](../../../demo/paper.html), chung [brief.md](../../../demo/brief.md). Ảnh so sánh: [1440](ink-vs-paper-1440.png), [375](ink-vs-paper-375.png).

## Vòng bố cục (2026-12-07): theo nhận xét của người dùng

- Trang còn trống, chữ nhỏ: tăng thang cỡ chữ và khoảng cách của `ink`, `paper` (đổi cả `landing.html` và gallery của hai gu này); chia lại bố cục hai trang demo. `graphite` giữ nguyên vì luật của nó giới hạn tiêu đề 36px.
- Lệch không có lý do: ba ô số của `ink` bằng nhau (bỏ so le khỏi hồ sơ gu); 14 mã luật thành hai cột 7; `paper` bốn thẻ vừa khung, cột "7" có danh sách mã, cả 25 bản in đều nghiêng.
- Ngữ pháp phối thêm hai việc nên làm: lấp khung, và lệch phải đọc ra được lý do.
- Lint bắt đúng một lỗi `rhythm` ở `ink` (ba section liền cùng chia trái phải); đã đảo bên cảnh cuộn.

## Vòng bổ sung (2026-12-07): đã xử lý

| Điểm đã ghi | Cách xử lý |
|---|---|
| Không có cảnh kể chuyện | Thêm `fx:dot-story` và `fx:halftone-story`; trang `ink` dùng bản đầu cho đoạn trang Tết ([ảnh](ink-story.png)) |
| Mục dữ liệu không nhận dữ liệu | `dot-bar-chart`, `stat-counter`, `activity-heatmap` nhận số của trang, vẽ một lần rồi dừng |
| `get` trả cả engine | Thêm `get <id> --link` |
| `search` không cho biết mục nhận gì | Thêm `nhận:` trong kết quả và `--input chữ\|số\|hình` |
| Halftone thiếu block nội dung | Thêm `block:halftone-columns` và `fx:halftone-plate` (chưa dùng trong trang demo, mới đo riêng) |
| `led-marquee` đọc sai tiếng Việt, lấn át | 24 hàng chấm, bỏ quầng; ghi chú cao 64–96px. Chưa đặt lại vào trang demo |
| `halftone-reveal` tự xoá chữ | Hiện một lần rồi giữ; `paper` bỏ được đoạn mã vá |
| `halftone-divider` thành vạch đen | Màu trung gian, chấm nhỏ hơn, màu nhấn chỉ ở đầu sóng |
| `--accent` chạy trong canvas ở `paper` | Token `--fx-accent` (không bắt buộc), `paper` đặt xám |
| `ink` trầm, hoạ tiết ô số vô nghĩa | Có cảnh cuộn; chấm trong ô đếm đúng 14, 2/7, 3 |
| Canvas đứng yên vẫn bị tính | Mục vẽ xong đặt `st.idle`, ngừng vẽ. Lint giữ nguyên |

Đo lại: 138/138 mục qua rào cứng với cả ba gu; hai trang demo và ba `landing.html` đạt. Không phải sửa lint. Vòng này `ink` lỗi một lần (`effects-per-screen`, `contrast` ở 375), sửa bằng cách đưa đoạn "Kho" lên trước đoạn trang Tết ở cả hai trang và cho khung cảnh cuộn có nền.

Còn lại: gallery vẫn có một lỗi console cũ ở `lib/uic3-flow.js` (phong cách Flow). Không đề xuất ẩn mục nào.

Phần dưới là ghi nhận của vòng đầu, giữ lại để đối chiếu.

## Quá trình

- Dùng 3/3 vòng. Vòng 1: `paper` đạt, `ink` lỗi `effects-per-screen` (biểu đồ to chung màn với sân khấu) và `grid` (chú thích không theo khoảng cách cột). Cả hai là lỗi của trang, đã sửa trang. Vòng 2 và 3: cả hai đạt; vòng 3 chỉ sửa hình thức.
- Không sửa lint, không phá luật mềm nào.
- Không dùng skill thiết kế nào.

## Chỗ thiếu trong kho

1. **Không có cảnh kể chuyện.** Đoạn "quá tay rồi phải dừng" phải tự dựng (tường 25 bản in ở `paper`, bản báo cáo lint ở `ink`). Nhóm cuộn chỉ có hiệu ứng trang trí, không có cảnh đi theo nội dung.
2. **Mục dữ liệu không nhận dữ liệu.** `dot-bar-chart` chạy số ngẫu nhiên, `stat-counter` gắn cứng "12400 máy kết nối", `activity-heatmap` gắn cứng "lượt đóng góp". Agent dùng nguyên là bịa số liệu.
3. **`dml.py get` trả cả engine cho mỗi mục** (khoảng 11.000 ký tự). Trang demo nạp thẳng `lib/*.js` thay vì dán mã.
4. **`search` không cho biết mục có nhận chữ hay số của mình không**, phải mở mã mới biết.
5. Họ halftone gần như không có block nội dung (chỉ `cta-band`, `footer`).

## Mục làm hỏng trang (đề xuất, chưa ẩn gì)

| Mục | Chuyện gì xảy ra | Đề xuất |
|---|---|---|
| `fx:led-marquee` | Dải chữ trắng lấn át cả trang; chữ O, C, G thò một chấm xuống dưới, tiếng Việt đọc thành dấu nặng. Đã bỏ khỏi `ink`. | Sửa, nếu không thì `taste: cut` |
| `fx:stat-counter` | Số giả gắn cứng. Không dùng. | Cho nhận dữ liệu, nếu không thì `taste: cut` |
| `fx:halftone-reveal` | Hiện chữ rồi tự xoá mỗi 3,4 giây. Trang phải chép mã và sửa để giữ chữ. | Thêm chế độ hiện một lần |
| `fx:dot-bar-chart` | Số ngẫu nhiên, vòng lặp không dừng. Trang phải vẽ lại bằng số thật. | Cho nhận dữ liệu, vẽ một lần |
| `fx:halftone-divider` | Mực đen đặc thành vạch nặng giữa trang sáng. Phải truyền `--ink-soft`. | Giữ, ghi chú cách dùng |

Mục canvas dùng `--accent` làm màu chạy; với `paper` (xanh chỉ dành cho liên kết) phải truyền màu mực vào vị trí màu nhấn.

## Điểm yếu còn lại

- `ink` trầm hơn `paper`: chỉ có một chuyển động (chữ ký) và ba hoạ tiết ô số không mang nghĩa.
- Ở 1440, lệnh trong khối cam của `ink` xuống hai dòng.
- Lint đếm canvas vẽ lại khung giống hệt là hiệu ứng, kể cả canvas nhỏ; câu "canvas nhỏ và đứng yên không tính" trong ngữ pháp chỉ đúng khi canvas thật sự ngừng vẽ. Chưa làm sai kết quả nào ở đây.
