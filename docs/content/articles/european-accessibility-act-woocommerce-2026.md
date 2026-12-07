---
title: European Accessibility Act in 2026: what WooCommerce stores must fix first
slug: european-accessibility-act-woocommerce-2026
seoTitle: EAA in 2026: What WooCommerce Stores Must Fix
seoDescription: The EAA is now enforced: first fines, court orders and inspections. What it means for WooCommerce stores and which checkout fixes come first.
cluster: accessibility
relatedService: technical-audit
publishedAt: 2026-12-07T09:00:00Z
excerpt: Eighteen months after the deadline, the European Accessibility Act has fines, court orders and shop inspections behind it. Here is what that means for a WooCommerce store and where to start.
answerFirst: Yes, if your WooCommerce store sells to EU consumers and your business has 10 or more employees or over €2 million turnover. The European Accessibility Act has been enforceable since June 2025, and 2026 brought the first fines and court orders. Start with an accessibility statement, then make search, product pages and checkout work by keyboard and screen reader.
---

## What is the European Accessibility Act, in one paragraph?

The European Accessibility Act (Directive (EU) 2019/882, the "EAA") sets one accessibility standard for a list of products and services sold to consumers in the EU. E-commerce is on that list. It became enforceable on **28 June 2025**, and each EU country enforces it through its own national law — for example the BFSG in Germany. In practice, an online store has to be usable by people who navigate with a keyboard, a screen reader, zoom or voice control, and it has to say publicly how accessible it is.

## Does it apply to my WooCommerce store?

Usually yes, if all three are true:

