---
title: GA4 showing no data? A step-by-step fix with Tag Manager and consent mode
slug: ga4-no-data-fix-tag-manager
seoTitle: GA4 Showing No Data? Step-by-step Fix
seoDescription: GA4 empty after setup? Check processing delay, measurement ID, Tag Manager publishing, consent mode and filters in order, with Realtime and DebugView.
cluster: integrations
relatedService: ga4-gtm-tracking
publishedAt: 2026-12-11T10:00:00Z
excerpt: An empty GA4 property is almost always one of six problems, and you can find which one in about fifteen minutes. Here is the order I check them in, using Tag Assistant, Realtime and DebugView.
answerFirst: If GA4 shows no data, first wait 24 to 48 hours, because standard reports are processed with a delay. Then check Realtime. If Realtime is empty too, the problem is the tag: wrong measurement ID, an unpublished Tag Manager container, consent blocking the tag, or a filter. Tag Assistant shows which one in minutes.
---

## Why is GA4 not showing any data?

There are two very different situations, and the fix depends on which one you are in:

- **Realtime shows visitors, but standard reports are empty.** Tracking works. GA4 simply has not processed the data yet, or a report setting hides it.
- **Realtime is empty too.** No events reach GA4. The tag is missing, misconfigured, blocked by consent, or never published.

Open **Reports → Realtime** in GA4, visit your own site in another tab and accept analytics cookies. If you appear within a minute, skip to the section on empty standard reports. If you do not, work through the steps below in order.

## Step 1: Rule out the processing delay

