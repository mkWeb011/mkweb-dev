# Analytics setup — GTM + GA4 + Search Console

The site never calls `gtag()` directly. It pushes events to `window.dataLayer`
(`web/src/lib/analytics.ts`) and GTM decides where they go.

## 1. GTM container
1. tagmanager.google.com → Create account `mkweb-dev` → container `mkweb-dev.com` (Web).
2. Admin → Import container → `docs/gtm-container.json` → Merge. Replace `G-XXXXXXX` in the variable *GA4 ID*.
   If the import complains, create the same variables, 1 trigger and 2 tags by hand (they are readable in the JSON).
3. Copy the `GTM-XXXXXXX` id into the Cloudflare build variable `NEXT_PUBLIC_GTM_ID` and redeploy.
4. Preview mode → open the site → accept cookies → check that the events below arrive.

## 2. Consent Mode v2
Defaults are inlined in `<head>` before GTM loads: everything `denied`, `wait_for_update: 500`.
The banner (`ConsentBanner.tsx`) calls `gtag('consent','update', …)` with `analytics_storage: granted` on Accept.
Ads storage stays denied until Google Ads is actually used.

## 3. Events (dataLayer contract)
| Event | When | Params | GA4 key event? |
|---|---|---|---|
| `generate_lead` | brief sent successfully | `lead_type`, `form_path`, `budget_range`, `currency` | **yes** |
| `book_call_click` | any booking button | `cta_location` | **yes** |
| `email_click` | mailto link | `cta_location` | no |
| `form_start` | first field touched | `form_path` | no |
| `form_step` | step completed | `step`, `form_path` | no |
| `pricing_view` | pricing block 50% visible | `page` | no |
| `case_study_view` | 30 s engaged on `/work/*` | `slug`, `platform` | no |
| `social_click` | LinkedIn/Upwork/GitHub | `network`, `cta_location` | no |

UTM + referrer of the first page view are kept in `sessionStorage` and sent with the brief (you see them in the email).

## 4. GA4 settings checklist
- Data retention → 14 months.
- Admin → Events → mark `generate_lead` and `book_call_click` as key events.
- Custom dimensions (event scope): `lead_type`, `cta_location`, `form_path`, `budget_range`, `slug`, `platform`.
- Data filters → internal traffic: your home IP.
- Channel group → copy *Default* → add channel **AI assistants** above *Referral*:
  source matches regex
  `^(chatgpt\.com|chat\.openai\.com|perplexity\.ai|.*\.perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com)$`
- Link Search Console (Admin → Product links).

## 5. Search Console
1. Add property → **Domain** `mkweb-dev.com` → TXT record in Cloudflare DNS.
2. Sitemaps → `https://mkweb-dev.com/sitemap.xml`.
3. URL inspection → request indexing for `/`, `/for-agencies/`, `/woocommerce-health-check/`, `/work/`.
4. Same for Bing Webmaster Tools (import from GSC) — Bing feeds ChatGPT search and Copilot.

## 6. Cloudflare Web Analytics
Cookieless, no consent needed. Token → `NEXT_PUBLIC_CF_BEACON_TOKEN`. It counts real visitors;
the dashboard "Analytics" tab of the zone counts all requests (bots included) — that is why the numbers differ.
