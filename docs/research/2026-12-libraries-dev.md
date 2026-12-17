# Khảo sát Libraries.dev: hiệu ứng và tương tác

Khảo sát các trang Preview công khai bằng Chrome desktop, 1200 × 900. Xem ví dụ trong trang và đổi chế độ trong Playground khi có thể. Mẫu Dot Motion Lab được viết lại bằng HTML/CSS/JS, không chép mã, ảnh, âm thanh hay mô hình của trang tham khảo. Mỗi mục có thể lấy mã độc lập từ gallery hoặc `data/code/fx/`.

## Chín thư viện hiệu ứng

| Trang | Hành vi tham khảo | Bản trong kho và giới hạn |
| --- | --- | --- |
| [Border Beam](https://libraries.dev/beam.html) | Vệt sáng chạy quanh khung nhập; Rotate chạy liên tục, Pulse giữ vị trí và đổi cường độ, Dither làm vệt thành hạt. | `fx:libraries-border-beam` — quay, nhịp, mảnh, hạt và đơn sắc. Không tái tạo phối hợp tất cả tham số hoặc hiệu ứng thành công Pro. |
| [Thinking Orbs](https://libraries.dev/orbs.html) | Cụm chấm/đường đổi quỹ đạo theo Working, Searching, Solving, Listening, Connecting, Composing và Breathing. Có bản biểu tượng nhỏ cạnh nhãn. | `fx:libraries-thinking-orbs` — bảy trạng thái và nút dừng; dùng mặt cầu chấm canvas với quỹ đạo tự xây dựng, không chép hình dạng từng preset. Weaving/Shaping của Pro không có. |
| [Gooey](https://libraries.dev/gooey.html) | Menu dấu cộng, núm trượt và chip cho thấy biên giãn và dính khi các phần lại gần nhau; chữ/biểu tượng không biến dạng. Playground có Morph, Move, Bend, Melt. | `fx:libraries-gooey-controls` — bốn kiểu áp dụng lên menu, dùng blur/contrast trên lớp hình riêng. Không có bản slider/chip hay tinh chỉnh hệ số Goo. |
| [Voice](https://libraries.dev/voice.html) | Ánh phổ bám đáy ô chat/màn điện thoại, thay mức theo giọng, có Glow và Dither. | `fx:libraries-voice-glow` — ánh nhịp giả lập, glow/hạt/vạch, ba kiểu khung. Không xin quyền mic, không thu/phát âm thanh, không có shader WebGL, transcript hoặc cảm ứng từ tính. |
| [Voice Ring](https://libraries.dev/voice-ring.html) | Vòng nhiều màu hoặc đơn sắc, bề mặt rung khi nói và đổi nhịp trong Idle/Listening/Speaking/Processing. | `fx:libraries-voice-ring` — hai kiểu vòng, bốn trạng thái và mức tín hiệu mẫu qua slider. Không nhận dạng cảm xúc, không nhận tín hiệu mic. |
| [Distortion Waves](https://libraries.dev/waves.html) | Kích hoạt CTA kéo nội dung về điểm bấm trước khi dải nhiều màu quét qua; Vertical quét lên, Center lan từ nút. | `fx:libraries-distortion-waves` — khung co nhẹ và các lớp sóng canvas theo bốn hướng. Không khúc xạ từng điểm ảnh nền hay dùng hướng thiết bị; xác nhận chỉ cập nhật chữ mẫu. |
| [Bot Avatars](https://libraries.dev/bots.html) | Các nhân vật nhỏ đổi dáng, nhìn quanh và nhún; bản Fabric mờ hạt, Plastic phản sáng. | `fx:libraries-bot-avatars` — tám dáng, ba trạng thái, hai bề mặt và nút dừng. Hình CSS 2D, không có lưới WebGL 3D, nón/kính hoặc các bề mặt Pro. |
| [Metal](https://libraries.dev/metal.html) | Viền/sọc lấp lánh trên nút tròn và chữ; các tùy chọn đổi hào quang và phản chiếu con trỏ. | `fx:libraries-liquid-metal` — bốn hình bằng gradient CSS và điểm phản sáng theo con trỏ. Không dựng shader vật liệu hay phản cảnh trên thành phần bên cạnh. |
| [Image](https://libraries.dev/image.html) | Hạt khảm động che hình trong lúc chờ; Reveal dỡ hạt để thấy hình, Regenerate chạy lại. Có Organic, Mechanic, Gradient Sweep. | `fx:libraries-image-reveal` — ba trật tự hiện một tranh CSS minh họa; không tải ảnh, sinh ảnh hay dựng shader. |

## Ba trang mô hình (mẫu giao diện, không phải mô hình)

- [Magnetic UI](https://libraries.dev/magnetic.html): video cho thấy thiết bị đổi tọa độ theo nam châm; demo sống cần phần cứng. `fx:libraries-magnetic-preview` dùng thanh kéo vị trí và khoảng cách, không đọc cảm biến hay mô phỏng nhận dạng cú chạm trong không khí.
- [Voice Position](https://libraries.dev/voice-position.html): trang trình diễn vòng sáng dựa trên hướng giọng và mô tả việc ước tính từ mic stereo của điện thoại được hỗ trợ. `fx:libraries-voice-position-preview` cho chọn trái/giữa/phải và mức cường độ mẫu.
- [Mood Recognition](https://libraries.dev/mood-recognition.html): ví dụ ở bước thanh toán minh họa việc bổ sung trợ giúp khi người dùng do dự hoặc gặp vướng mắc. `fx:libraries-mood-preview` dùng trạng thái do người xem chọn, không theo dõi hoặc phán đoán người dùng.

[Studio](https://libraries.dev/studio.html) là công cụ chỉnh tham số và xuất hiệu ứng, không phải hiệu ứng thứ mười. Không truy cập các phần cần tài khoản/Pro.

## Tham khảo thêm

- [CSS Loaders](https://cssloaders.github.io/) — cách giữ vùng tải nhỏ ổn định khi chấm đổi pha: `fx:cssloaders-braided-dots`.
- [Hover.dev](https://www.hover.dev/components/buttons) — các mẫu nút chuyển nhãn khi tương tác, làm lại cho cả bàn phím: `fx:hoverdev-sliding-label`.
