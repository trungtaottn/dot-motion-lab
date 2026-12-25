# Motion (50)

> Chuyển màn, micro-interaction, cuộn, spring.

Mỗi dòng: id | tên | nhãn | dùng khi. Chi tiết: `data/items/motion/<phần sau dấu :>.json`. Code chạy độc lập: `data/code/motion/<phần sau dấu :>.html` (trường `code` trong file chi tiết, null nếu chưa có).

- motion:container | Container transform | Chuyển màn hình | Thẻ/dòng mở thành trang chi tiết; nút nổi mở thành form.
- motion:axisx | Shared axis X | Chuyển màn hình | Các bước cùng cấp: wizard, onboarding, phân trang.
- motion:axisy | Shared axis Y | Chuyển màn hình | Cuộn qua nội dung theo chiều dọc: stepper dọc, câu chuyện.
- motion:axisz | Shared axis Z | Chuyển màn hình | Cha → con theo chiều sâu: mở tìm kiếm, mở cài đặt.
- motion:fadethrough | Fade through | Chuyển màn hình | Chuyển giữa các mục điều hướng chính không liên quan (bottom nav, tab…
- motion:push | Push (iOS) | Chuyển màn hình | Đi sâu vào danh sách trên mobile; vuốt từ mép để quay lại.
- motion:sheet | Bottom sheet | Chuyển màn hình | Bộ lọc, hành động phụ, chi tiết trên bản đồ (mobile).
- motion:drawer | Drawer bên | Chuyển màn hình | Điều hướng phụ, giỏ hàng, chi tiết bản ghi trên desktop.
- motion:morph | Shared element morph | Chuyển màn hình | Ảnh nhỏ → ảnh lớn ở trang chi tiết (gallery, sản phẩm).
- motion:modal | Modal zoom + fade | Chuyển màn hình | Xác nhận, form ngắn.
- motion:stagger | Stagger danh sách | Micro-interaction | Danh sách/thẻ xuất hiện lần đầu.
- motion:skeleton | Skeleton → nội dung | Micro-interaction | Tải nội dung 300ms–3s.
- motion:accordion | Accordion | Micro-interaction | FAQ, nhóm cài đặt.
- motion:tabind | Tab indicator trượt | Micro-interaction | Segmented control, tab.
- motion:toast | Toast vào/ra | Micro-interaction | Xác nhận hành động nhẹ, có Hoàn tác.
- motion:press | Nhấn nút + ripple | Micro-interaction | Phản hồi chạm trên mọi nút.
- motion:like | Like burst | Micro-interaction | Thả tim, lưu, hoàn thành mục tiêu. Đổi hình ngay khi bấm rồi mới gửi…
- motion:switch | Switch lò xo | Micro-interaction | Bật/tắt có hiệu lực ngay.
- motion:count | Đếm số | Micro-interaction | KPI xuất hiện, kết quả tính toán.
- motion:shake | Rung khi lỗi | Micro-interaction | Sai mật khẩu, mã OTP sai.
- motion:hover | Hover nổi thẻ | Micro-interaction | Thẻ bấm được trên desktop.
- motion:reveal | Reveal khi cuộn | Cuộn trang | Section xuất hiện lần đầu trên landing page.
- motion:sticky | Header thu gọn khi cuộn | Cuộn trang | Header marketing cao, cần giữ CTA.
- motion:parallax | Parallax nhiều lớp | Cuộn trang | Hero kể chuyện, trang thương hiệu.
- motion:progress | Thanh tiến độ đọc | Cuộn trang | Bài viết dài, tài liệu.
- motion:copybtn | Copy button có cảm xúc | Spring system | Nút copy, lưu, xác nhận nhanh — feedback vui nhưng không phá bố cục.
- motion:tabrubber | Tab indicator giãn rubber | Spring system | Segmented control, tab bar — indicator giãn như cao su khi di chuyển…
- motion:swspring | Switch squash thật | Spring system | Bật/tắt — thumb giãn theo vận tốc, bật nảy khi tới nơi.
- motion:odometer | Odometer số cuộn | Spring system | KPI, giá tiền, sản lượng thay đổi — nhìn chiều cuộn là biết số vừa tă…
- motion:weightwave | Sóng weight variable font | Spring system | Headline hero, chữ kỹ thuật — con trỏ "vuốt" độ đậm chạy qua chữ.
- motion:wordroll | Word roll tiêu đề | Spring system | Headline "We build ___" xoay vòng từ khoá.
- motion:streamreply | AI streaming reply | Spring system | Chat AI, trợ lý — câu trả lời "mọc" ra từng từ sống.
- motion:springyinput | Input ký tự nảy | Spring system | Form đăng ký, ô tìm kiếm — cảm giác gõ "sống".
- motion:rolllinks | Link chữ cuộn khi hover | Spring system | Nav, footer link, danh sách bài viết — hover có "nhịp".
- motion:readalong | Read-along pill đọc từ | Spring system | Karaoke, đọc theo, hướng dẫn từng bước — mắt người đọc được dẫn.
- motion:jellyslider | Slider thạch | Spring system | Chọn giá trị vui: volume, giá, công suất — kéo có cảm giác vật liệu.
- motion:loadingarc | Loading arc sống | Spring system | Chờ tải ngắn, trong nút, trong card.
- motion:ghostaccept | Ghost text accept | Spring system | Autocomplete AI trong editor, soạn email — chấp nhận gợi ý thấy "chữ…
- motion:thinkpulse | Thinking pulse | Spring system | AI đang xử lý, đang tải cá nhân hoá — nhịp "thở" thay vì spinner quay.
- motion:shreddelete | Xoá xé dải | Spring system | Xoá thẻ, email, ảnh trong UI vui — xoá được hoàn tác.
- motion:orbitring | Vòng orbit ảnh đứng thẳng | Image showcase | Gallery logo, ảnh team, bộ sưu tập — vòng xoay vô hạn quanh chủ đề.
- motion:coverflow | Cover flow | Image showcase | Album, sản phẩm nổi bật, lookbook — một ảnh trung tâm lớn.
- motion:tickerrows | Ticker 2 hàng ngược chiều | Image showcase | Logo đối tác, ảnh hoạt động, sản phẩm — dải chạy vô hạn không cần tươ…
- motion:deckpeel | Deck peel xoay vòng | Image showcase | Chồng ảnh/tin — xem tuần tự, tự xoay hoặc bấm.
- motion:spotlight | Spotlight zoom tuần tự | Image showcase | Grid ảnh/đội ngũ/sản phẩm — dẫn mắt tuần tự không cần người dùng làm…
- motion:bentoshuffle | Bento shuffle | Image showcase | Bento grid sống: sản phẩm, tính năng, số liệu — layout tự xáo nhẹ giữ…
- motion:isocascade | Isometric cascade | Image showcase | Hero sản phẩm, gallery kiến trúc — khối lưới 3D nhẹ không cần WebGL.
- motion:depthscroll | Depth layers tự trôi | Image showcase | Hero kể chuyện có chiều sâu — nền, trung cảnh, tiền cảnh trôi khác tố…
- motion:decor | Hạt trang trí tránh vùng chữ | Trang trí | Không khí dịp lễ, hero, màn chúc mừng.
- motion:once | Hiệu ứng chữ ký chạy một lần | Trang trí | Hero, khoảnh khắc thành công, mở thiệp.
