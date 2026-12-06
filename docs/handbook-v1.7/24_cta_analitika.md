# Poglavlje 24 — CTA komponenta, događaji i pristanak "basic"

**Research D-07, D-17, sekcije 53–54.** Ranije je svako dugme slalo svoj događaj (`book_call_click`, `email_click`…). Sada postoji **jedna** CTA komponenta i **jedan** ugovor o događajima — isti kao u research-u, pa GA4 izveštaji odgovaraju tabelama iz dokumenta.

## Deljene CTA komponente

@file web/src/components/analytics/TrackedLinks.tsx

- `Cta` — osnovna: šalje `cta_click { cta_id, cta_text, location, target }`.
- `CallCta` — dugme za razgovor. Tekst i adresu dobija iz `callCta(settings)`.
- `CtaPair` — kalendar + brief jedan pored drugog (research X-01). **Bez kalendara prikazuje samo jedno dugme**, da dva dugmeta ne bi vodila na isto mesto.
- `EmailLink` → `contact_email_click`; `SocialLink` → `cta_click` sa `social-<mreža>`.

## Ugovor o događajima

@file web/src/lib/analytics.ts

`pageTypeFor` je čista funkcija: putanja → `home | service | article | case | other`. Testirana je, jer od nje zavisi svaki `page_view` u GA4.

@file web/src/components/analytics/PageSignals.tsx

- `page_view` ide **na svaku promenu rute**. App Router ne učitava stranu ponovo, pa GA4 sam ne bi video navigaciju kako treba. Zato je u GTM-u `send_page_view: false` — inače bi brojao duplo.
- `service_page_view` i `case_study_view` čitaju `data-service` / `data-case` atribute koje postavljaju šabloni.
- `article_read` = 60% skrola **i** 45 s aktivnog čitanja. Samo jedan uslov ne znači da je neko čitao.

:::zamka GA4 već ima `form_start` i `form_submit`
GA4 "Enhanced measurement → Form interactions" automatski šalje događaje **istog imena**. Sa njim uključenim, svaki naš `form_submit` bi se brojao dvaput (a GA4-ov se šalje i kad slanje ne uspe). U `docs/analytics-setup.md` piše da se ta opcija isključi.
:::

## Pristanak: "basic" režim

@file web/src/lib/consent.ts

@file web/src/components/analytics/Analytics.tsx

@file web/src/components/analytics/ConsentBanner.tsx

- U v1.6 GTM se učitavao uvek, a Consent Mode je govorio GA4 da ne postavlja kolačiće ("advanced" režim). Research preporučuje **basic**: pre klika "Accept analytics" ne ide nijedan zahtev ka Google-u ni Microsoft-u. Pravno je najjednostavnije, a ti ne pokrećeš reklame, pa ne gubiš ništa.
- Baner šalje događaj `mk:consent`; `Analytics` ga sluša i tek tada renderuje `<Script id="gtm">` i Clarity.
- `CONSENT_DEFAULTS` je premešten u običan modul (`lib/consent.ts`).

:::zamka Vrednost iz `'use client'` modula
`Analytics.tsx` je sada klijentska komponenta. Da je `CONSENT_DEFAULTS` ostao u njoj, server layout bi umesto **stringa** dobio "client reference" — i u `<head>` bi završio pogrešan sadržaj. Pravilo: iz `'use client'` fajla izvozi samo komponente.
:::

## Cal.com embed

@file web/src/components/booking/CalEmbed.tsx

- Zvanični Cal.com snippet, doslovno — on pravi red poziva dok `embed.js` ne stigne.
- Namespace po tipu poziva (`mk-intro`, `mk-partner`) — dva kalendara na istoj strani ne smetaju jedan drugom.
- `linkReady` → `booking_started`; `bookingSuccessfulV2` (i stari `bookingSuccessful`) → `meeting_booked`, jednom.
- Skripta se učitava **samo na /book/**.

:::testiraj
1. DevTools → Network, filter "google": pre klika "Accept" nema zahteva. Posle klika — `gtm.js`.
2. `dataLayer` u konzoli: `page_view` sa `page_type`, pa `cta_click` posle klika na dugme.
3. GTM Preview + GA4 DebugView: test rezervacija na /book/ → `meeting_booked` (otkaži termin posle).
:::

:::commit
`feat(analytics): research event contract, shared CTA, basic consent mode, Cal.com embed`
:::
