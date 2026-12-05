@root v2
# Poglavlje 17 — Meni bez navigacije i prelazi kao „sledeće poglavlje"

**Cilj:** na desktopu nema horizontalnih linkova. Zaglavlje ima ime, status, dugme za zakazivanje i **veće** dugme „Menu". Kad promeniš stranu, nova uleti sa desne strane kao sledeća stranica priče; kad iz menija ideš na sekciju, meni odlazi ulevo.

:::zasto Zašto skloniti navigaciju?
Lead-gen strana ima jedan glavni cilj: zakazan razgovor. Sedam linkova u zaglavlju je sedam izlaza. Sa samo dva dugmeta (Book i Menu) oko na prvom ekranu ima jedan jasan sledeći korak. Meni je i dalje tu — kao sadržaj knjige, kad ti zatreba.
:::

## lib/transition.ts — mala „magistrala" događaja

@file web/src/lib/transition.ts

- `startPageTransition()` ne radi animaciju sama. Samo pošalje događaj `mk:page-transition`. Bilo ko (meni, link, forma) može da zatraži prelaz, a samo jedna komponenta (`PageTransition`) zna kako da ga izvede.
- `isPageChange()` — **čista funkcija**: da li link vodi na drugu stranu *ovog* sajta? Spoljni linkovi i linkovi na istu stranu (`/#about` dok si na `/`) ne dobijaju zavesu. `norm()` izjednačava `/work` i `/work/`.
- `labelForPath()` — tekst na zavesi („For agencies", „Case study").

:::wp WordPress paralela
Ovo je `do_action('mk_page_transition', $request)` + `add_action(...)` u jednom fajlu. Ko šalje događaj ne zna ko ga sluša — isti princip kao hook-ovi.
:::

## PageTransition.tsx — zavesa

@file web/src/components/motion/PageTransition.tsx

Tri efekta, tri koraka:

1. **Delegirani klik.** Jedan listener na celom `document`-u (u *capture* fazi, pre React-a) hvata klik na bilo koji interni link. Ako vodi na drugu stranu, sprečava običnu navigaciju i traži prelaz. Preskače: `target="_blank"`, `download`, `data-no-transition`, linkove u meniju (meni sam zove prelaz) i klikove sa Ctrl/Cmd (otvaranje u novom tabu mora da radi).
2. **„In" polovina.** Zavesa krene sa `xPercent: 100` (van ekrana desno) do `0`. Kad pokrije ekran — `router.push(href)`.
3. **„Out" polovina.** Kad se `pathname` promeni na ciljnu stranu, zavesa ode na `xPercent: -100` (levo). Nova strana je već iscrtana ispod.

- `waitingFor` je `useRef`, ne `useState`: vrednost treba da preživi render, ali njena promena ne sme da izazove novi render.
- `prefers-reduced-motion` → bez zavese, obična navigacija. Animacija nikad nije uslov da sajt radi.
- Zavesa ima `aria-hidden="true"`: čitač ekrana ne treba da čita „Next chapter".

:::zamka `stopPropagation` i Next-ov `<Link>`
Bez `e.stopPropagation()` bi i naš listener i Next-ov `<Link>` reagovali na isti klik: `Link` bi odmah promenio stranu, a zavesa bi se pojavila posle. Capture faza + `preventDefault` + `stopPropagation` znači: prvi smo, i jedini.
:::

## Header — dva dugmeta

@file web/src/components/layout/Header.tsx

@file web/src/components/layout/Header.module.css

- `.book` i `.menuBtn` su visoki 52 px — lako se pogađaju i mišem i prstom.
- Status („Taking 2 new clients for January") se krije ispod 1100 px — na manjim ekranima prednost ima dugme.

## Menu — sadržaj priče

@file web/src/components/layout/Menu.tsx

- `onLinkClick(e, item)` sada dobija ceo `MenuItem`, ne samo `href` — jer prelaz zavisi od `item.kind`.
- **`'page'`**: pozove `startPageTransition` sa `onCovered`. Kad zavesa pokrije ekran, meni se zatvori **bez** animacije (`instantClose`) — korisnik ga ionako ne vidi.
- **`'section'`**: izlazna animacija je klizanje celog menija ulevo (`xPercent: -100`), pa skrol do sekcije.
- Desna kolona: status, „Next step" (dugme za zakazivanje), lokalno vreme u Beogradu, email i LinkedIn.

@file web/src/components/layout/Menu.module.css

:::senior Dve animacije, jedan obrazac
Obe izlazne animacije završavaju istim `finish()` iz Deo I („animate out before unmount"). Dodali smo novu granu, a nismo dirali deo koji već radi. Kad menjaš kod koji radi, dodaj novu putanju pored stare umesto da prepisuješ staru.
:::

## SiteMotion — manje, ali tačnije

@file web/src/components/motion/SiteMotion.tsx

- Hero animacija sada cilja `.hero-title` (deli se po redovima) i redom otkriva podnaslov, dugmad i dokaz.
- Uklonjene su animacije za sekcije koje više ne postoje (statement, lab, contact, horizontalni skrol usluga).
- Portret se **nikad** ne sakriva animacijom: on je LCP slika. Sakrivena LCP slika = loš Core Web Vitals.

:::testiraj
1. Otvori meni → klik na „For agencies": zavesa uleti zdesna sa natpisom, strana se promeni, zavesa ode ulevo.
2. Otvori meni → klik na „About": meni klizne ulevo, strana skroluje do sekcije.
3. Ctrl/Cmd + klik na link → otvara se novi tab, bez zavese.
4. Uključi „Reduce motion" u sistemu → nema zavese, sve i dalje radi.
:::

:::commit
`feat(nav): menu-only header and storytelling page transitions`
:::
