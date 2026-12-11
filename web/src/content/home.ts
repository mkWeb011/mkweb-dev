/**
 * Home page copy. Approved claims only (see FOUNDER brief):
 * no invented clients, metrics, team size or offices.
 */
import type { FaqItem } from '@/lib/schema';

export const hero = {
  eyebrow: 'mkweb-dev · Marko Kostić · Technical development partner',
  // Research section 38 / D-16 — no Webflow in the H1, title or description.
  title: 'Senior WordPress & headless engineering',
  accent: 'for agencies and growing businesses.',
  sub: 'Builds, migrations and the pipeline behind them, from one accountable engineer. White-label when you need it.',
  // Master prompt §7.1 — every part is an approved claim (about copy + promises).
  trust: '9+ years · clients in US, UK, EU, Canada, UAE · NDA first',
};

/** Research section 38 #2 — three audiences, each to its own page. */
export const buyers = [
  {
    id: 'agencies',
    title: 'Agencies',
    text: 'White-label builds, overflow and ongoing capacity. NDA first, invisible to your client.',
    href: '/white-label-wordpress-development/',
    cta: 'White-label for agencies',
  },
  {
    id: 'stores',
    title: 'WooCommerce stores',
    text: 'Slow checkout, plugin conflicts, custom features, accessibility. Audit first, then a fix sprint.',
    href: '/woocommerce-development/',
    cta: 'WooCommerce development',
  },
  {
    id: 'companies',
    title: 'Companies with a build or migration',
    text: 'A new WordPress or Next.js site, or a move off Drupal, Wix or Webflow without losing structure.',
    href: '/wordpress-migration/',
    cta: 'Builds and migrations',
  },
];

/** The 3-line about on the home page (the full story is on /about/). */
export const aboutTeaser = [
  'I’m Marko Kostić, a senior web engineer in Belgrade. mkweb-dev is the name I work under.',
  'Nine years of WordPress, WooCommerce and custom builds. Three of them inside a Washington, DC agency team, the rest with agencies and businesses in the UK, US, EU, Canada and the UAE.',
  'I build the site, move it when it needs to move, and run the pipeline behind it.',
];

/** General FAQ (used on /process/). Prices are not public: no numbers here. */
export const generalFaq: FaqItem[] = [
  {
    q: 'How do you price work?',
    a: 'Each project gets a fixed, written price for an agreed scope, within one working day of your brief. Agencies can also book monthly capacity, from $900/month. I do not publish a rate card; I share it after a short call.',
  },
  {
    q: 'What time zone do you work in, and how fast do you reply?',
    a: 'I work from Belgrade (CET): the full UK and EU working day and US East Coast mornings. I usually reply within 4 working hours.',
  },
  {
    q: 'Can you take over a site another developer built?',
    a: 'Yes. I start with a review of the code, plugins, hosting and backups, tell you what is risky, and fix the urgent problems first.',
  },
  {
    q: 'What happens if you are sick or unavailable?',
    a: 'You hear from me the same day with a realistic new date. Your code, credentials and notes are always in your repository and password manager, so another developer can continue if they have to.',
  },
  {
    q: 'What do you need from us to start?',
    a: 'Access to a staging site or repository, the brief or ticket, and one contact person.',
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
    context: 'Google AdSense Pro: appeal or replace account',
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
  { title: 'Google AdSense Pro: appeal or replace account', date: 'Jun–Jul 2025' },
];
