# Poglavlje 28 — Testovi, provere i lansiranje v1.7.0

## Testovi

@file web/tests/leadgen.test.ts

Pravila iz research-a pretvorena u testove:

- početna ima najviše 4 studije, sve postoje, Intelsat nije među njima;
- `page_type` za svaki šablon;
- JSON-LD: Person `worksFor` Organization, isti `sameAs`, **nema cena ni ocena**;
- usluge: jedinstveni slugovi, tačno 4 core, deca imaju roditelja, answer-first 35–75 reči, nema Webflow strane;
- **nijedna cena** u tekstu usluga i FAQ-a;
- svaka studija ima uslugu;
- Site settings: Sanity pobeđuje polje po polje, prazne liste ne prazne sajt;
- samo potvrđena obećanja (nema DPA/SCC);
- baner ističe na kraju dana; labela dugmeta odgovara odredištu;
- usluge iz Sanity-ja menjaju seed polje po polje.

@file web/tests/inquiry.test.ts

@file web/tests/worker.test.ts

```bash
npm test   # 73 testa, svi prolaze
```

## Šta su provere pronašle

| Problem | Kako je pronađen | Rešenje |
|---|---|---|
| "How did you find me?" se gubio na serveru | Test u `worker.test.ts` | Bez zareza u opcijama + test za sve opcije |
| Koraci procesa u uskoj koloni | Screenshot 1440 px | Vraćen omotač `.process-flow` |
| Dugme nevidljivo 4 s na servisnim stranama | Screenshot servisne strane | Pre-stanje animacije samo za `.hero` |
| Footer "wordpress" malim slovima | Screenshot | Bez `toLowerCase()` |
| Budžetski opsezi prijavljeni kao "javne cene" | Provera HTML-a | Provera sada preskače `<form>` (opsezi su kvalifikacija, ne cena) |

Provereno offline: tipovi (web + Studio), 73 testa, SSR svake strane, jedan `h1` po strani, nema Gmail-a / placeholder-a / Meet linka / cena, hidracija bez grešaka, GTM se ne učitava pre pristanka, intro (vreme, jednom po sesiji, reduced motion, gašenje klikom).

**Nije provereno** (traži internet ili nalog): pravi `next build` i ESLint, fontovi, Cal.com embed uživo, HubSpot API, Lighthouse.

## Lansiranje

1. Raspakuj ZIP i nalepi preko foldera ("Replace").
2. `cd web && npm install && npm run lint && npm run typecheck && npm test && npm run build`.
3. `cd ../studio && npx sanity deploy` — da se pojave "Site settings" i "Service".
4. Email Routing za `marko@mkweb-dev.com` (P0 u `FOUNDER_TODO.md`).
5. Push → Cloudflare build → prođi `docs/launch-checklist.md`.

## Plan commit-ova

| # | Commit | Poglavlje |
|---|---|---|
| 1 | `feat(settings): Sanity site settings singleton merged over code defaults` | 23 |
| 2 | `feat(analytics): research event contract, shared CTA, basic consent mode, Cal.com embed` | 24 |
| 3 | `feat(services): services hub, service template, white-label page per research blueprint` | 25 |
| 4 | `feat(home): research section 38 home, about, process, book, legal, brand intro` | 26 |
| 5 | `feat(form): three-path brief, USD bands, how-found, HubSpot forward; writing template; case → service` | 27 |
| 6 | `chore(release): v1.7.0 — research phases 1–5 implemented` | 22 |

:::senior Šta dalje — po research-u
Prvi tok koji treba optimizovati je **F3, white-label partnerstvo**: ono služi prvom tržištu (agencije u SAD i UK), ima najjasniji dokaz (newtarget) i najveću vrednost po klijentu. Mera uspeha nije broj poseta, nego **zakazani partnerski pozivi** i **agencija koja se vrati sa drugim poslom**.
:::
