# Poglavlje 22 — Od research-a do koda (v1.7.0)

Ovo je **dodatak** izdanju 3. Poglavlja 0–21 ostaju kakva jesu; ovde je samo ono što je v1.7.0 dodala ili promenila. Svaki fajl nosi oznaku `v1.7.0` — to je konačni kod iz ZIP-a. Kod se kopira isto kao u izdanju 3: bez brojeva linija, sa pravim razmacima.

Research (66 strana, faze 1–5) je dao jasnu dijagnozu: sajt je bio **portfolio za osobu**, a ne **prodajni sajt za uslugu**. Nije trebalo menjati izgled — trebalo je dodati **sloj usluga, dokaze i put do razgovora**.

## Šta je research tražio i šta je urađeno

| Research zadatak | Šta je u kodu | Poglavlje |
|---|---|---|
| D-01 Domenski email svuda | Email iz Site settings; test i CI proveravaju da nigde nema "gmail" | 23 |
| D-02 Pravni podaci | `/legal/`, privacy bez placeholder-a, lista obrađivača | 26 |
| D-04 siteSettings singleton | Sanity "Site settings" + rezervne vrednosti u kodu | 23 |
| D-05/06 Cal.com i labela dugmeta | `/book/` sa kalendarom + formom; dugme kaže tačno gde vodi | 24, 26 |
| D-07 Zajednička CTA komponenta | `Cta`, `CallCta`, `CtaPair` → `cta_click` | 24 |
| D-08 Nova početna | Redosled iz sekcije 38 | 26 |
| D-09 Servisne strane | Hub + 10 strana iz jednog šablona + white-label strana | 25 |
| D-10 Obećanja i proces | `Promises`, `ProcessSteps`, `ProcessList` | 25 |
| D-11 Studije slučaja | Bez "pending verification"; svaka vodi na svoju uslugu | 27 |
| D-12 About i Process | `/about/`, `/process/` | 26 |
| D-13 Navigacija | Struktura menija iz research-a; Menu dugme ostaje (tvoja odluka) | 26 |
| D-14/15 Forma v2 + CRM | 3 puta, USD opsezi, "How did you find me?", HubSpot | 27 |
| D-16 Naslov i meta | Bez Webflow-a; "Page — mkweb-dev \| Marko Kostić" | 25 |
| D-17 Praćenje | Događaji iz sekcije 54; GTM tek posle pristanka | 24 |
| D-19 JSON-LD | Organization ↔ Person, Service, Article | 25 |
| D-20 Sitemap | Nove strane, lastmod za članke | 27 |
| D-22 `/blog/` → `/writing/` | 301 + šablon članka | 27 |
| D-23 Sekundarne usluge | Migracije (+2), audit, održavanje, integracije, tehnički SEO | 25 |
| D-24 Intro animacija | CSS-only, ≤ 800 ms, samo početna, jednom po sesiji | 26 |

**Nije urađeno u kodu** (zahteva tebe ili nalog): Search Console, Cal.com nalog, HubSpot token, Clutch/GoodFirms profili, citati klijenata, prepisivanje studija, članci, OG slika po strani. Sve je u `FOUNDER_TODO.md`.

## Tvoje odluke koje kod poštuje

- **Cene nisu javne.** Nema sekcije sa cenama, nema cena u FAQ-u ni u JSON-LD-u. Test `no public prices` to čuva.
- **Ime + brend.** Lično ime ostaje, a "mkweb-dev" je brend: logo, naslovi, schema, footer.
- **Bez horizontalne navigacije.** Research je predložio vidljive linkove; ti si zadržao Menu dugme. Meni sada ima strukturu iz research-a.
- **Indeksiranje uključeno.** Search Console povezuješ odmah.
- **Samo potvrđena obećanja.** NDA, bez kontakta sa klijentom, kod je klijentov, staging, ponuda za 1 radni dan, 30 dana garancije. **DPA/SCC nije na sajtu** dok nema šablona koji je pregledao pravnik.

:::zasto Zašto research, pa tek onda kod?
Bez research-a bi v1.7 bila "još lepših animacija". Research je pokazao da kupcu fali odgovor na tri pitanja: *da li je ovo za moj problem, kako izgleda saradnja i šta sledi kad kliknem*. Svaka promena u ovom dodatku odgovara na jedno od ta tri pitanja — i zato se izgled skoro nije menjao.
:::

## Projektni fajlovi

@file CHANGELOG.md

@file FOUNDER_TODO.md

@file web/package.json

@file web/.env.example

@file web/wrangler.jsonc

`INQUIRY_TO` ostaje Gmail — to je **interna** adresa na koju Worker šalje upite. Ona se nikad ne prikazuje na sajtu; test i CI proveravaju HTML, ne konfiguraciju Worker-a.

@file web/public/_redirects

:::ispod `_redirects` i statičke stranice
Cloudflare čita `_redirects` **pre** nego što potraži fajl. Zato `/for-agencies/` dobija pravi 301 iako u `out/` postoji i stara strana. Ta stara strana (poglavlje 27) je samo rezerva: ako bi `_redirects` nestao, posetilac i dalje stiže na novu adresu, a Google ne vidi duplikat (noindex + canonical).
:::

@file web/public/llms.txt

Research (sekcija 47) je spustio `llms.txt` na "opciono": Ahrefs je izmerio da 97% takvih fajlova nema nijedan zahtev, a Google kaže da ga ne koristi. Ostaje jer košta 10 minuta i ne škodi — ali sada opisuje nove adrese.

@file .github/workflows/ci.yml

CI posle build-a proverava da postoje sve nove strane, `_redirects`, i da **ni u jednom HTML fajlu** nema "gmail.com", "FOUNDER INPUT" ni Meet linka. To je research D-01 pretvoren u test: ako neko ponovo zalepi Gmail, build pada.

:::commit
`chore(release): v1.7.0 — research phases 1–5 implemented`
:::
