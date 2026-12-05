import type { FaqItem } from '@/lib/schema';

/** Copy for /for-agencies/ and /woocommerce-health-check/. Approved claims only. */

export const agencyProblems = [
  'More WordPress tickets than people, and hiring takes months.',
  'Freelancers who disappear mid-sprint or ship straight to production.',
  'Designs that nobody on the team has time to build properly.',
  'SEO recommendations stuck for weeks, waiting for a developer.',
];

export const agencyTakeOn = [
  { title: 'Custom builds from Figma', text: 'Themes, Gutenberg blocks and Webflow builds that match the design.' },
  { title: 'WooCommerce features', text: 'Custom checkout steps, payment gateways, booking, imports and filters.' },
  { title: 'Fixes & maintenance', text: 'Updates on staging, plugin conflicts, performance and security.' },
  { title: 'Technical SEO implementation', text: 'Schema, redirects, Core Web Vitals and GA4/GTM tracking from your audits.', id: 'seo' },
  { title: 'Drupal legacy & migrations', text: 'Drupal 7–10 maintenance and Drupal → WordPress with planned 301s.' },
];

export const agencyFaq: FaqItem[] = [
  {
    q: 'Will your name appear anywhere?',
    a: 'No. I work under your brand, in your tools and your repository. Your clients only see your agency.',
  },
  {
    q: 'How do we try working together?',
    a: 'With a paid test task: one real ticket from your backlog, 1–2 days, from $150. If it works, we agree monthly hours.',
  },
  {
    q: 'How are retainer hours billed?',
    a: 'You reserve a number of hours per month at $30 per hour. I invoice monthly in EUR, USD or GBP and send a summary of what shipped and the hours used.',
  },
  {
    q: 'Which hours do you cover?',
    a: 'I work from Belgrade (CET): the full UK working day and US East Coast afternoons. I usually reply within 4 working hours.',
  },
  {
    q: 'Do you work on production directly?',
    a: 'No. Changes go to staging first and reach production only after review, through your Git workflow.',
  },
];

export const healthChecks = [
  'Core Web Vitals on product, cart and checkout pages',
  'Plugin conflicts and plugin bloat',
  'PHP and WooCommerce versions',
  'Checkout errors',
  'Payment and shipping integrations',
  'Database and cron jobs',
  'Caching and CDN',
  'Image weight',
  'Tracking accuracy (GA4 / GTM)',
  'Security basics',
  'Backups',
  'Update process',
];

export const healthDeliverables = [
  { title: 'Written report', text: 'Every finding with what it costs you and how to fix it.' },
  { title: '10–15 min video walkthrough', text: 'I show you the problems on your own store.' },
  { title: 'Prioritised fix list', text: 'What to fix first, with an effort estimate for each item.' },
];

export const healthFaq: FaqItem[] = [
  {
    q: 'What do you need from me?',
    a: 'Admin access to a staging copy of the store (or read-only access to production), and 10 minutes to tell me what worries you.',
  },
  {
    q: 'How long does it take?',
    a: 'Usually 3–5 working days from access to report, depending on the size of the store.',
  },
  {
    q: 'Do you also fix what you find?',
    a: 'If you want. The fix list has effort estimates, so you can give it to your own developer or have me do it.',
  },
  {
    q: 'Do you promise more sales?',
    a: 'No. I show you technical problems and what they usually cost; I do not promise traffic or revenue.',
  },
];
