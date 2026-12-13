/* Application UI · Quản trị & phân quyền. Tự viết, không thư viện ngoài.
   Mỗi mục một file trong thư mục này: js tự đủ (nút Copy dán nguyên hàm ra trang trống), tiền tố CSS ad5-.
   Nguyên tắc: thay đổi quyền luôn cho xem lại trước khi lưu; thao tác hàng loạt có hoàn tác; việc không lùi được thì bắt gõ xác nhận; trạng thái có chữ chứ không chỉ có màu. */
const X5AD=`.ad5-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ad5-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.ad5-chip{border:1.5px solid #d9cfc8;background:#fff;border-radius:999px;min-height:34px;padding:0 12px;font:600 12.5px system-ui,sans-serif;color:#1a1210;cursor:pointer}
.ad5-chip[aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}.ad5-chip:focus-visible,.ad5-f:focus-visible{outline:3px solid #2f6fe0;outline-offset:2px}.ad5-chip:disabled{opacity:.45;cursor:not-allowed}
.ad5-chip.solid{background:#1a1210;color:#fff;border-color:#1a1210}.ad5-danger{border-color:#c62828;color:#c62828}.ad5-danger.solid{background:#c62828;color:#fff}.ad5-card{background:#fff;border:1px solid #e8dfd8;border-radius:14px;padding:14px;container-type:inline-size}
.ad5-f{min-height:38px;border:1.5px solid #d9cfc8;border-radius:10px;padding:0 10px;font:14px system-ui,sans-serif;background:#fff;box-sizing:border-box}
.ad5-tag{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:1px 8px;font:600 11.5px system-ui,sans-serif;background:#eee4dc;color:#3a322e}.ad5-tag.ok{background:#e3f5ea;color:#1f6b40}.ad5-tag.warn{background:#fff1d6;color:#8a5300}.ad5-tag.off{background:#f3e3e3;color:#9b1c1c}
.ad5-toast{display:flex;gap:10px;align-items:center;background:#1a1210;color:#fff;border-radius:12px;padding:8px 8px 8px 14px;font:13.5px system-ui,sans-serif}.ad5-toast button{border:0;background:#fff;color:#1a1210;border-radius:8px;padding:6px 10px;font-weight:700;cursor:pointer}
[data-js^=x5_] [hidden]{display:none!important}`;
