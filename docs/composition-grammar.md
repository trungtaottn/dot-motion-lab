# Ngữ pháp phối

Luật phối **không phụ thuộc gu**. Màu, chữ, bo góc và khoảng cách lấy từ hồ sơ gu đang dùng ([taste-profiles.md](taste-profiles.md)). Agent tự chọn và kết hợp mục trong kho, không theo công thức viết sẵn.

Có hai loại luật: **rào cứng** không bao giờ được phá, và **ngữ pháp mềm** được phá có khai báo. Luật chỉ giữ cho trang không hỏng. Để trang đáng nhớ, làm theo mục dưới trước.

## Làm cho trang đáng nhớ

1. **Dựng chữ ký của hồ sơ trước tiên.** Lấy cảnh trong `signature.js`, đổi phần bên trong cho đúng nội dung của trang (số thật, đoạn mã thật, sản phẩm thật). Nó là hiệu ứng của màn đầu.
2. **Dùng ít nhất 2 thủ pháp** trong mục "Bố cục" của hồ sơ. Đừng quay về hero chữ trái hình phải và ba thẻ bằng nhau.
3. **Chép thành phần** từ `base.css` và `kit.css`, đừng tự nghĩ nút và thẻ mới.
4. **Nhắc lại hoạ tiết** ở một vai trò thứ hai, nhỏ và tĩnh hơn chữ ký.
5. **Lấp khung.** Chụp từng màn ở 1440 như người xem cuộn, rồi soát: màn nào cũng có nội dung ở cả hai nửa; không cột nào chỉ chứa một nhãn nhỏ (nhãn đi cùng tiêu đề, nội dung đứng cột bên); đoạn dẫn dùng `--fs-lead`, con số chính dùng `--fs-display`; mỗi đoạn của cảnh cuộn cao tối đa 60vh. Lint không đo được việc này.
6. **Lệch phải đọc ra được lý do.** Khối ngang hàng thì bằng nhau và thẳng hàng. Chỉ so le, xoay hay cắt mép khi người xem hiểu ngay vì sao (chiều cao theo giá trị, đống hình bừa bộn để nói "quá tay"); không thì nhìn như lỗi.

## Rào cứng

Vi phạm là lỗi, phải sửa. Ảnh và tác phẩm trưng bày (là nội dung, không phải giao diện) được miễn các luật về màu.

| Mã | Luật |
|---|---|
| `no-stripe` | Không vạch màu hay viền dày một cạnh đặt trước hoặc trên component, thẻ, tiêu đề, trích dẫn. |
| `radius` | Bo góc chỉ nhận `0`, `--radius-control`, `--radius`, và `50%` cho chấm hay hình tròn thật. |
| `accent` | Tối đa 1 màu nhấn là `--accent`. Mọi màu giao diện khác lấy từ token của hồ sơ. |
| `gradient` | Không gradient, trừ khi hồ sơ ghi `gradient: true`. Kể cả khi được phép: không tím, không nhiều màu. |
| `glow` | Không dùng glow làm dấu hiệu bấm được hay để nhấn mạnh. |
| `min-text` | Mọi chữ nhìn thấy trong DOM từ 14px trở lên. |
| `contrast` | Chữ đạt 4.5:1 với nền ngay sau nó; chữ từ 24px đạt 3:1. Hiệu ứng phía sau chữ không được làm tụt mức này. |
| `overflow` | Không tràn ngang ở 375, 768, 1024, 1440. |
| `console` | Không lỗi console. |
| `reduced-motion` | Với `prefers-reduced-motion`, không còn chuyển động tự chạy và mọi nội dung hiện ở trạng thái cuối. |
| `no-js` | Nội dung chữ đọc được khi hiệu ứng không chạy. |
| `perf` | Chuyển động chỉ dùng `transform` và `opacity` (canvas vẽ trong canvas); đổi màu chữ, viền của thành phần nhỏ khi hover thì được; vòng lặp dừng khi khuất màn hình; DPR tối đa 2; không animate `blur` hay `backdrop-filter` lớn. |
| `feedback` | Phản hồi hover, bấm trong 200ms trở lại. |
| `a11y` | Nút chỉ có icon phải có `aria-label`; có `:focus-visible`; không chặn dán vào ô nhập. |

Làm mặc định, lint không chặn: `100dvh` thay `100vh`; `text-wrap: balance` cho tiêu đề, `pretty` cho đoạn văn; `tabular-nums` cho số liệu; trạng thái rỗng có đúng một hành động tiếp theo; không bịa số liệu hay lời chứng thực.

## Ngữ pháp mềm

Mỗi luật có mức thường và **trần** khi được phá.

