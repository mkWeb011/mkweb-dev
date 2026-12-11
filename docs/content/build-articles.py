#!/usr/bin/env python3
"""
Markdown articles (docs/content/articles/*.md) → Sanity NDJSON (docs/content/posts.ndjson).

Run from the repo root:  python3 docs/content/build-articles.py
Then import:             cd studio && npx sanity dataset import ../docs/content/posts.ndjson production --replace

Format of an article file:
  front matter (title, slug, seoTitle, seoDescription, cluster, relatedService, publishedAt, excerpt, answerFirst)
  body: "## " H2, "### " H3, "- " bullets, "1. " numbered, blank line = new paragraph,
        **bold**, `code`, [text](url)
  "## FAQ"     → Q: / A: lines  → post.faqs   (FAQPage schema)
  "## Sources" → "- Title | URL" → post.sources (citations)
Links: https URLs or site paths (/blog/...). draft: true → Sanity draft.
Checks: no em dashes, answerFirst 40–60 words, seoTitle + " | mkweb-dev" ≤ 60, seoDescription ≤ 155, every link https.
"""
from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "articles"
OUT = HERE / "posts.ndjson"

INLINE = re.compile(r"\*\*(.+?)\*\*|`(.+?)`|\[(.+?)\]\((https?://[^)]+|/[^)\s]*)\)")


def key(*parts: str) -> str:
    return hashlib.sha1("|".join(parts).encode()).hexdigest()[:12]


def spans(text: str, bkey: str) -> tuple[list[dict], list[dict]]:
    children, defs, pos, i = [], [], 0, 0
    for m in INLINE.finditer(text):
        if m.start() > pos:
            children.append({"_type": "span", "_key": key(bkey, str(i)), "text": text[pos:m.start()], "marks": []}); i += 1
        if m.group(1) is not None:
            children.append({"_type": "span", "_key": key(bkey, str(i)), "text": m.group(1), "marks": ["strong"]})
        elif m.group(2) is not None:
            children.append({"_type": "span", "_key": key(bkey, str(i)), "text": m.group(2), "marks": ["code"]})
        else:
            dk = key(bkey, "link", str(i))
            defs.append({"_type": "link", "_key": dk, "href": m.group(4)})
            children.append({"_type": "span", "_key": key(bkey, str(i)), "text": m.group(3), "marks": [dk]})
        i += 1
        pos = m.end()
    if pos < len(text):
        children.append({"_type": "span", "_key": key(bkey, str(i)), "text": text[pos:], "marks": []})
    return children, defs


def block(text: str, style: str, n: int, slug: str, list_item: str | None = None) -> dict:
    bkey = key(slug, str(n))
    children, defs = spans(text, bkey)
    b = {"_type": "block", "_key": bkey, "style": style, "markDefs": defs, "children": children}
    if list_item:
        b["listItem"] = list_item
        b["level"] = 1
    return b


