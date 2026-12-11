# Bố cục, mẫu có script và bộ icon riêng (tháng 12/2026)

## Nguồn ý tưởng và nguyên tắc

Chủ kho gợi ý xem hai trang Master UI và Master Icons để tìm ý hay. Quyết định của chủ kho: **không lấy gì của họ**. Không dùng thư viện, không chép mã, không đem đường vẽ icon của họ vào. Chỉ giữ lại *loại* thứ đáng có trong kho (một số kiểu bố cục, một số mẫu cần script, ý một bộ icon có nhiều kiểu góc và nét đổi theo cỡ), rồi tự viết lại hết từ đầu bằng HTML, CSS và JS thuần.

Toàn bộ mã trong `lib/appx2.js` và `lib/icons.js` là mã của kho. Mỗi icon được vẽ tay trên lưới 24 từ vài hình cơ bản (đường gấp khúc, chữ nhật, tròn, chấm, cung).

## Đã làm

| Nhóm | Mục | Điểm chính |
|---|---|---|
| Bố cục | Bento | Container query: 1 cột → 2 cột → 4 cột, ô chính 2×2; thứ tự Tab giữ nguyên |
| Bố cục | Masonry | Grid hàng 4px + đo chiều cao bằng ResizeObserver; có masonry gốc (grid-template-rows: masonry hoặc display: grid-lanes) thì để CSS tự làm |
| Bố cục | Breakout | Một grid với tên đường kẻ full / popout / content |
| Bố cục | Sticky stack | Thẻ dính chồng nhau, thẻ cũ thu nhỏ; tắt khi chọn giảm chuyển động |
| Bố cục | Auto-grid có trần cột | `minmax(max(var(--min), (100% - (N - 1) × gap) / N), 1fr)` |
| Script | Command palette | Tìm mờ không dấu, nhóm, gần đây, combobox + listbox + aria-activedescendant, trả focus |
| Script | Tree view | Phím theo WAI-ARIA, roving tabindex, gõ chữ đầu để nhảy, * mở cả nhóm |
| Script | Splitter | role separator, aria-valuenow, kéo bằng pointer capture, phím, thu gọn, nhấp đúp về mặc định, lồng được |
| Script | Toast queue | Tối đa 3, xếp hàng, xoè khi rê/focus, dừng giờ khi rê/focus/ẩn tab, vuốt để bỏ, Hoàn tác, lỗi đọc ngay và không tự tắt |
| Icon | Bộ icon Dot Motion | 86 icon, 3 kiểu góc (sharp, soft, rounded), nét = 0,75 + 0,0375 × cỡ (px), góc càng nhọn bo càng ít |

Combobox chọn nhiều đã có sẵn trong primitives nên không làm lại. Mẫu "Command palette" và "Toasts" cũ ở phần dashboard vẫn giữ (bản đơn giản); hai mục mới là bản đầy đủ.

## Nét theo cỡ

| Cỡ | Nét |
|---|---|
| 16 | 1,35 px |
| 20 | 1,5 px |
| 24 | 1,65 px |
| 32 | 1,95 px |
| 48 | 2,55 px |

Icon nhỏ cần nét dày tương đối để không mờ; icon lớn nét mảnh lại để không nặng. `weight` nhân thêm nếu cần.

## Kiểm thử

- Chạy thử bằng jsdom: mở bảng lệnh, tìm "tdh", phím ↑ ↓ Enter Esc, Ctrl K; cây thư mục với ← → Home End * và gõ chữ; splitter với mũi tên, Shift, Home End, Enter, nhấp đúp; toast với Hoàn tác, hàng đợi và Esc; trang icon với tìm, đổi góc và cỡ.
- Bản Copy của cả 10 mục chạy độc lập trong trang trống, không lỗi.
- Hình icon được soát bằng ảnh dựng ở cỡ 16 và 48 cho cả 3 kiểu góc.
- Chưa xem được trong trình duyệt thật ở môi trường này: nên mở thử trên Chrome, Safari, Firefox và điện thoại, nhất là sticky stack, vuốt toast và masonry.
