/* Application UI · Widget & đồng hồ thông minh. Tự viết, không thư viện ngoài.
   Mỗi mục một file trong thư mục này: js tự đủ (nút Copy dán nguyên hàm ra trang trống), tiền tố CSS wg5-, hẹn giờ chỉ chạy khi khung hiện ra.
   Nguyên tắc: widget nhỏ thì bớt chi tiết chứ không thu nhỏ chữ; số liệu nào vẽ thành hình cũng có chữ cho trình đọc màn hình; cập nhật theo phút khi không cần theo giây. */
const X5WG=`.wg5-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.wg5-n{font-variant-numeric:tabular-nums}.wg5-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.wg5-chip{border:1.5px solid #d9cfc8;background:#fff;border-radius:999px;min-height:34px;padding:0 12px;font:600 12.5px system-ui,sans-serif;color:#1a1210;cursor:pointer}
.wg5-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}.wg5-chip:focus-visible{outline:3px solid #1a1210;outline-offset:2px}
.wg5-card{background:#fff;border-radius:22px;padding:14px;box-shadow:0 1px 0 #0000000d,0 8px 20px #1a121014;container-type:inline-size;overflow:hidden}
[data-js^=x5_] [hidden]{display:none!important}`;
