/* Application UI · Game hoá & màn hình lớn. Tự viết, không thư viện.
   Game hoá: khen tiến bộ đã đạt, không doạ mất; chuỗi ngày có ngày nghỉ để giữ chuỗi; không dùng câu gây áy náy.
   Màn hình lớn: chữ đọc được từ xa (cỡ chữ theo bề rộng khung bằng cqi), trạng thái luôn có chữ và hình dấu, không chỉ màu;
   tự làm mới có nút dừng; rời màn hình hoặc tab ẩn thì ngừng hẹn giờ.
   Tối ưu: chỉ animate transform/opacity/scale/translate; sắp xếp lại danh sách bằng FLIP (đọc vị trí một lượt rồi mới ghi). */
const X3GM=`.g4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.g4-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.g4-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:10px}.g4-h b{font-size:17px}.g4-h small{color:#7a6a64;font-size:12.5px}`;
