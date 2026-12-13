/* Application UI · Lịch & đặt chỗ. Tự viết, không thư viện.
   Bổ sung cho nhóm "Đặt lịch" của bộ doanh nghiệp nhỏ: ở đây là lịch cho ứng dụng (tháng, tuần, tìm giờ họp, đặt phòng/máy, lặp lại, lịch trong ngày).
   Âm lịch tính bằng thuật toán thiên văn công khai (trăng mới, kinh độ mặt trời, múi giờ +7), viết lại từ công thức. */
const X4C=`.c4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.c4-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}.c4-hd h4{margin:0;font-size:17px}.c4-nav{display:flex;gap:4px}
.c4-ib{width:34px;height:34px;border-radius:10px;border:1.5px solid #e2d8d2;background:#fff;cursor:pointer;font-size:16px;color:#1a1210;display:grid;place-items:center}.c4-ib:hover{background:#faf6f3}
.c4-ev{--h:#3d6b8a;background:color-mix(in srgb,var(--h) 14%,#fff);border-left:3px solid var(--h);color:#1a1210;border-radius:6px;font-size:12px;line-height:1.3;padding:2px 6px;text-align:left}
.c4-ev[data-c=r]{--h:#C81E16}.c4-ev[data-c=g]{--h:#2e6b3f}.c4-ev[data-c=a]{--h:#b0700a}.c4-ev[data-c=p]{--h:#6b4aa0}
.c4-pill{display:inline-block;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:99px;background:#faf6f3}.c4-pill.on{background:#C81E16;color:#fff}
.c4-tabs{display:flex;gap:4px}.c4-tabs button{border:1.5px solid #e2d8d2;background:#fff;border-radius:99px;padding:5px 12px;font:600 13px/1 inherit;cursor:pointer;color:#1a1210}.c4-tabs [aria-pressed=true]{background:#1a1210;color:#fff;border-color:#1a1210}`;