- You sell to **consumers** (B2C) in at least one EU country — your company does not have to be in the EU.
- Your business has **10 or more employees or more than €2 million** annual turnover. Smaller businesses that provide services are exempt as microenterprises ([Level Access overview](https://www.levelaccess.com/blog/eaa-compliance-in-2026-how-enforcement-has-evolved-and-what-to-expect-next/)).
- The store is where the purchase happens — browsing, search, product pages, cart, checkout and account.

Being a WooCommerce store changes nothing legally. The platform gives you a reasonably accessible base, but themes, page builders, filter plugins, mini-carts and payment add-ons are where most problems appear.

## What has enforcement looked like so far?

The first year was mostly letters and inspections. In 2026 it moved to sanctions. A few dated examples:

- **Sweden, October 2025:** the Post and Telecom Authority (PTS) opened its first e-commerce cases. Its review looks at the homepage, a product page and search.
- **France, 4 June 2026:** a court in Caen ordered Carrefour France to make its website and app fully accessible within six months, with a **€500 penalty per day** of delay. The company's own claim of 71% conformance was not enough.
- **Czechia, 12 August 2026:** the Czech Trade Inspection Authority reported 47 inspections of online stores and the first publicly reported EAA fines — **€800–€1,000** each for four companies with **no accessibility statement**.
- **Germany:** competitors and law firms have sent formal warning letters ("Abmahnungen") to online shops, and the national law allows fines of up to €100,000 per violation.

Sources for all four are listed at the end. The pattern is clear: authorities start with the cheapest thing to check — the accessibility statement — and then test the buying journey.

## Which standard do I have to meet now?

The technical benchmark is the European standard **EN 301 549**, which builds on WCAG. Version **4.1.1 was published on 2 September 2026** and incorporates **WCAG 2.2 Level AA**; it becomes the presumed standard for the EAA once the Commission cites it in the Official Journal. If you are fixing a store today, aim for WCAG 2.2 AA so you do not fix it twice.

WCAG 2.2 added criteria that hit online stores directly ([W3C: What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)):

- **Focus not obscured** — a sticky header, cookie banner or chat bubble must not hide the element a keyboard user is on.
- **Target size (minimum)** — small controls such as quantity "+ / −" buttons need at least 24 × 24 px of clickable area, or enough space around them.
- **Redundant entry** — do not make people type the same information twice; "Shipping address same as billing" counts.
- **Accessible authentication** — log-in must not depend on a memory or puzzle test; allow password managers and pasting.
- **Consistent help** — help or contact links sit in the same place on every page.

## What should a WooCommerce store fix first?

Fix in the order a regulator, a customer and a lawyer would notice:

1. **Publish an accessibility statement.** Say which standard you follow, what is not accessible yet, and how a customer can report a problem and get help. Link it from the footer of every page. This is what the first fines were for.
2. **Make checkout work with a keyboard only.** Tab through the cart and checkout: every field, the country select, the shipping options, the terms checkbox and the "Place order" button must be reachable, visibly focused and usable without a mouse.
3. **Label every form field and announce errors.** Placeholders are not labels. When validation fails, the error must be next to the field, in text, and read out by a screen reader — WooCommerce's default notices at the top of the page are often missed.
4. **Fix search and filters.** AJAX product filters and live search are the most common blockers: results change but nothing is announced, and focus gets lost.
5. **Check the mini-cart, modals and the cookie banner.** Off-canvas carts and pop-ups must trap focus while open, close with Escape and return focus where it was.
6. **Product pages:** meaningful alt text on product images, variation selectors that work without colour alone, and sufficient text contrast on prices and sale badges.
7. **Test payment steps.** Card fields usually come from the payment provider in an iframe — you cannot fix their code, but you must check that the journey works and choose providers that are accessible.

An overlay widget (the "accessibility toolbar" kind) does not fix any of the above. The problems are in the theme and plugin code, and they are fixed there.

## How do I test it without a big budget?

- Run an automated scan (axe DevTools, WAVE or Lighthouse) on the homepage, one category, one product, cart and checkout. It catches a part of the problems — mostly contrast, missing labels and alt text.
- Do one **keyboard-only** purchase on staging, from search to "Order received".
- Do the same purchase once with a screen reader: NVDA on Windows or VoiceOver on a Mac or iPhone.
- Write down what failed, fix it on staging, and keep the list: documented progress is exactly what authorities ask for.

## What does a WooCommerce accessibility audit include?

When I audit a store, the review covers the templates that matter for the EAA — homepage, category, product, cart, checkout and account — against WCAG 2.2 AA, plus the accessibility statement. You get a prioritised fix list with effort per item, so the checkout blockers are fixed first. It is a technical review, not a legal certificate: whether the law applies to your company is a question for a lawyer.

## FAQ
Q: Does the European Accessibility Act apply to stores outside the EU?
A: Yes. It applies to businesses that sell to consumers in the EU, wherever the company is registered. A UK or US store with EU customers is in scope if it is not a microenterprise.

Q: Is there a fine for not having an accessibility statement?
A: There can be. In August 2026 the Czech Trade Inspection Authority fined four online stores €800–€1,000 each for having no accessibility statement — the first publicly reported EAA fines.

Q: Is WCAG 2.1 enough, or do I need WCAG 2.2?
A: The EAA's presumed standard EN 301 549 v4.1.1, published in September 2026, incorporates WCAG 2.2 Level AA. If you are fixing a store now, aim for WCAG 2.2 AA so the work stays valid.

Q: Will an accessibility overlay plugin make my store compliant?
A: No. Overlays add a toolbar on top of the page but do not fix the theme and plugin code underneath, which is where keyboard, label and focus problems live.

Q: Are small WooCommerce stores exempt?
A: Microenterprises that provide services — fewer than 10 employees and no more than €2 million annual turnover — are exempt from the service requirements. Check your national law, as details vary by country.

## Sources
- Directive (EU) 2019/882 (European Accessibility Act) — EUR-Lex | https://eur-lex.europa.eu/eli/dir/2019/882/oj
- EAA compliance in 2026: how enforcement has evolved — Level Access | https://www.levelaccess.com/blog/eaa-compliance-in-2026-how-enforcement-has-evolved-and-what-to-expect-next/
- Early signs of EAA enforcement across Europe — Deque | https://www.deque.com/blog/early-signs-of-eaa-enforcement-across-europe/
- The EAA and BFSG: recap and update — Taylor Wessing | https://www.taylorwessing.com/zh-hant/insights-and-events/insights/2026/06/the-eaa-and-bfsg-recap-and-update
- What's new in WCAG 2.2 — W3C WAI | https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
