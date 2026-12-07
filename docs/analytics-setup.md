# Analytics setup — GTM + GA4 + Search Console

The site never calls `gtag()` directly. It pushes events to `window.dataLayer`
(`web/src/lib/analytics.ts`) and GTM decides where they go.

## 1. GTM container
1. tagmanager.google.com → Create account `mkweb-dev` → container `mkweb-dev.com` (Web).
2. Admin → Import container → `docs/gtm-container.json` → Merge. Replace `G-XXXXXXX` in the variable *GA4 ID*.
   If the import complains, create the same variables, 1 trigger and 2 tags by hand (they are readable in the JSON).
3. Copy the `GTM-XXXXXXX` id into the Cloudflare build variable `NEXT_PUBLIC_GTM_ID` and redeploy.
4. Preview mode → open the site → accept cookies → check that the events below arrive.

## 2. Consent — "basic" mode (v1.7.0)
GTM (and therefore GA4) and Microsoft Clarity are **not loaded at all** until the visitor clicks
"Accept analytics" (`web/src/components/analytics/Analytics.tsx`). Consent Mode v2 defaults are still
inlined in `<head>` (all `denied`) so any Google tag starts in the right state. Cloudflare Web Analytics
is cookieless and always loads. Events pushed before consent wait in `window.dataLayer`; GTM processes
them when it starts.

## 3. Events (dataLayer contract — v1.8.0, master prompt §5)
| Event | When | Params | GA4 key event? |
|---|---|---|---|
| `page_view` | every route change | `page_type` (home/service/article/case/other), `page_path` | — |
| `service_page_view` | service page shown | `service_slug`, `service_tier` | no |
| `case_study_view` | case study shown | `case_slug`, `related_service` | **yes** (soft) |
| `article_scroll` | 25/50/75/100 % of an article | `article_slug`, `percent` | no |
| `article_read` | 60 % scroll **and** 45 s engaged | `article_slug`, `cluster` | no |
| `cta_click` | any CTA (shared component) | `cta_id`, `cta_text`, **`cta_location`**, `target` | **yes** (soft) |
| `email_click` | mailto link | `cta_location` | **yes** |
| `linkedin_click` | LinkedIn profile link | `cta_id`, `cta_location`, `target` | **yes** |
| `form_start` | first field touched | `form_id` (brief/agency/audit), `segment` | no |
| `form_step` | step completed | `form_id`, `step` | no |
| `brief_submit` | brief: Worker confirmed (HTTP 200) | `form_id`, `segment`, `budget_band`, `service` | **yes** |
| `audit_request` | free audit: Worker confirmed (HTTP 200) | `form_id`=audit, `segment`, `budget_band` | **yes** |
| `booking_started` | Cal.com embed ready | `event_type` (intro/partner/audit-review) | no |
| `call_booked` | Cal.com booking success | `event_type` | **yes** |

Renamed in v1.8.0: `form_submit` → `brief_submit`, `meeting_booked` → `call_booked`,
`contact_email_click` → `email_click`, parameter `location` → `cta_location`. Re-import
`docs/gtm-container.json` (Merge → Overwrite) so the trigger and the variable follow.
"Soft" key events: mark them only if you want them in reports as conversions; the five hard
ones are `brief_submit`, `audit_request`, `call_booked`, `email_click`, `linkedin_click`.

**Two GA4 settings that must change for this contract:**
- Admin → Data streams → Enhanced measurement → turn **off "Form interactions"**. GA4 would
  otherwise send its own `form_start`/`form_submit` and double-count ours.
- In the GA4 Google tag (GTM), set `send_page_view` to **false** — the site sends `page_view`
  itself with `page_type` on every App Router navigation (the GTM container JSON already does this).

UTM + referrer of the first page view are kept in `sessionStorage` and sent with the brief (you see them in the email).
With analytics consent the first touch is also kept in `localStorage` for **90 days** (`mk-first-touch`), so a
visitor who comes back a week later via Google is still credited to the LinkedIn post that brought them first.
Rejecting consent deletes it. UTM naming: see the table in `README.md` (`utm_campaign=<yyyy-mm>-<name>`).

## 4. GA4 settings checklist
- Data retention → 14 months.
- Admin → Events → mark `brief_submit`, `audit_request`, `call_booked`, `email_click` and `linkedin_click` as key events.
- Custom dimensions (event scope): `page_type`, `service_slug`, `case_slug`, `related_service`, `article_slug`, `cluster`, `cta_id`, `cta_location`, `form_id`, `segment`, `budget_band`, `service`, `event_type`.
- Data filters → internal traffic: your home IP.
- Channel group → copy *Default* → add channel **AI assistants** above *Referral*:
  source matches regex
  `^(chatgpt\.com|chat\.openai\.com|perplexity\.ai|.*\.perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com)$`
- Link Search Console (Admin → Product links).

## 5. Search Console
1. Add property → **Domain** `mkweb-dev.com` → TXT record in Cloudflare DNS.
2. Sitemaps → `https://mkweb-dev.com/sitemap.xml`.
3. URL inspection → request indexing for `/`, `/white-label-wordpress-development/`, `/technical-audit/`, `/book/`, `/work/`.
4. Same for Bing Webmaster Tools (import from GSC) — Bing feeds ChatGPT search and Copilot.

## 6. Cloudflare Web Analytics
Cookieless, no consent needed. Token → `NEXT_PUBLIC_CF_BEACON_TOKEN`. It counts real visitors;
the dashboard "Analytics" tab of the zone counts all requests (bots included) — that is why the numbers differ.
