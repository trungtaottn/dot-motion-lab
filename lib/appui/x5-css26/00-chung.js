/* Application UI · CSS 2026: tính năng mới nhất. Tự viết, không thư viện ngoài.
   Mỗi mục một file trong thư mục này: js tự đủ (nút Copy dán nguyên hàm ra trang trống), tiền tố CSS nw5-.
   Nguyên tắc: CSS làm chính, JS chỉ là đường dự phòng; kiểm bằng CSS.supports hoặc kiểm thuộc tính, không đoán theo tên trình duyệt; luôn ghi ra đang chạy đường nào. */
const X5NW=`.nw5-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.nw5-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.nw5-chip{border:1.5px solid #d9cfc8;background:#fff;border-radius:999px;min-height:34px;padding:0 12px;font:600 12.5px system-ui,sans-serif;color:#1a1210;cursor:pointer}
.nw5-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}.nw5-chip:focus-visible{outline:3px solid #2f6fe0;outline-offset:2px}
.nw5-mode{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:3px 10px;font:600 12px system-ui,sans-serif;background:#eee4dc;color:#3a322e}.nw5-mode::before{content:'';width:8px;height:8px;border-radius:50%;background:currentColor}
.nw5-mode[data-m=native]{background:#e3f5ea;color:#1f6b40}.nw5-mode[data-m=fallback]{background:#fff1d6;color:#8a5300}.nw5-code{font:12px/1.5 ui-monospace,monospace;background:#17120f;color:#ede6df;border-radius:10px;padding:8px 10px;white-space:pre-wrap;margin:0}
[data-js^=x5_] [hidden]{display:none!important}`;
