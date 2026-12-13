/* Application UI · Chủ đề theo mùa & dịp lễ: Tết, Trung thu, Noel, Black Friday. Tự viết.
   Ngày âm tính bằng thuật toán thiên văn (trăng mới, trung khí) theo múi giờ +7, viết lại trong từng mẫu cần nó
   để mỗi mẫu chép ra vẫn chạy riêng. Hiệu ứng trang trí luôn aria-hidden, có nút tạm dừng, tắt hẳn khi giảm chuyển động.
   Đồng hồ chỉ chạy khi khung đang hiện trên màn hình. */
const X4S=`.s4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.s4-n{font-variant-numeric:tabular-nums}.s4-chips{display:flex;gap:6px;flex-wrap:wrap}.s4-chip{border:1.5px solid #e2d8d2;background:#fff;color:#1a1210;border-radius:999px;padding:6px 12px;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer}
.s4-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}.s4-chip:focus-visible{outline:2px solid #1a1210;outline-offset:2px}`;
