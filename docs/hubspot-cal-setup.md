# HubSpot + Cal.com setup (v1.8.0, master prompt §4)

Everything below is done by Marko in the two dashboards. **No API keys in chat or in the repo** —
tokens go into Cloudflare → Worker `mkweb-dev` → Settings → Variables and Secrets (type *Secret*).

## 1. Cal.com event types
Cal.com → Event types → New:

| Slug | Length | Who | Where it is linked |
| --- | --- | --- | --- |
| `intro-20` | 20 min | everyone | every "Book a 20-min call" → `/book/#call` (embed) |
| `agency-partner-30` | 30 min | agencies | white-label page, agency case studies → `/book/?call=partner#call` |
| `audit-review-20` | 20 min | after a free audit | audit thank-you message, audit plan email |

For each: location Google Meet or Cal Video, Availability → your working hours (CET), minimum notice
**12 h**, buffer **10 min**, time zone auto-detect. Booking questions: company, website URL,
"agency / store / company", what do you need (short text). Titles: "20-min intro call",
"Walk through my audit plan", "Agency partner call". Copy the public links into Sanity → Site settings (or the
`NEXT_PUBLIC_BOOKING_URL*` build variables) and rebuild.

## 2. HubSpot custom properties (Contacts)
Settings → Properties → Contact properties → Create:

| Internal name | Type | Options |
| --- | --- | --- |
| `lead_source` | Dropdown | `brief`, `free_audit`, `cal_booking`, `linkedin`, `upwork`, `referral`, `other` |
| `client_type` | Dropdown | `agency`, `store`, `company` |
| `budget_band` | Single-line text | (the form's band, e.g. "$5k–$10k") |
| `utm_source` / `utm_medium` / `utm_campaign` | Single-line text | — |

Until these exist, set Worker variable `HUBSPOT_CUSTOM_PROPS=off`. If you forget, the Worker notices
HubSpot's 400 answer and retries with the standard properties only — the lead still arrives.

## 3. HubSpot pipeline
Sales → Deals → Pipelines → edit the default pipeline to these stages, in this order:
**New lead → Qualified → Call booked → Proposal sent → Won / Lost**.
Copy two stage IDs (the ⓘ next to each stage) into Worker variables:
- `HUBSPOT_DEAL_STAGE` = ID of *New lead* (every brief and audit request creates a deal here)
- `HUBSPOT_STAGE_CALL_BOOKED` = ID of *Call booked* (the Cal.com webhook moves the contact's newest deal here)

Private app token (Settings → Integrations → Private apps) with scopes
`crm.objects.contacts.read/write`, `crm.objects.deals.read/write` → secret `HUBSPOT_TOKEN`.

## 4. Cal.com → HubSpot (two ways — pick one)
**A. Built in (recommended, no extra service).** Cal.com → Settings → Developer → Webhooks → New:
URL `https://mkweb-dev.com/api/cal-booking`, trigger **Booking created**, secret = a long random string.
Save the same string as Worker secret `CAL_WEBHOOK_SECRET`. The Worker checks the signature
(`X-Cal-Signature-256`, HMAC-SHA256), emails marko@ for every booking, upserts the contact
(`lead_source=cal_booking`) and moves the newest deal to *Call booked*. If HubSpot fails twice it
emails you an **ALERT** so nothing is lost silently.

**B. n8n.** Cal.com webhook → n8n *Webhook* node → *HubSpot* node (Create or update contact) →
*HubSpot* node (Update deal stage) with *Retry on fail* = 3, and an *Error Trigger* workflow that
emails marko@. Use this if you already run n8n for other automations.

## 5. Spam protection for the forms
Already in the code: honeypot field, Turnstile (when `TURNSTILE_SECRET_KEY` is set), body size limit,
optional `RATE_LIMITER` binding. Add one Cloudflare rule as well:
Security → WAF → Rate limiting rules → *If* URI Path equals `/api/inquiry` and Method equals `POST`
→ 5 requests per 1 minute per IP → *Block* for 10 minutes.

## 6. Test (after deploy)
1. Send one brief and one audit request with your own address + `?utm_source=test&utm_campaign=2026-12-test`.
2. HubSpot → Contacts: both exist, `lead_source` set, UTM fields filled; Deals: two in *New lead*.
3. Book `intro-20` with the same address → email "Call booked", deal moved to *Call booked*.
4. Delete the test records.
