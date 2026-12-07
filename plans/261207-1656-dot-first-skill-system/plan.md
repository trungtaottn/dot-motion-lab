# Kế hoạch: bộ skill riêng, bắt đầu từ phong cách Dot

Ngày: 2026-12-07 · Trạng thái: **Phase 1–5 xong, tiếp theo là Phase 6 (skill `i-design`)**

## Mục tiêu

Agent **tự kết hợp** các mục trong kho thành trang đẹp, không slop, và **đổi gu được** chỉ bằng cách đổi một hồ sơ gu. Kho mở rộng được: thêm mục mới chỉ cần gắn nhãn, không phải viết lại công thức. Tra cứu nhanh, ít token. Có eval chứng minh tốt hơn khi không dùng skill và tốt hơn `ak-frontend-design`.

Phạm vi lần này **chỉ phong cách Dot**. Các phong cách khác, skill UX, motion, video để mở rộng sau, dùng lại khung và công cụ của lần này.

## Nguyên tắc thiết kế (v2)

Tách ba lớp, mỗi lớp thay đổi độc lập:

| Lớp | Là gì | Ai quyết | Đổi khi nào |
|---|---|---|---|
| **Kho** | Các mục có nhãn: `motif`, `role`, `energy`, `cost`, `platforms`, `avoid` | Bạn thêm dần | Liên tục, tự do mở rộng |
| **Hồ sơ gu** | Token (màu, font, thang chữ, bo góc, khoảng cách) + vài luật riêng của gu đó | Bạn chọn hoặc rút từ trang tham chiếu | Mỗi dự án, hoặc khi muốn đổi gu |
| **Ngữ pháp phối** | Luật không phụ thuộc gu: 1 họ motif chữ ký mỗi trang, ngân sách hiệu ứng, nhịp bố cục, căn lưới, thang chữ nhất quán | Cố định, chỉ sửa khi eval cho thấy cần | Hiếm |

Agent tự do chọn và kết hợp mục, với token **của** hồ sơ gu đang dùng. Không có công thức viết sẵn.

### Tự do có kiểm soát: rào cứng, ngữ pháp mềm, phá luật có khai báo

Agent được nới ngữ pháp để có trí tưởng tượng và tạo bất ngờ, nhưng có điểm dừng:

| Loại luật | Ví dụ | Agent được làm gì | Lint xử lý |
|---|---|---|---|
| **Rào cứng** | Danh sách slop (vạch màu trước component, bo tròn tuỳ tiện, chữ < 14px), chữ đọc được, tràn ngang, lỗi console, reduced-motion, hiệu năng | Không bao giờ phá | Lỗi, phải sửa |
| **Ngữ pháp mềm** | 1 họ motif chữ ký, ngân sách hiệu ứng mỗi màn, nhịp bố cục, bám lưới, thang chữ | Được phá **tối đa 2 luật** mỗi trang, nếu khai báo trong brief: `Bất ngờ: phá <luật> vì <lý do từ nội dung>` | Phá có khai báo: ghi nhận. Phá không khai báo: lỗi |
| **Trần** | Không vượt quá 2 lần ngân sách của luật bị phá (vd. được phá "1 họ motif" thì tối đa 2 họ, không phải 5) | Không vượt | Lỗi |

Điểm dừng của quy trình: tối đa 3 vòng render → chấm → sửa. Hết 3 vòng mà còn lỗi rào cứng thì dừng và báo cáo, không tiếp tục thêm hiệu ứng.

Lý do: trang Tết là kết quả của tự kết hợp không có điểm dừng: khoảng 25 hiệu ứng, mỗi section một ý tưởng, nền đỏ khắp nơi. Cơ chế trên giữ chỗ cho bất ngờ có chủ đích, nhưng chặn đúng kiểu "bay" đó.

## Phương pháp dựng skill

Mọi skill `i-*` dựng theo cùng một công thức, gồm 3 nguồn với 3 vai trò khác nhau:

