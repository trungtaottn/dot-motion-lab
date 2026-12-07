#!/usr/bin/env python3
"""Công cụ tra cứu và kiểm tra kho Dot cho agent. Chỉ trả mục Dot, bỏ mục `taste: cut`.

  python tools/dml.py motifs
  python tools/dml.py search [--motif M] [--role R] [--energy E] [--platform P] [--cost C]
                             [--input chữ|số|hình] [--limit N]
  python tools/dml.py get <id> [--taste ink] [--link] [--out file]
  python tools/dml.py lint <trang.html> --taste ink [--brief brief.md]
  python tools/dml.py lint --items --taste ink [id ...]

search và motifs đọc data/catalog.json (tạo lại: python scripts/export-data.py).
get và lint cần Playwright (pip install playwright pillow && playwright install chromium).
"""
import argparse
import asyncio
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "data" / "catalog.json"
PLAIN = {"thap": "thấp", "vua": "vừa", "chu": "chữ", "so": "số", "hinh": "hình"}  # gõ không dấu cũng nhận


def dot_items():
    """Mục Dot mà agent được dùng."""
    if not CATALOG.is_file():
        sys.exit("Thiếu data/catalog.json. Chạy: python scripts/export-data.py")
    items = json.loads(CATALOG.read_text(encoding="utf-8"))["items"]
    return [i for i in items if i.get("style") == "dot" and i.get("taste") == "ok"]


def clip(text, size=70):
    return text if len(text) <= size else text[: size - 1].rstrip(" ,.") + "…"


def cmd_motifs(_):
    roles = {}
    for item in dot_items():
        roles.setdefault(item["motif"], Counter())[item["role"]] += 1
    for motif, count in sorted(roles.items(), key=lambda kv: -sum(kv[1].values())):
        print(f"{motif} ({sum(count.values())}): " + ", ".join(f"{r} {n}" for r, n in count.most_common()))
    return 0


def cmd_search(args):
    found = dot_items()
    for key in ("motif", "role", "energy", "cost"):
        want = getattr(args, key)
        if want:
            found = [i for i in found if i.get(key) == PLAIN.get(want, want)]
    if args.input:
        found = [i for i in found if i.get("input") == PLAIN.get(args.input, args.input)]
    if args.platform:
        found = [i for i in found if args.platform in i.get("platforms", [])]
    for i in found[: args.limit]:
        extra = f" tốn:{i['cost']} {'/'.join(i['platforms'])}" if i.get("cost") else ""
        takes = f" nhận:{i['input']}" if i.get("input") else ""
        print(f"{i['id']} | {i['motif']} {i['role']} {i['energy']}{extra}{takes} | {clip(i.get('use', ''))}")
    if len(found) > args.limit:
        print(f"… còn {len(found) - args.limit} mục, lọc thêm hoặc dùng --limit")
    if not found:
        print("Không có mục nào khớp. Xem `motifs` để biết họ nào có vai trò nào.")
    if args.platform or args.cost:
        print("(block chưa có nhãn platform và cost nên không nằm trong lọc này)")
    return 0


# Bấm đúng nút Copy của thư viện, để mã trả về trùng với mã người dùng chép tay.
COPY_JS = """ids => {
  let out = null;
  window.copy = (text) => { out = text; };
  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const buttons = {};
  E.forEach((e, i) => { if (e.s === 'dot') buttons['fx:' + slug(e.n)] = document.querySelector('[data-copy="' + i + '"]'); });
  document.querySelectorAll('#blocks .blk[data-old]').forEach((b) => {
    buttons['block:' + slug(b.dataset.name)] = b.querySelector('[data-copyblk]'); });
  return Object.fromEntries(ids.map((id) => { out = null; if (buttons[id]) buttons[id].click(); return [id, out]; }));
}"""


async def copy_codes(browser, ids):
    page = await browser.new_page(viewport={"width": 1440, "height": 900})
    await page.goto((ROOT / "index.html").as_uri())
    await page.wait_for_timeout(1200)
    codes = await page.evaluate(COPY_JS, ids)
    await page.close()
    return codes


def usable(item_id, code, taste):
    """Thêm nhãn data-item (lint nhận ra mục) và thay token mặc định bằng token của hồ sơ."""
    if code.startswith("<!--"):  # block hoặc mục HTML/CSS
        if taste:
            tokens = (ROOT / "taste" / taste / "tokens.css").read_text(encoding="utf-8")
            code = re.sub(r"/\* Token của gu:[^\n]*\n:root\{[^\n]*\}\n", lambda _: tokens + "\n", code, count=1)
        return re.sub(r"(</style>\s*<[a-z]+)", rf'\1 data-item="{item_id}"', code, count=1)
    # không viết thẻ script trong chú thích: dán vào trang là script bị cắt ngang
    head = (f'// {item_id}: nạp tokens.css của gu, thêm canvas có data-item="{item_id}" và chiều cao,\n'
            "// rồi đặt mã này trong thẻ script, bọc bằng { } để ghép được nhiều mục trên một trang.\n"
            "// document.querySelector(\"canvas\") ở cuối: đổi thành đúng canvas của mục.\n")
    return head + code


