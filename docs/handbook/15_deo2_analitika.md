@root v2
# Poglavlje 15 — Analitika: šta merimo i kako, uz pristanak

**Cilj:** da za svakog klijenta znaš **odakle je došao** i **šta je uradio** pre nego što se javio. Bez toga ne znaš da li ti donose posao cold emailovi, LinkedIn ili Upwork.

## Kako delovi rade zajedno

1. Komponenta pozove `track('book_call_click', {...})` → događaj ode u `window.dataLayer` (običan niz).
2. **Google Tag Manager** čita `dataLayer` i šalje događaje u **GA4** — ali samo ako je posetilac prihvatio kolačiće.
3. **Cloudflare Web Analytics** broji posete bez kolačića, pa radi i kad posetilac odbije.
4. UTM parametri sa prve strane posete se pamte i šalju **uz formu** — vidiš ih u mejlu sa upitom.

:::zasto Zašto GTM, a ne GA4 kod direktno?
Sajt nikad ne zove Google direktno. On samo kaže „desio se događaj X". Šta se sa tim radi (GA4, kasnije Google Ads konverzija, LinkedIn Insight) podešavaš u GTM-u, **bez novog deploy-a**. Kod ostaje čist, a ti dobijaš slobodu.
:::

## lib/analytics.ts — ugovor o događajima

@file web/src/lib/analytics.ts

- `AnalyticsEvent` je **unija stringova**: ako otkucaš `track('book_cal_click')`, TypeScript prijavi grešku. Nema tihih grešaka u imenima događaja.
- `track()` — prvo proveri `typeof window` (na serveru nema `window`), pa `push` u `dataLayer`. Pravilo: **nikad** lični podaci (ime, email, poruka) u parametrima.
- `readAttribution(href, referrer)` — **čista funkcija**: dobije URL i referrer, vrati UTM-ove, stranu ulaska i spoljni referrer. Zato može da se testira bez browsera.
- `rememberAttribution()` — pamti **samo prvi** ulaz u poseti (`sessionStorage`). Ako neko dođe iz cold emaila pa klikne po sajtu, i dalje znaš da je došao iz cold emaila.
- `try/catch` oko `sessionStorage` — u privatnom režimu Safari-ja ili sa strogim podešavanjima čitanje baca grešku. Atribucija je „lepo je imati", pa greška ne sme da sruši formu.

## Linkovi koji javljaju klik

@file web/src/components/analytics/TrackedLinks.tsx

- `BookLink` — svako dugme „Book a 20-min intro" na sajtu je ova komponenta. Prop `location` (`header`, `hero`, `pricing`, `menu`…) ti u GA4 kaže **koje** dugme radi.
- Sve tri komponente vraćaju običan `<a>`: rade i bez JavaScript-a. Praćenje je dodatak, ne uslov.
- `SocialLink` vraća `null` ako je `href` prazan — dok ne upišeš Upwork URL u `site.config.ts`, link se jednostavno ne prikazuje.

## Analytics.tsx — skripte i Consent Mode

@file web/src/components/analytics/Analytics.tsx

- `CONSENT_DEFAULTS` — mali skript koji ide u `<head>` **pre** GTM-a. Kaže Google-u: sve je `denied` dok posetilac ne odluči. Ako je posetilac ranije prihvatio (`localStorage`), odmah šalje `update` sa `granted`.
- GTM se učitava samo ako postoji `gtmId`. Bez ID-a nema ni skripte ni banera — nema smisla pitati za kolačiće koje ne koristimo.
- `strategy="afterInteractive"` — skripta se učitava **posle** hidratacije. Ne usporava prvi prikaz strane (LCP).
- Cloudflare beacon koristi `data-cf-beacon='{"token":"..."}'` — tačno onako kako ga Cloudflare daje u svom snippetu.

:::ispod Consent Mode v2 u dve rečenice
Sa `denied` GA4 ne postavlja kolačiće, ali Google i dalje dobija anonimne „pingove" bez identifikatora, iz kojih modeluje statistiku. Sa `granted` dobija pune podatke. Ti ništa od toga ne programiraš — samo kažeš početno stanje i kasniju odluku.
:::

## ConsentBanner.tsx — baner bez biblioteke

@file web/src/components/analytics/ConsentBanner.tsx

- Dugmad „Reject" i „Accept analytics" izgledaju **isto**. Odbijanje mora biti jednako lako kao prihvatanje — to je praktični GDPR zahtev.
- `useEffect` čita `localStorage` tek posle hidratacije. Na serveru nema `localStorage`, a i HTML sa servera mora biti isti za sve posetioce.
- `CookieSettingsButton` u footeru šalje događaj `mk:cookie-settings`, a baner ga sluša i ponovo se otvara. Dve komponente komuniciraju bez zajedničkog state-a.

:::zamka Komentar `eslint-disable` u efektu
Pravilo `react-hooks/set-state-in-effect` upozorava na `setState` u efektu, jer to često znači nepotreban drugi render. Ovde je to **namerno**: vrednost postoji samo u browseru. Kad isključuješ pravilo, uvek napiši zašto — sledeći čitalac (ili ti za 6 meseci) mora da zna da nije greška.
:::

## PageSignals.tsx — signali na nivou strane

@file web/src/components/analytics/PageSignals.tsx

- `pricing_view` — `IntersectionObserver` javi kad je sekcija sa cenama 50% vidljiva, jednom po strani.
- `case_study_view` — tek posle **30 sekundi** stvarnog čitanja (`visibilityState === 'visible'`). Neko ko otvori studiju slučaja i ode posle 2 sekunde nije zainteresovan; neko ko čita 30 sekundi jeste.
- Efekat zavisi od `pathname`: pri prelasku na drugu stranu stari tajmer i observer se čiste (`cleanups`), novi se postavljaju.

## layout.tsx — gde se sve uključuje

@file web/src/app/layout.tsx

- `metadata.title.template` = `%s | Marko Kostić` — svaka strana daje samo svoj deo naslova.
- U `<head>` idu dva inline skripta: `motionGuard` (iz Deo I) i `CONSENT_DEFAULTS`. Redosled je bitan: pristanak mora da postoji pre bilo kog Google taga.
- `<PageTransition />` i `<Analytics />` su na kraju `<body>`: ne prikazuju sadržaj, samo slušaju.

## UTM linkovi

@file web/scripts/utm.ts

Mali alat za pravljenje UTM linkova po pravilima iz `docs/utm.md` (mala slova, crtice umesto razmaka):

```bash
npx tsx scripts/utm.ts https://mkweb-dev.com/for-agencies/ coldemail email agencies-2026-12
```

:::testiraj
1. `npm run build && npx wrangler dev`, otvori sajt.
2. DevTools → Console → `dataLayer` — vidiš `consent` i (posle klika na dugme) `book_call_click`.
3. Sa podešenim GTM ID-jem: GTM → Preview → klikni „Accept analytics" i proveri da GA4 tag krene tek tada.
4. Otvori sajt sa `?utm_source=test`, pošalji formu — u mejlu vidiš `utm_source: test`.
:::

:::commit
`feat(analytics): GTM with Consent Mode v2, dataLayer events and UTM attribution`
:::
