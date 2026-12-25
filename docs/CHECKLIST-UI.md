# Bảng kiểm chi tiết giao diện

Soát trước khi giao. Mỗi dòng chỉ áp dụng khi giao diện có thứ ở cột đầu; không thêm hiệu ứng cho đủ dòng. Mục tham khảo là id trong kho, mở theo `llms.txt`.

Bảng gộp từ hai nguồn: một video so sánh 25 chi tiết AI hay làm sót, và ảnh "How to unslop your UI, Part 1" của @gkurttech gồm 10 điểm. Ảnh chỉ có tên từng điểm, nên phần diễn giải là của kho. Các ngưỡng là mức kho chọn, không phải luật.

## Bớt trước, rồi mới thêm

| Nếu giao diện có | Phải đạt | Cách soát | Mục tham khảo |
|---|---|---|---|
| Bất kỳ màn nào | Bỏ thử từng câu, viền, nhãn, icon. Bỏ mà không ai mất thông tin thì bỏ hẳn | Làm một vòng sau khi dựng xong, rồi làm thêm vòng nữa | `foundation:copy`, `foundation:decor` |
| Chữ hướng dẫn | Không giải thích thứ giao diện đã nói rõ | Che câu đó đi, người mới vẫn làm được thì xoá | `foundation:copy` |
| Tiêu đề, nút, thông báo | Từ thường ngày, nói đúng việc: "Xoá phiếu", không phải "Xác nhận thao tác" | Đọc to lên; không có chữ quảng cáo rỗng | `foundation:copy` |
| Thẻ, ghi chú, cảnh báo | Không dùng vạch màu ở cạnh trái làm điểm nhấn. Dùng nhãn chữ, icon, nền nhạt hoặc viền đều bốn cạnh | Tìm `border-left`, `border-inline-start` có màu. Được giữ khi vạch có nghĩa: màu lịch, trích dẫn, mục đang đọc trong mục lục, đèn trạng thái xưởng | `biz:owner-home` |
| Nhãn màu (badge) | Chỉ cho dòng khác thường hoặc cần làm gì đó. Trạng thái bình thường để chữ thường | Nếu dòng nào cũng có nhãn màu thì bỏ màu của loại hay gặp nhất | `appui:data-grid` |
| Màn mới chưa có mẫu | Xem ba ứng dụng thật cùng việc trước khi dựng, lấy ý về cấu trúc, không chép mã hay hình | Ghi tên ứng dụng đã xem và điều học được | `docs/research/` |

## Bố cục và chữ số

| Nếu giao diện có | Phải đạt | Cách soát | Mục tham khảo |
|---|---|---|---|
| Số đổi giá trị, cột số | Chữ số rộng bằng nhau | `font-variant-numeric: tabular-nums`, phông có hỗ trợ | `foundation:num` |
| Khối bo góc trong khối bo góc | Bo trong = bo ngoài trừ khoảng đệm, không âm | Tính bằng `calc()` hoặc `max()`, không gõ số rời | `foundation:radius2` |
| Ảnh, dữ liệu tải sau, dòng báo lỗi | Không đẩy nội dung đang đọc | Ảnh có `width`, `height` hoặc `aspect-ratio`; dòng trạng thái có `min-height` | `pattern:fb-skeleton` |
| Màn hình chờ dữ liệu | Mỗi vùng một khung chờ, đúng hình nội dung thật, không chồng thêm vòng quay | Dưới 300 ms thì không hiện; trên 10 giây thì hiện tiến độ | `fx:skeleton-noi-dung` |
| Danh sách, bảng có dòng mở được | Bấm đâu trên dòng cũng mở | Vẫn là một `<a>` hoặc `<button>` thật phủ cả dòng bằng `::after`; nút phụ nằm trên lớp đó | `pattern:m-list-detail`, `biz:owner-home` |

## Menu, hộp thoại, thông báo

