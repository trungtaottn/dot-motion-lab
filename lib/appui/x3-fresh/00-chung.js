/* Application UI · Tính năng web rất mới + hiệu ứng vui. Tự viết, không thư viện.
   Cách tối ưu chung cho cả nhóm:
   - CSS làm phần chính. JS chỉ chạy khi trình duyệt chưa hỗ trợ (dò bằng CSS.supports một lần lúc khởi tạo).
   - Chỉ hoạt hoạ transform, opacity, scale, translate, rotate; không đổi width/height/top khi đang chạy.
   - Sự kiện con trỏ và cuộn đăng ký passive, gộp vào một requestAnimationFrame mỗi khung hình; đọc kích thước trước, ghi style sau.
   - Dừng hẳn khi khối không nằm trên màn hình (IntersectionObserver) và tôn trọng prefers-reduced-motion.
   - Không bao giờ giấu nội dung chỉ vì hiệu ứng không chạy: trạng thái mặc định luôn đọc được. */
const X3FR=`.n3-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}.n3-top b{font-size:15px}.n3-sup{font-size:12px;font-weight:700;border-radius:999px;padding:3px 10px;background:#eef6f0;color:#2e6b3f}.n3-sup[data-ok=false]{background:#fbf1e6;color:#8a4b12}.n3-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.n3-ib{border:0;background:none;border-radius:8px;min-width:32px;min-height:32px;color:#6b5c56;font-size:14px}.n3-ib:hover{background:#f1e9e4}.n3-ib:focus-visible{outline:2px solid var(--dark)}.n3-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}`;
