"""`dml.py lint`: đo trang đã render theo docs/composition-grammar.md. Phần đo trong trang ở lint-probe.js."""
import asyncio
import io
import json
import re
import sys
import tempfile
import unicodedata
from pathlib import Path

from PIL import Image, ImageChops
from playwright.async_api import async_playwright

import dml

ROOT = dml.ROOT
PROBE = Path(__file__).with_name("lint-probe.js")
HEIGHT = 900

HARD = ["no-stripe", "radius", "accent", "gradient", "glow", "min-text", "contrast", "overflow", "console",
        "reduced-motion", "no-js", "perf", "feedback", "a11y"]
SOFT = ["motif", "effects-per-screen", "effects-per-page", "motion", "rhythm", "grid", "type-scale"]
EMPTY_REASONS = ("cho đẹp", "cho ấn tượng", "cho hay", "cho vui", "cho nổi bật", "cho ngầu", "cho sinh động")


def load_taste(name):
    folder = ROOT / "taste" / name
    if not (folder / "tokens.css").is_file():
        sys.exit(f"Không có hồ sơ gu {name}")
    css = re.sub(r"/\*.*?\*/", "", (folder / "tokens.css").read_text(encoding="utf-8"), flags=re.S)
    tokens = {k: v.strip() for k, v in re.findall(r"--([\w-]+)\s*:\s*([^;]+);", css)}
    front = re.match(r"---\n(.*?)\n---\n", (folder / "taste.md").read_text(encoding="utf-8"), flags=re.S)
    meta = dict(re.findall(r"^([\w-]+):\s*(.+)$", front.group(1), flags=re.M)) if front else {}
    per_screen = int(meta.get("effects-per-screen", 1))
    per_page = int(meta.get("effects-per-page", 6))
    colours = "ground surface ink ink-soft line accent action action-ink".split()
    return {
        "name": name, "motif": meta.get("motif"), "per_screen": per_screen, "per_page": per_page,
        "sizes": [tokens[f"fs-{k}"] for k in "sm body lead h3 h2 display".split()],
        "audit": {"colors": {c: tokens[c] for c in colours}, "radii": [tokens["radius-control"], tokens["radius"]],
                  "gradient": meta.get("gradient", "false").strip() == "true"},
        "grid": {"maxw": tokens["maxw"], "gutter": tokens["gutter"], "gap": tokens["space-4"]},
    }


def read_brief(path):
    """Các dòng `Bất ngờ: phá <mã luật> vì <lý do>`. Trả (luật được khai -> lý do, lỗi khai báo)."""
    declared, errors = {}, []
    if not path:
        return declared, errors
    text = unicodedata.normalize("NFC", Path(path).read_text(encoding="utf-8-sig"))
    for line in text.splitlines():
        match = re.match(r"^\s*(?:[-*>]\s*)?\**Bất ngờ\**\s*:\s*(.*)$", line)
        if not match:
            continue
        body = re.match(r"phá\s+`?([a-z0-9-]+)`?\s+vì\s+(.+)$", match.group(1).strip())
        if not body:
            errors.append(f"dòng khai báo sai dạng `Bất ngờ: phá <mã luật> vì <lý do>`: {line.strip()}")
            continue
        rule, reason = body.group(1), body.group(2).strip().rstrip(".")
        if rule in HARD:
            errors.append(f"{rule} là rào cứng, không khai báo phá được")
        elif rule not in SOFT:
            errors.append(f"không có luật mềm tên {rule} (có: {', '.join(SOFT)})")
        elif reason.lower() in EMPTY_REASONS or len(reason.split()) < 4:
            errors.append(f"{rule}: lý do phải lấy từ nội dung, không phải '{reason}'")
        else:
            declared[rule] = reason
    if len(declared) > 2:
        errors.append(f"khai báo {len(declared)} luật, tối đa 2")
    return declared, errors