# hàm phụ nằm ngoài core.js: mục nào gọi thì phải nạp thêm file chứa nó
HELPERS = ("textCells", "flowAngle", "hex3", "sampleGrid", "rot3", "draw3", "scrollP")


def linked(item_id, code):
    """Cách dùng ngắn cho trang nằm trong repo: nạp lib/ thay vì dán cả engine."""
    call = re.search(r'const st = run\(document\.querySelector\("canvas"\), (fx\w+)\((.*)\), \{pal:', code)
    if not call:
        sys.exit(f"{item_id} không phải mục canvas, bỏ --link")
    name, given = call.groups()
    sources = {f.name: f.read_text(encoding="utf-8") for f in sorted((ROOT / "lib").glob("*.js"))}

    def home(fn):
        return next((n for n, s in sources.items() if re.search(rf"^function {fn}\(", s, re.M)), None)

    text = sources[home(name)]
    start = text.index(f"function {name}(")
    body = text[start:text.index("\n}\n", start)]
    files = ["core.js", home(name)] + [home(h) for h in HELPERS if h != name and f"{h}(" in body]
    scripts = "".join(f'<script src="../lib/{f}"></script>\n' for f in dict.fromkeys(files))
    before = re.search(r"/\*(?:(?!\*/).)*\*/\s*\Z", text[:start], re.S)
    found = ([before.group()] if before else []) + re.findall(r"/\*.*?\*/", "\n".join(body.split("\n")[:3]), re.S)
    notes = [body.split("{")[0]] + [" ".join(c.split()) for c in found]
    return (f"<!-- {item_id}: đổi ../ theo vị trí trang, nạp tokens.css của gu trước -->\n"
            f'<canvas data-item="{item_id}" style="display:block;width:100%;height:320px"></canvas>\n{scripts}'
            f"<script>run(document.querySelector('[data-item=\"{item_id}\"]'), {name}({given}), "
            "{ pal: tastePal(['#000000', '#ffffff', '#ff6600']) });</script>\n"
            "<!-- " + " ".join(notes) + " -->")


def cmd_get(args):
    if args.id not in {i["id"] for i in dot_items()}:
        sys.exit(f"Không có mục Dot dùng được tên {args.id}. Tìm bằng `search`.")
    if args.taste and not (ROOT / "taste" / args.taste / "tokens.css").is_file():
        sys.exit(f"Không có hồ sơ gu {args.taste}")

    async def run():
        from playwright.async_api import async_playwright
        async with async_playwright() as p:
            browser = await p.chromium.launch()
            codes = await copy_codes(browser, [args.id])
            await browser.close()
        return codes[args.id]

    code = asyncio.run(run())
    if not code:
        sys.exit(f"Thư viện không có nút Copy cho {args.id}. Tạo lại data: python scripts/export-data.py")
    code = linked(args.id, code) if args.link else usable(args.id, code, args.taste)
    if args.out:
        Path(args.out).write_text(code, encoding="utf-8")
        print(f"Đã ghi {args.out} ({len(code)} ký tự). " + code.split("\n", 1)[0])
    else:
        print(code)
    return 0


def cmd_lint(args):
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import dml_lint
    return dml_lint.main(args)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("motifs").set_defaults(run=cmd_motifs)
    search = sub.add_parser("search")
    for flag in ("motif", "role", "energy", "platform", "cost", "input"):
        search.add_argument(f"--{flag}")
    search.add_argument("--limit", type=int, default=10)
    search.set_defaults(run=cmd_search)
    get = sub.add_parser("get")
    get.add_argument("id")
    get.add_argument("--taste")
    get.add_argument("--out")
    get.add_argument("--link", action="store_true", help="chỉ cách gọi, nạp lib/ của kho")
    get.set_defaults(run=cmd_get)
    lint = sub.add_parser("lint")
    lint.add_argument("target", nargs="*", help="trang .html, hoặc id mục khi dùng --items")
    lint.add_argument("--taste", required=True)
    lint.add_argument("--brief")
    lint.add_argument("--items", action="store_true", help="kiểm rào cứng cho từng mục Dot")
    lint.set_defaults(run=cmd_lint)
    args = parser.parse_args()
    return args.run(args)


if __name__ == "__main__":
    sys.exit(main())
