#!/usr/bin/env python3
"""
Featured images for articles written in the repo (docs/content/articles/*.md).

Each cover is abstract on purpose: a network constellation in the brand style
(dark ground, a coloured glow per topic cluster, one green node from the logo),
plus the cluster label. No title text, so it never repeats the H1 above it.

Run from web/:  python3 scripts/blog-covers.py
Writes public/blog-covers/<slug>.webp (1600x900) and src/content/blog-covers.ts.
An image uploaded in Sanity (Main image) always wins over these.
"""
from __future__ import annotations

import hashlib
import io
import math
import random
import re
import subprocess
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT.parent / "docs" / "content" / "articles"
OUT = ROOT / "public" / "blog-covers"
MANIFEST = ROOT / "src" / "content" / "blog-covers.ts"
W, H = 1600, 900

# cluster → (glow colour, label)
CLUSTERS = {
    "white-label": ("#2f6bff", "WHITE-LABEL", "WL"),
    "woocommerce": ("#7b5cff", "WOOCOMMERCE", "WOO"),
    "integrations": ("#16a3b8", "INTEGRATIONS", "API"),
    "technical-seo": ("#e0a030", "TECHNICAL SEO", "SEO"),
    "wordpress": ("#3a8dde", "WORDPRESS", "WP"),
    "accessibility": ("#36b37e", "ACCESSIBILITY", "A11Y"),
    "migrations": ("#d9644a", "MIGRATIONS", "MIG"),
    "headless": ("#9b6bff", "HEADLESS", "HL"),
}


def svg_for(slug: str, cluster: str) -> str:
    colour, label, code = CLUSTERS.get(cluster, ("#2f6bff", cluster.upper() or "BLOG", "MK"))
    rnd = random.Random(int(hashlib.sha1(slug.encode()).hexdigest()[:8], 16))
    # nodes: a loose cloud on the right two thirds
    nodes = []
    while len(nodes) < 22:
        x, y = rnd.uniform(560, 1520), rnd.uniform(90, 810)
        if all(math.hypot(x - a, y - b) > 95 for a, b in nodes):
            nodes.append((x, y))
    edges = set()
    for i, (x, y) in enumerate(nodes):
        near = sorted(range(len(nodes)), key=lambda j: math.hypot(nodes[j][0] - x, nodes[j][1] - y))[1:4]
        for j in near:
            edges.add(tuple(sorted((i, j))))
    green = rnd.randrange(len(nodes))
    gx, gy = nodes[green]
    lines = "".join(
        f'<line x1="{nodes[a][0]:.0f}" y1="{nodes[a][1]:.0f}" x2="{nodes[b][0]:.0f}" y2="{nodes[b][1]:.0f}" '
        f'stroke="#ECEAE4" stroke-opacity="{0.18 if rnd.random() < 0.35 else 0.42}" stroke-width="2"/>'
        for a, b in sorted(edges)
    )
    dots = "".join(
        f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([5, 6, 7, 9])}" fill="#ECEAE4" fill-opacity="0.9"/>'
        for i, (x, y) in enumerate(nodes) if i != green
    )
    grid = "".join(f'<line x1="{x}" y1="0" x2="{x}" y2="{H}" stroke="#ffffff" stroke-opacity="0.035"/>' for x in range(0, W, 100))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
  <radialGradient id="g" cx="{gx:.0f}" cy="{gy:.0f}" r="760" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="{colour}" stop-opacity="0.55"/>
    <stop offset="0.55" stop-color="{colour}" stop-opacity="0.12"/>
    <stop offset="1" stop-color="#131313" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="dot" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#5BE38F" stop-opacity="0.9"/>
    <stop offset="1" stop-color="#5BE38F" stop-opacity="0"/>
  </radialGradient>
</defs>
<rect width="{W}" height="{H}" fill="#131313"/>
<rect width="{W}" height="{H}" fill="url(#g)"/>
{grid}
{lines}
{dots}
<circle cx="{gx:.0f}" cy="{gy:.0f}" r="46" fill="url(#dot)"/>
<circle cx="{gx:.0f}" cy="{gy:.0f}" r="12" fill="#5BE38F"/>
<g fill="none" stroke="#ECEAE4" stroke-width="10" stroke-opacity="0.9">
  <path d="M150 300 L96 330 V570 L150 600"/>
  <path d="M330 300 L384 330 V570 L330 600"/>
</g>
<text x="240" y="{450 + (58 if len(code) < 4 else 44) // 3}" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="bold" font-size="{88 if len(code) < 4 else 66}" fill="#ECEAE4">{code}</text>
<rect x="96" y="96" width="56" height="6" fill="{colour}"/>
<text x="96" y="760" font-family="DejaVu Sans Mono, monospace" font-size="30" letter-spacing="4" fill="#ECEAE4" fill-opacity="0.85">{label}</text>
<text x="96" y="806" font-family="DejaVu Sans Mono, monospace" font-size="24" letter-spacing="2" fill="#ECEAE4" fill-opacity="0.45">mkweb-dev.com / blog</text>
</svg>'''


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    slugs = []
    for p in sorted(ART.glob("*.md")):
        raw = p.read_text(encoding="utf-8")
        slug = re.search(r"^slug:\s*(.+)$", raw, re.M).group(1).strip()
        cm = re.search(r"^cluster:\s*(.+)$", raw, re.M)
        cluster = cm.group(1).strip() if cm else ""
        png = subprocess.run(["rsvg-convert", "-w", str(W), "-h", str(H)], input=svg_for(slug, cluster).encode(), capture_output=True, check=True).stdout
        Image.open(io.BytesIO(png)).convert("RGB").save(OUT / f"{slug}.webp", "WEBP", quality=82, method=4)
        slugs.append(slug)
    MANIFEST.write_text(
        "// Generated by scripts/blog-covers.py — do not edit by hand.\n"
        "/** Articles that have a generated cover in public/blog-covers/<slug>.webp (1600x900). */\n"
        f"export const BLOG_COVERS: readonly string[] = {slugs!r};\n".replace("'", "'"),
        encoding="utf-8",
    )
    print(f"{len(slugs)} covers → public/blog-covers + src/content/blog-covers.ts")


if __name__ == "__main__":
    main()
