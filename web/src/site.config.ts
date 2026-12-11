/**
 * site.config.ts — build-time defaults for everything site-wide.
 *
 * Since v1.7.0 the same values can be edited in Sanity (document
 * "Site settings"). lib/settings.ts merges Sanity over these defaults, so
 * the site still builds — with these values — when Sanity is empty or
 * unreachable.
 *
 * Prices are NOT public (owner decision, 6 Dec 2026): quotes are fixed per
 * scope and the rate card is shared after a call. Nothing in here may
 * render a price.
 *
 * Values marked FOUNDER_TODO are waiting for Marko.
 */

export type Availability = 'available' | 'limited' | 'booked';

export interface PartnerPromise {
  id: string;
  title: string;
  text: string;
}

export interface ProcessStep {
  title: string;
  text: string;
  /** Shown as a small label, e.g. "within 1 working day". */
  responseTime?: string;
}

export interface SocialProfile {
  network: 'linkedin' | 'github' | 'upwork' | 'clutch' | 'goodfirms' | 'wordpress';
  url: string;
}

export interface LegalEntity {
  /** Legal name of the business, or the person's name while there is no company. */
  name: string;
  address: string;
  /** Company number (MB in Serbia). */
  registration: string;
  /** Tax ID (PIB in Serbia). Not a VAT number unless the business is in the VAT system. */
  vat: string;
  /** Business form shown on /legal/, e.g. "Sole proprietor (preduzetnik), Serbia". */
  form?: string;
  /** Registration date shown on /legal/, written out (no address is ever needed here). */
  registeredOn?: string;
}

/**
 * The free-audit campaign (owner decision, 7 Dec 2026): free for two weeks
 * after launch, then the paid audit. All values are real and edited in one
 * place (here or Sanity → Site settings) — no fake countdowns.
 */
export interface AuditOffer {
  /** Last day the audit is free (ISO date, inclusive). Empty = no campaign. */
  freeUntil: string;
  /** Real number of free slots left. Update it when one is taken. */
  slotsRemaining: number;
  /** Price after the campaign. Empty → "Fixed price — quoted within 1 working day". */
  paidPrice: string;
}

export interface SiteSettings {
  contactEmail: string;
  /** Cal.com links. Empty = no calendar yet: call buttons become "Send a project brief". */
  bookingUrlIntro: string;
  /** Cal.com "agency-partner-30". */
  bookingUrlPartner: string;
  /** Cal.com "audit-review-20" — linked from the audit thank-you state. */
  bookingUrlAuditReview: string;
  auditOffer: AuditOffer;
  workingHoursText: string;
  availability: Availability;
  /** Optional banner. Hidden after `expiresAt` (ISO date). */
  availabilityBanner: { text: string; expiresAt: string } | null;
  socialProfiles: SocialProfile[];
  legalEntity: LegalEntity;
  promises: PartnerPromise[];
  processSteps: ProcessStep[];
}

export const brand = {
  /** The brand woven through titles, schema and footer. */
  name: 'mkweb-dev',
  person: 'Marko Kostić',
  line: 'Senior WordPress & headless engineering',
  descriptor: 'Technical development partner',
  location: 'Belgrade, Serbia',
  timeZone: 'Europe/Belgrade',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mkweb-dev.com').replace(/\/$/, ''),
} as const;

/**
 * Defaults for the Sanity "Site settings" document.
 * Only promises Marko confirmed on 6 Dec 2026 are listed (no DPA/SCC claim yet).
 */
