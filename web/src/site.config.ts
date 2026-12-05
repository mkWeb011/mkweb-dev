/**
 * site.config.ts — the ONE file with contact data, links, availability,
 * prices and tracking IDs. Every component reads from here.
 * Change a price or a link here and the whole site (and the JSON-LD) follows.
 *
 * Values marked FOUNDER_TODO are placeholders until Marko sets them.
 */

export type Availability = 'available' | 'limited' | 'booked';

export interface Offer {
  id: 'test-task' | 'retainer' | 'health-check' | 'care-plan';
  name: string;
  forWho: string;
  /** Shown as "from $150", "$30/h", "from €300/mo". */
  priceLabel: string;
  /** For JSON-LD (schema.org Offer). */
  price: number;
  currency: 'USD' | 'EUR';
  unit?: 'HOUR' | 'MONTH';
  includes: string[];
  cta: { label: string; href: string };
}

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? ''; // FOUNDER_TODO: Cal.com 20-min event

export const siteConfig = {
  name: 'Marko Kostić',
  roleLine: 'Senior WordPress & WooCommerce engineer',
  jobTitle: 'Senior Web Engineer',
  location: 'Belgrade, Serbia (CET)',
  timeZone: 'Europe/Belgrade',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mkweb-dev.com').replace(/\/$/, ''),

  email: 'marko@mkweb-dev.com',
  linkedin: 'https://www.linkedin.com/in/mkweb/',
  github: '', // FOUNDER_TODO: GitHub profile URL
  upwork: '', // FOUNDER_TODO: Upwork profile URL

  /** Empty until Cal.com is set: booking buttons then fall back to the brief form. */
  bookingUrl: BOOKING_URL,
  bookingLabel: 'Book a 20-min intro',
  responseHours: 4,

  availability: 'limited' as Availability,
  availabilityText: {
    available: 'Available for new work',
    limited: 'Taking 2 new clients for January',
    booked: 'Fully booked — join the waitlist',
  } satisfies Record<Availability, string>,

  /** Company line in the footer (legal name of the business). */
  companyName: '', // FOUNDER_TODO: legal company name

  defaultCurrency: 'EUR' as const,

  offers: [
    {
      id: 'test-task',
      name: 'Paid test task',
      forWho: 'Agencies trying me out',
      priceLabel: 'from $150',
      price: 150,
      currency: 'USD',
      includes: ['One real ticket from your backlog', '1–2 days, delivered to your Git or staging', 'A short written handover'],
      cta: { label: 'Book a 20-min intro', href: '#book' },
    },
    {
      id: 'retainer',
      name: 'Overflow retainer',
      forWho: 'Agencies with more WordPress work than people',
      priceLabel: '$30/h, billed monthly',
      price: 30,
      currency: 'USD',
      unit: 'HOUR',
      includes: ['Reserved monthly hours', 'Your Slack and your Git, staging first', 'Monthly summary of what shipped'],
      cta: { label: 'How it works', href: '/for-agencies/' },
    },
    {
      id: 'health-check',
      name: 'WooCommerce Health Check',
      forWho: 'Stores with a visible technical problem',
      priceLabel: 'from €250',
      price: 250,
      currency: 'EUR',
      includes: ['Speed, checkout, plugins and tracking reviewed', '10–15 min video walkthrough', 'Prioritised fix list with effort estimates'],
      cta: { label: 'See what I check', href: '/woocommerce-health-check/' },
    },
    {
      id: 'care-plan',
      name: 'Care plan',
      forWho: 'Stores and small businesses',
      priceLabel: 'from €300/mo',
      price: 300,
      currency: 'EUR',
      unit: 'MONTH',
      includes: ['Updates tested on staging first', 'Backups and uptime monitoring', 'Small fixes included every month'],
      cta: { label: 'Send a brief', href: '/#start' },
    },
  ] satisfies Offer[],

  /** Tracking. Empty = that script is not loaded at all. */
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? '', // FOUNDER_TODO: GTM-XXXXXXX
  cfBeaconToken: process.env.NEXT_PUBLIC_CF_BEACON_TOKEN ?? '', // FOUNDER_TODO: Cloudflare Web Analytics token
  /** Public Turnstile key; the test key always passes. */
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '1x00000000000000000000AA',
  /** Default true (indexable). Set NEXT_PUBLIC_ALLOW_INDEXING=false on previews. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false',
} as const;

/** Where a "book a call" button goes: the booking tool, or the brief form until it exists. */
export function bookingHref(): string {
  return siteConfig.bookingUrl || '/#start';
}
