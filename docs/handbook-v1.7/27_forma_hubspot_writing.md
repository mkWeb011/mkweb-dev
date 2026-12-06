# Poglavlje 27 — Forma v2, HubSpot, /writing/ i studije slučaja

## Forma sa tri puta (research sekcija 57)

@file web/src/content/inquiry.ts

| Put | Pitanja | Kontakt |
|---|---|---|
| Agencija | šta treba, platforma, budžet (mesečni kapacitet ili opseg), rok, white-label? | ime, email, agencija, sajt (obavezan) |
| Prodavnica | šta treba (fix, funkcija, brzina, pristupačnost, održavanje), budžet, hitnost | ime, email, firma, URL prodavnice (obavezan) |
| Firma | šta treba, trenutna platforma, budžet, rok | ime, email, firma, sajt (opciono) |

Svaki put završava sa **"How did you find me?"** — to je jedini način da saznaš za preporuke iz AI asistenata, koje analitika ne vidi pouzdano. Budžet je u **USD** (research sekcija 43), bez izbora valute. "Details" je opciono.

:::zamka Zarez u vrednosti opcije
Prva verzija je imala opciju "An AI assistant (ChatGPT, Perplexity, Gemini…)". Forma šalje višestruke izbore spojene zarezom, a server ih **deli po zarezu** — pa je ova opcija stigla kao tri neprepoznata dela i odbačena. Test u `worker.test.ts` je to uhvatio. Ispravka: kose crte umesto zareza + novi test koji proverava da **nijedna** opcija nema zarez.
:::

@file web/src/components/sections/StartProject.tsx

- `audience` prop ili `?type=agency|store|company` u URL-u unapred bira put.
- Događaji: `form_start { form_id, segment }`, `form_step { form_id, step }`, `form_submit { form_id, segment, budget_band, service }` — **tek kad Worker potvrdi** (HTTP 200).
- Sekcija ima `id="brief"`, pa svi linkovi `/book/#brief` stižu tačno do forme.

## Worker i HubSpot

@file web/worker/index.ts

- Redosled: provera → Turnstile → **email** (obavezan) → HubSpot (ako postoji `HUBSPOT_TOKEN`).
- HubSpot greška se loguje, ali posetilac i dalje dobija "uspešno". Upit je već u tvom inbox-u; pad CRM-a ne sme da izgubi lead.
- `hubspotPayloads` je čista funkcija (testirana): standardna polja kontakta + deal sa segmentom, budžetom, uslugom, "how found" i UTM izvorom u opisu.
- Kontakt koji već postoji (HTTP 409) — ID se čita iz poruke greške i deal se vezuje za postojeći kontakt.

:::senior Odstupanje od specifikacije — zapisano
Research D-15 kaže "vrati 200 tek kad sve uspe". Ovde email mora da uspe, a CRM ne mora. Kad svesno odstupiš od specifikacije, napiši zašto u komentaru i u CHANGELOG-u — sledeći developer ne treba da pogađa da li je to greška.
:::

## /writing/ i šablon članka

@file web/src/lib/types.ts

@file web/src/app/writing/page.tsx

Indeks je `noindex` dok nema bar 2 članka, i tada ga nema ni u sitemap-u (research A-14).

@file web/src/app/writing/[slug]/page.tsx

Answer first na vrhu, datum objave + "Updated", CTA blok sa povezanom uslugom, autor-kutija sa linkom na About. `data-article` i `data-cluster` → `article_scroll` i `article_read`.

## Stare adrese

@file web/src/components/ui/Moved.tsx

@file web/src/app/blog/page.tsx

@file web/src/app/blog/[slug]/page.tsx

@file web/src/app/for-agencies/page.tsx

@file web/src/app/woocommerce-health-check/page.tsx

## Studije slučaja

@file web/src/app/work/[slug]/page.tsx

- Nema više "To be confirmed" ni "Metrics pending verification" (research D-11: 17 od 17 studija sa "pending" čita se kao "nema rezultata"). Prazni delovi se jednostavno ne prikazuju.
- "Results" postoji samo kad ima potvrđenih rezultata.
- Na dnu: pitanje prilagođeno projektu, dugme za razgovor i link na **povezanu uslugu** (research A-16).

@file web/src/app/work/page.tsx

@file web/src/app/sitemap.ts

## Prazni moduli (copy-over)

Kao u v1.6: fajlovi koje v1.7 više ne koristi ostaju kao `export {};`, da kopiranje preko starog foldera prepiše stare verzije.

@file web/src/components/home/AgencyProcess.tsx

@file web/src/components/home/Pricing.tsx

@file web/src/components/home/ProofStrip.tsx

@file web/src/components/sections/Capabilities.tsx

@file web/src/components/ui/ToConfirm.tsx

@file web/src/content/pages.ts

:::commit
`feat(form): three-path brief, USD bands, how-found, HubSpot forward; writing template; case → service`
:::
