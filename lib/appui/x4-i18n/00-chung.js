/* Application UI · Đa ngôn ngữ & RTL. Tự viết trên Intl có sẵn trong trình duyệt, không thư viện dịch.
   Nguyên tắc: không ghép chuỗi theo thứ tự tiếng Việt; số, ngày, tiền, số nhiều, sắp xếp đều để Intl lo;
   bố cục dùng thuộc tính logic (inline-start/end) nên đổi dir là lật đúng; tên người lạ bọc bdi. */
const X4I=`.i4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.i4-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}.i4-hd h4{margin:0;font-size:17px}
.i4-seg{display:inline-flex;border:1.5px solid #e2d8d2;border-radius:10px;overflow:hidden;flex-wrap:wrap}.i4-seg button{border:0;background:#fff;padding:6px 11px;font:600 13px/1 inherit;cursor:pointer;color:#1a1210}.i4-seg button+button{border-inline-start:1.5px solid #e2d8d2}.i4-seg [aria-pressed=true]{background:#1a1210;color:#fff}
.i4-tb{width:100%;border-collapse:collapse;font-size:13.5px}.i4-tb th,.i4-tb td{padding:7px 8px;border-bottom:1px solid #f1e9e4;text-align:start;vertical-align:top}.i4-tb th{font-size:12px;color:#6b5c56;font-weight:600;width:34%}`;
