@root v2
# Poglavlje 14 — Jedan konfiguracioni fajl i sadržaj kao podaci

**Cilj:** sve što se menja često (cene, linkovi, dostupnost, ID-jevi za analitiku) živi na **jednom mestu**. Tekstovi početne i novih strana su odvojeni od komponenti, kao u Deo I.

## site.config.ts — „Settings" celog sajta

@file web/src/site.config.ts

- `Offer` je **interfejs** jedne ponude. Iste četiri ponude koriste: sekcija sa cenama, strane za agencije i za WooCommerce, i JSON-LD (Google dobija iste cene koje vidi posetilac).
- `satisfies Offer[]` — TypeScript proveri da svaki objekat ima tačan oblik, ali **ne briše** konkretne vrednosti. Sa `: Offer[]` bi `id` postao samo „neki od četiri stringa"; sa `satisfies` ostaje tačno `'test-task'`.
- `availability` + `availabilityText` — promeniš jednu reč (`'limited'` → `'booked'`) i svuda na sajtu se promeni rečenica: zaglavlje, hero, meni, o meni.
- `bookingHref()` — dok nemaš Cal.com, dugme „Book a 20-min intro" vodi na formu (`/#start`). Kad upišeš `NEXT_PUBLIC_BOOKING_URL`, sva dugmad odjednom vode na kalendar.
- `allowIndexing` — podrazumevano `true`. Na preview okruženju postaviš `NEXT_PUBLIC_ALLOW_INDEXING=false` i preview ne ulazi u Google.

:::wp WordPress paralela
Ovo je kao `Settings → General` + ACF Options strana, samo u kodu: jedno mesto, a svaki šablon čita odatle. Razlika je što ovde TypeScript odmah prijavi grešku ako negde zaboraviš polje.
:::

:::senior Jedan izvor istine
Ako se cena pojavljuje na tri mesta i menjaš je ručno na tri mesta — jednom ćeš zaboraviti jedno. Tada Google (JSON-LD) kaže jedno, a stranica drugo. Zato cena postoji **samo** ovde, a svi ostali je čitaju.
:::

## site.ts — meni i opšti tekst

@file web/src/content/site.ts

- Kontakt podaci više ne stoje ovde — `site` ih uzima iz `siteConfig`. Ostali delovi koda koji koriste `site.email` nisu morali da se menjaju.
- `MenuItem.kind` odlučuje kakav prelaz dobija stavka: `'page'` = nova strana uleće zdesna, `'section'` = meni odlazi ulevo i strana skroluje do sekcije.
- `note` je mala oznaka desno od stavke („Case studies", „White-label").
- `nav` (horizontalni linkovi) je **uklonjen** — na desktopu više nema linkova u zaglavlju.

## home.ts — tekst početne

@file web/src/content/home.ts

- `hero` — naslov ima dva dela: `title` (obična slova) i `accent` (italic serif). Komponenta ih spaja.
- `testimonials` — svaka ocena ima `source` (`'upwork'` ili `'linkedin'`), ko je napisao, kontekst i datum. Citati su **doslovno** prepisani sa tvojih screenshot-ova.
- `upworkContracts` — poslednja 4 ugovora sa ocenom. Ništa nije zaokruženo ni „ulepšano".
- `homeFaq` — pitanja i odgovori. Isti niz ide i u vidljivi FAQ i u JSON-LD, pa se nikad ne raziđu.

:::zamka Ocene i Google
U JSON-LD **nema** `Review` ni `AggregateRating`. Google kažnjava „samoocenjivanje" (ocene koje sajt daje sam sebi). Ocene su prikazane kao običan citat sa izvorom — to je pošteno i bezbedno.
:::

## pages.ts — tekst za nove strane

@file web/src/content/pages.ts

Tekst za `/for-agencies/` (problemi agencija, šta preuzimaš, FAQ) i `/woocommerce-health-check/` (12 stvari koje proveravaš, šta klijent dobija, FAQ).

## work.ts — odluke o objavljivanju projekata

@file web/src/content/work.ts

- `disclosure` — `'public'` (sve se vidi), `'anonymized'` (bez imena klijenta) ili `'hidden'` (projekat ne postoji na sajtu).
- `badge` — tvoja uloga: *Direct* (direktno sa klijentom), *Via agency* (preko agencije), *In-house* (kao zaposleni).
- `homeCaseStudies` — četiri projekta na početnoj, izabrana tako da dokazuju posao za agencije (IDSA, Social Hype) i za firme (Swan, Zignify).
- `applyDisclosure` — filter koji se primenjuje na **svaki** izvor podataka.

:::zasto Zašto skrivanje u kodu, kad je projekat već obrisan iz seed-a?
Projekti mogu da stignu iz Sanity-ja. Ako MC Adventure još postoji u Sanity-ju, a ti si ga obrisao samo iz `projects.ts`, vratio bi se na sajt pri sledećem build-u. `hidden` ga sakriva bez obzira na izvor. Svejedno ga obriši i u Studiju (FOUNDER_TODO).
:::

@file web/src/lib/project-repository.ts

Jedina promena: rezultat iz Sanity-ja i iz lokalnog seed-a prolazi kroz `applyDisclosure`. Strane i sitemap ne moraju ništa da znaju o skrivenim projektima.

## projects.ts, experience.ts, posts.ts

Seed sada ima 15 projekata. Prikazujem samo početak — oblik je isti kao u Deo I:

@code web/src/content/projects.ts | 1 | /slug: 'idsa'/-2

@file web/src/content/experience.ts

Promena: sertifikat je sada „Full-Stack Web Development" (LINK group, 2017, ID 018400), prepisan sa tvog LinkedIn-a.

@file web/src/content/posts.ts

Planirani post koji je pokazivao na MC Adventure sada pokazuje na Osenity — inače bi test `content.test.ts` pao (post ne sme da pokazuje na projekat koji ne postoji).

:::commit
`feat(config): single site.config for contact, offers, availability and tracking IDs`
:::
