# Deploy (Cloudflare Workers Builds)

Unchanged from v1.4: push to `main` → Workers Builds runs `npm run build` in `web/` → `npx wrangler deploy`.

New in v1.5.0 (still valid in v1.6.0) — set these under Worker → Settings → **Build** → Variables (they are baked in at build time):
`NEXT_PUBLIC_BOOKING_URL`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_CF_BEACON_TOKEN`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_ALLOW_INDEXING`.

Runtime secrets (Worker → Settings → Variables and Secrets): `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`.

After changing a build variable: Deployments → Retry build.

## v1.7.0 additions
Build variables: `NEXT_PUBLIC_BOOKING_URL_PARTNER`, `NEXT_PUBLIC_CLARITY_ID` (both optional).
Secrets: `HUBSPOT_TOKEN` (optional), `HUBSPOT_DEAL_STAGE` (optional var, default `appointmentscheduled`).
Sanity: deploy the Studio once (`cd studio && npx sanity deploy`) so "Site settings" and "Service" appear.
A Sanity publish triggers the existing deploy hook → rebuild → new settings live in ~1–2 minutes.
