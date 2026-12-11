---
title: WooCommerce checkout is slow: what to check first
slug: woocommerce-slow-checkout-what-to-check
seoTitle: Slow WooCommerce Checkout: What to Check
seoDescription: How to diagnose a slow WooCommerce checkout: measure first, then hosting, HPOS, cart fragments, payment and shipping plugins, and the database.
cluster: woocommerce
relatedService: woocommerce-development
publishedAt: 2026-12-11T12:00:00Z
excerpt: A slow checkout costs sales on every order. The cause is usually one of a few things, and guessing wastes days. Here is the order I check them in, from measuring the problem to the fixes that usually matter most.
answerFirst: To fix a slow WooCommerce checkout, measure first: find whether the delay is the page load, the order submission or a payment step. Then check hosting and PHP, HPOS order storage, cart fragments, payment and shipping plugins, and the database. Fix the measured bottleneck on staging, one change at a time.
---

## Why is the checkout slower than the rest of the store?

Product and category pages can be cached and served in milliseconds. The cart and checkout cannot: they are different for every shopper, so WordPress, WooCommerce and every active plugin run on each request. Shipping rates are calculated, taxes applied, coupons validated, and when the shopper clicks "Place order", an order is written to the database and a payment provider is called. Each of those steps can be the slow one.

That is why the first job is not to install a speed plugin. It is to find out which step is slow.

## Step 1: Measure where the time goes

Split the checkout into three moments and time each one:

1. **Loading the checkout page.** Open it with a product in the cart. In the browser's developer tools (F12 → Network), look at the first document request: a long wait before the first byte means the server is slow to build the page.
2. **Updating the checkout.** Change the country or shipping method and watch the update_order_review request. If it takes seconds, shipping or tax calculation is the bottleneck.
3. **Placing the order.** Click "Place order" on staging with a test payment method and time the request. If this is slow, look at order storage, payment gateways and anything hooked into order creation (emails, CRM syncs, stock updates).

On the server side, a profiling tool such as Query Monitor on staging shows slow database queries and which plugin runs them. Write the numbers down before you change anything, so you can prove what helped.

## Step 2: Check hosting, PHP version and object caching

Because checkout cannot be page-cached, raw server speed matters more here than anywhere else on the site.

- **PHP version.** Run a currently supported PHP version that your plugins support. Old versions are slower and no longer receive security fixes.
- **Persistent object cache.** Redis or Memcached keeps repeated database lookups in memory. On busy stores it often makes the biggest difference to uncached pages like checkout.
- **Resources.** Shared hosting with a few PHP workers can queue checkout requests during traffic peaks. If checkout is fast at night and slow at lunchtime, that is the sign.
- **Make sure checkout is not cached.** The opposite mistake also happens: a caching layer that caches cart or checkout pages causes wrong totals and errors. Cart, checkout and my-account pages must be excluded.

## Step 3: Use High-Performance Order Storage (HPOS)

WooCommerce historically stored orders as WordPress posts and post meta, which gets slow as a store grows. High-Performance Order Storage moves orders into dedicated tables. WooCommerce's own [developer documentation](https://developer.woocommerce.com/docs/features/orders/high-performance-order-storage/) says HPOS is enabled by default for new installations from WooCommerce 8.2, released in October 2023, and that existing stores need to switch it on.

In WooCommerce's [announcement](https://developer.woocommerce.com/2023/03/07/high-performance-order-storage-is-soon-to-be-the-new-normal/), the team reported that checkout was up to 1.5 times faster in their testing after enabling HPOS. Results on a real store depend on its plugins and data, so treat that as a direction, not a promise.

Older stores often still run on posts storage. Check **WooCommerce → Settings → Advanced → Features**. Before switching, confirm that every extension that touches orders is marked HPOS-compatible, run the migration on staging and test orders, refunds and reports.

## Step 4: Check cart fragments and front-end scripts

WooCommerce's cart fragments script updates the mini cart without a page reload by calling admin-ajax. It cannot be cached, so on every page where it loads it adds an extra request. Since [WooCommerce 7.8](https://developer.woocommerce.com/2023/06/16/best-practices-for-the-use-of-the-cart-fragments-api/), the script is no longer loaded on every page by default; it loads where the mini-cart widget is used, where a theme or plugin depends on it, or where it is enqueued in code.

