# Dot Motion Lab

Thư viện thiết kế để **agent** (và người) tra cứu khi làm app, website, landing page và video motion: hiệu ứng, component, block, application UI, UX pattern theo 12 ngành, template trang, sơ đồ UX, foundations, motion và dữ liệu video. Toàn bộ là **HTML, CSS, JS thuần**, không build, không dependency.

Mở `index.html` bằng trình duyệt là chạy.

## Có gì trong kho

| Phần | Số lượng | Nội dung |
|---|---:|---|
| Hiệu ứng / component | 305 | 12 nhóm mục đích × 5 phong cách: Soft, Dot, Liquid, Flow, Graphic |
| Blocks | 48 | Header, hero, bằng chứng, tính năng, giá, CTA, FAQ, blog, đội ngũ, liên hệ, footer, TMĐT |
| Application UI | 41 | Dashboard, form, primitives (combobox, date picker, OTP, kanban, data grid…) và AI kit |
| UX patterns | 191 | Section, component, layout, mobile — chung và theo 12 ngành |
| Flows / Templates | 27 / 27 | Luồng nhiều màn, bố cục cả trang (kể cả landing chiến dịch Tết/dịp lễ) |
| Foundations | 18 | Chữ, khoảng cách, bo góc, màu, mật độ… và nội dung, nhấn mạnh, hình ảnh, nhịp, trang trí, art direction |
| Motion | 27 | Chuyển màn, micro-interaction, cuộn, trang trí + ngân sách chuyển động |
| Video | — | Storyboard mẫu, loại cảnh, quy tắc; dữ liệu khớp skill `ak-motion-video` (arc, hook, shot, camera, 70 style) |
| Sắp nghiên cứu | 22 | Nhóm đã đặt chỗ, chưa có nội dung |

## Agent dùng thế nào

1. Đọc `data/catalog.json` — mỗi mục một dòng: `id`, `kind`, `purposes`, `platforms`, `industry`, `use`, `avoid`, `cost`.
2. Lọc theo việc cần làm, rồi mở chi tiết (html/css/js, quy tắc UX, layout) trong `data/patterns.json`.
3. Làm theo `docs/AGENT.md`: đọc foundations nội dung/hình ảnh/nhịp/trang trí/art direction và ngân sách chuyển động **trước khi dựng**, tự kiểm tra theo checklist **trước khi giao**.

## Cấu trúc

```
index.html            trang thư viện (10 tab)
lib/                  mã nguồn từng phần
  core.js             engine canvas cho hiệu ứng dot
  fx-*.js             hiệu ứng canvas/WebGL (nền, chữ, ảnh, UI, flow, shader)
  uic*.js             component DOM/CSS (soft, liquid, flow, graphic) — mỗi mục {c,s,n,d,fit,html,css,run}
  blocks2.js          block landing/website
  appx.js             application UI primitives + AI kit
  patterns.js, industry.js   UX pattern, flow, template
  found.js, found2.js        foundations
  motion.js           motion
  video.js, akvideo.js, akstyles.js   dữ liệu video
  guide.js            "Chọn nhanh", tìm kiếm chung, catalog
  ux.js               tab UX + export patterns.json
data/                 catalog.json, patterns.json (bản cho agent)
scripts/export-data.py  tạo lại data từ thư viện
demo/                 hai trang cùng một brief, hai gu (ink, paper), để so sánh
tools/dml.py          tra cứu và lint mục Dot cho agent: motifs, search, get, lint
taste/                hồ sơ gu (token, luật, chữ ký, landing mẫu), preview.html để so sánh
tools/taste/          đo trang tham chiếu và kiểm tra hồ sơ gu
docs/                 AGENT.md, CONTRIBUTING.md, composition-grammar.md, taste-profiles.md
```

## Cập nhật dữ liệu

Sau khi thêm/sửa mục trong `lib/`:

```bash
pip install playwright && playwright install chromium
python scripts/export-data.py
```
