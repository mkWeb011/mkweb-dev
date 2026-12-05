/**
 * Home page copy. Approved claims only (see FOUNDER brief):
 * no invented clients, metrics, team size or offices.
 */
import type { FaqItem } from '@/lib/schema';

export const hero = {
  eyebrow: 'Senior WordPress & WooCommerce engineer · Belgrade (CET)',
  title: 'Senior WordPress & WooCommerce engineering for agencies —',
  accent: 'white-label, on UK hours.',
  // A/B candidates for later:
  // "Your overflow WordPress developer. Senior code, your brand, on UK hours."
  // "WordPress and WooCommerce work your agency can hand off — and stop worrying about."
  sub: 'I build, fix and maintain WordPress and WooCommerce sites for agencies and growing stores. 9+ years, clients across the UK, US, EU, Canada and the UAE.',
};

export const proofStrip = [
  '9+ years',
  'UK · US · EU · Canada · UAE',
  'WordPress',
  'WooCommerce',
  'Webflow',
  'Drupal',
  'Next.js',
  'Drupal → WordPress migrations (100+ page sites)',
];

export const buyers = [
  {
    id: 'agencies',
    title: 'Agencies',
    text: 'Overflow development, white-label maintenance, technical SEO implementation, Drupal legacy support.',
    href: '/for-agencies/',
    cta: 'How I work with agencies',
  },
  {
    id: 'stores',
    title: 'WooCommerce stores',
    text: 'Slow pages, checkout issues, plugin conflicts, custom features and integrations.',
    href: '/woocommerce-health-check/',
    cta: 'The Health Check',
  },
];

export const agencySteps = [
  { title: '20-min intro', text: 'Your stack, your workflow, the kind of tickets you have.' },
  { title: 'Paid test task', text: 'One real ticket from your backlog, 1–2 days, from $150.' },
  { title: 'Monthly capacity', text: 'Reserved hours at $30/h. Slack and your Git, staging first.' },
  { title: 'Monthly summary', text: 'What shipped, hours used, what comes next.' },
];

export const workingTerms = [
  'NDA by default',
  'Your brand, never mine',
  'Your repo, your hosting',
  'Staging before production',
  'CET hours: full UK overlap, US East afternoons',
  'Invoiced monthly in EUR, USD or GBP',
];

export const capabilityGroups = [
  { title: 'Build', items: ['Custom themes', 'Gutenberg blocks', 'Plugins', 'Webflow from Figma', 'Headless WordPress / Next.js'] },
  { title: 'Commerce', items: ['WooCommerce custom features', 'Payment gateways', 'Booking', 'Product import and filters'] },
  {
    title: 'Migrate & maintain',
    items: ['Drupal / Wix → WordPress', 'Performance', 'Security', 'Updates on staging', 'Hosting, DNS, Cloudflare'],
  },
  { title: 'Grow', items: ['Technical SEO', 'Schema (JSON-LD)', 'Core Web Vitals', 'GA4 / GTM tracking'] },
];

export const homeFaq: FaqItem[] = [
  {
    q: 'Do you work white-label and sign NDAs?',
    a: 'Yes. White-label is the default: I work under your brand, in your tools, and I never contact your clients unless you ask me to. I sign your NDA before we start.',
  },
  {
    q: 'What time zone do you work in, and how fast do you reply?',
    a: 'I work from Belgrade (CET), which covers the full UK working day and US East Coast afternoons. I usually reply within 4 working hours.',
  },
  {
    q: 'How does a paid test task work?',
    a: 'You pick one real ticket from your backlog. I deliver it in 1–2 days to your staging site or Git, at a fixed price from $150. You see how I communicate and how I code before you commit to anything bigger.',
  },
  {
    q: 'How do you price work?',
    a: 'Agency overflow is $30 per hour, billed monthly for reserved hours. A WooCommerce Health Check starts at €250 and a care plan at €300 per month. Fixed-scope projects are quoted after a short call.',
  },
  {
    q: 'Can you take over a site another developer built?',
    a: 'Yes. I start with a review of the code, plugins, hosting and backups, tell you what is risky, and fix the urgent problems first.',
  },
  {
    q: 'Do you work directly with businesses, or only agencies?',
    a: 'Both. Most of my work is with agencies, and I also work directly with WooCommerce stores and small businesses.',
  },
  {
    q: 'What do you need from us to start?',
    a: 'Access to a staging site or repository, the ticket or brief, and one contact person. For a retainer, also how many hours a month you want reserved.',
  },
];

/**
 * Feedback, quoted word for word from the source.
 * FOUNDER_TODO: ask the two LinkedIn recommenders if quoting them on the site is OK.
 */
export interface Testimonial {
  source: 'upwork' | 'linkedin';
  quote: string;
  /** Who said it — a name only where the source is public (LinkedIn). */
  author: string;
  context: string;
  date: string;
  rating?: number;
}

export const testimonials: Testimonial[] = [
  {
    source: 'upwork',
    quote:
      'One of the best I found on Upwork. Easy to work with and has great attention to details and very sound technical expertise. Marko understands the problem, takes the initiative to figure out the solution, and executes independently without much oversight.',
    author: 'Upwork client',
    context: 'Technical Support Specialist',
    date: 'Oct–Nov 2026',
    rating: 5,
  },
  {
    source: 'linkedin',
    quote:
      "I'm very happy with our communication, it is easy to work with. He learns quickly and is very flexible. A true professional when it comes to working.",
    author: 'Marko Markovic',
    context: 'Creative Technologist · managed Marko directly',
    date: 'Sep 2019',
  },
  {
    source: 'upwork',
    quote: 'Talented and capable WordPress dev!',
    author: 'Upwork client',
    context: 'Google AdSense Pro — appeal or replace account',
    date: 'Jun–Jul 2025',
    rating: 5,
  },
  {
    source: 'linkedin',
    quote:
      'Mark is a highly passionate JS Developer and focused on problem-solving in the best way depending on the project. We collaborated on 3 months length project at platform Upwork. Everything that was his task has been done at right time and how was expected to be done. I would like highly recommend Mark.',
    author: 'Laura Johnson',
    context: 'Recruiter at Bulbarelli Assessoria · worked on the same team',
    date: 'Dec 2020',
  },
];

/** Recent Upwork contracts, all rated 5.0 (from the Upwork profile). */
export const upworkContracts = [
  { title: 'Technical Support Specialist', date: 'Oct–Nov 2026' },
  { title: '[Paid trial] WordPress developer and problem solver', date: 'Jan 2026' },
  { title: 'WordPress Designer/Developer', date: 'Jul–Oct 2025' },
  { title: 'Google AdSense Pro — appeal or replace account', date: 'Jun–Jul 2025' },
];
