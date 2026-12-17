# Mở rộng tham chiếu chuyển động web

24 mẫu tự viết bằng HTML/CSS/JS thuần, không tải ảnh, thư viện hay mã từ các nguồn tham chiếu. Mở từng trang dưới đây trong Chrome, xem trạng thái nghỉ và lúc chuyển động, thử điều khiển có thể thao tác và đọc timing của animation khi trình duyệt thấy được. Các giá trị bên dưới phân biệt timing đo được với timing chọn cho bản Dot Motion Lab. Tên rút gọn trong cột cuối là hậu tố của ID `fx:reference-…`.

## Aceternity UI (4)

| Trang | Hành vi trong preview | Bản trong kho |
| --- | --- | --- |
| [Chromatic Image](https://ui.aceternity.com/components/chromatic-image) | Ảnh phong cảnh vẫn có một lớp chính; màu tách và lệch khi con trỏ dịch chuyển. Phần ghi nhận timing của vùng hiển thị có một chuyển động 600 ms linear, không xác nhận đó là thời gian đáp ứng của bộ đổ màu. | `chromatic-landscape`: hai lớp SVG màu lệch ngược nhau, thu về khi rời ảnh; bỏ WebGL và hiệu ứng bề mặt. |
| [Direction Aware Hover](https://ui.aceternity.com/components/direction-aware-hover) | Lớp phủ tối và chú thích xuất hiện theo cạnh đi vào ảnh, thay vì luôn mở từ dưới. | `entry-direction`: cạnh dựa vào tọa độ đã chuẩn hóa; rút về cạnh rời. Bàn phím mở chú thích, màn không có hover hiện sẵn. |
| [Tracing Beam](https://ui.aceternity.com/components/tracing-beam) | Vạch sáng di chuyển theo bài đọc, qua từng góc gấp của đường dọc. | `tracing-notes`: bài đọc cuộn riêng, chuẩn hóa quãng cuộn vào chiều dài đường SVG để kiểm tra ngay trong thẻ. |
| [Canvas Text](https://ui.aceternity.com/components/canvas-text) | Dải màu cong chạy bên trong nét cụm chữ nhấn, không che phần còn lại của dòng. | `curved-text-sweep`: dùng dải gradient chéo qua nét chữ, có nút dừng; không tái tạo đường cong canvas. |

## Magic UI (4)

| Trang | Hành vi trong preview | Bản trong kho |
| --- | --- | --- |
| [Progressive Blur](https://magicui.design/docs/components/progressive-blur) | Danh sách cuộn phía sau, các hàng về mép dưới càng mờ. | `progressive-scroll-fade`: ba lớp blur, bỏ che khi tới cuối hoặc khi điều hướng bằng bàn phím; còn gradient nếu không hỗ trợ blur. |
| [Animated Beam](https://magicui.design/docs/components/animated-beam) | Xem mẫu nhiều nguồn: tuyến cong hội tụ, các đốm sáng đi theo tuyến chứ không di chuyển nút. | `routing-beams`: hai nguồn, một trạm, một đầu ra; xung sau chạy lệch nhịp với xung đến. |
| [Line Shadow Text](https://magicui.design/docs/components/line-shadow-text) | Chữ nhấn đứng yên, bóng là các đường chéo xê dịch thay vì bóng mờ. | `striped-type-shadow`: cắt vân sọc theo hình chữ của bóng, giữ nét chính đặc và có thể dừng vân. |
| [Animated List](https://magicui.design/docs/components/animated-list) | Ban đầu vùng preview trống; từng thẻ thông báo đi vào bằng nhịp giảm tốc kiểu spring khoảng 600 ms trên phần tử mới. | `notification-queue`: thêm tay bằng nút, tối đa ba thẻ, nhịp vào 560 ms; không phát thông báo tự động. |

## React Bits (4)

| Trang | Hành vi trong preview | Bản trong kho |
| --- | --- | --- |
| [Option Wheel](https://reactbits.dev/components/option-wheel) | Mục đang chọn rõ ở chính giữa; khi cuộn, các mục gần mép nghiêng và chìm tối theo hình trống. Preview hiện sau khi tắt hộp giới thiệu. | `option-drum`: nút lên/xuống và select bản địa điều khiển cùng một mặt trống ba dòng. |
| [Curved Input](https://reactbits.dev/components/curved-input) | Một ô và nút hành động nằm trên một cung thấp; chữ và nút nghiêng theo tiếp tuyến. | `curved-field`: cung tạo bởi hai nửa nghiêng, tự thẳng khi nhận focus; thử hợp lệ email tại chỗ, không gửi. |
| [Elastic Slider](https://reactbits.dev/components/elastic-slider) | Thanh mức nằm trong mẫu trình phát; mô tả và preview đặt phản lực ở hai đầu, không nảy mỗi lần đổi giá trị. | `elastic-level`: range bản địa; nền phình khi giữ ở 0% hoặc 100%, nhả thì hồi; không phát âm thanh. |
| [Pixel Swap](https://reactbits.dev/animations/pixel-swap) | Preset Pixels / Pattern Pointer / Trigger Hover: một làn ô vuông phủ rồi để lộ ảnh còn lại, ảnh đứng yên. | `pixel-scene-swap`: mỗi ô để lộ đúng mảnh ảnh của nó, đi chéo, đổi bằng bấm/chạm/phím thay vì phụ thuộc hover. |

## Motion.dev (4)

| Trang | Hành vi trong preview | Bản trong kho |
| --- | --- | --- |
| [Stagger from edges](https://motion.dev/examples/js-stagger-from-edges) | Hai thẻ ngoài cùng là hai điểm khởi đầu; các cặp tiếp theo tiến dần về giữa. | `stagger-inward`: bảy thẻ, lệch 68 ms mỗi lớp, có nút phát lại. |
| [FX: Rack focus](https://motion.dev/examples/js-fx-rack-focus) | Preview ba lớp vật thể: mức nét chuyển từ một lớp sang lớp khác. Ví dụ đầy đủ thuộc Motion+. | `rack-focus-gallery`: ba mảng đồ họa nguyên bản với select để đổi mặt nét; chỉ diễn giải preview công khai, không dùng preset trả phí. |
| [Infinitely looping path](https://motion.dev/examples/js-svg-path-offset-loop) | Đoạn sáng chạy qua điểm giao của đường số tám; preview có thông số đảo pha và độ dài vệt. | `svg-loop-segment`: đường khép kín chuẩn hóa 100, vệt dài 24, một vòng 2,6 s, có nút dừng. |
| [Press and hold to repeat](https://motion.dev/examples/js-press-repeat) | Bấm tăng/giảm một bước, giữ lâu thì mới bắt đầu lặp. Demo là bộ đếm khách, có cặp nút trừ/cộng. | `hold-to-step`: chờ 380 ms, lặp mỗi 110 ms, dừng khi thả/hủy, mất focus hoặc tới biên; hỗ trợ phím. |

## Hover.dev (2)

| Trang | Hành vi trong preview | Bản trong kho |
| --- | --- | --- |
| [Tabs](https://www.hover.dev/components/tabs) | So Slide Tabs, Shift Highlight và Chip Tabs: khác nhau ở miếng nền dùng chung so với đường gạch hoặc chip được gắn riêng từng tab. | `sliding-tab-indicator`: một miếng nền trượt theo radio, nhãn đứng yên; không thêm hai biến thể gần nhau. |
| [Progress](https://www.hover.dev/components/progress) | Morph Stepped Progress có bốn mốc, nối bằng đường mảnh; Prev/Next đổi mốc và nội dung. | `morph-step-indicator`: mốc phóng nhẹ, đường nối có phần hoàn thành và nội dung chữ theo bước. |

[Inputs](https://www.hover.dev/components/inputs) đã được xem nhưng không thêm Beam Input: viền phát sáng quanh ô tương tự `fx:libraries-border-beam`.

## CSS Loaders (4)

| Trang | Hành vi trong preview | Bản trong kho |
| --- | --- | --- |
| [Factory](https://css-loaders.com/factory/) | So các ô đầu: vạch hoạt động dịch theo hàng; các ô khác cho thấy một chi tiết nâng/hạ hoặc đổi màu khi qua trạm. Nhóm đo được nhịp loop linear 1–1,5 s. | `conveyor-packaging` tạo băng tải và đánh dấu điểm quét; `packing-press` tách động tác ép thành đầu ép và kiện đi qua. |
| [Maze](https://css-loaders.com/maze/) | Các ô luân phiên giữa góc vuông và đường ngoặt, giữ vận tốc tuyến tính (khoảng 1–2 s ở ô hiện). | `maze-corner-pacer`: đường mê cung cố định, đầu dò đi qua từng góc rồi quay lại. |
| [Time](https://css-loaders.com/time/) | So mặt đồng hồ, con lắc, bộ số và đồng hồ cát; ô đồng hồ cát đổi bên sau khi đổ. | `hourglass-pour`: cát tách thành dòng, ngăn trên và dưới với cùng một chu kỳ; không thêm mặt đồng hồ xoay giống spinner. |

## CSSFX (1)

[CSSFX](https://cssfx.netlify.app/) — mở bộ sưu tập và so các nút Slide với Bubble, Jelly, Pulse và Shine. Ở nhóm Slide, lớp tô di chuyển trong nút trong khi nhãn giữ nguyên vị trí. `inset-sheet-button` chọn một lớp mực inset, có trạng thái focus và ghim bằng chạm/phím. Không làm lại các nhóm glow/pulse đã có nhiều mẫu trong kho.

## Animista (1)

[Animista](https://animista.net/play/basic/scale-up) — so các biến thể Basic và bảng Duration/Easing; nhánh Swing đổi trục quanh mép của khối mẫu thay vì tịnh tiến nguyên khối. `hinged-note` dùng bản lề ở giữa mép trên với hai nhịp trả giảm dần và nút phát lại. Không sao chép keyframe của Animista hay thêm các mẫu scale/fade phổ thông.
