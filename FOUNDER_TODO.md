# FOUNDER_TODO — odluke i podaci koje samo ti možeš da daš (v1.7.0)

Sve ovde je namerno prazno ili ima bezbednu podrazumevanu vrednost. Sajt radi i bez ovoga.
Oznake P0/P1 su iz research-a (Developer implementation document, sekcija 60).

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
- [ ] `web/src/content/work.ts`: disclosure i uloga za svih 15 projekata. Intelsat ostaje van početne dok ne potvrdiš detalje.
- [ ] Preporuke sa LinkedIn-a (Marko Markovic, Laura Johnson): javi im da su citirane.
- [ ] Citati klijenata (research A-07): pitaj newtarget, Swan i Zignify za 1–2 rečenice i jedan proverljiv rezultat.

## Kasnije (P2/P3 iz research-a)
- [ ] Prepisati 4 izdvojene studije u formatu problem → rizik → odluka → rezultat (sekcija 42).
- [ ] Prva 4 članka (sekcija 48). Dok nema 2 objavljena, `/writing/` je noindex i nije u sitemap-u.
- [ ] OG slika po strani (D-21), Looker Studio dashboard (D-26), lead magnet (D-28, posle 16. nedelje).
- [ ] Rate card PDF za agencije (P-10) — deli se tek posle poziva. Cene nisu javne (tvoja odluka).
- [ ] Pregled cene ($35/h) posle 3–5 preporuka ili 6 meseci.