def parse(path: Path) -> dict:
    raw = path.read_text(encoding="utf-8")
    _, fm, body = raw.split("---\n", 2)
    meta = {}
    for line in fm.strip().splitlines():
        k, v = line.split(":", 1)
        meta[k.strip()] = v.strip()
    slug = meta["slug"]

    main, _, rest = body.partition("\n## FAQ\n")
    faq_part, _, src_part = rest.partition("\n## Sources\n")

    blocks, para, n = [], [], 0

    def flush():
        nonlocal para, n
        if para:
            blocks.append(block(" ".join(para), "normal", n, slug)); n += 1
            para = []

    table = []

    def flush_table():
        nonlocal table, n
        if table:
            rows = [r for r in table if not re.match(r"^\|[\s\-:|]+\|$", r)]
            blocks.append({"_type": "table", "_key": key(slug, "t", str(n)), "rows": [
                {"_type": "row", "_key": key(slug, "t", str(n), str(i)),
                 "cells": [c.strip().replace("**", "") for c in r.strip().strip("|").split("|")]}
                for i, r in enumerate(rows)]})
            n += 1
            table = []

    for line in main.strip().splitlines():
        s = line.strip()
        if s.startswith("|"):
            flush(); table.append(s); continue
        flush_table()
        if not s:
            flush(); continue
        if s.startswith("### "):
            flush(); blocks.append(block(s[4:], "h3", n, slug)); n += 1
        elif s.startswith("## "):
            flush(); blocks.append(block(s[3:], "h2", n, slug)); n += 1
        elif s.startswith("- "):
            flush(); blocks.append(block(s[2:], "normal", n, slug, "bullet")); n += 1
        elif re.match(r"^\d+\. ", s):
            flush(); blocks.append(block(re.sub(r"^\d+\. ", "", s), "normal", n, slug, "number")); n += 1
        else:
            para.append(s)
    flush()
    flush_table()

    faqs, q = [], None
    for line in faq_part.strip().splitlines():
        if line.startswith("Q: "):
            q = line[3:].strip()
        elif line.startswith("A: ") and q:
            faqs.append({"_type": "faq", "_key": key(slug, "faq", q), "q": q, "a": line[3:].strip()}); q = None

    sources = []
    for line in src_part.strip().splitlines():
        if line.startswith("- ") and " | " in line:
            title, url = line[2:].rsplit(" | ", 1)
            sources.append({"_type": "source", "_key": key(slug, "src", url), "title": title.strip(), "url": url.strip()})

    # draft: true in front matter → imported as a Sanity draft (drafts.post-<slug>), not live until published.
    draft = meta.get("draft", "").lower() == "true"
    doc = {
        "_id": f"drafts.post-{slug}" if draft else f"post-{slug}",
        "_type": "post",
        "title": meta["title"],
        "slug": {"_type": "slug", "current": slug},
        "excerpt": meta["excerpt"],
        "answerFirst": meta["answerFirst"],
        "cluster": meta["cluster"],
        "relatedService": meta["relatedService"],
        "publishedAt": meta["publishedAt"],
        "updatedAt": meta["publishedAt"],
        "seoTitle": meta["seoTitle"],
        "seoDescription": meta["seoDescription"],
        "body": blocks,
        "faqs": faqs,
        "sources": sources,
    }
    check(doc)
    return doc


def check(doc: dict) -> None:
    errs = []
    words = len(doc["answerFirst"].split())
    if not 40 <= words <= 60:
        errs.append(f"answerFirst has {words} words (40–60)")
    if len(doc["seoTitle"] + " | mkweb-dev") > 60:
        errs.append("seoTitle too long")
    if len(doc["excerpt"]) > 200:
        errs.append(f"excerpt {len(doc['excerpt'])} chars (≤200, Studio validation)")
    if len(doc["title"]) > 90:
        errs.append(f"title {len(doc['title'])} chars (≤90, Studio validation)")
    if len(doc["seoDescription"]) > 155:
        errs.append(f"seoDescription {len(doc['seoDescription'])} chars (≤155)")
    if not 3 <= len(doc["faqs"]) <= 6:
        errs.append("3–6 FAQs expected")
    for b in doc["body"]:
        for d in b.get("markDefs", []):
            if not (d["href"].startswith("https://") or d["href"].startswith("/")):
                errs.append(f"non-https link {d['href']}")
    # v1.8.2: no em dashes in published copy (owner rule).
    if "\u2014" in json.dumps(doc, ensure_ascii=False):
        errs.append("em dash found; use a comma, colon or a new sentence")
    if errs:
        raise SystemExit(f"{doc['_id']}: " + "; ".join(errs))


def main() -> int:
    docs = [parse(p) for p in sorted(SRC.glob("*.md"))]
    with OUT.open("w", encoding="utf-8") as f:
        for d in docs:
            f.write(json.dumps(d, ensure_ascii=False) + "\n")
    for d in docs:
        words = sum(len(c["text"].split()) for b in d["body"] for c in b.get("children", []))
        words += sum(len(" ".join(r["cells"]).split()) for b in d["body"] if b["_type"] == "table" for r in b["rows"])
        print(f"{d['_id']}: {len(d['body'])} blocks, ~{words} words, {len(d['faqs'])} FAQs, {len(d['sources'])} sources")
    print(f"→ {OUT.relative_to(HERE.parent.parent)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
