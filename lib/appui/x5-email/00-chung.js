/* Application UI · Email & thông báo đẩy. Tự viết, không thư viện ngoài.
   Mỗi mục một file trong thư mục này: js tự đủ (nút Copy dán nguyên hàm ra trang trống), tiền tố CSS em5-, hẹn giờ chỉ chạy khi khung hiện ra.
   Nguyên tắc chung: không làm phiền. Gom thông báo giống nhau, tôn trọng giờ yên lặng, chỉ hỏi quyền đẩy sau một hành động có lý do, huỷ đăng ký một chạm và có hoàn tác. */
const X5EM=`.em5-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.em5-n{font-variant-numeric:tabular-nums}.em5-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.em5-chip{border:1.5px solid #d9cfc8;background:#fff;border-radius:999px;min-height:34px;padding:0 12px;font:600 12.5px system-ui,sans-serif;color:#1a1210;cursor:pointer}
.em5-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}
.em5-chip:focus-visible,.em5-x:focus-visible,.em5-sw input:focus-visible+i{outline:3px solid #1a1210;outline-offset:2px}
.em5-x{border:0;background:none;color:#5c524a;font:600 12.5px system-ui,sans-serif;min-height:32px;padding:0 8px;border-radius:8px;cursor:pointer}.em5-x:hover{background:#f1ece6;color:#1a1210}
.em5-badge{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#c62828;color:#fff;font:700 11.5px system-ui,sans-serif}
.em5-sw{position:relative;display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:13px}.em5-sw input{position:absolute;opacity:0;width:1px;height:1px}
.em5-sw i{width:36px;height:22px;border-radius:999px;background:#cfc6bc;position:relative;flex:none;transition:background .2s}.em5-sw i::after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s}
.em5-sw input:checked+i{background:#1f8a4c}.em5-sw input:checked+i::after{transform:translateX(14px)}.em5-sw input:disabled+i{opacity:.5}
.em5-toast{position:absolute;left:50%;bottom:12px;transform:translate(-50%,8px);opacity:0;background:#1a1210;color:#fff;border-radius:10px;padding:8px 10px 8px 14px;display:flex;gap:10px;align-items:center;font-size:13px;pointer-events:none;transition:opacity .2s,transform .2s;max-width:calc(100% - 24px)}
.em5-toast.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}.em5-toast button{border:0;background:#fff;color:#1a1210;border-radius:8px;min-height:30px;padding:0 10px;font:700 12.5px system-ui,sans-serif;cursor:pointer}
@media (prefers-reduced-motion:reduce){.em5-toast,.em5-sw i,.em5-sw i::after{transition:none}}
[data-js^=x5_] [hidden]{display:none!important}`;