export const defaultSettings: SiteSettings = {
  contactEmail: 'marko@mkweb-dev.com',
  bookingUrlIntro: process.env.NEXT_PUBLIC_BOOKING_URL ?? '', // FOUNDER_TODO: Cal.com "intro-20"
  bookingUrlPartner: process.env.NEXT_PUBLIC_BOOKING_URL_PARTNER ?? '', // FOUNDER_TODO: Cal.com "agency-partner-30"
  bookingUrlAuditReview: process.env.NEXT_PUBLIC_BOOKING_URL_AUDIT ?? '', // FOUNDER_TODO: Cal.com "audit-review-20"
  auditOffer: {
    freeUntil: '2027-01-31', // v1.8.2: owner wants free audits open; update or clear in Sanity
    slotsRemaining: 10, // FOUNDER_TODO: lower it as slots are taken
    paidPrice: '', // FOUNDER_TODO: price after the campaign (empty = quoted per site)
  },
  workingHoursText: 'Belgrade, CET · overlaps UK/EU all day and US East mornings',
  availability: 'available',
  // Owner decision (v1.8.2): no slot-count banner; the header shows the availability status.
  availabilityBanner: null,
  socialProfiles: [
    { network: 'linkedin', url: 'https://www.linkedin.com/in/mkweb/' },
    { network: 'github', url: 'https://github.com/mkWeb011' },
    { network: 'wordpress', url: 'https://profiles.wordpress.org/markosticdev/' },
    { network: 'upwork', url: 'https://www.upwork.com/freelancers/~0124dba1119b46d35c' },
    // FOUNDER_TODO: Clutch, GoodFirms profile URLs
  ],
  legalEntity: {
    name: 'Marko Kostić',
    // Owner decision (v1.8.2): the registered address is not shown while the business moves to Belgrade.
    address: '',
    registration: '68196981',
    vat: '115225702',
    form: 'Sole proprietor (preduzetnik), registered in Serbia',
    registeredOn: '25 August 2025',
  },
  promises: [
    { id: 'nda', title: 'NDA before details', text: 'I sign your NDA before you share anything about the project or your client.' },
    { id: 'no-contact', title: 'No contact with your client', text: 'Your client never hears from me unless you ask me to join a call under your brand.' },
    { id: 'ownership', title: 'Code and logins are yours', text: 'Everything I build and every access I get belongs to you or your client. Handed back at the end.' },
    { id: 'staging', title: 'Staging first, in your tools', text: 'I work on staging and in your Git, Slack, Teams or ClickUp. Production only when you approve.' },
    { id: 'quote', title: 'Written quote in 1 working day', text: 'Send a brief and you get a fixed, written scope and price within one working day.' },
    { id: 'warranty', title: '30 days of fixes', text: 'Bugs in my code found within 30 days of handover are fixed at no cost.' },
  ],
  processSteps: [
    { title: 'Brief', text: 'You send the brief or we talk for 20 minutes. NDA first if you need one.', responseTime: 'reply within 4 working hours' },
    { title: 'Written scope and fixed price', text: 'What is in, what is out, deliverables, timeline and price, all in writing.', responseTime: 'within 1 working day' },
    { title: 'Build on staging', text: 'Work happens in your repository and on staging. Short written updates, in your channel.', responseTime: 'updates at least weekly' },
    { title: 'Review and handover', text: 'You review on staging. Handover notes, credentials list and a short video walkthrough.' },
    { title: 'Warranty, then optional care', text: '30 days of fixes on my code. After that, a monthly capacity block or maintenance if you want one.' },
  ],
};

/** Tracking and form keys (build-time env; not editable in Sanity). */
export const tracking = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? '', // FOUNDER_TODO: GTM-XXXXXXX
  cfBeaconToken: process.env.NEXT_PUBLIC_CF_BEACON_TOKEN ?? '', // FOUNDER_TODO
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? '', // optional: Microsoft Clarity project ID
  /** Public Turnstile key; Cloudflare's test key always passes. */
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '1x00000000000000000000AA',
  /** Default true (indexable). Set NEXT_PUBLIC_ALLOW_INDEXING=false on previews. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false',
  /**
   * Optional meta-tag verification (v1.8). Not needed when Search Console is
   * verified with the DNS TXT record (recommended); Bing can import from GSC.
   */
  googleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? '',
  bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION ?? '',
} as const;

export const availabilityText: Record<Availability, string> = {
  available: 'Available for new work',
  limited: 'Limited availability',
  booked: 'Fully booked: join the waitlist',
};
