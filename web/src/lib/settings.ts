import type { AuditOffer, SiteSettings } from '@/site.config';

/*
 * Site settings: Sanity "Site settings" merged over site.config defaults.
 *
 * Pure functions here (testable, usable in the browser); the Sanity fetch
 * lives in lib/settings-server.ts so the client never bundles @sanity/client.
 */

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const str = (v: unknown): string | undefined => (typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/**
 * Field-by-field merge: a value set in Sanity wins, an empty one falls back to
 * the default. Arrays win only when they have at least one valid item, so an
 * editor who empties a list never empties the site.
 */
export function mergeSettings(defaults: SiteSettings, raw: unknown): SiteSettings {
  if (!isObj(raw)) return defaults;
  const banner = isObj(raw.availabilityBanner) ? raw.availabilityBanner : null;
  const legal = isObj(raw.legalEntity) ? raw.legalEntity : {};
  const social = arr(raw.socialProfiles).filter(
    (p): p is SiteSettings['socialProfiles'][number] => isObj(p) && !!str(p.url) && !!str(p.network),
  );
  const promises = arr(raw.promises).filter(
    (p): p is SiteSettings['promises'][number] => isObj(p) && !!str(p.title) && !!str(p.text),
  );
  const steps = arr(raw.processSteps).filter(
    (p): p is SiteSettings['processSteps'][number] => isObj(p) && !!str(p.title) && !!str(p.text),
  );
  const availability = raw.availability;

  return {
    contactEmail: str(raw.contactEmail) ?? defaults.contactEmail,
    bookingUrlIntro: str(raw.bookingUrlIntro) ?? defaults.bookingUrlIntro,
    bookingUrlPartner: str(raw.bookingUrlPartner) ?? defaults.bookingUrlPartner,
    bookingUrlAuditReview: str(raw.bookingUrlAuditReview) ?? defaults.bookingUrlAuditReview,
    auditOffer: mergeAuditOffer(defaults.auditOffer, raw.auditOffer),
    workingHoursText: str(raw.workingHoursText) ?? defaults.workingHoursText,
    availability:
      availability === 'available' || availability === 'limited' || availability === 'booked'
        ? availability
        : defaults.availability,
    availabilityBanner:
      banner && str(banner.text)
        ? { text: str(banner.text)!, expiresAt: str(banner.expiresAt) ?? '' }
        : defaults.availabilityBanner,
    // v1.8.2: Sanity entries win per network; defaults fill the networks Sanity does not list.
    socialProfiles: [...social, ...defaults.socialProfiles.filter((d) => !social.some((p) => p.network === d.network))],
    legalEntity: {
      name: str(legal.name) ?? defaults.legalEntity.name,
      address: str(legal.address) ?? defaults.legalEntity.address,
      registration: str(legal.registration) ?? defaults.legalEntity.registration,
      vat: str(legal.vat) ?? defaults.legalEntity.vat,
      form: defaults.legalEntity.form,
      registeredOn: defaults.legalEntity.registeredOn,
    },
    promises: promises.length ? promises.map((p, i) => ({ ...p, id: str(p.id) ?? `promise-${i}` })) : defaults.promises,
    processSteps: steps.length ? steps : defaults.processSteps,
  };
}

function mergeAuditOffer(d: AuditOffer, raw: unknown): AuditOffer {
  if (!isObj(raw)) return d;
  const slots = typeof raw.slotsRemaining === 'number' && raw.slotsRemaining >= 0 ? Math.floor(raw.slotsRemaining) : d.slotsRemaining;
  return {
    freeUntil: str(raw.freeUntil) ?? d.freeUntil,
    slotsRemaining: slots,
    paidPrice: str(raw.paidPrice) ?? d.paidPrice,
  };
}

/**
 * The audit is free while today ≤ freeUntil (end of that day, UTC) AND a slot
 * is left. Checked at build time and again in the browser, so a page built
 * before the end date switches to the paid version on its own.
 */
export function isAuditFree(offer: AuditOffer, now: Date = new Date()): boolean {
  if (!offer.freeUntil || offer.slotsRemaining <= 0) return false;
  const end = new Date(`${offer.freeUntil}T23:59:59Z`);
  return !Number.isNaN(end.getTime()) && now <= end;
}

/** "21 December 2026" — the date shown on the page (no countdown timers). */
export function formatOfferDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** A banner with no date never expires; a past date hides it (end of that day, UTC). */
export function isBannerActive(banner: SiteSettings['availabilityBanner'], now: Date = new Date()): boolean {
  if (!banner) return false;
  if (!banner.expiresAt) return true;
  const end = new Date(`${banner.expiresAt}T23:59:59Z`);
  return Number.isNaN(end.getTime()) || now <= end;
}

export type CallKind = 'intro' | 'partner';

/**
 * What a "call" button says and where it goes (fixes research A-06: the label
 * must match the outcome).
 *  - calendar configured → "Book a 20-min call" → /book/#call (calendar above the brief)
 *  - no calendar yet      → "Send a project brief" → /book/#brief
 */
export function callCta(settings: SiteSettings, kind: CallKind = 'intro'): { label: string; href: string; hasCalendar: boolean } {
  const url = kind === 'partner' ? settings.bookingUrlPartner || settings.bookingUrlIntro : settings.bookingUrlIntro;
  if (!url) {
    return {
      label: kind === 'partner' ? 'Send an agency brief' : 'Send a project brief',
      href: kind === 'partner' ? '/book/?type=agency#brief' : '/book/#brief',
      hasCalendar: false,
    };
  }
  return {
    label: kind === 'partner' ? 'Book a partner call' : 'Book a 20-min call',
    href: kind === 'partner' ? '/book/?call=partner#call' : '/book/#call',
    hasCalendar: true,
  };
}

/** "https://cal.com/mkweb/intro" → "mkweb/intro" (what the Cal.com embed expects). */
export function calLink(url: string): string {
  return url.replace(/^https?:\/\/[^/]+\//, '').replace(/\/$/, '');
}

export function profileUrl(settings: SiteSettings, network: SiteSettings['socialProfiles'][number]['network']): string {
  return settings.socialProfiles.find((p) => p.network === network)?.url ?? '';
}