class Report:
    def __init__(self):
        self.hard = {}   # luật -> {mô tả: số lần}
        self.soft = {}   # luật -> (mô tả, vượt trần)

    def add(self, rule, hits, note=""):
        bucket = self.hard.setdefault(rule, {})
        for hit in hits:
            key = f"{hit['el']} {hit['why']}{note}"
            bucket[key] = bucket.get(key, 0) + 1
        if not bucket:
            del self.hard[rule]

    def render(self, declared, brief_errors, measured=""):
        errors, noted, passed = [], [], []
        for message in brief_errors:
            errors.append(f"khai báo: {message}")
        for rule in HARD:
            if rule not in self.hard:
                passed.append(rule)
                continue
            found = list(self.hard[rule])
            more = f" (+{len(found) - 3} chỗ khác)" if len(found) > 3 else ""
            errors.append(f"{rule}: " + "; ".join(found[:3]) + more)
        for rule in SOFT:
            if rule not in self.soft:
                passed.append(rule)
                continue
            detail, over = self.soft[rule]
            if over:
                errors.append(f"{rule}: {detail} — vượt trần")
            elif rule in declared:
                noted.append(f"{rule}: {detail} — đã khai báo vì {declared[rule]}")
            else:
                errors.append(f"{rule}: {detail} — không khai báo")
        unused = [r for r in declared if r not in self.soft]
        lines = [f"LỖI ({len(errors)})"] + [f"  {e}" for e in errors] if errors else []
        lines += ["GHI NHẬN"] + [f"  {n}" for n in noted] if noted else []
        lines += [f"  khai báo phá {r} nhưng trang không phá" for r in unused]
        lines.append("QUA: " + ", ".join(passed) if passed else "QUA: không luật nào")
        if measured:
            lines.append(measured)
        lines.append("KẾT QUẢ: " + ("không đạt" if errors else "đạt"))
        return "\n".join(lines), bool(errors)


async def open_page(browser, url, width, report, height=HEIGHT, wait=3000, **options):
    context = await browser.new_context(viewport={"width": width, "height": height}, **options)
    await context.add_init_script(path=str(PROBE))
    page = await context.new_page()

    def console(message):
        if message.type == "error":
            report.add("console", [{"el": "console", "why": message.text.splitlines()[0][:140]}])

    page.on("console", console)
    page.on("pageerror", lambda e: report.add("console", [{"el": "script", "why": str(e).splitlines()[0][:140]}]))
    await page.goto(url, wait_until="load")
    await page.wait_for_timeout(wait)
    if options.get("java_script_enabled") is False:
        await page.evaluate(PROBE.read_text(encoding="utf-8"))
    return context, page


async def page_height(page):
    return await page.evaluate("Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)")


async def scroll_through(page):
    """Cuộn hết trang một lần để mọi khối hiện-khi-cuộn đã hiện."""
    height, y = await page_height(page), 0
    while y < min(height, 60000):
        await page.evaluate(f"scrollTo({{top:{y}, behavior:'instant'}})")
        await page.wait_for_timeout(120)
        y += HEIGHT * 3 // 4
    await page.evaluate("scrollTo({top:0, behavior:'instant'})")
    await page.wait_for_timeout(1000)


async def screens(page, step=0.75, limit=45):
    height, view = await page_height(page), page.viewport_size["height"]
    last = max(0, height - view)
    positions = list(range(0, last, int(view * step))) + [last]
    if len(positions) > limit:
        positions = [round(i * last / (limit - 1)) for i in range(limit)]
    return positions


async def goto_y(page, y, wait):
    await page.evaluate(f"scrollTo({{top:{y}, behavior:'instant'}})")
    await page.wait_for_timeout(wait)


