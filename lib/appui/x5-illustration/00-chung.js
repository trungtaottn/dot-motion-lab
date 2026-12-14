/* Application UI · Minh hoạ & icon động. Tự viết, không thư viện ngoài, không file Lottie.
   Mỗi mục một file trong thư mục này: js tự đủ (nút Copy dán nguyên hàm ra trang trống), tiền tố CSS il5-, hẹn giờ chỉ chạy khi khung hiện ra.
   Hình vẽ bằng SVG nét, màu lấy từ biến --il-ink, --il-acc, --il-soft để đổi theo thương hiệu; mọi chuyển động tắt khi người dùng chọn giảm chuyển động. */
const X5IL=`.il5-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.il5{--il-ink:#1a1210;--il-acc:#e0662f;--il-soft:#f3e7dc;--il-ok:#1f8a4c;--il-bad:#c62828;--il-warn:#b7791f}
.il5 svg .ln{fill:none;stroke:var(--il-ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.il5 svg .ac{fill:var(--il-acc)}.il5 svg .so{fill:var(--il-soft)}
.il5-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.il5-chip{border:1.5px solid #d9cfc8;background:#fff;border-radius:999px;min-height:34px;padding:0 12px;font:600 12.5px system-ui,sans-serif;color:#1a1210;cursor:pointer}
.il5-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}.il5-chip:focus-visible{outline:3px solid #1a1210;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.il5 *,.il5 *::before,.il5 *::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
[data-js^=x5_] [hidden]{display:none!important}`;