| Nếu giao diện có | Phải đạt | Cách soát | Mục tham khảo |
|---|---|---|---|
| Menu con mở bằng rê chuột | Rê chéo tới menu con không làm nó đóng | Tam giác an toàn, chờ 300 ms khi đứng yên; phím mũi tên vẫn chạy | `appui:menu-tha-xuong-mui-ten-go-chu-dau-menu-con-tu-lat` |
| Menu, popover | Nở từ chỗ bấm, bắt đầu từ 0,95 trở lên, dưới 200 ms | `transform-origin` đổi theo vị trí thật | `appui:dropdown-context-menu` |
| Hàng icon có tooltip | Cái đầu chờ khoảng 500 ms, cái sau hiện ngay, Esc tắt được | Không chỉ dựa vào `title` | nhóm `overlay` |
| Hộp thoại | Nền tối đi, focus vào trong rồi trả về nút mở | `<dialog>` và `showModal()` | `appui:hop-thoai-mo-bang-commandfor-thong-bao-xep-chong` |
| Việc cần hỏi thêm khi hộp thoại đang mở | Không mở hộp thứ hai. Đổi nội dung ngay trong hộp đó, hoặc chuyển thành trang | Tìm chỗ gọi `showModal()` khi một hộp khác còn mở | `pattern:fb-modal` |
| Nhiều thông báo cùng lúc | Tối đa 3, dừng giờ khi rê hoặc focus | Lỗi cần xử lý không dùng toast | `appui:toast-queue-hang-doi-thong-bao` |

## Thao tác và phản hồi

| Nếu giao diện có | Phải đạt | Cách soát | Mục tham khảo |
|---|---|---|---|
| Nút bấm | Có phản hồi trong khoảng 100 ms | Số, nhãn hoặc trạng thái đổi ngay | `fx:badge-pop` |
| Copy | Báo đã copy bằng hình và cho trình đọc màn hình; hỏng thì nói hỏng | Có nhánh lỗi của `clipboard.writeText` | `appui:copy-doi-trang-thai-hoan-tac` |
| Báo lỗi | Chữ nói rõ lỗi, đứng cạnh ô, không chỉ đổi màu hay lắc | `aria-invalid` và vùng báo lỗi được đọc | `appui:ma-otp` |
| Xoá dòng | Mờ đi rồi khép lại, focus không rơi mất, có Hoàn tác | Không gọi `remove()` hoặc `hidden` ngay | `appui:copy-doi-trang-thai-hoan-tac` |
| Xoá không lấy lại được | Hộp xác nhận nêu tên thứ bị xoá | Giữ nút chỉ là cách làm thêm; bấm nhanh phải dẫn tới hộp hỏi thường | `appui:giu-de-xac-nhan` |
| Vuốt hoặc kéo thả | Có nút bấm làm được cùng việc | Mỗi `pointermove` có một đường thay thế, và có xử lý `pointercancel` | `fx:swipe-to-delete`, `fx:keo-de-sap-xep`, `appui:kanban-keo-tha` |
| Hiện kết quả trước khi lưu | Lưu hỏng thì trả về như cũ và nói rõ | Không dùng cho tiền, tồn kho, ghi sổ, xoá hẳn | `motion:like` |

## Chuyển động

| Nếu giao diện có | Phải đạt | Cách soát | Mục tham khảo |
|---|---|---|---|
| Số tăng giảm có chuyển động | Hướng cuộn khớp dấu, kèm chữ Tăng hoặc Giảm | Thử một lần giảm | `motion:odometer` |
| Nội dung vào lần lượt | Cách nhau 30 đến 50 ms, tổng dưới 500 ms | Chỉ chạy lần đầu, không chạy khi lọc | `motion:stagger` |
| Chữ chạy hiệu ứng từng ký tự | Chữ thật còn nguyên cho trình đọc màn hình | Hiệu ứng nằm ở lớp `aria-hidden` | `fx:chu-giai-ma` |
| Bất kỳ chuyển động nào | Có bản giảm chuyển động, vẫn đủ thông tin | `prefers-reduced-motion` cho cả CSS và JS | `motion:*` |

## Nguồn

- Hộp thoại lồng nhau: https://smart-interface-design-patterns.com/articles/the-case-against-nested-modals/
- Khung chờ: https://www.nngroup.com/articles/skeleton-screens/
- Nhảy bố cục: https://web.dev/articles/optimize-cls
- Bấm cả thẻ, cả dòng: https://adrianroselli.com/2020/02/block-links-cards-clickable-regions-etc.html
- Nhãn trạng thái: https://carbondesignsystem.com/patterns/status-indicator-pattern
- Kéo thả phải có cách bấm thay (WCAG 2.5.7): https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements
- Tam giác an toàn: https://www.smashingmagazine.com/2023/08/better-context-menus-safe-triangles/
