#!/usr/bin/env python3
"""Check that taste/<name>/ follows the profile format. Usage: check_profile.py taste/ink [...]"""
import re
import sys
from pathlib import Path

REQUIRED = """ground surface ink ink-soft line accent action action-ink sans mono radius-control radius
fs-sm fs-body fs-lead fs-h3 fs-h2 fs-display weight-body weight-strong weight-display leading-body
leading-display track-body track-display space-1 space-2 space-3 space-4 space-5 space-6 space-7
maxw gutter ease dur-fast dur""".split()

# (text, ground, minimum WCAG ratio); canvas effects also need these three colours as #rrggbb
CONTRAST = [("ink", "ground", 4.5), ("ink", "surface", 4.5), ("ink-soft", "ground", 4.5),
            ("ink-soft", "surface", 4.5), ("action-ink", "action", 4.5), ("accent", "ground", 3.0)]


def luminance(hex_colour):
    channels = [int(hex_colour[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def contrast(a, b):
    hi, lo = sorted((luminance(a), luminance(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def check(folder):
    problems = []
    css_file, md_file = folder / "tokens.css", folder / "taste.md"
    needed = (css_file, md_file, folder / "signature.js", folder / "kit.css", folder / "landing.html")
    missing = [f"missing {f.name}" for f in needed if not f.is_file()]
    if missing:
        return missing

    css = re.sub(r"/\*.*?\*/", "", css_file.read_text(encoding="utf-8"), flags=re.S)
    tokens = {k: v.strip() for k, v in re.findall(r"--([\w-]+)\s*:\s*([^;]+);", css)}
    problems += [f"tokens.css: missing --{name}" for name in REQUIRED if name not in tokens]

    for name in (t for t in REQUIRED if t.startswith("fs-") and t in tokens):
        smallest = re.search(r"(\d+(?:\.\d+)?)px", tokens[name])
        if not smallest or float(smallest.group(1)) < 14:
            problems.append(f"tokens.css: --{name} must start at 14px or more, got {tokens[name]}")

    for text, ground, minimum in CONTRAST:
        pair = [tokens.get(text, ""), tokens.get(ground, "")]
        if not all(re.fullmatch(r"#[0-9a-fA-F]{6}", c) for c in pair):
            problems.append(f"tokens.css: --{text} and --{ground} must be #rrggbb")
        elif contrast(*pair) < minimum:
            problems.append(f"contrast --{text} on --{ground} is {contrast(*pair):.2f}, needs {minimum}")

    md = md_file.read_text(encoding="utf-8")
    front = re.match(r"---\n(.*?)\n---\n", md, flags=re.S)
    meta = dict(re.findall(r"^([\w-]+):\s*(.+)$", front.group(1), flags=re.M)) if front else {}
    problems += [f"taste.md: front matter needs '{k}'" for k in ("name", "mode", "source", "motif", "gradient") if k not in meta]
    if meta.get("name", folder.name) != folder.name:
        problems.append("taste.md: name must match the folder name")

    def bullets(title):
        section = re.search(rf"^## {title}\n(.*?)(?=^## |\Z)", md, flags=re.M | re.S)
        return re.findall(r"^- (.+)$", section.group(1), flags=re.M) if section else []

    rules, moves = bullets("Luật"), bullets("Bố cục")
    if not 3 <= len(moves) <= 4:
        problems.append(f"taste.md: '## Bố cục' needs 3-4 layout moves, found {len(moves)}")
    if not 3 <= len(rules) <= 6:
        problems.append(f"taste.md: '## Luật' needs 3-6 rules, found {len(rules)}")
    problems += [f"taste.md: rule without a number: {r}" for r in rules if not re.search(r"\d", r)]
    problems += [f"taste.md: missing '## {h}'" for h in ("Chữ ký", "Nên", "Tránh") if f"## {h}\n" not in md]
    return problems


def main(argv):
    if not argv:
        print(__doc__)
        return 2
    failed = False
    for arg in argv:
        problems = check(Path(arg).resolve())
        failed |= bool(problems)
        print(f"{arg}: " + ("ok" if not problems else "\n  " + "\n  ".join(problems)))
    return int(failed)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
