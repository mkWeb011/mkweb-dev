#!/usr/bin/env python3
"""
Per-page Open Graph images (master prompt §6) → public/og/<name>.png, 1200×630.

Run from web/:   python3 scripts/og-images.py
Needs Pillow (pip install pillow). Fonts: Inter if installed, else DejaVu.
Names follow lib/seo.ts ogNameFor(): "/" → home, "/work/idsa/" → work-idsa.
Titles come from src/content (regex, no TypeScript needed). Re-run after
adding a service or a case study, then commit the PNGs.
"""
from __future__ import annotations

import os
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
W, H = 1200, 630
# Projects hidden in src/content/work.ts (no case-study page → no OG image).
HIDDEN = {"newtarget", "mc-adventure", "diamond-rose-sanctuary", "summit-sre", "cz-finance"}
BG = (19, 19, 19)
INK = (236, 235, 230)
INK2 = (163, 162, 156)
BLUE = (91, 155, 255)

FONT_DIRS = [os.environ.get("OG_FONT_DIR", ""), "/usr/share/fonts/opentype/inter", "/usr/share/fonts/truetype/dejavu",
             "/Library/Fonts", "C:/Windows/Fonts"]


def font(names: list[str], size: int) -> ImageFont.FreeTypeFont:
    for d in FONT_DIRS:
        for n in names:
            p = Path(d) / n
            if d and p.exists():
                return ImageFont.truetype(str(p), size)
    return ImageFont.load_default(size)


TITLE = lambda s: font(["InterDisplay-SemiBold.otf", "Inter-SemiBold.otf", "DejaVuSans-Bold.ttf", "arialbd.ttf"], s)
MONO = lambda s: font(["DejaVuSansMono.ttf", "Menlo.ttc", "consola.ttf"], s)


def pages() -> list[tuple[str, str, str]]:
    """(name, kicker, title) for every page that gets its own image."""
    out = [
        ("home", "mkweb-dev · Marko Kostić", "WordPress & headless engineering for agencies and growing businesses"),
        ("book", "Book · Brief", "Book a 20-minute call or send a brief"),
        ("technical-audit", "Technical audit", "WordPress & WooCommerce audit — a written, prioritised fix plan"),
        ("services", "Services", "Build, migrate and run WordPress & headless sites"),
        ("work", "Work", "Case studies — agency, WooCommerce and migration work"),
        ("writing", "Writing", "Notes on WordPress, WooCommerce and headless builds"),
        ("about", "About", "Marko Kostić — senior WordPress & headless engineer"),
        ("process", "Process", "How a project runs — from brief to handover"),
    ]
    services = (ROOT / "src/content/services.ts").read_text(encoding="utf-8")
    for slug, title in re.findall(r"slug: '([a-z0-9-]+)',\s*\n\s*title: '([^']+)'", services):
        if slug != "technical-audit":
            out.append((slug, "Service", title))
    projects = (ROOT / "src/content/projects.ts").read_text(encoding="utf-8")
    for slug, name in re.findall(r"slug: '([a-z0-9-]+)',\s*\n\s*name: '([^']+)'", projects):
        if slug not in HIDDEN:
            out.append((f"work-{slug}", "Case study", name))
    # Articles written in the repo (docs/content/articles/*.md) → writing-<slug>.png
    art = ROOT.parent / "docs" / "content" / "articles"
    for md in sorted(art.glob("*.md")) if art.exists() else []:
        text = md.read_text(encoding="utf-8")
        slug = re.search(r"^slug: (.+)$", text, re.M)
        title = re.search(r"^title: (.+)$", text, re.M)
        if slug and title:
            out.append((f"writing-{slug.group(1).strip()}", "Writing", title.group(1).strip()))
    return out


def wrap(draw: ImageDraw.ImageDraw, text: str, f: ImageFont.FreeTypeFont, width: int) -> list[str]:
    lines, line = [], ""
    for word in text.split():
        test = f"{line} {word}".strip()
        if draw.textlength(test, font=f) <= width:
            line = test
        else:
            lines.append(line)
            line = word
    lines.append(line)
    return lines


def render(kicker: str, title: str) -> Image.Image:
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    # Quiet grid + one accent line: the site's look, no logo or photo.
    for x in range(0, W, 60):
        d.line([(x, 0), (x, H)], fill=(26, 26, 25))
    d.rectangle([(72, 92), (72 + 56, 96)], fill=BLUE)
    d.text((72, 118), kicker.upper(), font=MONO(24), fill=INK2)
    size = 72
    f = TITLE(size)
    lines = wrap(d, title, f, W - 160)
    while len(lines) > 3 and size > 44:
        size -= 6
        f = TITLE(size)
        lines = wrap(d, title, f, W - 160)
    y = 190
    for line in lines[:4]:
        d.text((72, y), line, font=f, fill=INK)
        y += int(size * 1.12)
    d.text((72, H - 84), "mkweb-dev.com", font=MONO(26), fill=INK)
    d.text((W - 72, H - 84), "NDA first · US · UK · EU · CA · UAE", font=MONO(22), fill=INK2, anchor="ra")
    return img


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    items = pages()
    for name, kicker, title in items:
        render(kicker, title).save(OUT / f"{name}.png", optimize=True)
    names = sorted(name for name, _, _ in items)
    manifest = ROOT / "src" / "content" / "og-images.ts"
    manifest.write_text(
        "/** GENERATED by scripts/og-images.py (`npm run og`) — names of the PNGs in public/og/. Do not edit. */\n"
        "export const OG_IMAGES: readonly string[] = [\n" + "".join(f"  '{n}',\n" for n in names) + "];\n",
        encoding="utf-8",
    )
    print(f"{len(items)} OG images → {OUT.relative_to(ROOT)} + {manifest.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
