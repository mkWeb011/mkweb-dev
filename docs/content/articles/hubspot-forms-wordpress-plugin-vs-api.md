---
title: HubSpot forms on WordPress: plugin, non-HubSpot forms or the Forms API?
slug: hubspot-forms-wordpress-plugin-vs-api
seoTitle: HubSpot Forms on WordPress: Plugin vs API
seoDescription: Three ways to get WordPress form leads into HubSpot: embedded forms, non-HubSpot form capture and the Forms API. When each fits, and the pitfalls of each.
cluster: integrations
relatedService: hubspot-wordpress-integration
publishedAt: 2026-12-11T11:00:00Z
excerpt: There are three ways to get leads from a WordPress site into HubSpot, and they behave very differently with custom forms, consent and headless sites. Here is how to choose, and what breaks with each.
answerFirst: Use embedded HubSpot forms when marketing wants to edit forms without a developer. Use non-HubSpot form capture only for simple HTML forms. Use the Forms API when you need your own forms, extra validation, a headless site or reliable consent data: the form stays yours and every submission arrives with its fields mapped.
---

## Why does the choice matter?

Every option ends with a contact in HubSpot, so they look interchangeable. They are not. They differ in who can change the form, how reliably submissions are captured, whether consent is recorded properly and whether the site's design and speed stay under your control. Picking the wrong one usually shows up months later as missing leads that nobody noticed.

## Option 1: Embedded HubSpot forms

You build the form in HubSpot and place it on the page with the HubSpot WordPress plugin or the embed code. HubSpot renders the form, stores the submission and handles notifications and follow-up workflows.

**Good for:**

- Marketing teams that want to add fields or change copy without a developer.
- Simple lead forms where HubSpot's layout options are enough.
- Teams that already run their email and workflows in HubSpot.

**Watch out for:**

- Design control is limited, so the form can look different from the rest of the site.
- The form depends on HubSpot's script loading. A slow connection, a script blocker or a consent setup that delays scripts can mean no form at all.
- Every embedded form adds third-party JavaScript to the page.

## Option 2: Non-HubSpot forms (automatic capture)

