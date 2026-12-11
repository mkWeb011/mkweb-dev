import type { FaqItem } from '@/lib/schema';

/**
 * Services (research sections 39–40). One template renders every page;
 * this file is the local seed, Sanity "service" documents override it
 * (lib/services.ts), exactly like projects.
 *
 * Copy rules: no prices, no promised rankings, no invented numbers.
 * Proof = case-study slugs that exist on /work/.
 */
export type ServiceTier = 'core' | 'secondary';

export interface ServiceProblem {
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  /** H1 on the page. */
  title: string;
  /** Short label in menus and cards. */
  navLabel: string;
  tier: ServiceTier;
  /** Child pages (e.g. Drupal → WordPress under migrations). */
  parent?: string;
  /** 40–60 words that answer the page's main question (AEO). */
  answerFirst: string;
  /** One line for cards on the hub and the home page. */
  cardLine: string;
  primaryKeyword: string;
  problems: ServiceProblem[];
  deliverables: string[];
  proof: string[];
  faqs: FaqItem[];
  notAFit: string[];
  /** Agency pages show the partner promises and the partner call. */
  audience: 'agency' | 'store' | 'company' | 'all';
  seo: { title: string; description: string };
}

export const services: Service[] = [
  {
    slug: 'white-label-wordpress-development',
    title: 'White-label WordPress development for agencies',
    navLabel: 'White-label',
    tier: 'core',
    cardLine: 'Overflow and ongoing capacity under your brand. NDA first, invisible to your client.',
    answerFirst:
      'I work as a senior WordPress, WooCommerce and headless engineer inside your agency’s process, under your brand. You keep the client relationship; I sign your NDA, work on staging in your tools, never contact your client and hand back code and logins. Projects are quoted at a fixed price within one working day.',
    primaryKeyword: 'white label wordpress development',
    problems: [
      { title: 'More work than people', text: 'A spike in projects you cannot staff, and a senior hire you cannot justify yet.' },
      { title: 'Inherited, messy sites', text: 'A client site built by someone else that nobody on the team wants to touch.' },
      { title: 'Requests outside your stack', text: 'WooCommerce logic, migrations, headless or DevOps work your team does not do every week.' },
      { title: 'Freelancers who disappear', text: 'You need the same senior engineer on the next job, not a new face every time.' },
    ],
    deliverables: [
      'Custom WordPress and Gutenberg / ACF builds from your designs',
      'WooCommerce customisation, integrations and fixes',
      'Migrations: Drupal, Wix, Webflow → WordPress',
      'Headless builds with Next.js',
      'Hosting, DNS, CI/CD and deployment',
      'Maintenance and rescue of existing client sites',
    ],
    proof: ['idsa', 'social-hype'],
    faqs: [
      { q: 'Will you ever contact our client?', a: 'No. I only talk to your client if you ask me to join a call, and then under your brand.' },
      { q: 'Do you sign an NDA?', a: 'Yes, before you share project or client details.' },
      { q: 'Which timezone and tools?', a: 'I am in Belgrade (CET): all day overlap with UK/EU and US East mornings. I work in your Slack, Teams, ClickUp, Jira and Git.' },
      { q: 'How do you price?', a: 'A fixed price per scope, in writing, within one working day. Monthly capacity blocks for ongoing work start from $900/month; the rate card is shared after a partner call.' },
      { q: 'What happens after delivery?', a: '30 days of fixes on my code at no cost. After that, maintenance or a monthly capacity block if you want one.' },
      { q: 'Are the projects on this site agency work?', a: 'Some are. Each case study says whether I worked directly with the client or as part of an agency team.' },
    ],
    notAFit: [
      'You need the cheapest possible hours rather than a senior engineer',
      'You want unlimited tasks for a flat monthly fee',
      'You need a design team (I build from approved designs)',
    ],
    audience: 'agency',
    seo: {
      title: 'White-label WordPress Development for Agencies',
      description:
        'Senior white-label WordPress, WooCommerce and headless engineering for agencies. NDA first, no client contact, your tools, fixed quote in 1 working day.',
    },
  },
  {
    slug: 'wordpress-development',
    title: 'Custom WordPress development',
    navLabel: 'WordPress',
    tier: 'core',
    cardLine: 'Custom themes, blocks and ACF content models your editors can use and another developer can maintain.',
    answerFirst:
      'I build custom WordPress sites with structured content: Gutenberg blocks or ACF models designed around how your team edits, templates without page-builder lock-in where it matters, and a deployment pipeline behind them. The goal is a site your editors can run and the next developer can read.',
    primaryKeyword: 'custom wordpress development',
    problems: [
      { title: 'Editors fight the site', text: 'Content lives in one huge editor field and every page looks slightly different.' },
      { title: 'Page-builder sprawl', text: 'Speed and maintenance suffer under layers of plugins and builder markup.' },
      { title: 'No safe way to deploy', text: 'Changes go straight to production by FTP and nobody knows what changed.' },
    ],
    deliverables: [
      'Content model (ACF or blocks) designed with your editors',
      'Custom theme and Gutenberg blocks',
      'Integrations: forms, CRM, email, analytics',
      'Performance, security and technical SEO built in',
      'Git, staging and automated deployment',
      'Handover notes and a short video walkthrough',
    ],
    proof: ['idsa', 'zignify', 'swan-learning-center'],
    faqs: [
      { q: 'Block theme or page builder?', a: 'It depends on who edits the site. I recommend blocks or ACF for structured content and can work in Elementor when a project already uses it.' },
      { q: 'Who owns the code?', a: 'You do: repository, theme and every account.' },
      { q: 'Can my team edit it?', a: 'Yes. The content model is designed around your editors, and handover includes a walkthrough.' },
      { q: 'Do you also work in Webflow?', a: 'When a project needs it, yes. My focus is WordPress and headless builds.' },
    ],
    notAFit: ['You need a site live tomorrow from a theme demo', 'You want design and branding from scratch'],
    audience: 'all',
    seo: {
      title: 'Custom WordPress Development',
      description:
        'Custom WordPress builds with ACF or Gutenberg content models, a real deployment pipeline and technical SEO built in. Fixed quote within one working day.',
    },
  },
  {
    slug: 'woocommerce-development',
    title: 'WooCommerce development',
    navLabel: 'WooCommerce',
    tier: 'core',
    cardLine: 'Custom store logic, integrations, performance and accessibility fixes. Audit first, then a fix sprint.',
    answerFirst:
      'I build and fix WooCommerce stores that have outgrown plugins: custom product and checkout logic, payment and catalogue integrations, performance and accessibility. Most work starts with a technical audit, so you know what is wrong and what it costs to fix before anything changes on the live store.',
    primaryKeyword: 'woocommerce developer',
    problems: [
      { title: 'Slow store, slow checkout', text: 'Pages and checkout get slower with every plugin and every product.' },
      { title: 'Plugins that fight each other', text: 'Updates break things, so nobody updates anything.' },
      { title: 'Logic plugins cannot do', text: 'Custom products, bookings, imports, gateways or B2B rules.' },
      { title: 'Accessibility risk', text: 'EU (EAA) and US (ADA) rules now reach online stores, and checkout is where most problems are.' },
    ],
    deliverables: [
      'Technical audit with a prioritised fix list',
      'Custom WooCommerce features and checkout changes',
      'Product import, catalogue filtering and payment gateway integrations',
      'Performance work and plugin clean-up',
      'Accessibility fixes (WCAG-based)',
      'Maintenance with updates tested on staging',
    ],
    proof: ['osenity', 'aprico', 'social-hype'],
    faqs: [
      { q: 'Plugin or custom code?', a: 'A maintained plugin when one does the job well; custom code when the logic is specific to your store or the plugin costs more than it saves.' },
      { q: 'Can you work without downtime?', a: 'Yes. Changes are built and tested on staging and released at an agreed time.' },
      { q: 'Is my store affected by the EAA or ADA?', a: 'If you sell to EU consumers or in the US, accessibility rules may apply. I can audit and fix the technical side; legal advice is for a lawyer.' },
      { q: 'Do you offer maintenance?', a: 'Yes: updates on staging first, backups, monitoring and small fixes every month.' },
    ],
    notAFit: ['You want to move to Shopify and need a Shopify developer', 'You need a full redesign and brand identity'],
    audience: 'store',
    seo: {
      title: 'WooCommerce Development and Fixes',
      description:
        'Custom WooCommerce development: checkout logic, integrations, performance and accessibility fixes. Audit first, then a fixed-price fix sprint.',
    },
  },
  {
    slug: 'headless-development',
    title: 'Headless & custom builds',
    navLabel: 'Headless & custom',
    tier: 'core',
    cardLine: 'Next.js front ends with Sanity or WordPress behind them, when headless is actually worth it.',
    answerFirst:
      'I build custom Next.js sites and platforms with a headless CMS such as Sanity. This site is one of them. Headless is worth it when you need speed, a structured content model or several front ends; for a simple marketing site WordPress is often the better choice, and I will tell you which before we start.',
    primaryKeyword: 'headless cms development',
    problems: [
      { title: 'A site that must be very fast', text: 'Static pages on a CDN instead of a database on every request.' },
      { title: 'Content used in many places', text: 'The same content for the site, the app, email and AI search.' },
      { title: 'Your agency sells headless', text: 'Clients ask for Next.js, but nobody on the team builds it every week.' },
    ],
    deliverables: [
      'Next.js (App Router) front end',
      'Content model in Sanity, or WordPress as a headless CMS',
      'Previews and an editor experience your team can use',
      'Hosting on Cloudflare or Vercel with automated deploys',
      'Structured data and technical SEO',
    ],
    proof: ['lumina-lumiere'],
    faqs: [
      { q: 'Is headless worth it for a marketing site?', a: 'Often not. If editors need page building and plugins, WordPress is usually better. I explain the trade-off in the first call.' },
      { q: 'WordPress or Sanity?', a: 'WordPress for stores and plugin-heavy sites; Sanity for structured content, several front ends or when you do not want to run a server.' },
      { q: 'What happens to previews and editing?', a: 'Editors get previews and a content editor built for their content; this is part of the scope, not an afterthought.' },
      { q: 'Does it help SEO?', a: 'Fast static pages and clean structured data help. Rankings depend on content and links; no build guarantees them.' },
    ],
    notAFit: ['You need many marketing plugins that only exist for WordPress', 'There is no one to maintain a custom front end after launch'],
    audience: 'all',
    seo: {
      title: 'Headless & Custom Next.js Development',
      description:
        'Custom Next.js builds with Sanity or headless WordPress, and an honest answer on when headless is worth it. Static, fast, with structured data built in.',
    },
  },
  {
    slug: 'wordpress-migration',
    title: 'WordPress migrations',
    navLabel: 'Migrations',
    tier: 'secondary',
    cardLine: 'Drupal, Wix or Webflow to WordPress: content structure kept, redirects mapped.',
    answerFirst:
      'I move sites to WordPress without losing their content structure: a content model first, then a scripted or manual migration, a full redirect map and checks after launch. Paid discovery comes first and produces the scope, the redirect plan and the risks, so the price is fixed before the migration starts.',
    primaryKeyword: 'wordpress migration service',
    problems: [
      { title: 'Fear of losing rankings', text: 'Old URLs, missing redirects and changed content are where traffic is lost.' },
      { title: 'Content that does not fit', text: 'Old fields and page types need a new, cleaner model.' },
      { title: 'Forms and tracking break', text: 'CRM forms, analytics and conversion tracking have to move too.' },
    ],
    deliverables: [
      'Paid discovery: content audit, redirect map, risk list',
      'Content model and templates in WordPress',
      'Content migration (scripted where possible)',
      '301 redirects and post-launch checks',
      'Forms, CRM and tracking reconnected',
    ],
    proof: ['idsa', 'swan-learning-center'],
    faqs: [
      { q: 'Will we lose rankings?', a: 'Nobody can guarantee rankings. A complete redirect map and keeping content and structure are what protect them, and that is the core of the work.' },
      { q: 'Is there downtime?', a: 'The new site is built and checked on staging; the switch is a DNS change at an agreed time.' },
    ],
    notAFit: ['You want to keep the old site running in parallel for months without a plan'],
    audience: 'all',
    seo: {
      title: 'WordPress Migration Service',
      description: 'Drupal, Wix and Webflow to WordPress migrations with a content model, a full redirect map and post-launch checks. Paid discovery first, then a fixed price.',
    },
  },
  {
    slug: 'drupal-to-wordpress',
    title: 'Drupal to WordPress migration',
    navLabel: 'Drupal → WordPress',
    tier: 'secondary',
    parent: 'wordpress-migration',
    cardLine: 'Drupal content types mapped to a clean ACF model, with every URL redirected.',
    answerFirst:
      'A Drupal to WordPress migration maps Drupal content types and fields to a WordPress content model (ACF or blocks), moves the content, and redirects every old URL. I did this for the Infectious Diseases Society of America as part of an agency team: 100+ pages into structured content.',
    primaryKeyword: 'drupal to wordpress migration',
    problems: [
      { title: 'Drupal is expensive to maintain', text: 'Fewer developers, harder upgrades, editors who struggle.' },
      { title: 'Complex content types', text: 'Fields, taxonomies and references that need a careful new model.' },
    ],
    deliverables: ['Content-type to ACF mapping', 'Migration scripts and manual clean-up', 'Redirect map for every URL', 'Templates for each content type', 'Post-launch checks'],
    proof: ['idsa'],
    faqs: [
      { q: 'Can custom Drupal fields be kept?', a: 'Yes. They become ACF fields or block attributes in the new content model.' },
    ],
    notAFit: [],
    audience: 'all',
    seo: {
      title: 'Drupal to WordPress Migration',
      description: 'Drupal to WordPress migration with an ACF content model, migrated content and a complete redirect map, proven on a 100+ page association site.',
    },
  },
  {
    slug: 'wix-to-wordpress',
    title: 'Wix to WordPress migration',
    navLabel: 'Wix → WordPress',
    tier: 'secondary',
    parent: 'wordpress-migration',
    cardLine: 'Leave Wix without losing pages, forms or tracking.',
    answerFirst:
      'A Wix to WordPress migration rebuilds the site in WordPress, moves the content, maps 301 redirects from every Wix URL and reconnects forms, CRM and tracking. For Swan Learning Center I did the migration, the rebuild and the integrations, and still maintain the site.',
    primaryKeyword: 'wix to wordpress migration',
    problems: [
      { title: 'Outgrew Wix', text: 'Limits on SEO, integrations and who can work on the site.' },
      { title: 'Forms and CRM', text: 'Lead forms must keep feeding HubSpot or GoHighLevel after the move.' },
    ],
    deliverables: ['Rebuild in WordPress', 'Content migration', '301 redirect map', 'HubSpot / GoHighLevel form integrations', 'Tracking reconnected', 'Optional ongoing maintenance'],
    proof: ['swan-learning-center'],
    faqs: [{ q: 'Can you export Wix content automatically?', a: 'Partly. Blog posts can often be exported; pages usually need to be rebuilt, which is also when the structure gets cleaned up.' }],
    notAFit: [],
    audience: 'company',
    seo: {
      title: 'Wix to WordPress Migration',
      description: 'Wix to WordPress migration with a full 301 redirect map, rebuilt pages and reconnected CRM forms and tracking.',
    },
  },
  {
    slug: 'technical-audit',
    title: 'Technical audit: performance, accessibility and code',
    navLabel: 'Technical audit',
    tier: 'secondary',
    cardLine: 'A fixed-price look under the hood, with a prioritised fix list: the low-risk first step.',
    answerFirst:
      'A technical audit checks a WordPress or WooCommerce site for performance, accessibility, code and plugin health, security basics and tracking. You get a prioritised fix list with effort estimates and a short video walkthrough, at a fixed price quoted by site size, the low-risk way to start working together.',
    primaryKeyword: 'woocommerce accessibility audit',
    problems: [
      { title: 'Something is wrong, nobody knows what', text: 'Slow pages, failed orders, broken forms or tracking that does not add up.' },
      { title: 'Accessibility questions', text: 'You have read about the EAA or ADA and want to know where the site stands.' },
      { title: 'Before you hire someone', text: 'An agency testing a new partner on one small, defined job.' },
    ],
    deliverables: [
      'Performance and Core Web Vitals review',
      'Accessibility review of key templates and checkout (WCAG-based)',
      'Plugin, theme and code health',
      'Security basics: updates, users, backups',
      'Tracking and forms check',
      'Prioritised fix list with effort estimates + video walkthrough',
    ],
    proof: ['aprico', 'osenity'],
    faqs: [
      { q: 'Is this a legal compliance certificate?', a: 'No. It is a technical review based on WCAG. Whether a law applies to your business is a question for a lawyer.' },
      { q: 'What does it cost?', a: 'A fixed price by site size, quoted within one working day of your brief.' },
      { q: 'Do I have to hire you for the fixes?', a: 'No. The fix list is yours to use with any developer.' },
    ],
    notAFit: ['You need a full accessibility certification by an accredited auditor'],
    audience: 'store',
    seo: {
      title: 'WordPress & WooCommerce Technical Audit',
      description: 'Fixed-price WordPress and WooCommerce audit: performance, accessibility (EAA/ADA), code, security and tracking, with a prioritised fix list.',
    },
  },
  {
    slug: 'maintenance',
    title: 'Maintenance & support',
    navLabel: 'Maintenance',
    tier: 'secondary',
    cardLine: 'Updates tested on staging, backups, monitoring and small fixes for you or your agency’s clients.',
    answerFirst:
      'Maintenance keeps a WordPress or WooCommerce site updated, backed up and monitored, with updates tested on staging before they reach production and a block of small fixes every month. Agencies can offer it to their clients under their own brand. Maintenance plans for agency clients are quoted per site after a free audit.',
    primaryKeyword: 'wordpress maintenance',
    problems: [
      { title: 'Nobody dares to update', text: 'Updates are skipped because the last one broke something.' },
      { title: 'No one owns the site', text: 'There is no person to call when something stops working.' },
    ],
    deliverables: ['Updates tested on staging first', 'Daily backups and uptime monitoring', 'Security checks', 'Small fixes every month', 'Monthly summary of what changed'],
    proof: ['swan-learning-center', 'zignify'],
    faqs: [{ q: 'Can my agency resell it?', a: 'Yes, white-label: your client sees your agency, not me.' }],
    notAFit: ['Sites with no staging copy and no way to create one'],
    audience: 'all',
    seo: {
      title: 'WordPress & WooCommerce Maintenance',
      description: 'WordPress and WooCommerce maintenance with updates tested on staging, backups, monitoring and monthly fixes. Also white-label for agencies.',
    },
  },
  {
    slug: 'integrations-automation',
    title: 'Integrations & automation',
    navLabel: 'Integrations & automation',
    tier: 'secondary',
    cardLine: 'CRM, email, analytics and AI workflows connected to your site.',
    answerFirst:
      'I connect WordPress and Next.js sites to the tools behind them: CRMs such as HubSpot and GoHighLevel, email platforms such as Klaviyo and MailerLite, analytics, and AI content workflows. For Zignify I built a ClickUp → AI → WordPress content engine that publishes structured landing pages.',
    primaryKeyword: 'wordpress crm integration',
    problems: [
      { title: 'Leads go nowhere', text: 'Form entries live in an inbox instead of the CRM.' },
      { title: 'Manual publishing', text: 'The same content is copied by hand between tools.' },
    ],
    deliverables: ['CRM and form integrations', 'Email automation hooks', 'Analytics and conversion tracking', 'AI-assisted content workflows into WordPress'],
    proof: ['zignify', 'swan-learning-center', 'lumina-lumiere'],
    faqs: [{ q: 'Who owns the data and the automations?', a: 'You do. Accounts are yours; I document every workflow.' }],
    notAFit: [],
    audience: 'company',
    seo: {
      title: 'WordPress Integrations & Automation',
      description: 'Connect WordPress and Next.js to HubSpot, GoHighLevel, Klaviyo, MailerLite, analytics and AI content workflows.',
    },
  },
  {
    slug: 'hubspot-wordpress-integration',
    title: 'HubSpot & CRM integration for WordPress',
    navLabel: 'HubSpot & CRM',
    tier: 'secondary',
    parent: 'integrations-automation',
    cardLine: 'Website forms, leads and tracking connected to HubSpot or GoHighLevel, so no enquiry gets lost.',
    answerFirst:
      'I connect WordPress and Next.js sites to HubSpot and other CRMs, such as GoHighLevel, so every form entry arrives as a contact with its source attached. For Swan Learning Center I connected the site forms to HubSpot and GoHighLevel during a Wix to WordPress migration. This site sends its own briefs to HubSpot the same way.',
    primaryKeyword: 'hubspot wordpress integration',
    problems: [
      { title: 'Leads stuck in an inbox', text: 'Form entries arrive as emails and someone has to copy them into the CRM by hand.' },
      { title: 'No idea where leads come from', text: 'The CRM shows a contact, but not the page, campaign or form that brought them.' },
      { title: 'Two systems, two truths', text: 'The website plugin and the CRM disagree about fields, consent and duplicates.' },
      { title: 'Fragile setup', text: 'An old integration broke after an update and nobody knows how it was wired.' },
    ],
    deliverables: [
      'Form to CRM mapping: fields, lifecycle stage and source',
      'HubSpot Forms API or private-app integration, chosen for your plan',
      'GoHighLevel and other CRM connections where needed',
      'Consent and marketing permission passed through correctly',
      'Spam protection that does not block real enquiries',
      'Written notes on how every connection works',
    ],
    proof: ['swan-learning-center', 'zignify'],
    faqs: [
      { q: 'Do I need a paid HubSpot plan?', a: 'No. Forms and contacts work on the free CRM. Some automations need a paid tier; I tell you which before we start.' },
      { q: 'Plugin or custom integration?', a: 'The official plugin is fine for simple forms. A custom integration makes sense when you need your own forms, extra fields or a headless site.' },
      { q: 'Can you connect GoHighLevel too?', a: 'Yes. I have connected forms to both HubSpot and GoHighLevel on the same site.' },
      { q: 'Where are API keys stored?', a: 'In environment variables or the platform’s secret store, never in the theme or the repository.' },
    ],
    notAFit: ['You need someone to run your HubSpot marketing campaigns', 'You want a full CRM migration with sales process consulting'],
    audience: 'company',
    seo: {
      title: 'HubSpot & CRM Integration for WordPress',
      description: 'Connect WordPress and Next.js forms to HubSpot or GoHighLevel: field mapping, lead source, consent and spam protection, documented. Quote in 1 day.',
    },
  },
  {
    slug: 'ga4-gtm-tracking',
    title: 'GA4 & Google Tag Manager tracking setup',
    navLabel: 'GA4 & GTM tracking',
    tier: 'secondary',
    parent: 'integrations-automation',
    cardLine: 'GA4, Tag Manager and consent set up so the numbers you report are numbers you can trust.',
    answerFirst:
      'I set up Google Analytics 4 and Google Tag Manager on WordPress, WooCommerce and Next.js sites: the events that matter to your business, consent mode that respects visitors, and conversions you can report on. At Social Hype I owned tracking across the agency’s portfolio with GA4, GTM and Meta Pixel.',
    primaryKeyword: 'ga4 google tag manager setup',
    problems: [
      { title: 'Empty or wrong reports', text: 'GA4 shows traffic, but not the form sends, calls or sales you actually care about.' },
      { title: 'Tags hard-coded everywhere', text: 'Scripts were pasted into the theme over the years and nobody knows which still fire.' },
      { title: 'Consent problems', text: 'Tracking starts before the visitor agrees, or stops working entirely after a cookie banner was added.' },
      { title: 'Ads without conversions', text: 'Campaigns run, but Google Ads and Meta do not receive the conversions they need.' },
    ],
    deliverables: [
      'GA4 property and data stream checked or set up',
      'Google Tag Manager container with a clean, named structure',
      'Event plan: forms, calls, clicks, purchases, key funnels',
      'Consent mode and cookie banner wired correctly',
      'Meta Pixel and ad conversions where you need them',
      'A short report and notes on what is tracked and why',
    ],
    proof: ['social-hype', 'lumina-lumiere'],
    faqs: [
      { q: 'Why is GA4 showing no data?', a: 'Usually a wrong measurement ID, a tag that never fires, or consent blocking it. I check each step with Tag Assistant and the network tab.' },
      { q: 'Do I need Tag Manager?', a: 'For anything beyond basic page views, yes. It keeps tags out of the theme and lets you change tracking without a deploy.' },
      { q: 'Will tracking respect GDPR consent?', a: 'Yes. Analytics and ad tags wait for consent, and the setup follows Google consent mode. Legal advice is for a lawyer.' },
      { q: 'Can you track WooCommerce sales?', a: 'Yes: product views, cart, checkout and purchase events with order value.' },
    ],
    notAFit: ['You need ongoing paid ads management', 'You want a data warehouse or BI dashboards'],
    audience: 'all',
    seo: {
      title: 'GA4 & Google Tag Manager Tracking Setup',
      description: 'GA4 and Google Tag Manager for WordPress, WooCommerce and Next.js: event plan, consent mode, conversions and Meta Pixel, set up and documented.',
    },
  },
  {
    slug: 'ai-automation',
    title: 'AI automation for content and operations',
    navLabel: 'AI automation',
    tier: 'secondary',
    parent: 'integrations-automation',
    cardLine: 'AI workflows connected to your site and tools, with people still checking what goes live.',
    answerFirst:
      'I build AI workflows that connect the tools you already use to your website. For Zignify I built a content engine where a ClickUp task becomes the brief, AI drafts an SEO-ready article and WordPress publishes it automatically. I design these flows so a person still reviews what matters before it goes live.',
    primaryKeyword: 'ai automation for wordpress',
    problems: [
      { title: 'Copy-paste publishing', text: 'Content moves by hand from a doc or task to WordPress, one field at a time.' },
      { title: 'Content that cannot keep up', text: 'You need more pages than a small team can write and format.' },
      { title: 'AI with no guardrails', text: 'Drafts go out unchecked, off-brand or with made-up facts.' },
    ],
    deliverables: [
      'Workflow design: trigger, AI step, review step, publish',
      'Task tool to WordPress integration (ClickUp and similar)',
      'Prompt and template design for structured, on-brand output',
      'Programmatic landing pages from structured data',
      'Human review steps where quality or facts matter',
      'Documentation and handover of every workflow',
    ],
    proof: ['zignify'],
    faqs: [
      { q: 'Which AI models do you use?', a: 'The one that fits the task and your budget, such as OpenAI or Anthropic models through their APIs. Keys stay in your accounts.' },
      { q: 'Will AI content hurt my SEO?', a: 'Thin, unchecked content can. That is why the flows I build keep a person in the loop and focus on structured, useful pages.' },
      { q: 'Do I need Zapier or Make?', a: 'Not always. Sometimes a no-code tool is simplest; sometimes a small custom integration is cheaper to run and easier to control.' },
      { q: 'Who owns the workflows?', a: 'You do. Accounts and API keys are yours, and every flow is documented.' },
    ],
    notAFit: ['You want AI to publish without any human review', 'You need a custom machine learning model trained on your data'],
    audience: 'company',
    seo: {
      title: 'AI Automation for WordPress Content & Ops',
      description: 'AI workflows that connect ClickUp and other tools to WordPress: drafts, programmatic pages and publishing, with a human review step built in.',
    },
  },
  {
    slug: 'wordpress-plugin-development',
    title: 'Custom WordPress & WooCommerce plugin development',
    navLabel: 'Plugin development',
    tier: 'secondary',
    cardLine: 'Custom plugins for logic no off-the-shelf plugin handles well, written to WordPress standards.',
    answerFirst:
      'I build custom WordPress and WooCommerce plugins when the logic is specific to your business or an existing plugin costs more than it saves. For Osenity I built a product import add-on and catalogue filtering for a WooCommerce bookstore. Plugins follow WordPress coding standards, are tested on staging and are yours to keep.',
    primaryKeyword: 'custom wordpress plugin development',
    problems: [
      { title: 'Plugin stacks that fight', text: 'Five plugins do half of what you need each, and updates break the combination.' },
      { title: 'Logic in the theme', text: 'Business rules live in functions.php and vanish when the theme changes.' },
      { title: 'Manual data entry', text: 'Products, orders or records are typed in by hand instead of imported or synced.' },
    ],
    deliverables: [
      'Plugin architecture planned around your data and editors',
      'WooCommerce extensions: products, checkout, imports, gateways',
      'Admin screens and settings your team can use',
      'REST API endpoints and integrations with outside services',
      'Security basics: capability checks, nonces, escaping and sanitising',
      'Git repository, readme and update path',
    ],
    proof: ['osenity', 'zignify'],
    faqs: [
      { q: 'Plugin or theme code?', a: 'Business logic belongs in a plugin, so it survives a theme change. Design belongs in the theme.' },
      { q: 'Can you extend an existing plugin?', a: 'Yes, through its hooks and filters, without editing its files, so updates stay safe.' },
      { q: 'Will it pass WordPress.org review?', a: 'If you want to publish it, I build to the plugin directory guidelines from the start. Most custom plugins stay private.' },
      { q: 'Who owns the plugin?', a: 'You do: the code, the repository and the right to change it.' },
    ],
    notAFit: ['A maintained plugin already does the job well', 'You need a full SaaS product rather than a plugin'],
    audience: 'all',
    seo: {
      title: 'WordPress & WooCommerce Plugin Development',
      description: 'Custom WordPress and WooCommerce plugins for imports, checkout logic, integrations and admin tools. WordPress standards, staging tests, code you own.',
    },
  },
  {
    slug: 'white-label-woocommerce-development',
    title: 'White-label WooCommerce development for agencies',
    navLabel: 'White-label WooCommerce',
    tier: 'secondary',
    parent: 'white-label-wordpress-development',
    cardLine: 'WooCommerce builds, fixes and custom store logic for your clients, delivered under your brand.',
    answerFirst:
      'I build and fix WooCommerce stores for agencies, under your brand. You keep the client; I sign your NDA, work on staging in your tools and hand back code and logins. The work covers custom checkout and product logic, payment and import integrations, performance and accessibility, with a fixed quote within one working day.',
    primaryKeyword: 'white label woocommerce development',
    problems: [
      { title: 'Store work your team avoids', text: 'Checkout logic, gateways and imports are not something your designers build every week.' },
      { title: 'A client store in trouble', text: 'Slow pages, broken updates or a failing checkout on a site you look after.' },
      { title: 'Accessibility questions', text: 'Clients ask about the EAA or ADA and you need someone who can fix the store, not just report on it.' },
    ],
    deliverables: [
      'Custom WooCommerce themes and templates from your designs',
      'Checkout, product and pricing logic',
      'Payment gateway, import and catalogue integrations',
      'Performance work and plugin clean-up',
      'Accessibility fixes in templates (WCAG-based)',
      'Maintenance for your clients, updates tested on staging',
    ],
    proof: ['osenity', 'aprico', 'social-hype'],
    faqs: [
      { q: 'Will you ever contact our client?', a: 'No. I only talk to your client if you ask me to join a call, and then under your brand.' },
      { q: 'Can you work on a live store without downtime?', a: 'Yes. Changes are built on staging and released at a time you agree with the client.' },
      { q: 'Do you build custom WooCommerce plugins?', a: 'Yes, when the logic is specific to the store. For Osenity I built a product import add-on and catalogue filtering.' },
    ],
    notAFit: ['The client is moving to Shopify', 'You need design and branding as well as development'],
    audience: 'agency',
    seo: {
      title: 'White-label WooCommerce Development for Agencies',
      description: 'White-label WooCommerce development for agencies: custom checkout, integrations, performance and accessibility fixes. NDA first, no client contact.',
    },
  },
  {
    slug: 'saas-web-app-development',
    title: 'SaaS & web app development',
    navLabel: 'SaaS & web apps',
    tier: 'secondary',
    cardLine: 'Next.js web apps and platforms with accounts, content and integrations, from first version to launch.',
    answerFirst:
      'I build web apps and SaaS products in Next.js and React: member accounts, structured content, payments and email integrations, deployed on modern hosting. For Lumina Lumière Institute I built an online course and membership platform from setup to launch. I work best on a focused first version you can launch and learn from.',
    primaryKeyword: 'saas web app development',
    problems: [
      { title: 'An idea without a first version', text: 'You know what the product should do but need someone to build and launch it.' },
      { title: 'Outgrowing WordPress plugins', text: 'Memberships, courses or dashboards that plugins can only half deliver.' },
      { title: 'A prototype that will not scale', text: 'A no-code or quick build that is hard to change and slow to grow.' },
    ],
    deliverables: [
      'Scope for a first version you can launch',
      'Next.js and React front end with a typed codebase',
      'Accounts, roles and protected content',
      'Headless CMS, database and API integrations',
      'Email, analytics and payment integrations',
      'Deployment on Vercel or Cloudflare with preview builds',
    ],
    proof: ['lumina-lumiere', 'zignify'],
    faqs: [
      { q: 'Which stack do you use?', a: 'Usually Next.js and React with TypeScript, a headless CMS such as Sanity, and hosting on Vercel or Cloudflare. I pick what fits the product.' },
      { q: 'Can you build a full SaaS alone?', a: 'A focused first version, yes. For a large product I work alongside your team or bring in specialists for the parts I do not cover.' },
      { q: 'Do you design the product?', a: 'I build from approved designs or a clear spec. I can suggest UX improvements, but I am not a product designer.' },
      { q: 'Who owns the code?', a: 'You do: the repository, the accounts and the deployment.' },
    ],
    notAFit: ['You need native iOS or Android apps', 'You need a large team for a complex enterprise platform from day one'],
    audience: 'company',
    seo: {
      title: 'SaaS & Web App Development with Next.js',
      description: 'SaaS and web app development in Next.js and React: accounts, content, payments and integrations, from a focused first version to launch.',
    },
  },
  {
    slug: 'technical-seo',
    title: 'Technical SEO & AI-search readiness',
    navLabel: 'Technical SEO',
    tier: 'secondary',
    cardLine: 'Indexing, structured data, Core Web Vitals and migration SEO, built into the site and not sold as a retainer.',
    answerFirst:
      'Technical SEO makes a site easy for search engines and AI assistants to crawl, understand and quote: clean indexing, structured data, fast pages, consistent entity details and SEO-safe migrations. I build it into every project and offer it as an audit; I do not sell monthly marketing retainers or promise rankings.',
    primaryKeyword: 'technical seo for wordpress',
    problems: [
      { title: 'Pages not indexed', text: 'Search Console shows pages excluded, duplicated or blocked.' },
      { title: 'Not understood by AI search', text: 'Inconsistent names, no structured data and answers buried in long pages.' },
    ],
    deliverables: ['Indexing and Search Console review', 'Structured data (JSON-LD)', 'Core Web Vitals work', 'Redirects and migration SEO', 'Answer-first page structure'],
    proof: ['zignify', 'swan-learning-center'],
    faqs: [{ q: 'Can you guarantee rankings or AI citations?', a: 'No one honestly can. I fix what is technically in the way and make pages easy to understand and quote.' }],
    notAFit: ['You need link building or content marketing'],
    audience: 'all',
    seo: {
      title: 'Technical SEO & AI-search Readiness',
      description: 'Technical SEO for WordPress and Next.js: indexing, structured data, Core Web Vitals and SEO-safe migrations. No ranking promises.',
    },
  },
];

export const coreServices = services.filter((s) => s.tier === 'core');
export const serviceSlugs = services.map((s) => s.slug);

/** Case study → its lead service (research section 42). */
export const relatedServiceForCase: Record<string, string> = {
  idsa: 'wordpress-migration',
  'swan-learning-center': 'wix-to-wordpress',
  zignify: 'ai-automation',
  'lumina-lumiere': 'headless-development',
  osenity: 'woocommerce-development',
  aprico: 'woocommerce-development',
  newtarget: 'white-label-wordpress-development',
  'social-hype': 'white-label-wordpress-development',
};

/** Default when a case has no explicit mapping. */
export function relatedServiceSlug(caseSlug: string, tags: readonly string[] = []): string {
  if (relatedServiceForCase[caseSlug]) return relatedServiceForCase[caseSlug];
  if (tags.includes('WooCommerce')) return 'woocommerce-development';
  if (tags.includes('Migration')) return 'wordpress-migration';
  if (tags.includes('Next.js')) return 'headless-development';
  return 'wordpress-development';
}
