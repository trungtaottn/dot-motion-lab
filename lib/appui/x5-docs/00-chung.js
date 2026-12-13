/* Application UI · Trang tài liệu & trợ giúp. Tự viết, không thư viện ngoài.
   Mỗi mục một file trong thư mục này: js tự đủ (nút Copy dán nguyên hàm ra trang trống), tiền tố CSS dc5-.
   Nguyên tắc: người đọc tài liệu đang dở việc, nên tìm nhanh, đọc lướt được, chép code một chạm; gõ không dấu vẫn ra; vị trí đang đọc luôn rõ. */
const X5DC=`.dc5-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.dc5-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.dc5-chip{border:1.5px solid #d9cfc8;background:#fff;border-radius:999px;min-height:34px;padding:0 12px;font:600 12.5px system-ui,sans-serif;color:#1a1210;cursor:pointer}
.dc5-chip[aria-pressed=true],.dc5-chip[aria-selected=true]{background:#1a1210;color:#fff;border-color:#1a1210}.dc5-chip:focus-visible,.dc5-f:focus-visible{outline:3px solid #2f6fe0;outline-offset:2px}
.dc5-card{background:#fff;border:1px solid #e8dfd8;border-radius:14px;padding:14px;container-type:inline-size}.dc5-card :is(h4,h5){margin:0}
.dc5-muted{color:#6d625b;font-size:12.5px}.dc5-k{font:600 11px ui-monospace,monospace;border:1px solid #cfc5be;border-bottom-width:2px;border-radius:4px;padding:0 4px;background:#faf7f4}
.dc5 mark,.dc5-card mark,.dc5-hs mark{background:#ffe38a;color:inherit;border-radius:2px}
[data-js^=x5_] [hidden]{display:none!important}`;
