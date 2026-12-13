/* Application UI · Form nhiều bước & checkout. Tự viết, không thư viện.
   Nguyên tắc (tham khảo nghiên cứu checkout của Baymard và mẫu "mỗi trang một câu hỏi", "kiểm tra lại câu trả lời" của GOV.UK,
   chỉ lấy ý tưởng): đánh dấu cả ô bắt buộc lẫn ô không bắt buộc; lỗi nói đúng chỗ sai và cách sửa; giải thích vì sao cần số điện thoại;
   khách vãng lai đặt được hàng, gợi ý tạo tài khoản để sau cùng; hiện ngày giao chứ không chỉ "giao nhanh";
   ẩn ô ít dùng sau một link; nút chính nói rõ việc sẽ làm. Địa chỉ Việt Nam theo mô hình 2 cấp (tỉnh/thành → phường/xã) từ 1/7/2025. */
const X4F=`.f4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.f4-f{display:grid;gap:5px;margin:0 0 12px}.f4-f>span,.f4-lab{font-size:13.5px;font-weight:700}.f4-f small,.f4-hint{color:#7a6a64;font-size:12.5px;font-weight:400}.f4-opt{font-weight:500;color:#7a6a64}
.f4-er{color:#b3261e;font-size:13px;margin:0}.f4-er:empty{display:none}.f4-er::before{content:"! ";font-weight:800}
.px-in[aria-invalid=true]{border-color:#C81E16;background:#fff8f7}
.f4-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.f4-btns{display:flex;gap:8px;justify-content:space-between;align-items:center;margin-top:8px;flex-wrap:wrap}
.f4-link{background:none;border:0;padding:0;color:#1a1210;text-decoration:underline;text-underline-offset:3px;font-weight:600;cursor:pointer;min-height:32px}
.f4-card{border:1.5px solid #eee3dd;border-radius:12px;padding:12px}.f4-num{font-variant-numeric:tabular-nums}
.f4-rad{display:grid;gap:8px;border:0;padding:0;margin:0 0 12px;min-inline-size:0}.f4-rad legend{font-size:13.5px;font-weight:700;margin-bottom:6px;padding:0}
.f4-rad label{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;border:1.5px solid #e2d8d2;border-radius:12px;padding:10px 12px;cursor:pointer;background:#fff}
.f4-rad label:has(input:checked){border-color:#1a1210;box-shadow:inset 0 0 0 1px #1a1210}
.f4-rad input{accent-color:#1a1210;width:18px;height:18px;margin:0}.f4-rad small{display:block;color:#7a6a64;font-size:12.5px}
.f4-ok{color:#2e6b3f}.f4-live{min-height:18px;margin:6px 0 0;font-size:13px;color:#6b5c56}`;