Many themes still load it everywhere. Check the Network tab for get_refreshed_fragments requests. If you see them on pages without a mini cart, find the theme or plugin that enqueues the script. WooCommerce suggests the Mini-Cart block as an alternative to the older widget.

On the checkout page itself, look at the scripts that load: chat widgets, popups, review badges and tracking scripts all compete with the checkout for the shopper's device. Keep only what the checkout needs, and load marketing scripts after consent.

## Step 5: Review payment and shipping plugins

A single extension is often enough to slow a checkout down:

- **Live shipping rates.** Plugins that call a carrier API for every address change add the carrier's response time to each update. Cache rates where the plugin allows it, and set sensible timeouts.
- **Several payment gateways.** Each active gateway can load its own scripts on checkout. Disable gateways you do not use.
- **Work hooked into order creation.** CRM syncs, ERP exports, PDF invoices and custom emails that run during "Place order" make the shopper wait for all of them. Move that work to a background job, for example with WooCommerce's Action Scheduler, so the order completes first.

A quick test on staging: switch to a default theme and disable non-essential plugins, then add them back one at a time while you measure. It is slow, but it finds the cause.

## Step 6: Clean the database

Large stores collect expired transients, old sessions, orphaned meta and years of completed scheduled actions. Check the size of the options table and the autoloaded options in particular, since they load on every request. Clean up on staging first, with a backup, and avoid one-click "optimise everything" tools on a live store.

## What not to do

- Do not cache the cart or checkout pages.
- Do not test speed fixes on the live store during business hours.
- Do not stack several optimisation plugins that fight over the same files.
- Do not change five things at once; you will not know which one helped or which one broke the checkout.

## A checkout speed checklist

1. Measure page load, checkout updates and order placement separately.
2. Confirm a supported PHP version and a persistent object cache.
3. Exclude cart, checkout and account pages from page caching.
4. Switch to HPOS after checking extension compatibility on staging.
5. Remove cart fragments where there is no mini cart.
6. Cut checkout scripts to what the checkout needs.
7. Review shipping and payment plugins; move slow work off the order request.
8. Clean the database with a backup in place.
9. Measure again and keep the before and after numbers.

## When to get help

If the measurements point to custom code, a plugin conflict or slow order processing, that is development work rather than settings. I [audit WooCommerce stores](/technical-audit/) for performance, accessibility and code quality, then fix the checkout on staging as part of [WooCommerce development](/woocommerce-development/), so nothing breaks while customers are buying.

## FAQ
Q: Can I cache the WooCommerce checkout page?
A: No. Cart, checkout and my-account pages are different for every shopper and must be excluded from page caching. Use a persistent object cache to speed them up instead.

Q: Does HPOS make checkout faster?
A: It can. WooCommerce reported checkout up to 1.5 times faster in its own testing. Check that your extensions support HPOS and test the switch on staging first.

Q: What are WooCommerce cart fragments?
A: A script that updates the mini cart through an uncached AJAX request. Since WooCommerce 7.8 it is only loaded where it is needed, but some themes still load it on every page.

Q: Why is "Place order" slow when the checkout page loads quickly?
A: Usually because of work that runs during order creation: payment gateway calls, CRM or ERP syncs, invoices or custom emails. Move non-essential work to background jobs.

Q: Will a speed plugin fix a slow checkout?
A: Rarely on its own. Speed plugins mostly help cached pages. Checkout problems are usually in hosting, plugins, order storage or the database.

## Sources
- High-Performance Order Storage, WooCommerce Developer Docs | https://developer.woocommerce.com/docs/features/orders/high-performance-order-storage/
- High Performance Order Storage is (soon to be) the New Normal, WooCommerce Developer Blog | https://developer.woocommerce.com/2023/03/07/high-performance-order-storage-is-soon-to-be-the-new-normal/
- Best practices for the use of the cart fragments API, WooCommerce Developer Blog | https://developer.woocommerce.com/2023/06/16/best-practices-for-the-use-of-the-cart-fragments-api/