Google states that many reports and explorations [can take 24 to 48 hours](https://support.google.com/analytics/answer/9333790) to process data, and that Realtime and DebugView are the tools to confirm collection in the meantime. A property created this morning will show empty standard reports until tomorrow, even when everything is set up correctly. During that window the numbers can also still change.

So the first rule is simple: on a new setup, judge by Realtime and DebugView, not by the standard reports.

## Step 2: Check the measurement ID

GA4 receives data through a web data stream with a measurement ID that starts with **G-**. Tag Manager containers have IDs that start with **GTM-**. A common mistake is pasting the GTM container ID into the place where the GA4 measurement ID belongs, or the other way round.

1. In GA4, go to **Admin → Data streams**, open your web stream and copy the **Measurement ID** (G-XXXXXXXXXX).
2. In Tag Manager, open your Google tag (or the variable that holds the ID) and confirm it contains exactly that G- value.
3. On the website, the container snippet should contain the **GTM-** ID, not the G- one.

One wrong character here is enough for months of silence.

## Step 3: Make sure the Tag Manager container is published

Changes in Tag Manager only reach visitors after you click **Submit** and publish a version. Preview mode does not publish anything. Check **Versions** in Tag Manager: the live version should contain your Google tag and its trigger. If the top version says it is not published, nothing you configured is running on the site.

Then confirm the container actually loads. Open the site, press F12, go to the **Network** tab and search for `gtm.js`. If it is missing, the snippet is not on the page, a caching plugin is serving an old version, or the site only loads Tag Manager after consent (see step 5).

## Step 4: Use Tag Assistant to see what fires

Tag Manager's [preview and debug mode](https://support.google.com/tagmanager/answer/6107056) lets you browse the site as if your current draft were live and shows which tags fired, in which order. Click **Preview** in Tag Manager, enter your URL and connect.

In the Tag Assistant window, look at three things:

- **Container loaded.** The summary shows your GTM- container. If not, go back to step 3.
- **Google tag fired.** It should fire on the initial page view. If it says "Not fired", open it and read which trigger condition failed.
- **Consent state.** The Consent tab shows whether analytics_storage was denied or granted when the tag tried to run.

While preview mode is active, GA4 also shows your session in **Admin → DebugView**, with each event as it arrives.

## Step 5: Check consent mode and your cookie banner

In the EU and UK most sites only start analytics after the visitor agrees, and this is the most common reason for an empty property after a cookie banner is added.

Google's consent mode has four main parameters: analytics_storage, ad_storage, ad_user_data and ad_personalization. The [developer guide](https://developers.google.com/tag-platform/devguides/consent) shows the pattern: set a default state (usually denied), then send an update when the visitor makes a choice. In [basic consent mode](https://developers.google.com/tag-platform/security/concepts/consent-mode), Google tags do not load at all until the visitor interacts with the banner.

What to check:

1. The banner actually sends a consent **update** with analytics_storage set to granted when the visitor accepts. Without the update, the tag waits forever.
2. The update reaches Tag Manager. In Tag Assistant, the Consent tab should show granted after you click accept.
3. If your site loads Tag Manager only after consent, the first page view can be missed, because the page has already loaded. Send a page_view event right after consent is granted, or you lose the landing page of every consenting visitor.
4. Test with your own consent accepted. If you click "reject" while testing, an empty Realtime report is the correct result.

## Step 6: Look for filters, ad blockers and the wrong property

- **Data filters.** In **Admin → Data settings → Data filters**, an active internal-traffic filter can exclude more than you expect. Check which filters are active and what they match.
- **Wrong property.** Agencies often have several properties with similar names. Confirm the measurement ID in the stream belongs to the property you are looking at.
- **Ad blockers.** Many blockers stop Google Analytics completely. Test in a clean browser profile with no extensions.
- **Time zone and date range.** Make sure the report date range includes today, in the property's time zone.

## Realtime works but standard reports are empty

If you appear in Realtime, collection is working. Wait for processing, then check that the date range includes the days you expect and that no comparison or filter is applied to the report. Remember that GA4 thresholds and consent can hide small numbers on a new, low-traffic site, so a handful of visits may not show the way you expect in every report.

## A tracking checklist for every new site

1. GA4 property and web data stream created; measurement ID copied.
2. Tag Manager container installed on every page; snippet contains the GTM- ID.
3. Google tag in Tag Manager with the G- ID, firing on initialisation or all pages.
4. Consent defaults set to denied; the banner sends an update on accept and on reject.
5. Key events defined: form submissions, calls booked, email clicks, purchases.
6. Container published, then verified in Tag Assistant and DebugView.
7. Internal traffic filter set up, so your own visits do not count.
8. A note in the project documentation of what is tracked and why.

## When to get help

If you have worked through all six steps and Realtime is still empty, the cause is usually in the theme or a plugin: a script that strips the container, a caching layer serving old HTML, or a consent plugin that never sends the update. That is where a developer who can read the page source and the network requests saves you hours. I set up and repair [GA4 and Tag Manager tracking](/ga4-gtm-tracking/) on WordPress, WooCommerce and Next.js sites, including consent mode and conversion events. If you are not sure where the problem is, a [technical audit](/technical-audit/) checks tracking along with speed and accessibility.

## FAQ
Q: How long does GA4 take to show data?
A: Realtime shows events within about a minute. Standard reports and explorations can take 24 to 48 hours to process, so judge a new setup by Realtime and DebugView first.

Q: What is the difference between a G- ID and a GTM- ID?
A: G- is the GA4 measurement ID of a web data stream. GTM- is a Tag Manager container ID. The container snippet goes on the website, and the G- ID goes inside the Google tag in Tag Manager.

Q: Why does GA4 show data only after I accept cookies?
A: Because consent mode or your banner blocks analytics until the visitor agrees. That is expected behaviour in the EU and UK. Make sure the banner sends a consent update and, if needed, a page_view after consent.

Q: Does preview mode in Tag Manager publish my changes?
A: No. Preview only shows your draft in your own browser. Visitors see changes after you submit and publish a container version.

Q: Can an ad blocker stop GA4 from collecting data?
A: Yes. Many ad blockers block Google Analytics completely, so test in a clean browser profile without extensions.

## Sources
- Confirm that you're collecting data, Google Analytics Help | https://support.google.com/analytics/answer/9333790
- Data freshness and Service Level Agreement constraints, Google Analytics Help | https://support.google.com/analytics/answer/12233314
- Preview and debug containers, Tag Manager Help | https://support.google.com/tagmanager/answer/6107056
- Set up consent mode on websites, Google for Developers | https://developers.google.com/tag-platform/devguides/consent
- Consent mode overview, Google for Developers | https://developers.google.com/tag-platform/security/concepts/consent-mode
