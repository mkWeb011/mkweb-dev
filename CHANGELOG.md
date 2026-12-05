# Changelog

All notable changes to this project are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/), versions: [SemVer](https://semver.org/).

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