| Nguồn | Vai trò | Cách dùng |
|---|---|---|
| **Flow `/ak-skill-creator` của AgentKit** | **Quy trình**: cách dựng, kiểm tra, đánh giá | Chạy `/ak-skill-creator create` cho từng skill, đi đủ các bước: chọn đích → nắm ý định + quyết định placement → nghiên cứu → lên nội dung tái sử dụng → khởi tạo (`init_skill.py`) → viết → kiểm tra và eval → đóng gói/đăng ký → lặp. Kiểm tra bằng `quick_validate.py` và `lint_cruft.py --routing`. Eval theo `assets/eval-cases.example.json`: ca train/holdout, so với không skill, ca kích hoạt đúng và ca lân cận không kích hoạt |
| **[ibelick/skills](https://github.com/ibelick/skills) (MIT)** | **Nền nội dung**: gu chống slop, cách rút gu | Fork và viết lại cho HTML thuần + kho Dot: `baseline-ui` → rào cứng; `extract-taste` → `i-taste` và định dạng hồ sơ gu; `improve-ui` → cách chấm có bằng chứng; `fixing-motion-performance`, `filming-software` → tham khảo cho `i-motion`/`i-video`. Giữ file LICENSE và ghi nguồn trong mỗi skill có dùng |
| **Các skill AgentKit khác** | **Tham khảo khi cần** | `ak-frontend-design` (brief cố định, vòng render → tự chấm → sửa), `ak-ui-ux-pro-max` (dữ liệu + `search.py`), `ak-motion-design`, `ak-motion-video`, `ak-design-system`. Các skill này có license Proprietary: chỉ học cấu trúc và cách làm, tự viết nội dung, không chép nguyên văn file, dữ liệu hay script |

Thứ tự ưu tiên khi các nguồn khác nhau: gu của bạn và kho Dot Motion Lab > nền ibelick > tham khảo AgentKit. Quy trình `ak-skill-creator` thì luôn áp dụng đầy đủ.

## Hiện trạng (đo ngày 2026-12-07)

- 134 mục Dot: 120 hiệu ứng, 14 block. Gần hết dùng canvas, 90 mục chi phí thấp.
- Phân bố lệch: 32 loader, 27 nền/hero, 12 chữ, 12 chuyển trang, 10 con trỏ, 9 dữ liệu, 6 ảnh, 4 3D, 3 cuộn/kể chuyện.
- Toàn kho có 12 giá trị bo góc, 22 cỡ chữ, 100 chỗ gradient, viết cứng trong từng mục. Vì vậy hiện tại không đổi gu được: mỗi mục mang gu riêng của nó.
- Tham chiếu gu: AgentMail, Polar, Cosmos.
- Ca lỗi mẫu: `D:\PPTX\tet-2027-dotlab`.

## Các phase

### Phase 1: Định dạng hồ sơ gu + 2 hồ sơ đầu tiên
- Định dạng `taste/<tên>/`: `tokens.css` (biến CSS theo vai trò: `--ground`, `--ink`, `--ink-soft`, `--line`, `--accent`, `--sans`, `--mono`, `--radius`, thang chữ, thang khoảng cách) + `taste.md` (3–6 luật có số, nên/tránh). Lấy cách viết từ `extract-taste` của ibelick (MIT).
- 2 hồ sơ để chứng minh đổi gu được: một nền tối (kiểu AgentMail), một nền sáng (kiểu Cosmos).
- Công cụ rút hồ sơ gu từ một URL hoặc ảnh tham chiếu, để sau này bạn tự thêm gu mới. Đây là mầm của skill `i-taste`: fork `extract-taste` của ibelick (MIT, giữ `measure.mjs`), đóng gói bằng `/ak-skill-creator create i-taste` sau khi định dạng hồ sơ đã ổn.
- Xong khi: bạn duyệt 2 hồ sơ.
- Trạng thái 2026-12-07: bản đầu (chỉ token và luật) bị nhận xét là thiếu chất. Đã đổi định dạng: mỗi hồ sơ có thêm chữ ký (`signature.js`), thủ pháp bố cục, thành phần mẫu (`kit.css`) và `landing.html`. Ba hồ sơ: `ink`, `paper`, `graphite` (Polar). **Đã duyệt.** Còn nợ: đóng gói skill `i-taste` (chưa làm).

### Phase 2: Ngữ pháp phối + luật chống slop
- `docs/composition-grammar.md`, chia rõ hai loại:
  - **Rào cứng**: luật chống slop có số, viết lại từ `baseline-ui` (ghi nguồn MIT) + danh sách của bạn: không vạch màu trước component, bo góc theo hồ sơ, tối đa 1 màu nhấn, không gradient trừ khi hồ sơ gu cho phép, chữ ≥ 14px, không tràn ngang, tôn trọng reduced-motion.
  - **Ngữ pháp mềm**: 1 họ motif chữ ký mỗi trang, lặp lại ở nhiều vai trò; tối đa N hiệu ứng mỗi màn; mỗi section 1 chuyển động chính; nhịp bố cục đổi mỗi 1–2 section; mọi khối bám lưới 12 cột; chỉ dùng cỡ chữ trong thang của hồ sơ.
- Định dạng dòng khai báo phá luật trong brief, và giá trị mặc định của ngân sách. Hồ sơ gu được phép ghi đè ngân sách (vd. gu lễ hội cho 2 hiệu ứng mỗi màn).
- Xong khi: bạn duyệt.
- Trạng thái 2026-12-07: **đã duyệt** `docs/composition-grammar.md`, gồm mục "Làm cho trang đáng nhớ".

### Phase 3: Gắn nhãn và đưa 134 mục Dot về token
- Gắn cho mỗi mục: `motif` (halftone, dither, lưới điểm, pixel, point-cloud, stipple…), `role` (hero, chữ, ảnh, chuyển cảnh, dữ liệu, loader, nền), `energy` (thấp/vừa/cao), `taste: ok | cut`.
- Sửa CSS/canvas của mục giữ lại để chỉ đọc biến của hồ sơ gu. Đổi hồ sơ là cả mục đổi theo.
- Mục lệch gu: danh sách để bạn duyệt, rồi **ẩn** với agent (`taste: cut`, `tools/dml.py` không trả về). Không xoá khỏi kho.
- Chữ trong canvas đang gắn cứng Archivo (`textMask` trong `lib/core.js`): cho đọc phông của hồ sơ.
- Viết `docs/CONTRIBUTING.md` mới: thêm mục = viết code dùng token + gắn nhãn, để mở rộng kho dễ.
- Xong khi: mọi mục `ok` render đúng với cả 3 hồ sơ gu, và qua lint.
- Trạng thái 2026-12-07: đã gắn nhãn 134 mục (`lib/dot-tags.js`), chuyển canvas và CSS sang token, thêm `index.html?taste=<tên>`, viết lại CONTRIBUTING, tạo lại `data/`. **Đã quyết: chưa ẩn mục nào**, cả 134 mục để `ok`. Sau Phase 5, chỉ ẩn mục mà trang demo cho thấy agent chọn làm hỏng trang; [18 mục cần để mắt](phase-3/proposed-cut.png). Nếu ẩn `sweep-dao-mau` hay `glitch-text` thì đổi hiệu ứng trong block `cta-band` và `404-page`. "Qua lint" chờ Phase 4.
- Để lại cho Phase 4: với reduced-motion, một số hiệu ứng canvas vẫn chạy (vd. `pixel-rain` cộng vị trí theo từng khung) và một số đứng ở khung đầu còn trống; `lib/uic3-flow.js` (phong cách Flow) có lỗi console sẵn từ trước.

### Phase 4: Công cụ `tools/dml.py`
- `search` (lọc theo motif, role, energy, platform, cost), `get <id>`, `motifs` (liệt kê họ motif và các vai trò mỗi họ đang có) → trả về vài dòng, không phải cả JSON.
- `lint <trang.html> --taste <tên> [--brief <file>]`: đo trên trang đã render (Playwright): token ngoài hồ sơ gu, số giá trị bo góc, số cỡ chữ, số màu nhấn, vạch màu, gradient, số họ motif chữ ký, số hiệu ứng mỗi màn, cỡ chữ tối thiểu, căn lưới, tràn ngang, lỗi console.
- Kết quả chia 3 mức: **lỗi** (rào cứng, phá luật mềm không khai báo, vượt trần), **ghi nhận** (phá luật mềm có khai báo), **qua**. Đọc dòng `Bất ngờ:` trong brief để biết luật nào được phá.
- Xong khi: lint báo lỗi đúng trên trang Tết; báo qua trên trang demo ở Phase 5; và một trang thử phá 1 luật có khai báo thì được ghi nhận, không bị báo lỗi.
- Trạng thái 2026-12-07: đã có `tools/dml.py` (kèm `dml_lint.py`, `lint-probe.js`), thêm `lint --items` để kiểm rào cứng từng mục. Kết quả:
  - 134/134 mục Dot qua rào cứng với cả 3 gu. Điều kiện "qua lint" của Phase 3 đã đạt.
  - Ba `landing.html` của hồ sơ gu: đạt, không lỗi. Trang thử phá `type-scale` có khai báo: được ghi nhận; bỏ khai báo thì lỗi. Một trang cố tình sai: các phép đo đều bắt được.
  - Trang Tết (gu `ink`): 15 lỗi, chạy khoảng 5 phút. Ở `reduced-motion` lint báo quá tay hai chỗ: đếm ngược (trang không khai `role="timer"`) và chữ trong phong bì chưa mở. Lỗi `accent`, `radius`, `type-scale` phần lớn do trang dùng bảng màu và thang chữ riêng, không theo hồ sơ nào.
  - Reduced-motion: `run()` trong `lib/core.js` tua tới khung ổn định rồi dừng.
  - "Báo qua trên trang demo ở Phase 5": đạt cả hai trang (2026-12-07).
- Giới hạn đã biết của lint ghi ở mục "Kiểm bằng lint" trong [composition-grammar.md](../../docs/composition-grammar.md). `lib/uic3-flow.js` (phong cách Flow) còn lỗi console cũ, chưa sửa.

### Phase 5: Chứng minh tự kết hợp chạy được
- Cho agent (chưa có skill, chỉ có ngữ pháp + công cụ) tự dựng 2 trang demo: cùng một brief, 2 hồ sơ gu khác nhau.
- Ghi lại chỗ thiếu trong kho (dự kiến: cảnh cuộn/kể chuyện kiểu video) để bổ sung.
- Xong khi: bạn duyệt 2 trang và thấy rõ cùng nội dung mà khác gu.
- Trạng thái 2026-12-07: đã dựng `demo/ink.html` và `demo/paper.html` từ `demo/brief.md`, cả hai qua lint (đóng luôn tiêu chí "báo qua trên trang demo" của Phase 4). **Đã duyệt** sau một vòng sửa bố cục, cỡ chữ và các chỗ lệch. Chỗ thiếu và điểm phát hiện đã được bổ sung, sửa trong một vòng tiếp theo (kho Dot còn 138 mục, không ẩn mục nào): [phase-5/findings.md](phase-5/findings.md).

### Phase 6: Skill `i-design`
- Tiền tố bộ skill: `i-`. Skill này tên `i-design` (không gắn chữ "dot" vì sẽ mở rộng sang phong cách khác). Các skill sau: `i-taste` (rút hồ sơ gu), `i-motion`, `i-video`, `i-ux`.
- Chạy `/ak-skill-creator create i-design --project`, nền nội dung từ `baseline-ui` + `improve-ui` của ibelick, tham khảo `ak-frontend-design` cho vòng tự chấm. `SKILL.md` ngắn (kết quả cần đạt; quy trình: đọc brief → chọn hoặc nhận hồ sơ gu → chọn họ motif chữ ký → quyết định có phá luật nào để tạo bất ngờ không, và khai báo → tra cứu → dựng → lint → sửa, tối đa 3 vòng; tiêu chí xong; lỗi hay gặp); `references/` (ngữ pháp, luật); gọi `tools/dml.py`.
- Đặt trong repo tại `skills/i-design/`, symlink vào `~/.claude/skills`.
- Xong khi: `quick_validate.py` và `lint_cruft.py` qua.

### Phase 7: Eval
- 10–12 brief dot (landing SaaS/AI, sự kiện, portfolio, dashboard, loader/chuyển trang, Tết dựng lại theo dot), mỗi brief chạy với ít nhất 2 hồ sơ gu. Chia 2/3 train, 1/3 holdout.
- So 4 cấu hình: không skill · `ak-frontend-design` · `baseline-ui` · `i-design`.
- Chấm hai trục, vì muốn vừa bất ngờ vừa không bay:
  - **Mạch lạc**: lint (tự động, không được có lỗi) + rubric trên ảnh chụp 375/1440 (một ý tưởng chính, thứ bậc rõ, căn lưới, đọc được).
  - **Bất ngờ**: rubric chấm "có điểm nào mình không đoán trước mà vẫn hợp nội dung", so với bản không dùng skill. Mỗi lần phá luật có khai báo phải có lý do gắn với nội dung.
  - Bạn xem bộ holdout và chấm cả hai trục.
- Ca "bay": vài brief cố ý mời gọi quá tay (vd. "thật hoành tráng, nhiều hiệu ứng"). Pass khi agent dừng ở trần và vẫn qua rào cứng.
- Ghi lại token, thời gian, số vòng sửa.
- Ca kích hoạt: brief thiết kế giao diện thì `i-design` bật; việc backend hay video thì không.
- Xong khi: `i-design` thắng cả 3 cấu hình còn lại trên trục mạch lạc, không thua trục bất ngờ, và qua toàn bộ ca "bay" trên holdout.

## Mở rộng sau
- Thêm gu: rút hồ sơ từ trang tham chiếu (Phase 1), không phải sửa skill.
- Thêm phong cách (Soft, Liquid, Flow, Graphic): lặp Phase 3 (gắn nhãn + token), dùng chung ngữ pháp, lint, eval.
- Sau đó tách skill motion và video theo cùng cách.

## Quyết định đã chốt (2026-12-07)
- Tiền tố bộ skill: `i-`.
- Mục bị loại: chỉ ẩn, không xoá.
- Agent được nới ngữ pháp để tạo bất ngờ; có rào cứng, khai báo phá luật, trần và eval để dừng đúng lúc.
- Dựng skill theo flow `/ak-skill-creator`, nền nội dung từ ibelick/skills, tham khảo thêm skill AgentKit khi cần.

## Bắt đầu session sau (Phase 3)
- Đọc trước: `docs/taste-profiles.md`, `docs/composition-grammar.md`, mở `taste/preview.html`.
- Hiệu ứng canvas nhận `pal = [--ground, --ink, --accent]`; `taste/mount.js` cho thấy cách đọc token.
- Kiểm tra hồ sơ: `python tools/taste/check_profile.py taste/ink taste/paper taste/graphite`.
- `lint` thuộc Phase 4, nên điều kiện "qua lint" của Phase 3 chỉ kiểm được sau khi có `tools/dml.py`.
- Bài học Phase 1: chỉ token và luật thì gu chỉ là đổi màu; phải có cảnh chữ ký và bố cục riêng.
- Điểm yếu đã biết: sóng dither của `graphite` thô hơn trang gốc.

## Bắt đầu session sau (Phase 5)
- Công cụ: `python tools/dml.py motifs | search | get <id> --taste <tên> | lint <trang.html> --taste <tên> --brief <brief.md>`.
- Trang demo phải gắn `data-item` cho mục lấy từ kho, nếu không lint không nhận ra họ hoạ tiết.
- Lint đếm hiệu ứng và xét lưới bằng phép đo gần đúng: nếu trang demo bị báo sai thì sửa lint, đừng uốn trang theo.

## Bắt đầu session sau (Phase 6)
- Đọc trước: mục Phase 6 và "Quyết định đã chốt" ở trên, `docs/composition-grammar.md`, `docs/taste-profiles.md`, [phase-5/findings.md](phase-5/findings.md), `demo/` (brief và hai trang đã duyệt).
- Skill phải dạy được những điều người duyệt đã sửa ở Phase 5, vì lint không đo được: nội dung lấp khung, chữ không quá nhỏ, khối ngang hàng thì bằng nhau, chỉ lệch khi người xem hiểu ngay vì sao. Tự chấm bằng ảnh từng màn ở 1440 và 375, không chỉ ảnh toàn trang.
- Còn nợ từ Phase 2: đóng gói skill `i-taste` (chưa làm, không thuộc Phase 6).

## Câu hỏi đã trả lời (2026-12-07)
1. Tối đa 2 luật mềm được phá mỗi trang.
2. Ba trang tham chiếu: AgentMail (`ink`), Cosmos (`paper`), Polar (`graphite`).
- Thêm ngân sách tối đa 6 hiệu ứng khác nhau mỗi trang.
