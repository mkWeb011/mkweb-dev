@root v2
# Poglavlje 19 — Strane za kupce, studije slučaja i pravne strane

**Cilj:** svaki tip kupca ima svoju stranu. Cold email agenciji vodi na `/for-agencies/`, a ne na početnu — kupac ne mora da traži šta je za njega.

## /for-agencies/

@file web/src/app/for-agencies/page.tsx

- Redosled: problem agencije → šta preuzimaš → proces (ista komponenta `AgencyProcess`, sa drugim `id`-jem da se ne sudari sa početnom) → relevantni radovi → cene **samo** za agencije (`only={['test-task', 'retainer']}`) → FAQ → forma koja odmah zna da je posetilac agencija (`audience="agency"`).
- `formPath="for-agencies"` — u GA4 (`form_path`) vidiš sa koje strane je stigao upit.
- JSON-LD: FAQ ove strane + breadcrumb Home → For agencies.

:::senior Ponovna upotreba bez kopiranja
`AgencyProcess`, `Pricing`, `Faq` i `StartProject` su iste komponente kao na početnoj. Strana menja samo props (`only`, `index`, `audience`, `id`). Kad popraviš grešku u `Pricing`, popravljena je na obe strane.
:::

## /woocommerce-health-check/

@file web/src/app/woocommerce-health-check/page.tsx

Proizvod sa jasnom cenom (from €250) i jasnim rezultatom: šta proveravaš (12 stavki), šta klijent dobija (izveštaj, video, lista ispravki). Prodavnici je lakše da kupi „pregled za €250" nego „sat rada".

## /work/ — sve studije slučaja

@file web/src/app/work/page.tsx

@file web/src/components/sections/ProjectIndex.tsx

Lista sa filterom (iz Deo I) je prešla sa početne na svoju stranu. Početna pokazuje 4 najbolja dokaza; ko želi više, ima sve na `/work/`.

## Studija slučaja

@file web/src/app/work/[slug]/page.tsx

- Naslov: `${name} — ${tags} | Case Study` (npr. „IDSA — WordPress & Migration | Case Study").
- JSON-LD: `CreativeWork` (autor = ti) + `BreadcrumbList` (Home → Work → projekat).
- `data-platform` — `PageSignals` ga čita za događaj `case_study_view`.
- `ctaFor(project)` — rečenica iznad dugmeta zavisi od projekta: migracija → „Planning a migration…", WooCommerce → „Store with a similar problem?", projekat preko agencije → „Agency with similar work in the queue?".

@file web/src/components/work/RelatedWork.tsx

`RelatedWork` koriste strane `/for-agencies/` i `/woocommerce-health-check/`: 2–3 kartice projekata za tog kupca (po `buyerType` iz `work.ts`).

## Privacy, Thank you

@file web/src/app/privacy/page.tsx

Jednostavnim jezikom: šta se meri, zašto, koliko dugo se čuva, kako da odbiješ. Kada budeš imao firmu, dodaš pravni naziv i adresu (FOUNDER_TODO).

@file web/src/app/thank-you/page.tsx

- `noindex` — strana posle forme ne treba da bude u Google-u.
- Tri koraka „šta se sada dešava" i dugme za zakazivanje: ko je upravo poslao upit, najtopliji je za razgovor.

@file web/src/app/thanks/page.tsx

Stara adresa iz v1.4. Prikazuje istu stranu kao `/thank-you/`, kanonski URL pokazuje na `/thank-you/`, i nikad se ne indeksira. Postoji samo da stari linkovi ne vode na 404.

## Prazni moduli (copy-over nadogradnja)

Ovih pet fajlova ne koristi niko. Postoje samo zato da bi ZIP pri kopiranju **prepisao** stare verzije (vidi poglavlje 13):

@file web/src/components/sections/Contact.tsx

@file web/src/components/sections/Experience.tsx

@file web/src/components/sections/Lab.tsx

@file web/src/components/sections/Statement.tsx

@file web/src/components/ui/AvailablePill.tsx

`export {};` znači „ovo je modul bez ijednog izvoza". TypeScript i ESLint ga prihvataju, build ga ignoriše jer ga niko ne uvozi.

:::commit
`feat(pages): for-agencies, WooCommerce health check, work index, privacy, thank-you`
:::
