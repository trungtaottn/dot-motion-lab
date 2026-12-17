# Từ chất liệu đến thao tác · 17/12/2026

Ý tưởng: thử một thay đổi bằng tay, so hai trạng thái, rồi chép riêng đúng hiệu ứng.
Ba từ khoá: rõ, hữu hình, chủ động.
Hình tượng: vé giấy, lớp kính và sợi dệt. Nền, mực và điểm nhấn theo bảng màu; chữ trên giấy hoặc nền đặc. Dùng system-ui cho tiếng Việt, monospace cho mã vé.

## Kho đã có gì, còn thiếu gì?

Đếm theo `style` trong [chỉ mục hiệu ứng](../../data/index/fx.md) trên dev trước đợt này. Dot đã có nhiều loader nhưng chỉ một mẫu thẻ/nút và một mẫu mobile. Glass mới có một ví dụ mỗi nhóm. Liquid thiên về nền; Flow có nhiều luồng hạt tự chạy. Vì vậy không thêm biến thể đổi màu hay thêm vòng lặp khi mở trang. Hãy thử cùng thao tác ở hai chất liệu: kéo cửa kính để **che** nét vẽ, kéo mực nước để **bẻ** nét vẽ.

| Phong cách | Trước → sau | Mẫu độc lập và điều cần quan sát |
|---|---:|---|
| Dot | 126 → 130 | [Tram in](../../data/code/fx/dot-rosette.html): hai lưới cùng bước, lệch góc tạo giao thoa. [Cuống vé](../../data/code/fx/dot-tear.html): đường chấm là chỗ tách. [Bảng lật](../../data/code/fx/dot-favorite.html): lật chéo theo tổng chỉ số hàng/cột. [Tuần](../../data/code/fx/dot-week.html): số và chấm cùng lấy từ một giá trị. |
| Glass | 12 → 16 | [Cửa trượt](../../data/code/fx/glass-shutter.html), [ba mặt phẳng](../../data/code/fx/glass-planes.html) và [bao vé](../../data/code/fx/glass-pass.html) làm mờ phía sau, không làm mờ chữ trên giấy. [Lăng kính](../../data/code/fx/glass-prism.html) cắt cùng tranh, phóng theo một tâm; không phải mô phỏng quang học vật lý. |
| Liquid | 45 → 49 | [Vệt nước](../../data/code/fx/liquid-tide.html): nhiễu theo hai trục. [Hai bình](../../data/code/fx/liquid-decant.html): tổng luôn là 100 ml. [Sáp](../../data/code/fx/liquid-seal.html): biến đổi tỉ lệ trước khi lộ nét khắc. [Cầu giọt](../../data/code/fx/liquid-bridge.html): cổ Bézier thu về 0 ở 72%, không chạy mô phỏng chất lỏng. |
| Flow | 37 → 41 | [Khung cửi](../../data/code/fx/flow-loom.html): nội suy đầu mút 29 đường cong. [Micrô](../../data/code/fx/flow-echo.html): sóng co về tâm. [Quạt](../../data/code/fx/flow-fan.html): cùng chốt, khác góc và trễ. [Vân tay](../../data/code/fx/flow-fingerprint.html): chuẩn hoá độ dài đường vẽ, không đọc cảm biến. |

## Bảy nhóm từng để sau

[Đợt 4](2026-12-dot-4.md) ghi bảy nhóm chờ. Đến đợt 5, mỗi nhóm đã có **5 mẫu Application UI**; `PLANNED` rỗng. Cột trái liên kết đủ 35 mẫu hiện có. Cột giữa là **7 hiệu ứng mới** trong bộ lọc phong cách, không tính trùng vào Application UI. [5 mẫu CSS 2026](../../data/index/appui/css26.md) cũng thuộc đợt 5 nhưng không nằm trong danh sách chờ.

| Nhóm đã có | Phản hồi mới | Khi áp dụng |
|---|---|---|
| [Bản đồ](../../data/index/appui/map.md) | [Neon · chuyển tuyến](../../data/code/fx/neon-detour.html) | Đổi nhãn và nét tuyến, không chỉ đổi màu. Cung cấp [mô tả thay thế](https://www.w3.org/WAI/WCAG22/Techniques/html/H24) cho điểm đến. |
| [Email, thông báo](../../data/index/appui/email.md) | [Graphic · mở thư](../../data/code/fx/graphic-envelope.html) | Xem thư không đồng nghĩa với [cho phép thông báo](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API). Mẫu không xin quyền. |
| [Minh hoạ](../../data/index/appui/illustration.md) | [Clay · nảy mầm](../../data/code/fx/clay-sprout.html) | Kết quả vẫn rõ sau khi [bỏ chuyển động](https://www.w3.org/WAI/WCAG22/Techniques/css/C39). Không dùng minh hoạ thay thông báo lỗi. |
| [Âm thanh](../../data/index/appui/audio.md) | [Metal · núm chỉnh âm](../../data/code/fx/metal-mix.html) | Có vạch 0, số và đơn vị. Đây là điều khiển mô phỏng, không [tự phát âm thanh](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay). |
| [Widget](../../data/index/appui/widget.md) | [Holo · vé hội viên](../../data/code/fx/holo-widget.html) | Theo [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/widgets), ưu tiên thông tin đọc lướt. Chỉ tem đổi ánh, mã nằm trên giấy. |
| [Tài liệu](../../data/index/appui/docs.md) | [Grain · lật chương](../../data/code/fx/grain-index.html) | Chỉ dùng xem trước; tài liệu dài cần [mục lục có liên kết](https://www.w3.org/WAI/WCAG22/Techniques/general/G64). |
| [Quản trị](../../data/index/appui/admin.md) | [Soft · quai khoá](../../data/code/fx/soft-access.html) | Trạng thái minh hoạ không phải quyết định cấp quyền. Luôn [kiểm tra quyền trên máy chủ](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). |

## Quyết định triển khai

- **Hình tĩnh trước, thao tác sau.** Không có bộ đếm giờ hay vòng vẽ liên tục. Nút dùng [aria-pressed và nhãn cố định](https://www.w3.org/WAI/ARIA/apg/patterns/button/); thanh kéo dùng [input range gốc](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/slider_role) kèm đơn vị, dùng được bằng phím mũi tên. Vùng bấm cao ít nhất 44 px.
- **Nhịp theo chất liệu.** Lấy 13 mẫu cách đều trên một chu kỳ cảm nhận của [spring drop](2026-12-spring-tham-so.md), chốt điểm cuối ở 1. Dùng [linear()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/linear) cho biến hình, không nảy độ mờ hay dữ liệu; dự phòng bằng cubic-bezier. Bản chép không cần tải kernel. Khi giảm chuyển động, đổi thẳng trạng thái.
- **Kính không phải nước.** [Apple WWDC25](https://developer.apple.com/videos/play/wwdc2025/219/) nêu vấn đề độ rõ trên nền biến đổi. [backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter) cần lớp bán trong; quay về giấy đặc khi thiếu hỗ trợ, khi yêu cầu giảm trong suốt hoặc tăng tương phản. Không dùng kính làm rào riêng tư.
- **Giới hạn bộ lọc.** [feDisplacementMap](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap) lấy R/G làm độ lệch ngang/dọc, chỉ áp vào bản sao tranh SVG nhỏ. Dùng [stroke-dashoffset](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-dashoffset) cho vân tay và tuyến thay vì vẽ lại toàn bộ khung. Không suy ra tốc độ trên máy yếu từ mức chi phí ước tính trong danh mục.
