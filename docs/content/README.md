# Articles in Sanity (v1.8.2: 16 articles)

> v1.8.2: the blog lives at **/blog/** again (/writing/* redirects there with a 301).
> 6 articles are published on import; the 10 from the developer brief (front matter `draft: true`)
> are imported as **drafts** (`drafts.post-…`): review each in the Studio, then click Publish.
> Articles can contain tables now: run `npm run deploy` in `studio/` once so the hosted Studio knows the Table type.

## Files
| File | What it is |
| --- | --- |
| `articles/*.md` | All published articles, written in Markdown (source of truth for this import) |
| `build-articles.py` | Turns the Markdown into Sanity documents and checks SEO limits |
| `posts.ndjson` | Output of the script — **this is what you import** |
| `post-drafts.ndjson` | 4 empty draft templates for later posts (optional, unpublished) |

## Import the two articles (one command)
```bash
cd studio
npx sanity login            # once, if you are not logged in
npx sanity dataset import ../docs/content/posts.ndjson production --replace
```
`--replace` overwrites the same two documents if you run it again (safe to repeat).
The Sanity webhook starts a Cloudflare rebuild; after ~2 minutes both articles are live at
`/blog/european-accessibility-act-woocommerce-2026/` and `/blog/cyber-resilience-act-wordpress-agencies/`.
If no rebuild starts, trigger it: Cloudflare → Workers & Pages → mkweb-dev → Deployments → Retry / or push any commit.

## Delete the old placeholders
1. List every post in the dataset:
   ```bash
   npx sanity documents query '*[_type == "post"]{_id, title, publishedAt}'
   ```
2. Delete everything that is **not** one of the two new ones
   (`post-european-accessibility-act-woocommerce-2026`, `post-cyber-resilience-act-wordpress-agencies`), e.g.:
   ```bash
   npx sanity documents delete <id-1> <id-2>
   ```
   Drafts have ids that start with `drafts.` — delete them the same way.
3. The "Articles from real builds are on the way" text on `/blog/` disappears by itself: it only shows
   when there are no posts. With two posts, `/blog/` becomes indexable and enters the sitemap.

## Edit an article later
Either edit it in the Studio (then the Markdown here is out of date — fine), or edit the Markdown,
run `python3 docs/content/build-articles.py` and import again with `--replace`.
After a real update, change **Updated at** so Google and AI assistants see a fresh date.

## Featured images
Every article in `articles/` gets an abstract cover: `cd web && npm run covers` (writes public/blog-covers/<slug>.webp).
An image uploaded in the Studio (Main image, with alt text) always replaces it.

## Write the next one
Copy one of the Markdown files, keep the structure (answer first → question-style H2s → numbered steps → FAQ → Sources),
run the script — it refuses to build if the answer is not 40–60 words, the title is too long or a FAQ is missing.
Then `npm run og` in `web/` for its Open Graph image.
