# Poglavlje 26 — Nova početna, About, Process, Book, Legal i meni

## Početna po sekciji 38

@file web/src/app/page.tsx

Hero → kome pomažem (3 kartice) → usluge → radovi (4) → kako radimo → obećanja → o meni u 3 rečenice → ocene → tekstovi (tek od 2 članka) → završni CTA. Tabela svih projekata je na `/work/`, karijera na `/about/`, forma na `/book/`.

@file web/src/content/home.ts

`generalFaq` više ne pominje nijednu cenu; odgovor na "kako naplaćuješ" je: fiksna pisana cena po obimu, za jedan radni dan.

@file web/src/components/sections/Hero.tsx

H1 iz research-a: "Senior WordPress & headless engineering for agencies and growing businesses." Ispod — oba načina za početak i linija o radnom vremenu.

@file web/src/components/home/WhoIHelp.tsx

@file web/src/components/sections/SelectedWork.tsx

Umesto "Case study" desno piše **usluga koju projekat dokazuje** (Migrations, WooCommerce…).

@file web/src/components/home/AboutTeaser.tsx

@file web/src/components/home/FinalCta.tsx

@file web/src/components/home/Testimonials.tsx

Skriva se ako ima manje od 2 citata (research D-27).

@file web/src/components/sections/Writing.tsx

@file web/src/content/work.ts

Izdvojene studije: IDSA, Swan, Zignify, Osenity. Intelsat ostaje van početne dok ne potvrdiš detalje (research A-15).

## Zaglavlje, meni, footer

@file web/src/content/site.ts

@file web/src/components/layout/Header.tsx

@file web/src/components/layout/Header.module.css

@file web/src/components/layout/Menu.tsx

@file web/src/components/layout/Menu.module.css

@file web/src/components/layout/Footer.tsx

@file web/src/lib/transition.ts

:::senior Kad research i vlasnik kažu različito
Research D-13 traži vidljivu navigaciju; ti si tražio samo Menu dugme. Kod sledi **tebe**, ali uzima ono što je u research-u suština: ista struktura (Services, White-label, Work, Writing, About), isto zaglavlje na svim stranama, i "For agencies" uvek vidljiv na desktopu jer su agencije prvo tržište.
:::

## Nove strane

@file web/src/components/sections/About.tsx

@file web/src/app/about/page.tsx

@file web/src/app/process/page.tsx

Odgovara na sve što research (sekcija 41) kaže da kupac pita: vreme odgovora, kanali, staging i Git, QA, predaja, garancija, šta ako si bolestan, bezbednost.

@file web/src/app/book/page.tsx

Bez Cal.com linka strana se zove "Send a project brief" i ima samo formu — naslov nikad ne obećava kalendar koji ne postoji.

@file web/src/app/legal/page.tsx

Prazna polja se **izostavljaju**. Nikad se ne prikazuje placeholder (research A-03).

@file web/src/app/privacy/page.tsx

@file web/src/app/thank-you/page.tsx

@file web/src/app/not-found.tsx

## Stilovi i intro animacija

@code web/src/app/globals.css | /v1.7.0 — services, trust blocks/-1 | end

:::ispod Intro bez JavaScript biblioteke (research A-19)
1. Inline skripta u `<head>` (pre prvog iscrtavanja) proveri: putanja je `/`, nema `prefers-reduced-motion`, nema oznake u `sessionStorage`. Tek tada doda klasu `intro-on`.
2. CSS kuca "mkweb-dev" sa `steps(9)` za 500 ms, pa bledi 200 ms → gotovo do 800 ms.
3. Klik, taster, točkić ili dodir odmah gase klasu.
4. Sama CSS animacija završava sa `visibility: hidden` — i kad JS ne bi uklonio klasu, overlay ne može da ostane.
5. Strana je iscrtana **ispod** overlay-a; ništa ne čeka animaciju.
:::

:::zamka Pre-stanje animacije na svim stranama
Skripta `motion-pending` (iz Dela I) dodaje klasu na **svaku** stranu, a uklanja je samo `SiteMotion` na početnoj. Kad su servisne strane dobile `.hero-ctas`, dugme je na njima bilo nevidljivo 4 sekunde. Selektori su sada ograničeni na `.hero` sekciju početne. Pouka: globalna klasa + generičan selektor = efekat na stranama za koje nisi ni mislio.
:::

:::testiraj
- Prva poseta `/` u novom tabu: intro jednom, ispod sekunde. Osveži stranu: nema ga. Otvori `/about/` u novom tabu: nema ga.
- 390 px: svaka sekcija u jednoj koloni, tabela poređenja se skroluje horizontalno.
:::

:::commit
`feat(home): research section 38 home, about, process, book, legal, brand intro`
:::
