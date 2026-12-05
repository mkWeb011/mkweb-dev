@root v2
# Poglavlje 16 — SEO, strukturirani podaci i AI pretraga

**Cilj:** svaka strana ima jedinstven naslov, opis i kanonski URL; Google i AI asistenti dobijaju iste činjenice o tebi u mašinski čitljivom obliku; sajt je konačno **otvoren za indeksiranje**.

:::zamka Najvažnija promena u ovom poglavlju je jedna obrisana linija
U v1.4.1 je `public/_headers` imao `X-Robots-Tag: noindex` za **ceo sajt** — ostatak iz vremena kad je sajt bio u izradi. Sve SEO podešavanje na svetu ne pomaže ako server kaže Google-u „ne indeksiraj". Ta linija je uklonjena. Posledica: **deploy = lansiranje**.
:::

## lib/seo.ts — metapodaci jedne strane

@file web/src/lib/seo.ts

- Svaka strana poziva `pageMeta({...})` umesto da ručno slaže `Metadata` objekat. Jedno mesto = isti format na svim stranama.
- `alternates.canonical` — **samoreferentni** kanonski URL, uvek sa kosom crtom na kraju, kao u sitemap-u i linkovima. Tri različita oblika istog URL-a su za Google tri strane.
- `absoluteTitle` — za studije slučaja naslov je ceo („IDSA — WordPress & Migration | Case Study"), bez dodatka iz šablona.
- `robots` — `noindex` dobija strana koja to traži (`/thank-you/`) ili ceo sajt ako je `allowIndexing` isključen.

## lib/schema.ts — JSON-LD graf

@file web/src/lib/schema.ts

- **`@graph`** — umesto pet nepovezanih JSON-LD blokova, jedan graf u kome se čvorovi pozivaju preko `@id`. `ProfessionalService` kaže `provider: { '@id': '.../#person' }` — Google zna da je usluga tvoja.
- `makesOffer` se pravi iz `siteConfig.offers` — iste cene kao na strani.
- `faqNode` — komentar kaže „mora da se poklapa reč po reč sa vidljivim FAQ-om". Zato oba čitaju isti niz `homeFaq`.
- `graph()` menja `<` u `<`. Ako bi neki tekst sadržao `</script>`, zatvorio bi tag pre vremena i otvorio rupu za XSS. Ovako je nemoguće.

:::ispod GEO / AEO — šta AI pretrage zapravo čitaju
ChatGPT search, Perplexity i Google AI Overviews koriste iste signale kao klasičan SEO: indeksiranu stranu, jasan tekst, strukturirane podatke i spoljne pomene (LinkedIn, Upwork). Nema tajnog „AI SEO-a". Zato je najvažnije da su činjenice o tebi **iste svuda**: na sajtu, u JSON-LD-u, u `llms.txt` i na profilima.
:::

@file web/src/components/seo/JsonLd.tsx

Četiri linije: komponenta ubaci `<script type="application/ld+json">` sa već pripremljenim (i escape-ovanim) stringom.

## robots.ts, sitemap.ts, _headers

@file web/src/app/robots.ts

AI crawleri (GPTBot, ClaudeBot, PerplexityBot) su **dozvoljeni** — želiš da te AI asistenti pronađu. `/api/` je zabranjen jer je to samo endpoint forme.

@file web/src/app/sitemap.ts

Sitemap ima samo strane koje **treba** da budu u Google-u: bez `/thank-you/`, bez skrivenih projekata (njih je već izbacio `getProjects`), bez „uskoro" postova. Provera u testovima: 21 URL, nijedan skriven.

@file web/public/_headers

- Nema više globalnog `noindex`.
- `Strict-Transport-Security` — browser posle prve posete uvek koristi HTTPS.
- `/thank-you/*` i `/thanks/*` dobijaju `noindex` i na nivou servera (dupla sigurnost uz `robots` meta tag).

## llms.txt i OG slika

@file web/public/llms.txt

`llms.txt` je predlog standarda: kratak Markdown fajl na korenu sajta koji AI alatima kaže ko si i gde su važne strane. Ne garantuje ništa, ali košta pet minuta i ne može da škodi.

@image web/public/og-default.png | 12

Slika koja se prikaže kad neko podeli link na LinkedIn-u ili Slack-u: 1200×630 px. Sve strane je koriste dok ne napravimo posebnu za svaku studiju slučaja (FOUNDER_TODO, faza 2).

## Blog i 404

@file web/src/app/blog/page.tsx

Lista bloga sada prikazuje **samo objavljene** postove. Planirane teme su lepe za portfolio, ali na lead-gen sajtu prazan post izgleda kao nedovršen posao.

@file web/src/app/blog/[slug]/page.tsx

Svaki članak dobija `BlogPosting` čvor (naslov, datum, autor = tvoj `Person` preko `@id`) i `BreadcrumbList`: Home → Writing → članak.

@file web/src/app/not-found.tsx

404 nije ćorsokak: linkovi na Home, Work i For agencies, plus dugme za zakazivanje. Posetilac koji je pogrešio URL je i dalje potencijalni klijent.

:::testiraj
- `npm run build`, pa u `out/index.html` potraži `application/ld+json` i nalepi sadržaj u validator.schema.org.
- Posle deploy-a: Google Rich Results Test za `/` (FAQ) i jednu studiju slučaja (Breadcrumb).
- `curl -I https://mkweb-dev.com/` — **ne sme** biti `x-robots-tag`. `curl -I .../thank-you/` — mora biti `noindex`.
:::

:::commit
`feat(seo): pageMeta, JSON-LD graph, llms.txt and indexing enabled`
:::
