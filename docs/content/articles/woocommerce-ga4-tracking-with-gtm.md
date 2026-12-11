---
title: WooCommerce GA4 tracking with GTM
slug: woocommerce-ga4-tracking-with-gtm
seoTitle: WooCommerce GA4 Tracking With GTM
seoDescription: How to set up reliable GA4 ecommerce tracking on WooCommerce with Google Tag Manager: which events to track and how to test them before trusting the data.
cluster: integrations
relatedService: ga4-gtm-tracking
publishedAt: 2026-12-12T16:00:00Z
draft: true
excerpt: GA4 revenue that does not match WooCommerce orders is one of the most common tracking problems. Here is how to set up ecommerce events through Tag Manager, test them, and find out why the numbers differ.
answerFirst: To track WooCommerce in GA4 with Google Tag Manager, push ecommerce events from the store into the data layer, send them to GA4 through Tag Manager, and test every step with Tag Assistant and GA4 DebugView. The key events are view_item, add_to_cart, begin_checkout, add_shipping_info, add_payment_info and purchase.
---

## Events to track

GA4 has a set of recommended ecommerce events. Using these exact names means the built-in ecommerce reports fill in without extra work.

| Event | When it fires |
| --- | --- |
| view_item_list | A category page or search results are shown |
| view_item | A product page is viewed |
| add_to_cart | A product is added to the cart |
| begin_checkout | The checkout starts |
| add_shipping_info | The shipping step is completed |
| add_payment_info | The payment step is completed |
| purchase | The order is confirmed (fire once only) |

Each event should carry an items array with the product ID, name, price and quantity, and purchase should also carry the transaction ID, value, tax, shipping and currency.

## How the setup works

1. **Install the Tag Manager container** on every page of the store.
2. **Create the data layer.** Either use a plugin that pushes WooCommerce events into the data layer, or add the pushes in a small custom plugin. A plugin is faster to start; custom code gives full control over edge cases such as AJAX add-to-cart buttons and custom checkouts.
3. **Add the Google tag** with your GA4 measurement ID, firing on all pages after consent.
4. **Add GA4 event tags** for each ecommerce event, reading the ecommerce object from the data layer.
5. **Set triggers** for each event name pushed to the data layer.
6. **Test** with Tag Manager's preview mode (Tag Assistant) and GA4 DebugView.
7. **Mark purchase as a key event** in GA4.
8. **Compare GA4 purchases with WooCommerce orders** for at least a week before trusting the reports.

## Testing before you trust the numbers

Open preview mode, accept analytics cookies and go through a full journey: category, product, add to cart, checkout and a test order. In Tag Assistant, check that each event fires once, at the right moment, with the right values. In GA4 DebugView, check that the events arrive with their items and that purchase carries a transaction ID. Standard GA4 reports can take 24 to 48 hours to fill in, so judge the setup by DebugView first.

## Plugin or custom data layer?

A plugin that pushes WooCommerce events to the data layer is the fastest way to start, and for a standard store with a standard theme it can be enough. Custom code makes sense when the store has a custom checkout, AJAX product grids, bundles or subscriptions that the plugin does not handle, or when you want to avoid another plugin on the site. Whichever you choose, test the same full journey: the data layer is only as good as the events it actually sends.

## Consent and tracking in the EU and UK

In the EU and UK, analytics usually starts only after the visitor accepts cookies. That means GA4 will always show fewer purchases than WooCommerce, and that is expected. Make sure the cookie banner sends a consent update to Tag Manager, that the Google tag waits for it, and that the purchase event still fires correctly for visitors who accept on the checkout page.

## Common problems

- **Duplicate purchase events** when a customer reloads the order confirmation page. Fire purchase only once per order ID.
- **Missing add_to_cart events** on AJAX buttons on category pages.
- **Wrong revenue** because tax, shipping or currency are handled differently in the data layer and in WooCommerce reports.
- **Consent mode blocking data** without anyone noticing. Check that the cookie banner sends a consent update.
- **Payment gateways that redirect** the customer and lose the session source, so purchases show as direct or referral traffic.

## Why GA4 and WooCommerce never match exactly

Some difference is normal. Visitors who reject analytics cookies, ad blockers, refunds and cancelled orders all make GA4 revenue lower than WooCommerce revenue. A gap of a few percent is expected. A large gap, or more purchases in GA4 than orders in WooCommerce, means something is wrong: usually duplicates, consent settings or a redirecting gateway.

## How I can help

I owned tracking with GA4, Tag Manager and Meta Pixel across an agency's portfolio at [Social Hype](/work/social-hype/), and I set up and repair ecommerce tracking on WooCommerce as part of [GA4 and Tag Manager tracking](/ga4-gtm-tracking/). If GA4 shows no data at all, start with [this step-by-step fix](/blog/ga4-no-data-fix-tag-manager/). Want your store's tracking checked? [Request a free audit](/technical-audit/).

## FAQ
Q: Do I need Tag Manager, or is a plugin enough?
A: A plugin can be enough for a simple store. Tag Manager gives more control once you add other tags, such as ads conversions or a Meta Pixel.

Q: Why do GA4 and WooCommerce show different revenue?
A: Consent choices, ad blockers, refunds and duplicate events. A small gap is normal; a large one needs a check.

Q: How do I stop duplicate purchase events?
A: Fire purchase only once per order, for example by checking the order ID before pushing the event, so a page reload does not count twice.

Q: Can you set this up for my client?
A: Yes, white label for agencies or directly for store owners.