| Mã | Mức thường | Trần khi phá |
|---|---|---|
| `motif` | 1 họ hoạ tiết chữ ký mỗi trang, lặp lại ở ít nhất 2 vai trò (vd. hero và chuyển cảnh). | 2 họ |
| `effects-per-screen` | Mỗi màn (1 viewport) tối đa 1 hiệu ứng. | 2 mỗi màn |
| `effects-per-page` | Cả trang tối đa 6 mục hiệu ứng khác nhau. | 12 |
| `motion` | Mỗi section có 1 chuyển động chính. | 2 |
| `rhythm` | Không quá 2 section liền nhau cùng một kiểu bố cục. | 4 section |
| `grid` | Mọi khối bám lưới 12 cột. | 2 khối lệch lưới mỗi trang |
| `type-scale` | Chỉ dùng 6 cỡ chữ `--fs-*` của hồ sơ. | thêm 2 cỡ |

**Hiệu ứng** là một mục canvas, WebGL hoặc chuyển động tự chạy hay gắn với cuộn. Hover, focus, bấm và hiện ra một lần cùng kiểu trên toàn trang không tính.

**Họ hoạ tiết** gồm: halftone, dither, lưới điểm, pixel, point-cloud, stipple. Danh sách mở, chốt theo nhãn `motif` của các mục trong kho.

Hồ sơ gu được đổi mức thường của `effects-per-screen` và `effects-per-page` bằng dòng `effects-per-screen: 2` trong phần đầu `taste.md`. Trần luôn bằng 2 lần mức thường đang áp dụng.

## Phá luật có khai báo

Được phá **tối đa 2 luật mềm** mỗi trang. Mỗi luật một dòng trong brief, đúng dạng:

```text
Bất ngờ: phá <mã luật> vì <lý do lấy từ nội dung>
```

Ví dụ:

```text
Bất ngờ: phá type-scale vì con số 2027 là nhân vật chính của trang sự kiện
```

- Lý do phải gắn với nội dung của trang. "Cho đẹp", "cho ấn tượng" không phải lý do.
- Phá có khai báo và trong trần: được ghi nhận.
- Phá không khai báo, vượt trần, hoặc khai báo hơn 2 luật: lỗi.
- Rào cứng không khai báo phá được.

## Kiểm bằng lint

```bash
python tools/dml.py lint <trang.html> --taste <tên> --brief <brief.md>
```

Lint đo trên trang đã render và trả ba mức: **lỗi**, **ghi nhận**, **qua**. Nó nhận ra mục và ngoại lệ qua thuộc tính trong trang:

| Thuộc tính | Dùng khi |
|---|---|
| `data-item="fx:…"` | Đặt trên canvas hoặc khối của mục lấy từ kho (`dml.py get` ghi sẵn). Lint biết họ hoạ tiết và vai trò từ đây. |
| `data-signature`, `data-ornament` | Cảnh chữ ký và hoạ tiết phụ của hồ sơ; họ lấy từ dòng `motif:` trong `taste.md`. |
| `data-motif="…"` | Hiệu ứng tự viết, không có trong kho. |
| `data-art` | Ảnh, tác phẩm trưng bày vẽ bằng DOM hoặc SVG: miễn luật màu, bo góc, cỡ chữ theo thang. |
| `data-story`, `data-form="grid:15"` | Khối kể chuyện của `fx:dot-story`: mỗi đoạn một hình, đoạn giữa màn quyết định hình. Cả khối tính là 1 hiệu ứng. |
| `role="timer"` hoặc `<time>` | Đồng hồ, đếm ngược: không tính là chuyển động. |

Lint đo được phần lớn, không phải tất cả. Vẫn phải xem ảnh chụp ở 375 và 1440:

- `grid` chỉ xét mép các khối lớn trong section; khối căn giữa hoặc chạm mép phải của khung được tính là đúng.
- `rhythm` so vị trí cột của các khối, không so nội dung.
- Hiệu ứng được đếm theo màn cuộn ở 1440. Canvas nhỏ đã ngừng vẽ không tính là hiệu ứng; canvas vẽ lại khung giống hệt vẫn bị tính.
- Gradient một màu lặp theo ô từ 48px trở xuống được coi là hoạ tiết chấm.

## Điểm dừng

Tối đa **3 vòng** dựng → chụp ảnh ở 375 và 1440 → chấm → sửa. Hết 3 vòng mà còn lỗi rào cứng thì dừng và báo cáo, không thêm hiệu ứng.

## Nguồn

Phần rào cứng viết lại cho HTML thuần từ `baseline-ui` của [ibelick/skills](https://github.com/ibelick/skills) (MIT, bản quyền Julien Thibeaut, xem [LICENSE](../tools/taste/LICENSE-ibelick.txt)), gộp với danh sách chống slop của kho. Khác bản gốc: không cấm animation (đã có ngân sách), và tracking lấy từ hồ sơ gu.
