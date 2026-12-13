/* Application UI · Báo cáo nâng cao & in/PDF. Tự viết, không thư viện.
   Nguyên tắc: tổng của tỷ lệ tính từ tổng tử và tổng mẫu (không lấy trung bình các tỷ lệ); màu không đứng một mình;
   tăng hay giảm là tốt tuỳ chỉ số; bản in tách khỏi trang bằng một khung riêng nên chỉ in đúng tài liệu. */
const X4R=`.r4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.r4-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}.r4-hd h4{margin:0;font-size:17px}
.r4-seg{display:inline-flex;border:1.5px solid #e2d8d2;border-radius:10px;overflow:hidden}.r4-seg button{border:0;background:#fff;padding:6px 12px;font:600 13px/1 inherit;cursor:pointer;color:#1a1210}.r4-seg button+button{border-left:1.5px solid #e2d8d2}.r4-seg [aria-pressed=true]{background:#1a1210;color:#fff}
.r4-up{color:#2e6b3f}.r4-dn{color:#b3261e}.r4-num{font-variant-numeric:tabular-nums}`;
