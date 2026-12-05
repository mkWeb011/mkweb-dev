@root v2
# Deo II — Lead-gen nadogradnja (v1.4.1 → v1.6.0)

Do sada je sajt bio **portfolio**: lepo pokazuje šta znaš. Od ovog dela sajt postaje **alat za dobijanje klijenata**. Cilj iz tvog plana je jasan: dva klijenta (oko €2.000 mesečno) do 15. januara 2027. Svaka promena u ovom delu odgovara na jedno pitanje: *da li pomaže da vlasnik agencije za 5 sekundi shvati da si ti rešenje i da lako zakaže razgovor?*

## Šta se promenilo, ukratko

| Oblast | v1.4.1 | v1.6.0 |
|---|---|---|
| Kome se obraća | Svima („Independent Web Engineer") | Agencijama i WooCommerce prodavnicama |
| Početna | Statement, Lab, Contact, Experience | Hero → dokazi → koga pomažem → radovi → proces → ocene → usluge → cene → o meni → FAQ → forma |
| Navigacija | Linkovi u zaglavlju + meni | Samo veliko dugme „Menu" + „Book a 20-min intro" |
| Prelazi | Nema | Nova strana uleće sa desne strane; sekcije odlaze ulevo |
| Analitika | Nema | GTM + GA4 (uz pristanak), Cloudflare Web Analytics, događaji |
| SEO | Osnovno | Kanonski URL, OG slika, JSON-LD graf, `llms.txt`, indeksiranje uključeno |
| Forma | 4 koraka za sve | Dva puta: agencija (2 koraka) ili firma (4 koraka) + Turnstile |
| Nove strane | — | `/for-agencies/`, `/woocommerce-health-check/`, `/work/`, `/privacy/`, `/thank-you/` |
| Portfolio | 17 projekata | 15 (MC Adventure i Diamond Rose uklonjeni) |

:::zasto Zašto toliko promena odjednom?
Portfolio i lead-gen sajt imaju različit posao. Portfolio odgovara na „šta umeš?". Lead-gen sajt odgovara na „da li si ti za *moj* problem, koliko košta i kako da počnemo?". Zato se nije menjao samo izgled — promenio se **redosled priče**: prvo kupac prepozna sebe, pa vidi dokaz, pa vidi da je rizik mali (plaćeni test task), pa tek onda forma.
:::

## Pravila iz brief-a koja važe za ceo kod

- **Ništa izmišljeno.** Nema izmišljenih klijenata, ocena, procenata, tima ni kancelarija. Predstavljaš se kao nezavisni inženjer.
- **Bez obećanja** o rangiranju na Google-u, saobraćaju ili citiranju u AI pretragama.
- **Brojevi samo ako su provereni.** Ocene sa Upwork-a i preporuke sa LinkedIn-a citirane su doslovno, sa izvorom.
- **Komentari i commit poruke na engleskom.** Objašnjenja u ovom priručniku su na srpskom.
- **Sve što zavisi od tvoje odluke** ide u `FOUNDER_TODO.md`, a ne u kod kao pretpostavka.

## Kako da nadogradiš svoj folder (v1.6.0)

ZIP je napravljen tako da ga **raspakuješ i nalepiš preko postojećeg foldera** („Replace"). Ne moraš ništa da brišeš ručno:

- Fajlovi koje smo izbacili (`Contact.tsx`, `Lab.tsx`, `Statement.tsx`, `Experience.tsx`, `AvailablePill.tsx`) u ZIP-u postoje kao **prazni moduli** (`export {};`). Kad nalepiš, stara verzija se prepiše praznom, pa build ne puca na starom kodu.
- Stara ruta `/thanks/` sada prikazuje istu stranu kao `/thank-you/` — stari linkovi i dalje rade, ali Google je ne indeksira.

Posle kopiranja:

```bash
cd web
npm install
npm run lint && npm run typecheck && npm test
npm run build
```

:::zamka Zašto ne obično brisanje?
U v1.5.0 smo te fajlove obrisali. Ako ZIP samo nalepiš preko starog foldera, Windows/macOS **ne brišu** fajlove kojih nema u ZIP-u. Stari `Contact.tsx` bi ostao, uvozio bi stvari koje više ne postoje (`site.meetUrl`), i `npm run typecheck` bi pao. Prazan modul je najjednostavniji način da „brisanje" preživi kopiranje. Kad jednom budeš siguran da je sve čisto, te fajlove možeš i ručno da obrišeš.
:::

## Projektni fajlovi koji prate verziju

@file CHANGELOG.md

`CHANGELOG.md` čitaj odozgo: najnovija verzija je prva. Format „Keep a Changelog" deli promene na *Added / Changed / Removed / Fixed* — klijent ili kolega za 30 sekundi vidi šta je novo.

@file FOUNDER_TODO.md

Ovo je **spisak odluka koje samo ti možeš da doneseš**: ključevi, linkovi, dozvole. Kod ima bezbedne podrazumevane vrednosti za sve, pa sajt radi i pre nego što ovo završiš.

@file web/package.json

Jedina promena je `"version": "1.6.0"`. Verzija prati SemVer: nove mogućnosti bez lomljenja postojećih = nova *minor* verzija.

@file web/.env.example

Novih pet promenljivih su sve `NEXT_PUBLIC_*` — **ugrađuju se u HTML pri build-u**. Zato se u Cloudflare-u podešavaju kao *Build variables*, a posle izmene treba ponoviti build.

:::ispod Zašto je `NEXT_PUBLIC_` bezbedan ovde?
Sve što počinje sa `NEXT_PUBLIC_` završi u JavaScript-u koji vidi svaki posetilac. To je u redu za GTM ID, Turnstile *site* ključ i Cloudflare token — oni su javni po prirodi. **Tajni** ključevi (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) nikad ne idu ovde; oni su *Secrets* Worker-a i postoje samo na serveru.
:::

:::commit
`chore(release): v1.6.0 — copy-over upgrade, dead CSS removed`
:::
