# FOUNDER_TODO — odluke i podaci koje samo ti možeš da daš (v1.8.0)

Sve ovde je namerno prazno ili ima bezbednu podrazumevanu vrednost. Sajt radi i bez ovoga.
Oznake P0/P1 su iz research-a (Developer implementation document, sekcija 60).

## v1.8.2 — 6 novih servisa, studije, legal (11. 12. 2026)
- [ ] **Studio deploy:** `cd studio && npm run deploy` (novi tip Table u člancima).
- [ ] **Uvoz članaka:** `npx sanity dataset import ../docs/content/posts.ndjson production --replace`, pa u Studiju
      pregledaj 10 nacrta i objavi ih redom (Publish), npr. 2–3 nedeljno.
- [ ] **Site settings → Free audit campaign:** ako je tamo upisan datum (npr. 21. 12.), promeni ga na 2027-01-31 ili obriši.
- [ ] **Tačan naziv iz APR-a**: na /legal/ piše „Marko Kostić · Sole proprietor (preduzetnik)". Ako u APR-u piše puni naziv
      (npr. „Marko Kostić PR … mkweb-dev"), pošalji ga da ga upišem tačno.
- [ ] **Status „u mirovanju"**: nije prikazan na sajtu. Dok je radnja u mirovanju, ne bi trebalo da izdaješ fakture
      preko nje; proveri sa knjigovođom pre prvog posla.
- [ ] **Adresa** se ne prikazuje (ni ako je upisana u Sanity). Kad se prebaciš u Beograd, javi da li da je dodamo.
- [ ] **HubSpot**: u property `client_type` dodaj opciju `saas` (Settings → Properties). Dok je nema, SaaS upiti
      idu bez custom polja (fallback radi, lead se ne gubi).
- [ ] **Sanity provera crtica**: ako u Studiju imaš tekst sa „—" (Site settings, Projects, Services, Posts), zameni ga.
      Kod je očišćen, ali sadržaj iz Sanity-ja ima prednost.
- [ ] **Pet studija** (Aprico, JDH Capital, Kudanil, Mitsubishi, Septeni): pročitaj nove tekstove. Period, klijentski
      odnos (direktno / preko agencije) i rezultati su i dalje prazni: pošalji ih ako ih znaš.
- [ ] **Search Console**: posle deploy-a pošalji sitemap ponovo i zatraži indeksiranje 6 novih URL-ova.

## v1.8.1 — puštanje uživo (7. 12. 2026)
- [ ] Ceo redosled je u vodiču „mkweb-dev — puštanje uživo: marketing i integracije korak po korak".
- [ ] Pročitaj oba članka posle uvoza u Sanity (potpisani su tvojim imenom).
- [ ] Screenshotovi: `npm run screenshots`, pa pregledaj svaku sliku. Mitsubishi i SES/Intelsat: sopstvena slika + `--index-only`.
- [ ] HubSpot ide preko forme (bez tokena) — `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_ID`.

## v1.8.0 — besplatni audit, Cal.com, HubSpot (master prompt, 7. 12. 2026)
- [ ] **Datum kraja kampanje**: Sanity → Site settings → Free audit offer → `freeUntil`.
      Podrazumevano **21. 12. 2026** (danas + 14 dana). Ako lansiraš kasnije, pomeri datum.
      Posle tog datuma sajt sam prelazi na plaćenu verziju (proverava se u browseru, bez rebuild-a).
- [ ] **Broj slotova** (`slotsRemaining`, podrazumevano 10): smanjuj ručno kako stižu zahtevi. Na 0 → plaćena verzija.
- [ ] **Cena audita posle kampanje** (`paidPrice`). Dok je prazno, piše "Fixed price — quoted within 1 working day".
- [ ] **"Taking 2 new clients for January"** — da li je i dalje tačno? Banner se sada smenjuje sa "Free audits until …" (na 8 s).
- [ ] **Cal.com**: tri event type-a `intro-20`, `audit-review-20`, `agency-partner-30` — podešavanja u `docs/hubspot-cal-setup.md` §1.
- [ ] **HubSpot**: custom properties + pipeline (New lead → Qualified → Call booked → Proposal sent → Won/Lost),
      stage ID-jevi u Worker varijable, webhook secret `CAL_WEBHOOK_SECRET`. Sve u `docs/hubspot-cal-setup.md`.
- [ ] **WAF rate limit** za `/api/inquiry` (5/min po IP) — `docs/hubspot-cal-setup.md` §5.
- [ ] **INQUIRY_TO** je sada `marko@mkweb-dev.com` (wrangler.jsonc) — radi tek kad Email Routing prosleđuje na Gmail (već si podesio).
- [ ] **Mitsubishi Electric**: link `mitsubishielectric.kencar.net` izgleda kao staging/agencijski domen. Sme li da ostane javan?
- [ ] **Septeni**: link promenjen na `https://blog.septeniglobal.com/` — otvori ga i potvrdi da radi.
- [ ] **Logotipi klijenata** (Intelsat/SES, Mitsubishi Electric, IDSA) — samo uz tvoju dozvolu, uz oznaku "via agency". Nisu dodati.
- [ ] **"What changed"** na početnoj koristi prvi `outcome` svake studije (IDSA, Swan, Osenity; Zignify nema). Potvrdi da su tačni.
- [ ] **Audit isporuka**: servisna strana i dalje pominje "video walkthrough", besplatni audit obećava "written plan".
      Odluči da li besplatni audit ima i video; ako ne, skini video iz deliverables u Sanity → Service → technical-audit.
- [ ] **4 nacrta članaka**: `docs/content/README.md` (import u Sanity kao draft; tekst pišeš ti).
- [ ] **n8n → Buffer**: `docs/n8n-buffer.md` (samo draftovi, bez auto-objave).
- [ ] **GA4**: označi key events `brief_submit`, `audit_request`, `call_booked`, `email_click`, `linkedin_click`
      i ponovo importuj `docs/gtm-container.json` (imena event-a su promenjena).
- [ ] **OG slike**: posle nove studije ili servisa pokreni `npm run og` (u `web/`) i commit-uj PNG-ove.

## P0 — pre deploy-a
- [ ] **Email Routing za `marko@mkweb-dev.com`** (Cloudflare → Email → Email Routing, besplatno).
      Sajt svuda prikazuje ovu adresu; dok routing ne radi, mejlovi na nju se vraćaju pošiljaocu.
- [ ] **Poštanska adresa** za `/legal/` i `/privacy/` (GDPR: identitet rukovaoca).
      Upiši je u Sanity → Site settings → Legal details (ili u `web/src/site.config.ts` → `legalEntity.address`).
      Dok je prazna, stranice pokazuju "Belgrade, Serbia" — bez placeholder teksta.
- [ ] **Search Console**: verifikuj domen (DNS TXT), pošalji `/sitemap.xml`, pregledaj početnu + 3 studije.
      Indeksiranje je uključeno (tvoja odluka, 6. 12. 2026).
- [ ] **Sanity**: obriši MC Adventure i Diamond Rose Sanctuary (u kodu su već sakriveni).
- [ ] **Sanity → Site settings**: otvori dokument jednom i klikni Publish (može prazan — prazna polja uzimaju vrednosti iz koda).

## P1 — prve dve nedelje
- [ ] **Cal.com** (besplatno): dva event type-a — "20-min intro" i "20-min partner call".
      Linkove upiši u Sanity → Site settings (ili `NEXT_PUBLIC_BOOKING_URL` / `NEXT_PUBLIC_BOOKING_URL_PARTNER`).
      Dok ih nema, dugmad kažu "Send a project brief" i vode na formu — labela uvek odgovara odredištu.
- [ ] **HubSpot** (besplatan CRM): Settings → Integrations → Private apps → scope-ovi
      `crm.objects.contacts.write` i `crm.objects.deals.write` → token kao secret `HUBSPOT_TOKEN`.
      Bez tokena forma radi kao pre (samo email).
- [ ] **GTM + GA4**: `NEXT_PUBLIC_GTM_ID`. U GA4 isključi Enhanced measurement → "Form interactions"
      (inače GA4 sam šalje `form_start`/`form_submit` i duplira naše). Vidi `docs/analytics-setup.md`.
- [ ] **Microsoft Clarity** (opciono): `NEXT_PUBLIC_CLARITY_ID`. Učitava se tek posle "Accept analytics".
- [ ] **Turnstile**: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + secret `TURNSTILE_SECRET_KEY`.
- [ ] **Profili (sameAs)**: GitHub, Upwork, Clutch, GoodFirms URL-ovi u Site settings → Profiles.
      Research P-09: otvori Clutch i GoodFirms profile; isti naziv i opis svuda ("mkweb-dev — senior WordPress & headless engineering").

## Sadržaj koji treba da potvrdiš (piše na sajtu)
- [ ] Obećanja (potvrdio si 6. 12.): NDA, bez kontakta sa klijentom, kod je klijentov, staging, ponuda za 1 radni dan, 30 dana garancije.
      **DPA/SCC nije na sajtu** — dodaj tek kad imaš šablon koji je pregledao pravnik (research sekcija 34).
- [ ] `/process/`: "Testing and QA", "Security" i "If I am unavailable" — opisuju kako radiš. Pročitaj i ispravi ako nije tačno.
- [ ] Tekstovi 11 servisnih strana (`web/src/content/services.ts` ili Sanity → Service). Research kaže: copy je smernica, konačna reč je tvoja.
- [ ] Banner "Taking 2 new clients for January" ističe 31. 1. 2027 (Site settings → Availability banner).
- [ ] `web/src/content/work.ts`: disclosure i uloga za svih 14 projekata (newtarget je samo u iskustvu na /about/). Intelsat ostaje van početne dok ne potvrdiš detalje.
- [ ] Preporuke sa LinkedIn-a (Marko Markovic, Laura Johnson): javi im da su citirane.
- [ ] Citati klijenata (research A-07): pitaj newtarget, Swan i Zignify za 1–2 rečenice i jedan proverljiv rezultat.

## Kasnije (P2/P3 iz research-a)
- [ ] Prepisati 4 izdvojene studije u formatu problem → rizik → odluka → rezultat (sekcija 42).
- [ ] Prva 4 članka (sekcija 48). Dok nema 2 objavljena, `/writing/` je noindex i nije u sitemap-u.
- [x] OG slika po strani (D-21, urađeno u v1.8.0). Looker Studio dashboard (D-26), lead magnet (D-28, posle 16. nedelje).
- [ ] Rate card PDF za agencije (P-10) — deli se tek posle poziva. Cene nisu javne (tvoja odluka).
- [ ] Pregled cene ($35/h) posle 3–5 preporuka ili 6 meseci.
