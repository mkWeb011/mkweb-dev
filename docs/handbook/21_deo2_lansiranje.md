@root v2
# Poglavlje 21 — Lansiranje v1.6.0 i plan commit-ova

## Redosled za ponedeljak

1. Raspakuj ZIP i nalepi preko svog foldera („Replace").
2. `cd web && npm install && npm run lint && npm run typecheck && npm test && npm run build`.
3. U Cloudflare-u (Worker → Settings → Build → Variables) postavi šta već imaš od: `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_CF_BEACON_TOKEN`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_BOOKING_URL`. Prazno je u redu — sajt ima bezbedne podrazumevane vrednosti.
4. Secret `TURNSTILE_SECRET_KEY` (ako si napravio Turnstile widget): `npx wrangler secret put TURNSTILE_SECRET_KEY`.
5. U Sanity Studiju obriši MC Adventure i Diamond Rose Sanctuary.
6. Commit + push → Workers Builds sam napravi i objavi sajt.
7. Prođi `docs/launch-checklist.md` od vrha do dna.
8. Search Console: dodaj domen, pošalji `sitemap.xml`, zatraži indeksiranje za 4 glavne strane (`docs/analytics-setup.md`).

:::zamka Deploy je sada lansiranje
Pošto `noindex` više ne postoji, prvi deploy otvara sajt Google-u. Pre push-a pročitaj tekstove na početnoj i FAQ odgovore — da sve što piše bude tačno o tebi.
:::

## Plan commit-ova za Deo II

| # | Commit | Poglavlje |
|---|---|---|
| 1 | `feat(config): single site.config for contact, offers, availability and tracking IDs` | 14 |
| 2 | `feat(analytics): GTM with Consent Mode v2, dataLayer events and UTM attribution` | 15 |
| 3 | `feat(seo): pageMeta, JSON-LD graph, llms.txt and indexing enabled` | 16 |
| 4 | `feat(nav): menu-only header and storytelling page transitions` | 17 |
| 5 | `feat(home): lead-gen home page — proof, process, feedback, pricing, FAQ` | 18 |
| 6 | `feat(pages): for-agencies, WooCommerce health check, work index, privacy, thank-you` | 19 |
| 7 | `feat(form): agency/business paths, Turnstile and UTM attribution in briefs` | 20 |
| 8 | `chore(release): v1.6.0 — copy-over upgrade, dead CSS removed` | 13 |

Ako sve stavljaš odjednom, jedan commit je sasvim u redu:

```bash
git add -A
git commit -m "feat: lead-gen redesign v1.6.0 (analytics, SEO, menu transitions, two-path form)"
git push
```

## Šta su provere pronašle u Deo II

| Problem | Kako je pronađen | Rešenje |
|---|---|---|
| Hero tekst u uskim stubićima | Screenshot na 1440 px | Pravilo `grid-column: 1 / -1` za decu novih grid-ova (poglavlje 18) |
| Cookie baner preko otvorenog menija | Screenshot menija | `z-index` banera ispod menija i zavese |
| Interna napomena „Prices from site.config" vidljiva posetiocima | Pregled screenshot-a | Tekst promenjen u „Starting prices, in writing" |
| Hidratacija puca kad se GTM ID razlikuje na serveru i klijentu | Playwright konzola | Isti env za build i proveru |
| Cloudflare beacon sa tokenom u URL-u | Poređenje sa zvaničnim snippetom | `data-cf-beacon='{"token":"…"}'` |
| Nazivi parametara u dokumentaciji nisu isti kao u kodu | Pregled `track()` poziva | Tabela u `docs/analytics-setup.md` i GTM JSON usklađeni sa kodom |

## Šta dolazi posle (faza 2 iz brief-a)

- HubSpot (besplatan CRM): Worker prosleđuje upit i u HubSpot.
- Sanity šema: polja `disclosure`, `badge`, `buyerType`, `answerSummary` — da odluke iz `work.ts` uređuješ u Studiju.
- Posebna OG slika za svaku studiju slučaja.
- Filter po tipu kupca na `/work/`.
- Lighthouse na produkciji i popravke prema rezultatima.

:::senior Meri pre nego što menjaš
Posle dve nedelje rada sajta pogledaj u GA4: koliko je bilo `book_call_click` i `generate_lead`, i sa kojih izvora. Tek onda menjaj tekstove. Promena bez merenja je nagađanje.
:::
