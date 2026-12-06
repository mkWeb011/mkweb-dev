# Launch checklist (v1.7.0)

## Before deploy
- [ ] `npm run lint && npm run typecheck && npm test && npm run build` in `web/` pass locally.
- [ ] Build variables set (see `web/.env.example`). `NEXT_PUBLIC_ALLOW_INDEXING` not `false` on production.
- [ ] `RESEND_API_KEY` (and optionally `TURNSTILE_SECRET_KEY`) secrets set.

## After deploy
- [ ] `/`, `/work/`, `/for-agencies/`, `/woocommerce-health-check/`, `/privacy/`, `/thank-you/`, a random 404 load.
- [ ] Response headers: no `X-Robots-Tag` on `/`; `noindex` on `/thank-you/`.
- [ ] `/robots.txt`, `/sitemap.xml` (34 URLs), `/llms.txt` open.
- [ ] Redirects: `/for-agencies/`, `/woocommerce-health-check/`, `/blog/` answer **301** to the new URLs (`curl -I`).
- [ ] Every page: one `<h1>`, no "gmail", no "FOUNDER INPUT" (`curl -s URL | grep`).
- [ ] Network tab before consent: no request to googletagmanager.com or clarity.ms.
- [ ] Brand intro: first visit to `/` shows it once (< 1 s); reload and inner pages do not.
- [ ] Lighthouse mobile on `/`: Performance and LCP not worse than v1.6.0 (3 runs each).
- [ ] /book/: Cal.com test booking → `meeting_booked` in GA4 DebugView; cancel the test slot.
- [ ] Brief from each path (agency/store/company) → email + HubSpot deal with segment and budget.
- [ ] View source → one `<h1>`, canonical, OG tags, JSON-LD (validate on validator.schema.org and Rich Results Test).
- [ ] Menu: opens, Escape closes, page links slide in from the right, section links leave to the left.
- [ ] Form: agency path and business path, from incognito; email arrives with UTM lines; redirect to `/thank-you/`.
- [ ] Cookie banner: Reject → no `_ga` cookie; Accept → GTM Preview shows GA4 hits.
- [ ] Lighthouse mobile on `/` and one case study: Performance ≥ 90, LCP < 2.5 s, CLS < 0.1, Accessibility ≥ 95.
- [ ] Reduced motion (OS setting): content visible, no curtain animation.
- [ ] Search Console: sitemap submitted, key URLs inspected.
