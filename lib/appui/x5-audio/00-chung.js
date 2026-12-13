/* Application UI · Âm thanh & nhạc. Tự viết, không thư viện, không tải file âm thanh: mọi âm thanh tạo bằng Web Audio API.
   Mỗi mục một file trong thư mục này: js tự đủ (nút Copy dán nguyên hàm ra trang trống), tiền tố CSS au5-, hẹn giờ chỉ chạy khi khung hiện ra.
   Nguyên tắc: không phát khi người dùng chưa bấm, luôn có nút tắt tiếng, âm báo nào cũng có tín hiệu nhìn thấy đi kèm, trình duyệt không có Web Audio thì báo rõ và vẫn dùng được phần nhìn. */
const X5AU=`.au5-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.au5-n{font-variant-numeric:tabular-nums}.au5-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.au5-ib{width:44px;height:44px;border-radius:50%;border:0;background:#1a1210;color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}
.au5-ib:focus-visible,.au5-chip:focus-visible,.au5-rng:focus-visible{outline:3px solid #1a1210;outline-offset:2px}
.au5-chip{border:1.5px solid #d9cfc8;background:#fff;border-radius:999px;min-height:34px;padding:0 12px;font:600 12.5px system-ui,sans-serif;color:#1a1210;cursor:pointer}
.au5-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}
.au5-rng{accent-color:#e0662f;width:100%}.au5-note{font-size:12px;color:#7a6a64;margin:0}
[data-js^=x5_] [hidden]{display:none!important}`;
