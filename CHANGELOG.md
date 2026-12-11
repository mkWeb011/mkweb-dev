# Changelog

All notable changes to this project are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/), versions: [SemVer](https://semver.org/).

## [1.8.2] — 2026-12-11

### Added
- Six service pages: HubSpot & CRM integration, GA4 & Google Tag Manager tracking, AI automation
  (all three under Integrations & automation), WordPress & WooCommerce plugin development,
  white-label WooCommerce for agencies (under White-label) and SaaS & web app development.
  Each has answer-first copy, real proof from existing case studies, 5–7 FAQs, Service + FAQ schema,
  an OG image and an entry in llms.txt and the sitemap.
- Brief form: a fourth path "A SaaS or startup"; agency type question; more needs (WooCommerce,
  audit, tracking, HubSpot/CRM, AI automation, custom plugin); budget bands in USD, EUR and GBP
  (HubSpot and GA4 keep the USD part in `budget_band`).
- /legal/: owner, business form, registration date, MB and PIB. JSON-LD on /legal/ and /privacy/;
  `taxID` on the Organization node.
- "White-label" links from every case study and every non-agency service page.
- Social rail: LinkedIn, GitHub, WordPress.org and Upwork icons fixed on the right edge, next to the
  scrollbar (desktop; on phones the footer has the same links). Profiles are also in `sameAs` (schema).
  Sanity profiles now merge with the defaults per network instead of replacing them.
- Cookie consent is a centred modal (native `<dialog>`): the visitor chooses "Only necessary" or
  "Accept analytics" (same size and style), Escape does not dismiss it, the page behind is locked,
  nothing loads before "Accept analytics".
- Brand mark: logo in the header (public/brand/mark.svg), favicon.svg + favicon.ico, apple-touch-icon,
  192/512 icons and site.webmanifest; Organization schema `logo` uses the mark.
- Header shows the availability status ("Available for new work") instead of the "Taking 2 new clients"
  banner; default availability is `available`.
- Zignify engagement marked completed (May 2025 – Dec 2026) in experience and the case study.
- Five new articles (docs/content/articles): white-label partner checklist, GA4 no-data fix, HubSpot forms
  on WordPress, slow WooCommerce checkout, custom vs off-the-shelf plugins; OG images for each. The two
  existing articles lost their em dashes; build-articles.py now refuses em dashes. Import posts.ndjson.
- Blog is back at /blog/ (owner request): menu and footer say "Blog" and always show it; /writing/* → /blog/ 301.
- Free audits open until 31 Jan 2027; the final CTA shows "Available for new work · free audits open" instead of
  the old "Taking 2 new clients" banner.
- Pricing (brief part B): "Monthly capacity for agencies" table (Starter 20 h $900, Growth 40 h $1,700,
  Scale 80 h $3,200) on both white-label pages; "from $900/month" on /process/, in the pricing FAQs and home FAQ;
  maintenance "quoted per site after a free audit". No hourly rate, no fixed-price ranges.
- 10 brief articles as Sanity drafts (internal links only, no unconfirmed claims), tables in articles
  (schema + PostBody + build script). The earlier "choose a white-label partner" article was dropped in favour
  of the brief's "How to vet a white label WordPress developer" (same search intent).
- Article template redesigned: wide hero with breadcrumb, "Short answer" box, full-width featured image,
  content column with a sticky "On this page" list and a free-audit card (desktop), h2 anchors.
- Featured images: generated abstract covers per article (scripts/blog-covers.py → public/blog-covers/,
  `npm run covers`); a Main image uploaded in Sanity wins. Used on cards, the article page and in BlogPosting schema.
- Tests: tests/v182.test.ts (new services, 400+ word case studies, legal without address, form options,
  no em dash in visible copy).

### Changed
- Case studies Aprico, JDH Capital, Kudanil, Mitsubishi Electric and Septeni Global rewritten to 400+ words
  (facts only from the CV and earlier copy; no outcomes or numbers added).
- Em dashes removed from all visible copy, titles, OG alt text and llms.txt. Title template is now
  "Page | mkweb-dev · Marko Kostić".
- Shorter meta descriptions for Home, Services, White-label and Technical audit (no more "…").
- About title no longer repeats the name; the portrait on /about/ loads eagerly.
- areaServed: "EU" (not an ISO code) is now a named Place "European Union".
- Sitemap: lastmod on every URL (`SITE_UPDATED` in app/sitemap.ts for repo-owned pages).
- Menu and footer hide "Writing" while there are no articles.

### Fixed
- 301s for /work/mc-adventure/ and /work/diamond-rose-sanctuary/ → /work/.

## [1.8.1] — 2026-12-07

### Added
- Two published articles ready for Sanity (`docs/content/posts.ndjson`, sources in `docs/content/articles/`):
  European Accessibility Act for WooCommerce stores and the Cyber Resilience Act for WordPress agencies —
  answer first, question-style headings, 5 FAQs each (FAQPage schema), cited primary sources.
- Post fields `faqs`, `sources`, `seoTitle`, `seoDescription`; `BlogPosting` gets `citation`, `abstract`,
  `inLanguage`. Sources and a "not legal advice" note render under each article.
- Service pages and `/technical-audit/` list related articles (internal links).
- HubSpot without a token: `HUBSPOT_PORTAL_ID` + `HUBSPOT_FORM_ID` send every lead and booking to a HubSpot
  form (Forms API). HubSpot no longer lets new accounts create legacy private apps; the token path stays for later.
- Optional Search Console / Bing meta verification (`NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION`).
- `npm run screenshots`: fresh homepage screenshots of client sites → `public/images/work/` + manifest, used
  before the generated visual.
- OG images for articles; OG lookup uses a generated manifest (`src/content/og-images.ts`) instead of the file system.

### Changed
- Case studies Summit SRE and CZ Finance removed (301 → `/work/`).
- Article lists and bullets styled inside posts.
- Consent banner: friendlier copy ("Help me make this site better?" · No thanks / Allow, equal buttons),
  compact, bottom-right on desktop, appears after the first scroll or 6 s instead of covering the hero on arrival.

### Fixed
- Post cards linked to `/blog/<slug>/` (redirect hop) — now `/writing/<slug>/`.

## [1.8.0] — 2026-12-07

Implements the "master prompt" (website improvements, 7 Dec 2026): P0 links and CTAs, the free audit
campaign, Cal.com + HubSpot, analytics and consent; P1 SEO, homepage order, case-study template;
P2 scaffolding for posts and social drafts. Report: `docs/reports/v1.8-report.md`.

### Added
- `/technical-audit/` as its own page: free audit campaign (H1, end date, slots, "Request the free audit"),
  audit request form (`form-name=audit-request`, URL, platform, main problem, consent, optional revenue/budget),
  inline thank-you with a link to the `audit-review-20` call. 301 from `/free-audit/` and `/audit/`.
- Campaign settings in one place: Sanity → Site settings → Free audit offer (`freeUntil`, `slotsRemaining`,
  `paidPrice`). After the date or at 0 slots every mention switches to the paid version in the browser.
- Offer placements: hero secondary CTA, white-label low-risk block, every service page (internal link),
  header banner alternating with the availability banner.
- GDPR consent checkbox (new `consent` field kind) on the brief and the audit form, validated in the Worker.
- Worker: HubSpot custom properties `lead_source`, `client_type`, `budget_band`, `utm_*` with automatic fallback
  to standard properties; optional `RATE_LIMITER` binding (429); `/api/cal-booking` Cal.com webhook
  (HMAC-verified) → email + HubSpot "Call booked", one retry, alert email on failure.
- First-touch attribution kept 90 days in localStorage, only with analytics consent.
- Home: trust line, "What changed" from verified outcomes, Who + Services merged into three columns,
  6-question FAQ with FAQPage schema, final CTA with the Cal.com embed + "or send a brief" + email.
- Mobile bottom call bar on every page except `/book/`.
- Case studies: order Client & industry · Challenge · What I did · Stack · Results · Live link · CTA;
  CTA by type (agency → partner call, store → audit); Previous / Next navigation.
- Service pages: 5–7 FAQs (page questions + shared NDA, pricing, time zone, handover, warranty, tools).
- Posts: reading time, related case study, `BlogPosting` schema.
- Per-page OG images (`public/og/`, `npm run og`), title ≤ 60 / description ≤ 155 enforced in `pageMeta`.
- `npm run check:links` (internal link check of `out/`, also in CI); CI smoke test covers the new pages.
- Docs: `hubspot-cal-setup.md`, `n8n-buffer.md`, `content/` (4 empty post drafts), UTM table in README.

### Changed
- `/book/`: Cal.com embed above the brief, heading "Prefer to talk? Book 20 minutes", anchor `#call`;
  every call CTA links to `/book/#call` (partner: `/book/?call=partner#call`). Cal embed lazy-loads and has a
  keyboard-accessible "Open it on Cal.com" fallback link.
- Events: `form_submit` → `brief_submit` / `audit_request`, `meeting_booked` → `call_booked`,
  `contact_email_click` → `email_click`, new `linkedin_click`; parameter `location` → `cta_location`.
- JSON-LD `areaServed` adds CA and AE. Home title shortened to 59 characters.
- `INQUIRY_TO` → `marko@mkweb-dev.com`. Privacy page: audit form, Cal.com, 90-day first touch.
- Related-service buttons keep capitals ("About Wix → WordPress").
- newtarget is no longer a case study (owner decision): only in the career timeline on `/about/`;
  `/work/newtarget/` 301 → `/about/`, removed from service proof and OG images.

### Fixed
- Stray "Next chapter" label on page transitions without a target (§2.6).
- "Stack TBC" removed; Septeni blog link without `www.` (§2.4–2.5).

## [1.7.0] — 2026-12-06

Implements the Phase 1–5 growth research ("mkweb-dev.com Growth Research", 6 Dec 2026), developer
tasks D-01 … D-24 where they can be done in code. Owner decisions: prices not public, personal name +
mkweb-dev brand, menu-only header kept, indexing on, promises limited to the ones confirmed (no DPA/SCC yet).

### Added
- Service layer: `/services/` hub, one template for 10 service pages (`app/[service]`), and the
  white-label page built to the research blueprint (11 sections incl. partner promises, low-risk starts,
  engagement models, partner vs hire vs marketplace table, agency brief).
- `/about/`, `/process/`, `/book/` (Cal.com inline embed + brief side by side), `/legal/`.
- Site settings: Sanity singleton (`siteSettings`) merged over `site.config.ts` defaults — contact email,
  Cal.com links, working hours, availability banner with expiry, sameAs profiles, legal details,
  promises, process steps. Sanity `service` type (optional, overrides the seed field by field).
- Shared CTA component (`cta_click`) and a call button whose label always matches its destination.
- Event contract from research section 54; GTM and Clarity load only after consent ("basic" mode).
- Brief form v2: agency / store / company paths, USD budget bands, "How did you find me?",
  optional details; Worker forwards to HubSpot (contact + deal) when `HUBSPOT_TOKEN` is set.
- JSON-LD: Organization/ProfessionalService "mkweb-dev" linked to Person (worksFor, sameAs),
  Service per service page, Article with publisher; no prices in markup.
- Article template on `/writing/` (answer first, updated date, related-service CTA, author box);
  index noindex until two articles exist.
- Brand intro (A-19): CSS-only "mkweb-dev" typing overlay, ≤ 800 ms, home entry only, once per
  session, skippable, off with reduced motion.
- `public/_redirects`: `/for-agencies/` → white-label page, `/woocommerce-health-check/` →
  `/technical-audit/`, `/blog/*` → `/writing/*`, `/thanks/` → `/thank-you/`.

### Changed
- Home page in research section 38 order; title "mkweb-dev — Senior WordPress & Headless
  Engineering | Marko Kostić", template "Page — mkweb-dev | Marko Kostić". Webflow removed from H1/meta.
- Featured cases: IDSA, Swan, Zignify, Osenity. Every case study links to its related service.
- Case studies no longer show "to be confirmed / pending verification" — empty sections are hidden.
- Privacy page lists every processor (Cloudflare, Resend, HubSpot, Cal.com, Google, Clarity);
  no placeholder text.

### Removed
- Public prices (Pricing section, prices in FAQ and JSON-LD).
- Old home sections now on their own pages (full timeline → /about/, project table → /work/).
- Files kept as empty modules for copy-over upgrades: Pricing, AgencyProcess, ProofStrip,
  Capabilities, ToConfirm, content/pages.

## [1.6.0] — 2026-12-05

### Changed
- **Copy-over upgrade:** the release can be unzipped over an older checkout and pasted with "replace". Files removed in v1.5.0 are kept as empty modules (`export {}`) so the old versions get overwritten; `/thanks/` renders the `/thank-you/` page (noindex, canonical to `/thank-you/`).
- Removed ~280 lines of unused CSS from the v1.4 hero, Statement, Lab, Contact, Experience and About-portrait sections.
- Pricing section aside text; consent banner sits below the open menu; smaller hero portrait on mobile.
- Handbook rebuilt as edition 3 (copy-friendly code: no line numbers, no wrap markers, real spaces).

## [1.5.0] — 2026-12-05

### Added
- Lead-gen homepage: hero for agencies, proof strip, "who I help", agency process (sticky, two viewports), client feedback (Upwork + LinkedIn), capabilities by outcome, pricing, merged about/experience, FAQ, two-path brief form.
- Pages: `/for-agencies/`, `/woocommerce-health-check/`, `/work/` (full index), `/privacy/`, `/thank-you/`.
- Analytics: GTM with Consent Mode v2 defaults, own consent banner, Cloudflare Web Analytics beacon, dataLayer event contract, UTM attribution sent with briefs.
- SEO: `pageMeta()` (canonical, OG, robots), JSON-LD graph (WebSite, Person, ProfessionalService, FAQPage, BreadcrumbList, CreativeWork, BlogPosting), `llms.txt`, default OG image.
- Menu-only navigation with page curtain transition (in from the right, out to the left).
- Turnstile verification in the inquiry Worker (when `TURNSTILE_SECRET_KEY` is set).
- `FOUNDER_TODO.md`, `docs/analytics-setup.md`, `docs/utm.md`, `docs/launch-checklist.md`, `docs/deploy.md`, `docs/gtm-container.json`, `web/scripts/utm.ts`.

### Changed
- Global `X-Robots-Tag: noindex` removed; indexing controlled by `NEXT_PUBLIC_ALLOW_INDEXING`.
- `/thanks/` replaced by `/thank-you/` (noindex).

### Removed
- MC Adventure and Diamond Rose Sanctuary from the portfolio.
- Statement, Lab, Contact and standalone Experience sections; header nav links.

## [1.4.1] — 2026-11-27

### Fixed
- CI lint (eslint-plugin-react-hooks 7): `navigate` declared before use in Menu; the SelectedWork hover preview no longer passes refs through `contextSafe` during render; StartProject reads `enhanced` via `useSyncExternalStore` instead of setState in an effect; the Lenis setState is documented as an external-system sync.
- Worker default export assigned to a named const; seed script logs via stdout.
- Studio typecheck: added `@types/node`; preview `prepare` relies on Sanity's own types.

## [1.4.0] — 2026-11

### Changed
- **Hosting moved from Netlify to Cloudflare Workers** (static assets). Static requests are free and unlimited, so blog and SEO traffic no longer count against a monthly credit budget.
- "Start a project" form now posts to `POST /api/inquiry`, a Cloudflare Worker that validates with the same code as the browser and emails the brief via Resend (`Reply-To` = client). No-JS posts get a 303 redirect to `/thanks/`.
- Default site URL is `https://mkweb-dev.com`.

### Added
- `web/wrangler.jsonc`, `web/worker/index.ts`, `public/_headers` (cache + security headers).
- `parseInquiry()`: server-side whitelist parsing of form data.
- Tests for the Worker (routing, validation, honeypot, provider failure, redirect) — 48 tests.
- `docs/CLOUDFLARE.md`: migration guide (Serbian).

### Removed
- `netlify.toml`, `public/__forms.html` and Netlify Forms attributes.

## [1.3.0] — 2026-11

### Added
- **Projects in Sanity**: `project` schema (card / case study / visual tabs, `order`, `featured`, optional `cover` image).
- `lib/project-repository.ts`: loads projects from Sanity, falls back to `content/projects.ts`, memoised per build.
- `normalizeProject()` turns half-filled CMS documents into valid `Project` objects.
- `scripts/export-projects.ts` + `studio` `import:projects`: one-command migration of the 18 existing case studies.
- **"Start a project"** multi-step brief (`StartProject.tsx`): 4 steps, accessible validation and focus management, progressive enhancement (works without JavaScript), Netlify Forms with honeypot, mailto fallback on failure.
- `public/__forms.html` skeleton and `/thanks/` page.
- Tests: normalisation, seed export, inquiry validation/encoding, skeleton ↔ config sync (37 tests).

### Changed
- `lib/projects.ts` is now pure and client-safe; helpers take the list as an argument.
- Menu and contact link to the new section; Contact is now section 09.
- CI matrix: Node 22 and 24 (Node 20 reached end of life).

### Fixed
- The last "Next" click could submit the form: React reused the clicked `type="button"` element as `type="submit"`. Distinct `key`s now force a new element.

## [1.2.0] — 2026-11

### Changed
- Positioning: hero intro, core-area list, meta description and JSON-LD `knowsAbout` now cover headless CMS on Next.js, CI/CD and hosting.
- Capabilities regrouped into eight cards: Build, Headless, Frontend, Migrate, Grow, Automate, DevOps and Next (actively advancing: Node.js/Express/MongoDB, Webflow + Next.js via DevLink and Webflow Cloud, programmatic SEO on Next.js).

## [1.1.0] — 2026-11

### Added
- Portrait in the About section (`public/images/marko-kostic.webp`, 720×900, duotone-graded to the palette) with mask reveal, zoom-out and scroll parallax.
- `image` in the JSON-LD `Person` schema.
- Blue accent family in `tokens.css` (`--blue`, `--blue-2`, `--blue-3`, `--cyan`, `--navy`, gradients), Webflow-inspired.

### Changed
- Ambient blue glows behind the site and the hero; menu overlay background.
- Gradient text for italic accent words in headings.
- Primary CTA, availability pill, menu button and active filter use blue.
- Hero point sphere mixes from light to blue by depth (`uColorB`).

## [1.0.0] — 2026-11

### Added
- Next.js 16 site with static export: home, `/work/[slug]` case studies, `/blog`, `/blog/[slug]`.
- 18 case studies from the CV as typed local content.
- Project index with platform filters.
- Fullscreen menu with focus trap, Escape to close and Belgrade local time.
- Motion system: GSAP (ScrollTrigger, SplitText), Lenis smooth scroll, Three.js hero point field, `prefers-reduced-motion` support.
- Sanity Studio v5 with `post`, `category` and `blockContent` schemas.
- Blog fed from Sanity at build time, with a planned-topics fallback.
- SEO: metadata, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD `Person`.
- CI (GitHub Actions) and Netlify configuration.
