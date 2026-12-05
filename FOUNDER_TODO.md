# FOUNDER_TODO — odluke i podaci koje samo ti možeš da daš

Sve ovde je namerno ostavljeno prazno ili na bezbednoj podrazumevanoj vrednosti. Sajt radi i bez ovoga.
Redosled = prioritet.

## Pre deploy-a (važno)
- [ ] **Indeksiranje je UKLJUČENO.** Globalni `X-Robots-Tag: noindex` je uklonjen iz `web/public/_headers`. Deploy = sajt ide u Google.
      Za preview okruženja postavi `NEXT_PUBLIC_ALLOW_INDEXING=false`.
- [ ] **Sanity:** obriši (ili unpublish) projekte *MC Adventure* i *Diamond Rose Sanctuary* u Studiju.
      Iz koda su uklonjeni i sakriveni su preko `web/src/content/work.ts` (`disclosure: 'hidden'`), ali Sanity je izvor istine.
- [ ] Pročitaj sve tekstove na početnoj (hero, FAQ odgovori u `web/src/content/home.ts`) i ispravi sve što nije tačno.

## Nalozi i ključevi (Cloudflare → Worker → Settings → Variables / Build variables)
- [ ] `NEXT_PUBLIC_BOOKING_URL` — Cal.com link kad ga napraviš. Do tada dugmad "Book a 20-min intro" vode na formu (`/#start`).
- [ ] `NEXT_PUBLIC_GTM_ID` — GTM kontejner (GA4 tag ide unutar GTM-a). Bez njega nema GTM-a ni cookie banera.
- [ ] `NEXT_PUBLIC_CF_BEACON_TOKEN` — Cloudflare Web Analytics token (Analytics & Logs → Web Analytics → Add site → JS snippet → `token`).
- [ ] Turnstile: napravi widget u Cloudflare → Turnstile. `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (build var) + `TURNSTILE_SECRET_KEY` (secret: `npx wrangler secret put TURNSTILE_SECRET_KEY`).
      Bez secret-a Worker preskače proveru (forma i dalje radi, sa honeypot zaštitom).
- [ ] Email Routing (besplatno): kad ga uključiš (`marko@mkweb-dev.com` → Gmail), promeni `INQUIRY_TO` u `web/wrangler.jsonc`.

## Sadržaj
- [ ] `web/src/site.config.ts`: `github` i `upwork` URL (prazno = ne prikazuje se), `availability` (`open` / `limited` / `booked`).
- [ ] Impressum / Privacy: proveri ime i adresu na `/privacy/` (`companyName` je prazan jer nemaš firmu — to je u redu).
- [ ] `web/src/content/work.ts`: za svih 15 projekata potvrdi `disclosure` (`public` / `anonymized`) i `badge` (Direct / Via agency / In-house).
      NDA projekte prebaci na `anonymized`.
- [ ] Logo klijenata — samo uz dozvolu. Trenutno nijedan logo nije prikazan.
- [ ] Preporuke sa LinkedIn-a (Marko Markovic, Laura Johnson): javne su, ali je fer da im javiš da su citirani na sajtu.
- [ ] Upwork oznaka na karticama je tekstualni bedž "Upwork" u njihovoj zelenoj boji, ne zvanični logo fajl.
      Ako želiš pravi logo: stavi SVG u `web/public/brands/upwork.svg` i zameni `<span>` u `Testimonials.tsx` sa `<img>`.
- [ ] Nove Upwork ocene dodaj u `testimonials` / `upworkContracts` (`home.ts`). Nikad ne izmišljaj ocene ni brojeve.

## Kasnije (faza 2 iz brief-a)
- [ ] HubSpot (besplatni CRM): portal ID + form GUID → Worker prosleđuje upit.
- [ ] Sanity šema: `answerSummary`, `buyerType`, `disclosure` polja na projektu (sada su u kodu).
- [ ] OG slika po studiji slučaja (sada svi koriste `og-default.png`).
- [ ] Filter po tipu klijenta na `/work/`.
- [ ] Lighthouse na produkciji (cilj: LCP < 2.5s, CLS < 0.1) — vidi `docs/launch-checklist.md`.
