import { ATTRIBUTION_KEYS } from './inquiry';

/**
 * The dataLayer event contract (docs/analytics-setup.md).
 * Components call track(); Google Tag Manager turns events into GA4 hits.
 * Rule: no personal data in parameters — no names, emails or messages.
 */

/**
 * Event names (v1.8.0, master prompt §5). Key events in GA4:
 * brief_submit, audit_request, call_booked.
 */
export type AnalyticsEvent =
  | 'page_view'
  | 'service_page_view'
  | 'article_read'
  | 'article_scroll'
  | 'cta_click'
  | 'case_study_view'
  | 'form_start'
  | 'form_step'
  | 'brief_submit'
  | 'audit_request'
  | 'booking_started'
  | 'call_booked'
  | 'email_click'
  | 'linkedin_click';

export type EventParams = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function track(event: AnalyticsEvent, params: EventParams = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}

export { ATTRIBUTION_KEYS };

export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number], string>>;

export type PageType = 'home' | 'service' | 'article' | 'case' | 'other';

/** Pure: which template a path belongs to (page_view.page_type). */
export function pageTypeFor(pathname: string, serviceSlugs: readonly string[]): PageType {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (p === '/') return 'home';
  if (p.startsWith('/work/') && p.split('/').length === 3) return 'case';
  if (p.startsWith('/writing/') && p.split('/').length === 3) return 'article';
  const first = p.split('/')[1] ?? '';
  if (first === 'services' || serviceSlugs.includes(first)) return 'service';
  return 'other';
}

/** Pure: read attribution from a URL + referrer (tested in tests/leadgen.test.ts). */
export function readAttribution(href: string, referrer: string): Attribution {
  const url = new URL(href);
  const out: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = url.searchParams.get(key);
    if (value) out[key] = value.slice(0, 200);
  }
  out.landing_page = url.pathname;
  if (referrer && new URL(referrer).host !== url.host) out.referrer = referrer.slice(0, 300);
  return out;
}

const STORE_KEY = 'mk-attribution';

/** Keep the FIRST landing's attribution for the whole visit. */
const FIRST_TOUCH_KEY = 'mk-first-touch';
const FIRST_TOUCH_DAYS = 90;

/** Pure: is a stored first touch still valid (≤ 90 days old)? */
export function firstTouchValid(savedAt: number, now: number = Date.now()): boolean {
  return Number.isFinite(savedAt) && now - savedAt <= FIRST_TOUCH_DAYS * 86_400_000;
}

/**
 * First touch of the visit → sessionStorage (always; ends with the tab).
 * First touch across visits → localStorage for 90 days, but only after the
 * visitor accepted analytics (master prompt §4.4 + consent rules): without
 * consent nothing outlives the session.
 */
export function rememberAttribution(): void {
  try {
    const current = readAttribution(window.location.href, document.referrer);
    if (!sessionStorage.getItem(STORE_KEY)) sessionStorage.setItem(STORE_KEY, JSON.stringify(current));
    persistFirstTouch();
  } catch {
    // storage blocked (private mode, strict settings): attribution is optional
  }
}

/** Called on page load and again right after "Accept analytics". */
export function persistFirstTouch(): void {
  try {
    if (localStorage.getItem('mk-consent') !== 'granted') return;
    const saved = localStorage.getItem(FIRST_TOUCH_KEY);
    if (saved && firstTouchValid((JSON.parse(saved) as { savedAt: number }).savedAt)) return;
    const session = sessionStorage.getItem(STORE_KEY);
    if (!session) return;
    localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify({ savedAt: Date.now(), data: JSON.parse(session) }));
  } catch {
    // optional
  }
}

/** The 90-day first touch if there is one, otherwise this visit's first touch. */
export function getAttribution(): Attribution {
  try {
    const saved = localStorage.getItem(FIRST_TOUCH_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as { savedAt: number; data: Attribution };
      if (firstTouchValid(parsed.savedAt)) return parsed.data;
      localStorage.removeItem(FIRST_TOUCH_KEY);
    }
    const raw = sessionStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}