HubSpot can collect submissions from forms that were not built in HubSpot, such as a theme's contact form. According to HubSpot's [documentation](https://knowledge.hubspot.com/forms/use-non-hubspot-forms), this requires the HubSpot tracking code or the WordPress plugin on the page, and it identifies forms by the HTML form tag.

It sounds like the easiest option, and for a basic contact form it can be. The requirements are strict, though. HubSpot lists conditions such as:

- The form needs an email input of type email and a standard submit button.
- The form must not sit in an iframe and must be present when the page first loads.
- JavaScript bound to the submit event can stop capture.
- Hidden fields are not collected, and single-page apps are not supported.

HubSpot also notes that each click on the submit button can create a submission, so client-side validation can produce partial submissions, and that capture depends on the tracking code loading. In practice this means many modern form plugins, multi-step forms and AJAX forms are not captured reliably. If a lead source matters, test it properly before you rely on it.

## Option 3: The Forms API

Your site keeps its own form (any design, any validation) and sends the data to a form in HubSpot through the [Forms API](https://developers.hubspot.com/docs/api-reference/legacy/marketing/forms/v3-legacy/submit-data-unauthenticated). The submission is linked to that HubSpot form, so lists, notifications and workflows work as if the visitor had used a HubSpot form.

The basic endpoint accepts a POST to `api.hsforms.com/submissions/v3/integration/submit/{portalId}/{formGuid}` with the fields as JSON. It does not need an access token. There is also an authenticated version that requires a token. For accounts hosted in HubSpot's EU data centre, use the regional endpoint: a form in an EU account can return "form not found" on the default host.

**Good for:**

- Custom-designed forms, multi-step briefs and forms with conditional fields.
- Headless sites (Next.js, Gatsby) where there is no WordPress plugin on the front end.
- Sending extra context with each lead: the page URL, campaign parameters, the service the visitor was looking at.
- Passing explicit consent from your own cookie and privacy checkboxes.

**Watch out for:**

- Field names must match HubSpot internal property names exactly, or the value is dropped.
- Dropdown and checkbox properties only accept values that exist as options in HubSpot.
- You need your own spam protection and error handling, and you should log failures, because a failed request is a lost lead.

## How to pass context and consent with the API

The context object in the request carries the page URI, the page name and the HubSpot tracking cookie (hutk) if the visitor has one, which connects the submission to their earlier page views. Only read that cookie if the visitor has accepted the relevant cookies.

The legalConsentOptions object records consent to process data and to receive communications, with the exact text the visitor agreed to. If you collect marketing consent, send it here rather than as a plain checkbox property, so HubSpot stores it as consent.

## Where to send the request from

Sending the request straight from the browser works, and the unauthenticated endpoint supports it. Sending it from your server, or from a small serverless function, is usually better:

- You can validate and filter spam before anything reaches HubSpot.
- You can retry if HubSpot is briefly unavailable and log every failure.
- You can also send a copy of the lead by email, so nothing is lost if the CRM call fails.
- If you use the authenticated endpoint, the token stays on the server and never reaches the browser.

On this site, briefs are sent from a Cloudflare Worker: the form posts to the site's own endpoint, which emails the brief and then submits it to HubSpot. If HubSpot rejects a custom field, the Worker retries with the standard fields only, so the lead still arrives.

## Which option should you choose?

1. **Marketing edits forms often and design is flexible** → embedded HubSpot forms.
2. **One simple HTML contact form and no developer time** → non-HubSpot form capture, tested carefully.
3. **Custom forms, headless front end, consent records or extra lead context** → Forms API, preferably sent from the server.

For most business sites with a real lead flow, I recommend the Forms API: the form stays fast and on-brand, and every field lands where sales expects it. I build these connections as part of [HubSpot and CRM integration for WordPress](/hubspot-wordpress-integration/), and usually pair them with [GA4 and Tag Manager tracking](/ga4-gtm-tracking/) so each lead has a source.

## Common mistakes that lose leads

- **No one tests the form after launch.** A plugin update, a new cookie banner or a theme change can stop submissions silently. Submit a test lead after every significant change.
- **Field names that do not match.** Sending "phone_number" when the HubSpot property is "phone" drops the value without an obvious error on the website.
- **Dropdown values that do not exist in HubSpot.** A new option on the website form must also be added to the HubSpot property, or the request can be rejected.
- **Consent recorded as a normal checkbox.** A ticked box stored as a text property is not the same as consent stored by HubSpot, with the wording the visitor saw.
- **Wrong data centre.** EU-hosted HubSpot accounts need the regional endpoint.
- **No backup channel.** If the only copy of a lead is the CRM request, one failed call loses it. Send an email copy as well, or store submissions until they are confirmed.

## A setup checklist

1. Create the form in HubSpot with every field you will send, and note its form GUID.
2. Map each website field to a HubSpot internal property name.
3. Decide how consent is collected and send it in legalConsentOptions.
4. Add spam protection (a server-side check, not only a hidden field).
5. Send submissions from the server, with retries and error logging.
6. Submit test leads and check the contact, the form submission and any workflows in HubSpot.
7. Document the mapping, so the next person can add a field without guessing.

## FAQ
Q: Do I need a paid HubSpot plan to use forms on WordPress?
A: No. Forms and contacts work on HubSpot's free CRM. Some automation and reporting features need a paid tier.

Q: Why are my WordPress form submissions not appearing in HubSpot?
A: With non-HubSpot form capture, the usual causes are AJAX or multi-step forms, JavaScript on the submit event, iframes or the tracking code not loading. With the API, check field names, dropdown values and the regional endpoint.

Q: Does the HubSpot Forms API need an API key?
A: The basic submit endpoint does not need a token. HubSpot also offers an authenticated endpoint that does; keep that token on your server, never in the browser.

Q: Can I use HubSpot forms on a headless Next.js site?
A: Yes. You can embed HubSpot forms with their script, or keep your own form and send submissions to the Forms API from the server.

Q: Should I still email form submissions if they go to HubSpot?
A: It is a good safety net. If the CRM request fails for any reason, the email copy means the lead is not lost.

## Sources
- Use non-HubSpot forms, HubSpot Knowledge Base | https://knowledge.hubspot.com/forms/use-non-hubspot-forms
- Submit data to a form (unauthenticated), HubSpot Developers | https://developers.hubspot.com/docs/api-reference/legacy/marketing/forms/v3-legacy/submit-data-unauthenticated
- Submit data to a form (supporting authentication), HubSpot Developers | https://developers.hubspot.com/docs/api-reference/legacy/marketing/forms/v3-legacy/submit-data-authenticated
