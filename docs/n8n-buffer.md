# n8n → Buffer drafts (master prompt §9.2)

Goal: when a post is published on `/writing/`, Buffer gets **drafts** for LinkedIn (profile), LinkedIn
(page) and X — with UTM-tagged links. **Nothing is published automatically**: Marko opens Buffer,
edits and approves each draft. Buffer free plan: 3 channels, 10 queued posts per channel.

## Trigger (pick one)
- **RSS** — n8n *RSS Feed Trigger* on `https://mkweb-dev.com/rss.xml`, poll every 30 min. Simplest.
- **Sanity webhook** — Sanity → API → Webhooks → filter `_type == "post" && !(_id in path("drafts.**"))`,
  projection `{title, "slug": slug.current, excerpt}` → n8n *Webhook* node. Instant, but the post goes
  live only after the Cloudflare rebuild (~2 min) — add a *Wait* node of 5 minutes.

## Nodes
1. Trigger (above) → fields `title`, `slug`, `excerpt`.
2. *Set* → three links, one per channel:
   `https://mkweb-dev.com/writing/{{slug}}/?utm_source=linkedin&utm_medium=social&utm_campaign={{$now.toFormat('yyyy-MM')}}-writing&utm_content={{slug}}`
   (X: `utm_source=x`; LinkedIn page: `utm_content={{slug}}-page`).
3. *HTTP Request* × 3 → Buffer API, **create a draft**, one call per channel profile ID.
   Check the current Buffer API docs for the exact endpoint and the "draft"/"save to drafts" flag
   before you switch the flow on — Buffer has been changing its API; if drafts are not available on
   your plan, send the three texts to yourself by email instead (step 4) and paste them in by hand.
4. *Send Email* to marko@mkweb-dev.com: "3 Buffer drafts ready for {{title}}".
5. *Error Trigger* workflow → email marko@ with the error.

## Credentials
Buffer access token and the n8n webhook URL live in n8n credentials only — never in this repo or in chat.

## Text template (Marko edits every draft)
```
{{title}}

[one line: the problem this post solves — Marko]

{{link}}
```
