@root v2
# Poglavlje 18 — Nova početna: redosled koji prodaje

**Cilj:** vlasnik agencije za 5 sekundi zna da je sajt za njega, za 30 sekundi vidi dokaz, a za dva minuta zna koliko košta početak.

| # | Sekcija | Posao sekcije |
|---|---|---|
| — | Hero | „Ovo je za mene" (agencija, white-label, UK sati) |
| — | Proof strip | Trenutni kredibilitet: godine, tržišta, platforme |
| 01 | Who I help | Dve vrste kupaca → svaka na svoju stranu |
| 02 | Selected work | Dokaz koji odgovara poslu (4 studije) |
| 03 | How I work | Ukloni strah: koraci od poziva do mesečnog angažmana |
| 04 | Feedback | Šta kažu drugi (Upwork, LinkedIn) |
| 05 | Capabilities | Šta radiš, grupisano po ishodu |
| 06 | Pricing | Kvalifikuj i smanji rizik („from $150") |
| 07 | About | Čovek iza koda + iskustvo |
| 08 | Writing | Samo ako ima objavljenih postova |
| 09 | FAQ | Odgovori na prigovore pre nego što ih postave |
| 10 | Start a project | Forma za one koji neće poziv |

## page.tsx — sklapanje

@file web/src/app/page.tsx

- Strana je samo spisak sekcija, redom kojim ih posetilac čita. Svaka sekcija ima podrazumevani broj (`01 / Who I help`…), a komponente koje se koriste i na drugim stranama (`Pricing`, `Faq`, `StartProject`) primaju `index` kao prop, pa na `/for-agencies/` mogu da nose drugi broj.
- JSON-LD za početnu: osnovni graf + `faqNode(homeFaq)`.
- `projects` se učita jednom: `SelectedWork` dobija 4 izabrane (`homeCaseStudies`) i ukupan broj za dugme „All 15 projects".

## Hero

@file web/src/components/sections/Hero.tsx

- Jedan `<h1>` na strani, sa `id="hero-h"` — sekcija je `aria-labelledby` na njega.
- Portret je **LCP slika**: `priority` (učitava se odmah, bez lazy), fiksna širina i visina (nema skoka sadržaja).
- Ispod dugmadi je rečenica o vremenu odgovora i NDA — to su dve najčešće brige agencija.

## Proof strip i Who I help

@file web/src/components/home/ProofStrip.tsx

@file web/src/components/home/WhoIHelp.tsx

`WhoIHelp` je ruter: agencija ide na `/for-agencies/`, prodavnica na `/woocommerce-health-check/`. Svaki kupac dobija stranu pisanu baš za njegov problem.

## Selected work

@file web/src/components/sections/SelectedWork.tsx

Svaka studija ima oznaku uloge (*Via agency*, *Direct*) — agencija odmah vidi da si već radio white-label.

## How I work — sekcija visoka dva ekrana

@file web/src/components/home/AgencyProcess.tsx

- Leva kolona je `position: sticky` — ostaje na mestu dok desna (koraci) prolazi pored nje. Nema GSAP-a ni ScrollTrigger-a; to radi sam CSS.
- `IntersectionObserver` sa `rootMargin: '-45% 0px -45% 0px'` posmatra samo **traku od 10% po sredini ekrana**. Korak koji prolazi kroz tu traku je „trenutni": svetli, a veliki broj levo se menja (01 → 04).
- `ref={(el) => { steps.current[i] = el; }}` — *callback ref*: React za svaki `<li>` pozove funkciju sa elementom, i mi ga sačuvamo u nizu.
- Na mobilnom nema sticky-ja: obična lista koraka.

:::zasto Zašto ne ScrollTrigger pin?
`position: sticky` ne menja raspored strane, ne dodaje prazan prostor i ne „krade" skrol. ScrollTrigger pin je moćniji, ali za „levo stoji, desno prolazi" je preteran — i lakše se pokvari sa Lenis-om. Uzmi najjednostavniji alat koji radi posao.
:::

## Feedback — ocene sa izvorom

@file web/src/components/home/Testimonials.tsx

- Svaka kartica ima oznaku izvora **dole desno**: zelena „Upwork" (#14a800) ili plava „LinkedIn" (#0a66c2).
- To je **tekstualna oznaka**, ne zvanični logo fajl. Logo je zaštićen znak; ako želiš pravi, stavi SVG u `public/brands/upwork.svg` i zameni `<span>` sa `<img>`.
- Ispod kartica je spisak poslednja 4 Upwork ugovora, svi 5.0.

## Capabilities, Pricing, About, Writing, FAQ

@file web/src/components/sections/Capabilities.tsx

@file web/src/components/home/Pricing.tsx

`data-track="pricing"` je oznaka za `PageSignals` (događaj `pricing_view`). Cene, opisi i dugmad dolaze iz `siteConfig.offers`.

@file web/src/components/sections/About.tsx

Spojene su stare sekcije About i Experience: biografija i činjenice levo, iskustvo i obrazovanje desno. Portret je prešao u hero.

@file web/src/components/sections/Writing.tsx

Vraća `null` ako nema objavljenih postova, i prikazuje najviše 3.

@file web/src/components/home/Faq.tsx

`<details>` / `<summary>` su **ugrađeni** u HTML: otvaranje radi bez JavaScript-a, tastaturom i sa čitačem ekrana. Nema state-a, nema biblioteke.

@file web/src/components/layout/Footer.tsx

Footer ima link na Privacy i dugme „Cookie settings" (ponovo otvara baner). Dugme se prikazuje samo kad je GTM uključen — bez GTM-a nema kolačića o kojima bi se odlučivalo.

## Stilovi novih sekcija

Sve nove sekcije imaju stilove u `globals.css`, od zavese za prelaze do kraja fajla. Stari stilovi (Statement, Lab, Contact, Experience, stari hero) su **obrisani** u v1.6.0 — oko 280 linija koje više ništa nije koristilo.

@code web/src/app/globals.css | /PAGE TRANSITION CURTAIN/-1 | end

:::zamka Implicitne kolone u gridu — desilo se u v1.5.0
Stari CSS je imao `.hero-role { grid-column: 1/5 }` i `.about-lead { grid-column: 5/13 }`. Novi `.hero-copy` i `.about2-bio` su grid sa **jednom** kolonom. Kad element unutra traži kolonu 5 do 13 u gridu od jedne kolone, browser ne prijavi grešku — **sam napravi** 12 nevidljivih kolona. Rezultat: naslov, podnaslov i dugmad su se poređali u uske stubiće jedan pored drugog. Rešenje je pravilo na kraju fajla: `.hero-copy > *, .about2-bio > * { grid-column: 1 / -1; }`. Pouka: kad nešto „samo od sebe" ima čudne kolone, u DevTools-u uključi *Grid overlay* i traži `grid-column` koji je nasleđen od starog koda.
:::

:::testiraj
- 1440 px: hero u dve kolone (tekst levo, portret desno); sekcija „How I work" — levo stoji, desno prolazi, broj se menja.
- 390 px: portret mali iznad naslova, sve sekcije jedna ispod druge, bez horizontalnog skrola.
- Lighthouse → Accessibility: jedan `h1`, kontrast, fokus vidljiv na svim dugmadima.
:::

:::commit
`feat(home): lead-gen home page — proof, process, feedback, pricing, FAQ`
:::