def luminance(rgb):
    channels = [v / 255 for v in rgb[:3]]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def ratio(a, b):
    hi, lo = sorted((luminance(a), luminance(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


async def check_contrast(page, report, width):
    targets = await page.evaluate("__dml.contrastTargets()")
    if not targets:
        return
    await page.evaluate("__dml.hideText(true)")
    shot = Image.open(io.BytesIO(await page.screenshot(scale="css"))).convert("RGB")
    await page.evaluate("__dml.hideText(false)")
    for target in targets:
        left, top, right, bottom = (int(v) for v in target["rect"])
        if right - left < 4 or bottom - top < 4:
            continue
        crop = shot.crop((left, top, right, bottom))
        crop.thumbnail((40, 24), Image.NEAREST)
        *colour, alpha = target["color"]
        ratios = sorted(
            ratio([c * alpha + b * (1 - alpha) for c, b in zip(colour, back)], back) for back in crop.getdata())
        low = ratios[len(ratios) * 15 // 100]  # chịu được vài chấm trang trí lẻ phía sau chữ
        need = 3.0 if target["large"] else 4.5
        if low < need - 0.05:
            report.add("contrast", [{"el": target["el"], "why": f"“{target['text']}” {low:.1f}:1, cần {need}:1"}],
                       f" @{width}")


async def check_sizes(page, report, taste, width, off_scale):
    texts = await page.evaluate("__dml.texts()")
    allowed = await page.evaluate(
        "v => v.map(s => { const d = document.createElement('div'); d.style.fontSize = s; document.body.appendChild(d);"
        " const n = parseFloat(getComputedStyle(d).fontSize); d.remove(); return n; })", taste["sizes"])
    for t in texts:
        if t["size"] < 13.9:
            report.add("min-text", [{"el": t["el"], "why": f"{t['size']}px “{t['text']}”"}], f" @{width}")
        elif not t["art"] and not any(abs(t["size"] - a) <= 0.6 for a in allowed):
            off_scale.setdefault(width, {}).setdefault(round(t["size"]), t["el"])


async def check_focus(page, report):
    await page.evaluate("scrollTo(0,0)")
    await page.add_style_tag(content="*{transition:none!important}")
    for _ in range(25):
        await page.keyboard.press("Tab")
        hit = await page.evaluate("__dml.focusCheck()")
        if hit:
            report.add("a11y", [hit])


async def walk_motion(page, report):
    """Đi từng màn: cái gì tự chạy, cái gì gắn với cuộn, canvas nào vẫn vẽ khi khuất."""
    seen, screen_max, by_section = {}, (0, []), {}
    last = max(0, await page_height(page) - HEIGHT)
    for y in await screens(page):
        await goto_y(page, y, 1200)
        a = await page.evaluate("__dml.sample()")
        await page.evaluate("__dml.resetDraws()")
        await page.wait_for_timeout(700)
        b = await page.evaluate("__dml.sample()")
        moved = {int(k) for k in b if k in a and a[k] != b[k]}
        here = await page.evaluate("m => __dml.units(m)", list(moved))
        if last:
            await goto_y(page, y + 120 if y + 120 <= last else y - 120, 450)
            c = await page.evaluate("__dml.sample()")
            await goto_y(page, y, 450)
            d = await page.evaluate("__dml.sample()")
            # gắn với cuộn: đổi khi cuộn đi và trở lại khi cuộn về (hiện-một-lần thì không trở lại)
            linked = {int(k) for k in b if k in c and k in d and b[k][:6] != c[k][:6] and b[k][:6] == d[k][:6]}
            if linked - moved:
                here = await page.evaluate("m => __dml.units(m)", list(moved | linked))
        report.add("perf", here["off"])
        units = here["units"]
        for unit in units:
            seen[unit["key"]] = unit
            if unit["section"]:
                by_section.setdefault(unit["section"], set()).add(unit["key"])
        if len(units) > screen_max[0]:
            screen_max = (len(units), [u["key"] for u in units], y)
        await check_contrast(page, report, 1440)
    return seen, screen_max, by_section


def source_calls(path):
    """Lời gọi fxTên(...) trong script của trang (bỏ định nghĩa hàm và thư viện lib/ của kho)."""
    html = path.read_text(encoding="utf-8", errors="replace")
    sources = re.findall(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", html, flags=re.S | re.I)
    for src in re.findall(r"<script[^>]*\bsrc=[\"']([^\"']+)[\"']", html, flags=re.I):
        file = (path.parent / src.split("?")[0]).resolve()
        if file.is_file() and ROOT / "lib" not in file.parents:
            sources.append(file.read_text(encoding="utf-8", errors="replace"))
    calls = []
    for code in sources:
        for match in re.finditer(r"(?<!function )(?<![\w.])(fx[A-Z]\w*)\(", code):
            calls.append((match.group(1), code[match.end(): match.end() + 300]))
    return calls


async def library_effects(browser):
    """Tên hàm hiệu ứng của thư viện -> các mục Dot dùng hàm đó."""
    page = await browser.new_page()
    await page.goto((ROOT / "index.html").as_uri())
    await page.wait_for_timeout(500)
    rows = await page.evaluate(
        "E.filter(e => e.s === 'dot' && e.f).map(e => ['fx:' + norm(e.n).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),"
        " e.f.name, e.a.map(a => JSON.stringify(a)).join(', ')])")
    await page.close()
    effects = {}
    for item, name, args in rows:
        effects.setdefault(name, []).append((item, args))
    return effects


def identify(name, args, effects):
    """Mục nào đang được gọi. Một hàm có thể sinh nhiều mục, nên so tham số khi các mục khác họ."""
    entries = effects.get(name, [])
    squash = lambda s: re.sub(r"[\s\"']", "", s or "")
    given = squash(args)
    for item, known in entries:
        if known and given.startswith(squash(known)):
            return item
    return entries[0][0] if entries and len({dml_tags(i).get("motif") for i, _ in entries}) == 1 else None


_TAGS = {}


def dml_tags(item):
    if not _TAGS:
        _TAGS.update({i["id"]: i for i in dml.dot_items()})
    return _TAGS.get(item, {})


async def check_motif(page, path, browser, report, taste):
    effects = await library_effects(browser)
    families, items = {}, set()
    for d in await page.evaluate("__dml.effectsDeclared()"):
        item = d["item"] or (identify(d["fx"], (d["args"] or "").strip("[]"), effects) if d["fx"] else None)
        if item:
            items.add(item)
        if d["signature"] or d["ornament"]:
            families.setdefault(taste["motif"], set()).add("hero" if d["signature"] else "hoạ tiết phụ")
        if d["motif"]:
            families.setdefault(d["motif"], set()).add("khai báo")
    for name, args in source_calls(path):
        item = identify(name, args, effects)
        if item:
            items.add(item)
    for item in items:
        tags = dml_tags(item)
        if tags:
            families.setdefault(tags["motif"], set()).add(tags["role"])
    families.pop(None, None)
    names = ", ".join(f"{m} ({'/'.join(sorted(r))})" for m, r in sorted(families.items()))
    if not families:
        report.soft["motif"] = ("không nhận ra họ hoạ tiết nào (mục của kho cần data-item)", False)
    elif len(families) > 1:
        report.soft["motif"] = (f"{len(families)} họ: {names}", len(families) > 2)
    elif len(next(iter(families.values()))) < 2:
        report.soft["motif"] = (f"{names} chỉ có 1 vai trò, cần ít nhất 2", False)
    return items


async def check_reduced(browser, url, report, width=1440):
    context, page = await open_page(browser, url, width, report, reduced_motion="reduce")
    await scroll_through(page)
    for y in await screens(page, step=1.0, limit=30):
        await goto_y(page, y, 900)
        timers = [page.locator("[role=timer], time")]
        first = Image.open(io.BytesIO(await page.screenshot(scale="css", mask=timers))).convert("RGB")
        await page.wait_for_timeout(700)
        second = Image.open(io.BytesIO(await page.screenshot(scale="css", mask=timers))).convert("RGB")
        mask = ImageChops.difference(first, second).convert("L").point(lambda v: 255 if v > 24 else 0)
        box = mask.getbbox()
        if box and mask.histogram()[255] > 40:
            at = await page.evaluate(
                "([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName.toLowerCase() +"
                " (e.id ? '#' + e.id : '') + [...e.classList].slice(0, 2).map(c => '.' + c).join('') : 'trang'; }",
                [(box[0] + box[2]) // 2, (box[1] + box[3]) // 2])
            report.add("reduced-motion", [{"el": at, "why": "vẫn tự chuyển động"}])
        for canvas in await page.evaluate("__dml.blankCanvases()"):
            if dml_tags(canvas["item"]).get("role") not in ("transition", "cursor"):
                report.add("reduced-motion", [{"el": canvas["item"] or canvas["el"], "why": "canvas trống"}])
    state = await page.evaluate("__dml.contentState()")  # sau khi đã cuộn hết trang
    report.add("reduced-motion", [{"el": h["el"], "why": f"chữ không hiện: “{h['text'][:30]}”"}
                                  for h in state["hidden"][:6]])
    await context.close()


async def check_no_js(browser, url, report, with_js):
    context, page = await open_page(browser, url, 1440, Report(), wait=1200, java_script_enabled=False)
    state = await page.evaluate("__dml.contentState()")
    await context.close()
    shown = {s["text"] for s in with_js["seen"]}
    report.add("no-js", [{"el": h["el"], "why": f"chữ bị giấu khi tắt JS: “{h['text'][:30]}”"}
                         for h in state["hidden"] if h["text"] in shown])
    length = lambda items: sum(len(i["text"]) for i in items)
    if length(with_js["seen"]) > 200 and length(state["seen"]) < 0.6 * length(with_js["seen"]):
        report.add("no-js", [{"el": "trang", "why":
                              f"tắt JS chỉ còn {length(state['seen'])}/{length(with_js['seen'])} ký tự nhìn thấy"}])


async def check_dpr(browser, url, report):
    context, page = await open_page(browser, url, 1440, report, wait=1500, device_scale_factor=3)
    report.add("perf", await page.evaluate("__dml.dpr()"))
    await context.close()


def add_audit(report, audit):
    for rule, key in (("radius", "radius"), ("accent", "colors"), ("gradient", "gradient"), ("glow", "glow"),
                      ("no-stripe", "stripe"), ("perf", "perf"), ("feedback", "feedback"), ("a11y", "names")):
        hits = audit[key]
        if rule == "accent":
            hits = [{"el": h["el"], "why": f"màu ngoài token {h['why']}"} for h in hits]
        if rule == "radius":
            hits = [{"el": h["el"], "why": f"bo {h['why']}"} for h in hits]
        report.add(rule, hits)


def judge_soft(report, taste, off_scale, motion, layout, items):
    seen, screen_max, by_section = motion
    per_screen, per_page = taste["per_screen"], taste["per_page"]
    if screen_max[0] > per_screen:
        report.soft["effects-per-screen"] = (
            f"{screen_max[0]} hiệu ứng trong một màn (mức {per_screen}) ở y={screen_max[2]}: {', '.join(screen_max[1][:5])}",
            screen_max[0] > 2 * per_screen)
    total = max(len(seen), len(items))
    if total > per_page:
        report.soft["effects-per-page"] = (
            f"{total} hiệu ứng khác nhau (mức {per_page}): {', '.join(sorted(seen)[:8])}", total > 2 * per_page)
    busy = {s: u for s, u in by_section.items() if len(u) > 1}
    if busy:
        section, units = max(busy.items(), key=lambda kv: len(kv[1]))
        report.soft["motion"] = (f"{len(busy)} section có hơn 1 chuyển động, nhiều nhất {section}: {len(units)}",
                                 len(units) > 2)
    runs, run = [], []
    for s in layout["signatures"]:
        run = run + [s] if run and s["sig"] == run[-1]["sig"] and s["sig"] else [s]
        runs.append(run)
    longest = max(runs, key=len, default=[])
    if len(longest) > 2:
        report.soft["rhythm"] = (f"{len(longest)} section liền nhau cùng bố cục, từ {longest[0]['el']}",
                                 len(longest) > 4)
    off = layout["off"]
    if off:
        report.soft["grid"] = (f"{len(off)} khối lệch lưới 12 cột: " +
                               "; ".join(f"{o['el']} {o['why']}" for o in off[:3]), len(off) > 2)
    if off_scale:
        width, sizes = max(off_scale.items(), key=lambda kv: len(kv[1]))
        report.soft["type-scale"] = (
            f"{len(sizes)} cỡ ngoài thang @{width}: " +
            ", ".join(f"{s}px ({sizes[s]})" for s in sorted(sizes)[:6]), len(sizes) > 2)


async def lint_page(path, taste, declared):
    url, report, off_scale = path.as_uri(), Report(), {}
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context, page = await open_page(browser, url, 1440, report)
        await scroll_through(page)
        audit = await page.evaluate("c => __dml.audit(c)", taste["audit"])
        add_audit(report, audit)
        await check_sizes(page, report, taste, 1440, off_scale)
        layout = await page.evaluate("c => __dml.layout(c)", taste["grid"])
        with_js = await page.evaluate("__dml.contentState()")
        report.add("overflow", await page.evaluate("__dml.overflow()"), " @1440")
        motion = await walk_motion(page, report)
        items = await check_motif(page, path, browser, report, taste)
        report.add("a11y", await page.evaluate("__dml.paste()"))
        await check_focus(page, report)
        await context.close()

        for width in (375, 768, 1024):
            context, page = await open_page(browser, url, width, report, wait=2500)
            await scroll_through(page)
            report.add("overflow", await page.evaluate("__dml.overflow()"), f" @{width}")
            await check_sizes(page, report, taste, width, off_scale)
            if width == 375:
                for y in await screens(page, step=1.0, limit=40):
                    await goto_y(page, y, 700)
                    await check_contrast(page, report, width)
            await context.close()

        await check_dpr(browser, url, report)
        await check_reduced(browser, url, report)
        await check_no_js(browser, url, report, with_js)
        await browser.close()
    judge_soft(report, taste, off_scale, motion, layout, items)
    measured = (f"đo được: {len(audit['radii'])} giá trị bo góc, "
                f"{len(set().union(*off_scale.values()) if off_scale else [])} cỡ chữ ngoài thang, "
                f"{len(audit['accents'])} màu nhấn ngoài token, {max(len(motion[0]), len(items))} hiệu ứng, "
                f"tối đa {motion[1][0]} mỗi màn")
    return report.render(declared[0], declared[1], measured)


def item_page(folder, item, code, taste):
    """Trang tối thiểu chỉ chứa một mục, để kiểm rào cứng cho riêng mục đó."""
    tokens = (ROOT / "taste" / taste / "tokens.css").as_uri()
    code = dml.usable(item, code, taste)
    if code.startswith("<!--"):
        body = code
    else:
        body = (f'<canvas data-item="{item}" aria-hidden="true" style="display:block;width:100%;height:400px"></canvas>\n'
                f"<script>{{\n{code}\n}}</script>")
    html = ('<!doctype html><html lang="vi"><head><meta charset="utf-8"><link rel="icon" href="data:,">'
            f'<meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="{tokens}">'
            "<style>body{margin:0;background:var(--ground);color:var(--ink);font-family:var(--sans)}</style></head>"
            f"<body>{body}</body></html>")
    path = Path(folder) / (item.replace(":", "-") + ".html")
    path.write_text(html, encoding="utf-8")
    return path


async def lint_item(browser, path, item, taste):
    url, report = path.as_uri(), Report()
    context, page = await open_page(browser, url, 1440, report, wait=1500)
    add_audit(report, await page.evaluate("c => __dml.audit(c)", taste["audit"]))
    await check_sizes(page, report, taste, 1440, {})
    await check_contrast(page, report, 1440)
    report.add("a11y", await page.evaluate("__dml.paste()"))
    await check_focus(page, report)
    await context.close()
    context, page = await open_page(browser, url, 375, report, wait=900)
    report.add("overflow", await page.evaluate("__dml.overflow()"), " @375")
    await check_sizes(page, report, taste, 375, {})
    await check_contrast(page, report, 375)
    await context.close()
    await check_dpr(browser, url, report)
    await check_reduced(browser, url, report)
    return item, report


async def lint_items(ids, taste):
    known = [i["id"] for i in dml.dot_items()]
    ids = ids or known
    unknown = [i for i in ids if i not in known]
    if unknown:
        sys.exit(f"Không có mục: {', '.join(unknown)}")
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        codes = await dml.copy_codes(browser, ids)
        gate = asyncio.Semaphore(4)

        async def one(folder, item):
            async with gate:
                path = item_page(folder, item, codes[item], taste["name"])
                return await lint_item(browser, path, item, taste)

        with tempfile.TemporaryDirectory() as folder:
            results = await asyncio.gather(*(one(folder, i) for i in ids if codes[i]))
        await browser.close()
    failed = [(i, r) for i, r in results if r.hard]
    lines = [f"{item} | {rule}: {next(iter(hits))}" + (f" (+{len(hits) - 1})" if len(hits) > 1 else "")
             for item, report in failed for rule, hits in report.hard.items()]
    missing = [i for i in ids if not codes[i]]
    lines += [f"{i} | không lấy được mã" for i in missing]
    lines.append(f"KẾT QUẢ gu {taste['name']}: {len(results) - len(failed)}/{len(ids)} mục qua rào cứng")
    return "\n".join(lines), bool(failed or missing)


def main(args):
    taste = load_taste(args.taste)
    if args.items:
        text, failed = asyncio.run(lint_items(args.target, taste))
    else:
        if len(args.target) != 1 or not Path(args.target[0]).is_file():
            sys.exit("Cần đúng 1 file .html")
        text, failed = asyncio.run(lint_page(Path(args.target[0]).resolve(), taste, read_brief(args.brief)))
    print(text)
    return 1 if failed else 0
