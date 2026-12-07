---
title: Cyber Resilience Act: what WordPress agencies and plugin sellers must do now
slug: cyber-resilience-act-wordpress-agencies
seoTitle: Cyber Resilience Act for WordPress Agencies
seoDescription: Since 11 September 2026 the EU Cyber Resilience Act requires 24-hour reporting of exploited flaws. Who it covers in WordPress and what to set up.
cluster: wordpress
relatedService: maintenance
publishedAt: 2026-12-07T10:00:00Z
excerpt: The first part of the EU Cyber Resilience Act has applied since 11 September 2026. If you sell a WordPress plugin or theme, you now have 24 hours to report an exploited vulnerability. Here is who is covered and what to set up.
answerFirst: If you sell or distribute a WordPress plugin or theme in the EU under your own name, the Cyber Resilience Act's reporting duty has applied to you since 11 September 2026: an actively exploited vulnerability must be reported within 24 hours. A custom website built for one client is generally not a product. The full rules follow in December 2027.
---

## What is the Cyber Resilience Act?

The Cyber Resilience Act (Regulation (EU) 2024/2847, the "CRA") is an EU law that sets security rules for "products with digital elements" — hardware and software sold in the EU. It entered into force on **10 December 2024** and becomes fully applicable on **11 December 2027**. One part started early: since **11 September 2026**, manufacturers must report **actively exploited vulnerabilities** and **severe security incidents** in their products (Article 14).

## Does it apply to my WordPress business?

It depends on what you ship, not on what CMS you use:

- **You sell a premium plugin or theme** (directly, on a marketplace, or as the paid tier of a free plugin) → you are a **manufacturer** of that product. The reporting duty applies now.
- **You publish a plugin on WordPress.org and make money from it** (pro version, paid support) → treat it as in scope. Commission guidance treats a paid edition and a free community edition of the same software as different products; get advice for your exact setup.
- **You build custom websites for clients** → a website on its own is generally **not a product** under the CRA, and neither is standalone SaaS. Your client work is mostly covered by contracts and other laws, not by Article 14.
- **You are an agency that also sells a starter theme, a block library or a connector plugin** → those are products; the client sites are not.
- **Open-source stewards** (organisations that support free software without selling it) have lighter duties, and theirs start on 11 December 2027.

"Manufacturer" means whoever develops the product and makes it available under its own name or trademark — whether for payment or free of charge ([European Commission, CRA reporting](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)).

## What exactly must be reported, and how fast?

Two kinds of events: a vulnerability in your product that is **being actively exploited**, and a **severe incident** affecting the security of your product. The deadlines, counted from when you become aware:

1. **Early warning within 24 hours.**
2. **Full notification within 72 hours.**
3. **Final report** no later than **14 days after a fix or mitigation is available** (for a vulnerability), or **within one month** of the 72-hour notification (for an incident).

Reports go through ENISA's **Single Reporting Platform**, which went live on 11 September 2026. You file once; it reaches the national CSIRT of your main EU establishment and is shared from there. Events you already knew about before 11 September 2026 do not have to be reported.

## What are the penalties?

The maximum for breaching the reporting duty is **€15 million or 2.5% of worldwide annual turnover**, whichever is higher. Micro and small enterprises cannot be fined for missing the 24-hour early-warning deadline, but the duty to report still applies to them — and a report filed late is still far better than no report.

## What should a plugin or theme seller set up this month?

1. **List your products.** Every plugin, theme, add-on and connector you distribute under your name, with where it is sold and who maintains it.
2. **Open a front door for security reports.** A `security.txt` file and a short vulnerability disclosure page with one monitored address. Researchers and platforms such as Patchstack, Wordfence and WPScan need to reach you fast.
3. **Watch for exploitation, not only for reports.** Subscribe to the vulnerability feeds for your own slugs. "Actively exploited" is the trigger — you need to know when it happens.
4. **Register on the Single Reporting Platform before you need it.** Logging in for the first time during a 24-hour window is a bad idea.
5. **Name a person and a backup who can report on weekends.** The clock does not stop on Friday evening.
6. **Prepare a fix-and-update path.** Automatic updates on WordPress.org, licence-server updates for premium products, and a template for the user notice.
7. **Start your SBOM now.** A software bill of materials — the list of libraries inside your product — becomes mandatory in December 2027. `composer.lock` and `package-lock.json` already hold most of it.

## What should an agency that builds client sites do?

Even when your client sites are out of scope, the plugins on them are in scope — and that helps you:

- **Keep an inventory** of plugins and themes per client site, with versions. When a vendor reports an exploited flaw, you know in minutes which sites are affected.
- **Update on staging, then production, within days** for security releases. Write the timing into your maintenance agreement.
- **Prefer vendors with a security contact and a clear update channel.** After this law, a premium plugin with no way to report a vulnerability is a risk you are choosing for your client.
- **Check what you sell besides services.** A reused starter theme sold as a product, or a plugin you license to several clients, may make you a manufacturer.

## What comes next, in December 2027?

On **11 December 2027** the rest of the CRA applies: security requirements by design, vulnerability handling over the product's support period, conformity assessment, CE marking for products with digital elements and a machine-readable SBOM. If you sell plugins or themes, the reporting setup above is the first half of that work.

## FAQ
Q: Does the Cyber Resilience Act apply to WordPress websites?
A: A website on its own is generally not a product under the CRA, and neither is standalone SaaS. The law covers software products such as plugins and themes that are made available on the EU market.

Q: Do free WordPress.org plugins fall under the CRA?
A: A plugin with no commercial activity at all is generally outside the manufacturer rules. Once there is a paid edition, paid support or another way of monetising it, treat it as in scope and get advice for your setup.

Q: How fast must an exploited vulnerability be reported?
A: An early warning within 24 hours of becoming aware, a full notification within 72 hours, and a final report no later than 14 days after a fix is available, all through ENISA's Single Reporting Platform.

Q: Where are CRA reports submitted?
A: Through ENISA's Single Reporting Platform, live since 11 September 2026. One report reaches the CSIRT of your main EU establishment and is shared with other national authorities from there.

Q: What is the fine for not reporting under the CRA?
A: Up to €15 million or 2.5% of worldwide annual turnover, whichever is higher. Micro and small enterprises cannot be fined for missing the 24-hour early warning, but must still report.

## Sources
- Regulation (EU) 2024/2847 (Cyber Resilience Act) — EUR-Lex | https://eur-lex.europa.eu/eli/reg/2024/2847/oj
- Cyber Resilience Act — reporting obligations — European Commission | https://digital-strategy.ec.europa.eu/en/policies/cra-reporting
- EU software makers now have 24 hours to report an exploited flaw — webhosting.today | https://webhosting.today/2026/09/14/eu-software-makers-now-have-24-hours-to-report-an-exploited-flaw/
- Preparing for the EU Cyber Resilience Act: key reporting obligations — Goodwin | https://www.goodwinlaw.com/en/insights/publications/2026/09/alerts-lifesciences-technology-preparing-for-eu-cyber-resilience-act
- EU Cyber Resilience Act — National Cyber Security Centre Ireland | https://ncsc.gov.ie/cra/
