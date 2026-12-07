# Post drafts (master prompt §9.1)

`post-drafts.ndjson` holds four **empty draft templates** in Sanity format — titles, slugs, cluster and
related service only. The body is four placeholder headings for Marko to replace. No text was written
for him (out of scope, and no AI-invented claims).

Import once (drafts stay unpublished until you press Publish in the Studio):

```bash
cd studio
npx sanity dataset import ../docs/content/post-drafts.ndjson production --missing
```

`--missing` skips any draft that already exists, so running it twice is safe.
Before publishing: fill **Answer first** (40–60 words), **Excerpt**, **Published at**, a main image
with alt text, and replace every `[Marko: …]` heading. The writing index stays `noindex` until two
posts are published.
