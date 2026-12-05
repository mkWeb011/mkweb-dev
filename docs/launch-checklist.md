# Launch checklist (v1.6.0)

## Before deploy
- [ ] `npm run lint && npm run typecheck && npm test && npm run build` in `web/` pass locally.
- [ ] Build variables set (see `web/.env.example`). `NEXT_PUBLIC_ALLOW_INDEXING` not `false` on production.
- [ ] `RESEND_API_KEY` (and optionally `TURNSTILE_SECRET_KEY`) secrets set.

## After deploy
- [ ] `/`, `/work/`, `/for-agencies/`, `/woocommerce-health-check/`, `/privacy/`, `/thank-you/`, a random 404 load.
- [ ] Response headers: no `X-Robots-Tag` on `/`; `noindex` on `/thank-you/`.
- [ ] `/robots.txt`, `/sitemap.xml` (21 URLs), `/llms.txt` open.
- [ ] View source → one `<h1>`, canonical, OG tags, JSON-LD (validate on validator.schema.org and Rich Results Test).
- [ ] Menu: opens, Escape closes, page links slide in from the right, section links leave to the left.
- [ ] Form: agency path and business path, from incognito; email arrives with UTM lines; redirect to `/thank-you/`.
- [ ] Cookie banner: Reject → no `_ga` cookie; Accept → GTM Preview shows GA4 hits.
- [ ] Lighthouse mobile on `/` and one case study: Performance ≥ 90, LCP < 2.5 s, CLS < 0.1, Accessibility ≥ 95.
- [ ] Reduced motion (OS setting): content visible, no curtain animation.
- [ ] Search Console: sitemap submitted, key URLs inspected.
