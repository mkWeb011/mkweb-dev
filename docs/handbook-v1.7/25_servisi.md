# Poglavlje 25 — Servisne strane iz jednog šablona

**Najveći nalaz research-a (A-05):** sajt nije imao nijednu stranu usluge. Usluge su postojale samo kao tagovi. Nema strane → nema šta da se rangira, nema šta AI asistent da citira, i kupac ne zna da li rešavaš baš njegov problem.

## Sadržaj kao podaci

@file web/src/content/services.ts

- 4 core usluge (sekcija 39): White-label, WordPress, WooCommerce, Headless & custom.
- 7 sekundarnih: migracije (+ Drupal→WP i Wix→WP kao "deca"), tehnički audit, održavanje, integracije, tehnički SEO.
- **Webflow nema svoju stranu** (research: pominje se na About i u FAQ-u).
- `answerFirst` — 40–60 reči koje odmah odgovaraju na glavno pitanje strane (AEO, sekcija 47). Test proverava dužinu.
- `proof` — samo slugovi studija koje postoje. Test proverava i to.
- `relatedServiceForCase` — mapa iz sekcije 42: svaka studija → usluga koju dokazuje.

:::zasto Zašto nisu sve usluge u Sanity-ju odmah?
Research kaže "jedan Sanity tip po vrsti sadržaja". Tip postoji (`service`), ali je **opcionalan**: seed u kodu je izvor dok ne prebaciš tekst u Studio. Isti obrazac kao projekti u Delu I — sajt radi i kad je Sanity prazan.
:::

@file web/src/lib/services.ts

`mergeServices` — Sanity dokument sa istim slugom menja **samo** polja koja je urednik popunio; dokument sa novim slugom dodaje novu stranu.

## Blokovi i šablon

@file web/src/components/services/ServiceBlocks.tsx

@file web/src/components/services/ServiceCards.tsx

@file web/src/app/[service]/page.tsx

- Dinamički segment **u korenu** (`app/[service]`) — URL-ovi su `/wordpress-development/`, ne `/services/wordpress-development/`, tačno kao u research mapi (sekcija 40).
- Statičke rute (`/work/`, `/about/`…) imaju prednost nad dinamičkom, pa nema sudara.
- `dynamicParams = false` → nepoznat slug je 404.
- Redosled sekcija iz D-09: hero (answer first + CTA) → problemi → šta dobijaš → kako radimo → dokaz → obećanja (samo agencijske) → nije za tebe → FAQ → završni CTA.
- `data-service` i `data-tier` na omotaču → `service_page_view`.

:::wp WordPress paralela
Ovo je `single-service.php` + custom post type "service" — jedan šablon, mnogo strana. Razlika: stranice se prave pri build-u (`generateStaticParams`), ne pri svakom zahtevu.
:::

@file web/src/app/services/page.tsx

## White-label strana — 11 sekcija iz research-a

@file web/src/content/white-label.ts

@file web/src/app/white-label-wordpress-development/page.tsx

Ima sopstvenu rutu jer ima više sekcija od šablona: obećanja na vrhu, dva načina za početak sa malim rizikom (plaćeni audit ili jedan tiket po fiksnoj ceni), priča o tri godine u DC agenciji, modeli saradnje, tabela "partner / zaposleni / marketplace", "nije za tebe", FAQ i agencijski brief na dnu.

:::zamka Tabela bez brojeva
Research je predložio poređenje partner/zaposleni/marketplace. Namerno je **kvalitativno** ("dani", "puna plata", "nije garantovano") — cene nisu javne, a izmišljeni brojevi bi prekršili pravilo "samo provereni podaci".
:::

## Obećanja i proces

@file web/src/components/trust/Promises.tsx

@file web/src/components/trust/ProcessSteps.tsx

`ProcessSteps` je nasledio sticky sekciju iz v1.5 (`AgencyProcess`), ali koraci sada dolaze iz Site settings. Na servisnim stranama je kraća verzija `ProcessList` (bez sticky-ja).

## JSON-LD i metapodaci

@file web/src/lib/schema.ts

- `Person` (Marko Kostić) **worksFor** `Organization/ProfessionalService` (mkweb-dev); oba imaju iste `sameAs` linkove. To rešava problem iz research-a: više programera se zove "Marko Kostić", pa Google i AI moraju da znaju koji si ti.
- `serviceItemNode` — `Service` za svaku servisnu stranu.
- **Nema `makesOffer` ni cena** — cene nisu javne.
- FAQ markup ostaje (jeftin je i opisuje vidljiv sadržaj), iako Google od maja 2026. više ne prikazuje FAQ rich results.

@file web/src/lib/seo.ts

:::testiraj
- validator.schema.org na `/white-label-wordpress-development/`: Organization, Person, Service, BreadcrumbList, FAQPage — bez grešaka.
- Svaka servisna strana: jedan `<h1>`, answer-first ispod naslova, dugme vodi na `/book/`.
:::

:::commit
`feat(services): services hub, service template, white-label page per research blueprint`
:::
