/* Application UI · Chat & cộng đồng. Tự viết, không thư viện.
   Nguyên tắc: tin mới vào vùng role="log" để trình đọc màn hình đọc mà không cướp focus; không tự cuộn khi người dùng đang đọc tin cũ
   (hiện nút "tin mới" thay vào đó); thao tác hiện khi rê chuột cũng hiện khi focus và khi chạm; nội dung người dùng nhập luôn được thoát HTML. */
const X3SO=`.so-av{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;color:#fff;font-weight:800;font-size:13px;flex:none}.so-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.so-ib{border:0;background:none;border-radius:8px;min-width:32px;min-height:32px;color:#6b5c56;font-size:15px}.so-ib:hover{background:#f1e9e4}.so-ib:focus-visible{outline:2px solid var(--dark)}`;
