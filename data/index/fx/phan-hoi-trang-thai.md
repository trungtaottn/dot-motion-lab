# Hiệu ứng & component · Phản hồi & trạng thái (35)

Mỗi dòng: id | tên | nhãn | dùng khi. Chi tiết: `data/items/fx/<phần sau dấu :>.json`. Code chạy độc lập: `data/code/fx/<phần sau dấu :>.html` (trường `code` trong file chi tiết, null nếu chưa có).

- fx:success-check | Success check | dot · feedback · cost thấp | Thanh toán xong, lưu xong, hoàn tất onboarding
- fx:error-shake | Error shake | dot · feedback · cost thấp | Sai mật khẩu, sai OTP
- fx:click-burst | Click burst | dot · feedback · cost thấp | Like, hoàn thành mục tiêu, gamification
- fx:dot-skeleton | Dot skeleton | dot · feedback,loading · cost thấp | Danh sách/thẻ đang tải 0.3–3s
- fx:toast-stack | Toast stack | soft · feedback · cost thấp | App web nhiều thông báo nhẹ
- fx:checkbox-ve-dau | Checkbox vẽ dấu | soft · feedback · cost thấp | To-do, checklist, đồng ý điều khoản
- fx:badge-pop | Badge pop | soft · feedback · cost thấp | Chuông thông báo, giỏ hàng, tin nhắn
- fx:kiem-tra-form-tai-cho | Kiểm tra form tại chỗ | soft · feedback · cost thấp | Đăng ký, thanh toán, mọi form
- fx:phao-giay-chuc-mung | Pháo giấy chúc mừng | soft · feedback · cost thấp | Hoàn tất onboarding, đơn đầu tiên, đạt mục tiêu
- fx:empty-state-co-hanh-dong | Empty state có hành động | soft · feedback · cost thấp | Danh sách trống, tìm không thấy, mới đăng ký
- fx:gon-nuoc-khi-cham | Gợn nước khi chạm | liquid · feedback · cost thấp | Phản hồi chạm trên màn chào, app thư giãn
- fx:giot-bien-thanh-dau-tich | Giọt biến thành dấu tích | liquid · feedback · cost thấp | Thanh toán xong, gửi thành công, hoàn tất onboarding
- fx:hat-hoi-tu-thanh-dau-tich | Hạt hội tụ thành dấu tích | flow · feedback · cost thấp | Hoàn tất thanh toán, gửi form, mở khoá
- fx:hat-vang-khi-loi | Hạt văng khi lỗi | flow · feedback · cost thấp | Sai mật khẩu, thẻ bị từ chối, thiếu trường
- fx:con-dau-da-xong | Con dấu ĐÃ XONG | graphic · feedback · cost thấp | Duyệt đơn, ký hợp đồng, hoàn thành nhiệm vụ
- fx:thong-bao-khoi-dam | Thông báo khối đậm | graphic · feedback · cost thấp | Thông báo thành công/lỗi trong app indie, game
- fx:libraries-distortion-waves | Sóng khúc xạ lúc xác nhận | liquid · feedback · cost thấp | Mốc hoàn tất đáng chú ý hoặc xác nhận mô phỏng
- fx:libraries-bot-avatars | Avatar bot có nét mặt | soft · feedback · cost thấp | Trợ lý nhiều vai, nhận diện bot trong hội thoại
- fx:libraries-voice-ring | Vòng sáng hội thoại | liquid · feedback · cost thấp | Chỉ báo trạng thái thoại, giao diện rảnh tay
- fx:libraries-mood-preview | Trợ giúp theo trạng thái mẫu | soft · feedback · cost thấp | Duyệt thiết kế trợ giúp theo ngữ cảnh
- fx:reference-notification-queue | Hàng thông báo thêm từng thẻ | soft · feedback · cost thấp | Mô phỏng luồng sự kiện với dữ liệu mẫu
- fx:reference-morph-step-indicator | Mốc tiến độ nở theo bước | liquid · feedback · cost thấp | Tiến trình hữu hạn như đặt lịch hoặc trả hàng
- fx:reference-hinged-note | Thẻ nhắc đung đưa trên bản lề | soft · feedback · cost thấp | Phản hồi sau hành động chủ động
- fx:toast-kinh-xep-chong | Toast kính xếp chồng | glass · feedback · cost vừa | Xác nhận lưu, sao chép, gửi thành công
- fx:huy-hieu-xong-viec-phong-len | Huy hiệu xong việc phồng lên | clay · feedback · cost thấp | Hoàn thành bài học, nhiệm vụ, thói quen hằng ngày
- fx:gat-de-xac-nhan | Gạt để xác nhận | metal · feedback · cost thấp | Mở khoá thiết bị, xác nhận lệnh chạy máy, thanh toán tại quầy
- fx:tem-muc-dong-dau | Tem mực đóng dấu | grain · feedback · cost thấp | Duyệt đơn, xác nhận phiếu, hoàn thành nhiệm vụ trong app có chất thủ…
- fx:den-trang-thai-neon | Đèn trạng thái neon | neon · feedback · cost thấp | Bảng điều khiển máy, trạng thái server, phòng họp trống/bận
- fx:tem-chong-gia-da-xac-thuc | Tem chống giả đã xác thực | holo · feedback · cost thấp | Xác thực sản phẩm, bảo hành điện tử, vé chính chủ
- fx:dot-favorite | Dấu yêu thích trên bảng lật | dot · feedback · cost thấp | Yêu thích trong bộ sưu tập
- fx:liquid-seal | Đóng dấu sáp mềm | liquid · feedback · cost thấp | Lưu thiệp, xác nhận thư mời
- fx:flow-echo | Sóng âm thu về tâm | flow · feedback · cost thấp | Phản hồi nút tắt micrô trong cuộc gọi
- fx:graphic-envelope | Thư mới bật khỏi phong bì | graphic · feedback · cost thấp | Hộp thư, xem trước lời mời
- fx:clay-sprout | Mầm đất sét nở lá | clay · feedback · cost thấp | Minh hoạ hoàn thành bài học đầu tiên
- fx:soft-access | Mở khoá quyền sửa | soft · feedback · cost thấp | Xem trước quyền thành viên trên trang quản trị
