# Chất liệu mới cho kho component (12/2026)

Mục tiêu: ngoài các phong cách Soft, Dot, Liquid, Flow, Graphic, kho có thêm những "chất liệu" bề mặt mà giao diện 2026 hay dùng, và mỗi chất liệu phủ đủ 12 nhóm mục đích như bộ Dot (nền, chữ, thẻ, mobile, cuộn, tải, phản hồi, chuyển trang, ảnh, số liệu, 3D, con trỏ).

## Chọn chất liệu nào

Nguồn tham khảo: trends.daisyui.com (ui-design-trends-2026, material-dimensional-ui), bài xu hướng texture 2026 của Creative Bloq. Các chất liệu được nhắc nhiều: kính mờ, đất sét (claymorphism), kim loại/chrome, holographic/óng ánh, neumorphism, skeuomorphism (giấy, gỗ), mesh/aurora, Y2K, giấy cắt dán.

Chọn 6, bỏ những cái trùng với phong cách đã có hoặc khó dùng thật:

| Khoá `s` | Chất liệu | Vì sao chọn | Hợp với |
|---|---|---|---|
| `glass` | Kính mờ (backdrop blur, viền sáng) | Phổ biến nhất, Apple Liquid Glass kéo theo cả hệ sinh thái | Lớp nổi trên ảnh/màu: tab bar, header, toast, thẻ |
| `clay` | Đất sét phồng (claymorphism) | Thân thiện, hợp app tiêu dùng, giáo dục, trẻ em | Nút lớn, huy hiệu, onboarding |
| `metal` | Thép xước, chrome | Cảm giác chắc chắn, cao cấp; hợp ngành sản xuất, công nghiệp | Công tắc, đồng hồ đo, thẻ cao cấp |
| `grain` | Giấy có hạt, in riso hai mực | Cảm giác làm tay, ngược với vẻ "AI sinh ra"; xu hướng texture 2026 | Thương hiệu nhỏ, F&B, giáo dục, tạp chí |
| `neon` | Ống neon trên nền tối | Đặc trưng cho đêm, sự kiện, game | Biển hiệu, trạng thái máy, dashboard tối |
| `holo` | Lá holo óng ánh | Mỹ phẩm, quà tặng, tem chống giả, thẻ thành viên | Thẻ sưu tầm, tem xác thực, phiên bản giới hạn |

Không làm riêng: neumorphism (tương phản thấp, khó đạt chuẩn đọc; phần "ấn lún" đã có trong Clay), mesh/aurora (đã có trong Liquid và Flow), Y2K (là phối hợp của Metal và Holo).

## Quy tắc chung đã áp dụng

- Chữ luôn nằm trên vùng đặc hoặc gần đặc. Hiệu ứng chất liệu ở nền, viền, vệt sáng, không nằm dưới chữ nhỏ.
- Glass có `@supports` dự phòng: trình duyệt không có backdrop-filter thì bề mặt gần đặc.
- Chữ cắt nền (chrome, holo) có dự phòng màu chữ thường và viền tối mảnh.
- Trạng thái không chỉ bằng màu: đèn neon có chữ và hình dạng khác nhau, tem có chữ, đồng hồ có số.
- Nút tối thiểu 44px; tab và radio đi được bằng phím mũi tên; có role và aria phù hợp (progressbar, meter, switch, status, tablist, radiogroup), biểu đồ có bảng ẩn cho trình đọc màn hình.
- Mỗi mục có `@media (prefers-reduced-motion:reduce)`; phần chạy JS kiểm tra `matchMedia` và thay chuyển động bằng mờ nhanh hoặc trạng thái tĩnh.
- Hiệu ứng con trỏ chỉ chạy với chuột; máy cảm ứng thấy bản tĩnh.
- Canvas dùng `uLoop` (dừng khi ra khỏi màn hình). Lò xo dùng tham số trong `2026-12-spring-tham-so.md` (vd. k 170–180, c 16–17 cho nghiêng/kim đồng hồ).
- Nội dung mẫu tiếng Việt, gần với doanh nghiệp vừa và nhỏ (xưởng SMT, quán, quà Tết, hội viên) thay vì chữ giữ chỗ.

## Mã nguồn

`lib/mat-glass.js`, `mat-clay.js`, `mat-metal.js`, `mat-grain.js`, `mat-neon.js`, `mat-holo.js`. Mỗi file đẩy 12 mục vào `UIC`, cùng khuôn `{c,s,n,d,fit,html,css,run}` như `uic*.js`, tiền tố class riêng (`xg-`, `xc-`, `xm-`, `xr-`, `xn-`, `xh-`) để không đụng nhau. Đăng ký ở `index.html` (sau `uic4.js`), `STYLES` trong `lib/app.js` và `NSTY` trong `lib/nav.js`.
