@root v2
# Poglavlje 20 — Forma sa dva puta, Turnstile i atribucija

**Cilj:** agencija pošalje upit za 30 sekundi (2 koraka), firma ima malo više pitanja (4 koraka). Spam ne prolazi, a ti u mejlu vidiš odakle je upit došao.

Osnova je ista kao u Deo I (faza 8b): sadržaj forme je podatak, logika je čista funkcija, browser i Worker koriste **isti** kod za proveru.

## content/inquiry.ts — dva puta posle prvog pitanja

@file web/src/content/inquiry.ts

- Korak 0 (`audienceStep`, „You are") pita samo jedno: agencija ili firma.
- `agencySteps` — 2 koraka: šta treba (overflow, održavanje, Figma build, Drupal…) i kontakt.
- `businessSteps` — 4 koraka: obim, oblik (platforma, broj strana), budžet (sa valutom) i kontakt.
- `stepsFor(values)` — vraća korake za izabrani put. Dok ništa nije izabrano, prikazuje put za firmu, da bi brojač koraka imao smisla.
- `allInquirySteps` — koraci oba puta zajedno. Forma iz njega pravi početne prazne vrednosti za **sva** polja, pa promena puta usred popunjavanja ne briše ono što je već upisano.

:::zasto Zašto dva puta, a ne jedna duža forma?
Agencija ne zna „budžet projekta" — ona kupuje sate ili jedan tiket. Kad je pitaš za budžet, odustaje. Svako pitanje koje nije za tog kupca smanjuje broj poslatih formi. Zato agencija dobija samo ono što ti stvarno treba da odgovoriš.
:::

## lib/inquiry.ts — čista logika

@file web/src/lib/inquiry.ts

- `emptyValues` koristi `??=` — postavi vrednost samo ako je još nema. Polje koje postoji na oba puta (`name`, `email`) se ne pregazi.
- `ATTRIBUTION_KEYS` — lista UTM polja + `landing_page` + `referrer`. Isti spisak koristi `lib/analytics.ts` (čuvanje) i Worker (čitanje).
- `parseAttribution(form)` — iz poslatih podataka uzme samo poznata polja i skrati ih. Sve što stiže od korisnika je nepouzdano, pa čak i „naši" skriveni podaci.

## Turnstile — dokaz da je čovek, bez slagalice

@file web/src/components/form/Turnstile.tsx

- Cloudflare skripta se učitava tek kad posetilac dođe do **poslednjeg** koraka. Ko nikad ne pošalje formu, ne plaća ni bajt za Turnstile.
- Token ide uz formu; Worker ga proverava **tajnim** ključem kod Cloudflare-a.
- Test ključ `1x00000000000000000000AA` uvek prolazi — sajt radi i pre nego što napraviš pravi widget.

:::zamka Token važi jednom
Turnstile token se može proveriti samo **jednom**. Ako slanje ne uspe (npr. pukne mreža) i korisnik klikne „Send" ponovo, stari token više ne važi. Zato `StartProject` drži brojač `attempt` i daje ga kao `key={attempt}` komponenti `Turnstile`: promena `key`-a tera React da napravi **novu** instancu, koja dobije novi token.
:::

## StartProject.tsx — forma

@file web/src/components/sections/StartProject.tsx

- Props `formPath`, `audience`, `index` — ista forma na početnoj i na `/for-agencies/` (gde je put „agencija" već izabran).
- Koraci se računaju iz vrednosti: `const steps = stepsFor(values)`. Kad korisnik promeni izbor u koraku 0, ostatak forme se odmah prilagodi.
- Događaji: `form_start` (prvi dodir), `form_step` (svaki završen korak), `generate_lead` (uspešno slanje) — bez ličnih podataka.
- Uz poslata polja idu i atribucija (`getAttribution()`) i Turnstile token.
- Posle uspeha: prelaz na `/thank-you/?type=agency` ili `?type=business` — sa istom zavesom kao ostale strane.
- „Prefer to talk?" u desnoj koloni: dugme za zakazivanje, email i LinkedIn — za one koji ne vole forme.

@file web/src/components/sections/StartProject.module.css

Nove klase: `.swap` (forma levo, kolona sa koracima desno), `.altLink` i automatski raspored koraka (`auto-fit`) — dva ili četiri koraka, bez posebnog CSS-a za svaki put.

## worker/index.ts — server strana

@file web/worker/index.ts

- Prvo pročita `audience` iz forme, pa `stepsFor(...)` — Worker proverava **tačno** ona polja koja je korisnik video.
- Turnstile provera se radi samo ako je postavljen `TURNSTILE_SECRET_KEY`. Bez njega forma radi kao pre (sa honeypot zaštitom).
- `verifyHuman` je parametar funkcije (podrazumevano `verifyTurnstile`) — u testovima ubacimo lažnu proveru i ne zovemo Cloudflare.
- Naslov mejla: `New agency brief: Ime — Usluge`. U telu mejla su i UTM podaci.
- Bez JavaScript-a: browser dobija `303` preusmerenje na `/thank-you/?type=…`.
- U log ide samo poruka greške, nikad sadržaj forme (lični podaci ne smeju u logove).

:::ispod Zašto 303, a ne 302?
`303 See Other` kaže browseru: „rezultat POST-a pogledaj **GET** zahtevom na ovu adresu". Kad korisnik posle toga osveži stranu, browser ne šalje formu ponovo. Sa 302 neki stariji browseri ponove POST — dupli upiti.
:::

## Testovi

@file web/tests/inquiry.test.ts

@file web/tests/worker.test.ts

@file web/tests/sanity.test.ts

@file web/tests/leadgen.test.ts

`leadgen.test.ts` čuva pravila iz brief-a kao kod:

- uklonjeni projekti ne postoje ni u seed-u ni posle filtera;
- sve studije sa početne postoje;
- atribucija ne beleži sopstveni sajt kao referrer;
- zavesa se pojavljuje samo za prave promene strane;
- JSON-LD je validan JSON, cene su iz konfiguracije, FAQ je isti kao vidljivi, nema ocena;
- svaka ocena ima izvor;
- nigde nije ostao stari Google Meet link ili Gmail adresa.

:::testiraj
```bash
npm test          # 59 testova, svi prolaze
```
Ručno, posle `npx wrangler dev`: pošalji formu jednom kao agencija i jednom kao firma. Proveri mejl (naslov, UTM linije) i da si završio na `/thank-you/`.
:::

:::commit
`feat(form): agency/business paths, Turnstile and UTM attribution in briefs`
:::
