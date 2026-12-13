/* Application UI · Bản đồ & vị trí. Tự viết, không thư viện bản đồ, không tải ô bản đồ từ mạng.
   Bản đồ vẽ bằng SVG theo dữ liệu của mẫu; vị trí người dùng chỉ lấy khi họ bấm nút, có đường thay thế khi bị từ chối.
   Mọi điểm trên bản đồ đều có danh sách đi kèm để dùng bằng bàn phím và trình đọc màn hình. Hẹn giờ chỉ chạy khi khung hiện ra. */
const X5MP=`.mp5-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mp5-n{font-variant-numeric:tabular-nums}.mp5-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:10px}
.mp5-chip{border:1.5px solid color-mix(in srgb,#1a1210 25%,transparent);background:#fff;border-radius:999px;padding:5px 11px;font:600 12.5px system-ui,sans-serif;cursor:pointer;color:#1a1210}
.mp5-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}.mp5-chip:focus-visible,.mp5-map:focus-visible{outline:3px solid #1a1210;outline-offset:2px}
.mp5-map{display:block;width:100%;height:auto;background:#f4f1ec;border-radius:14px;touch-action:none;user-select:none}
.mp5-dot{display:inline-block;width:10px;height:10px;border-radius:50%;vertical-align:-1px;margin-right:4px}
[data-js^=x5_] [hidden]{display:none!important}`;
