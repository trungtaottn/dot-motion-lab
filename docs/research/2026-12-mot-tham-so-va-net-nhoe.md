# Một tham số, nét nhoè có hạt và khung tư liệu

Tám mục, tìm **Một tham số**, **Nhoè theo vùng**, **Kết nét**, **Kéo vệt chữ**, **Khung tư liệu** trong thư viện. Tất cả viết từ đầu bằng canvas 2D và CSS, không ảnh, không thư viện.

## Rà kho trước khi thêm

Kho đã có nhiều lưới chấm, sóng và gradient, nhưng còn thiếu ba thứ:

- **Hình dựng từ một quy tắc**, đổi một số là ra hình khác cùng họ. Cần khi làm bộ dấu hiệu hoặc loạt bìa.
- **Độ nhoè khác nhau trong cùng một hình.** Các mẫu nhoè có sẵn làm mờ đều cả khối.
- **Khung có tên, nhãn, đường kẻ** để một hiệu ứng rời thành tờ in có đầu đuôi.

## Bốn hình một tham số

| Mẫu | Quy tắc | Đổi số nào trước |
| --- | --- | --- |
| [Hầm nghiêng](../../data/code/fx/mark-tilt-tunnel.html) | Đa giác lồng nhau, tâm trượt dần khỏi giữa | `tilt` 0 đến 0,6; `sides` 3 đến 9; `twist` |
| [Vành pha](../../data/code/fx/mark-phase-rings.html) | Bề dày mỗi vành là một sóng, vành sau lệch pha với vành trước | `shift` 0 đến 1,5; `lobes`; `bulge` 0 là tròn đều |
| [Mở vòng](../../data/code/fx/mark-iris-lines.html) | Một đường cong kín xoay đều quanh tâm | `lean` 0 đến 2,4; `lines` 12 đến 90 |
| [Chấm công thức](../../data/code/fx/mark-formula-dots.html) | Cỡ chấm là một nhịp sóng của khoảng cách `f(x, y)` | `mark` 0 đến 5 giữ yên một dấu; `cells` nên là số lẻ |

Ba mẫu đầu lặp lại sau 9,6 giây. Chấm công thức đổi dấu mỗi 2,6 giây. Muốn thêm dấu, thêm một cách đo khoảng cách vào `distances`: dùng `abs(x)`, `abs(y)` thì dấu tự đối xứng hai trục; chỉ lấy đúng một nhịp sóng nên không có chấm thừa ở góc.

## Nét nhoè có hạt

- **Nhoè theo vùng, Kết nét:** làm mờ hình sẵn ở bảy mức, mỗi điểm ảnh trộn hai mức gần nhất. Vì vậy một hình có chỗ sắc chỗ tan mà không phải làm mờ lại mỗi khung.
- **Hạt:** trộn vào độ xám trước khi tra màu. Hạt nhờ thế mang màu của dải và rõ nhất ở vùng chuyển, thay vì một lớp xám phủ lên trên.
- **Màu:** ba màu của bảng được xếp theo độ lệch sáng với nền. Nền tối hay sáng đều ra hình rõ, không cần khai báo dải riêng.
- **Kéo vệt chữ:** mỗi hàng điểm ảnh giữ lại giá trị từ bên phải rồi giảm dần, độ dài mỗi hàng khác nhau. Chữ sắc vẽ đè lên nên không lúc nào mất chữ.
- **Tốn máy:** ảnh xám giới hạn 200.000 điểm và chỉ tính 12 lần mỗi giây. Vẫn chỉ nên đặt một mẫu nhoè trên một màn hình.

Khi giảm chuyển động, Kết nét hiện thẳng bản sắc, Kéo vệt chữ đứng yên với vệt vừa phải, các mẫu còn lại vẽ một khung tĩnh. Canvas không đọc được bằng trình đọc màn hình: luôn giữ bản chữ thật bên ngoài.

## Khung tư liệu

[Khung tư liệu](../../data/code/fx/archive-frame.html) có năm bố cục: hộp, mở, giữa, đứng, chồng. Đổi bằng thuộc tính `data-layout`. Tên và nhãn là chữ thật. Để bọc hiệu ứng khác, thay hàm vẽ trong `run`, hoặc gọi `run(canvas, fxPhaseRings(), {pal})` trên canvas trong khung.

## Mã dùng chung

Ba mẫu nhoè chung vài hàm phụ. Hàm nào cần hàm phụ thì ghi vào thuộc tính `uses`, ví dụ `fxTextSmear.uses=[grainPaint]`. Nút Sao chép và `data/code` đọc thuộc tính đó để chép kèm.
