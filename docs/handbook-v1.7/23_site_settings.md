# Poglavlje 23 — Site settings: jedan izvor istine, u Sanity-ju

**Problem iz research-a (A-02, A-18, D-04):** kontakt, linkovi za zakazivanje i baner dostupnosti bili su upisani u kod. Promena = novi deploy, a baner "Taking 2 new clients for January" bi stajao i u martu.

**Rešenje:** dokument "Site settings" u Sanity-ju. Sajt ga čita pri build-u i **meša preko** vrednosti iz `site.config.ts`. Prazno polje u Sanity-ju → vrednost iz koda. Sajt nikad ne puca zato što je polje prazno.

## site.config.ts — podrazumevane vrednosti

@file web/src/site.config.ts

- `SiteSettings` je **ugovor**: isti oblik ima i Sanity dokument (preko GROQ projekcije) i objekat u kodu.
- `brand` — stvari koje se ne menjaju iz CMS-a: ime brenda, osoba, URL.
- `defaultSettings.promises` — samo obećanja koja si potvrdio. Nema DPA/SCC.
- `tracking` — ID-jevi za analitiku ostaju build promenljive (ne pripadaju CMS-u: njih menja developer, ne urednik).

## lib/settings.ts — čiste funkcije

@file web/src/lib/settings.ts

- `mergeSettings(defaults, raw)` — Sanity vrednost pobeđuje **polje po polje**. Prazan string i prazna lista se ignorišu: urednik koji slučajno obriše sve korake procesa ne briše ih sa sajta.
- `isBannerActive` — baner se gasi posle kraja dana `expiresAt` (UTC). Proverava se i na serveru (build) i u browseru (Header), jer statička strana napravljena pre isteka ne sme da ga prikazuje posle isteka.
- `callCta` — rešava research A-06: **labela mora da odgovara odredištu**. Bez Cal.com linka dugme kaže "Send a project brief", ne "Book a call".

:::senior Čiste funkcije na granici sa CMS-om
Sve što dolazi iz Sanity-ja je `unknown` dok ga ne proverimo. Provera je u čistoj funkciji bez mreže, pa je testiramo sa lažnim podacima (`leadgen.test.ts`). Isti obrazac kao `normalizeProject` iz Dela I.
:::

@file web/src/lib/settings-server.ts

Odvojen fajl jer uvozi Sanity klijenta. Da je `getSiteSettings` u `settings.ts`, svaka klijentska komponenta koja uvozi `callCta` povukla bi i `@sanity/client` u browser.

@file web/src/components/providers/SettingsProvider.tsx

Root layout učita podešavanja jednom i preda ih kroz **React context**. Klijentske komponente (Header, Menu, dugmad) zovu `useSettings()` umesto da svaka zove Sanity.

:::wp WordPress paralela
`get_option()` sa podrazumevanom vrednošću: `get_option('contact_email', 'marko@mkweb-dev.com')`. Context je kao globalna `$settings` promenljiva — samo što je tipizovana i dostupna samo komponentama ispod providera.
:::

## Root layout

@file web/src/app/layout.tsx

- `RootLayout` je sada `async`: čeka `getSiteSettings()` pre renderovanja.
- `introScript` — intro animacija (poglavlje 26) se odlučuje **pre prvog iscrtavanja**, u `<head>`.
- Naslov: podrazumevani `HOME_TITLE` i šablon `"%s — mkweb-dev | Marko Kostić"` (research D-16).

## Sanity strana

@file web/src/sanity/queries.ts

`SITE_SETTINGS_QUERY` traži dokument sa fiksnim `_id == "siteSettings"`. Polje `key` se u projekciji preimenuje u `id` (`"id": key`), jer Sanity rezerviše `_key` za stavke niza.

@file web/src/sanity/api.ts

@file studio/schemaTypes/siteSettings.ts

Validacija `contactEmail` dozvoljava samo `@mkweb-dev.com` — research D-01 u Studiju, pre objave.

@file studio/schemaTypes/service.ts

@file studio/schemaTypes/post.ts

@file studio/schemaTypes/index.ts

@file studio/sanity.config.ts

:::ispod Singleton u Studiju
Po difoltu Studio za svaki tip prikazuje listu dokumenata. Za podešavanja hoćemo **tačno jedan**. `structureTool({ structure })` pravi meni ručno: stavka "Site settings" otvara dokument sa fiksnim ID-jem, a tip se izbacuje iz automatske liste da urednik ne napravi drugi.
:::

:::testiraj
1. `cd studio && npx sanity dev` → "Site settings" je prva stavka, otvara jedan dokument.
2. Upiši tekst banera i datum u prošlosti → Publish → posle build-a banera nema.
3. Isprazni "Process steps" → Publish → sajt i dalje prikazuje 5 koraka (iz koda).
:::

:::commit
`feat(settings): Sanity site settings singleton merged over code defaults`
:::
