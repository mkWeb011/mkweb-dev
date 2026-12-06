import { ATTRIBUTION_KEYS } from './inquiry';

/**
 * The dataLayer event contract (docs/analytics-setup.md).
 * Components call track(); Google Tag Manager turns events into GA4 hits.
 * Rule: no personal data in parameters — no names, emails or messages.
 */

/** Event names per research section 54 (v1.7.0). */
export type AnalyticsEvent =
  | 'page_view'
  | 'service_page_view'
  | 'article_read'
  | 'article_scroll'
  | 'cta_click'
  | 'case_study_view'
  | 'form_start'
  | 'form_step'
  | 'form_submit'
  | 'booking_started'
  | 'meeting_booked'
  | 'contact_email_click';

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
export function rememberAttribution(): void {
  try {
    if (sessionStorage.getItem(STORE_KEY)) return;
    sessionStorage.setItem(STORE_KEY, JSON.stringify(readAttribution(window.location.href, document.referrer)));
  } catch {
    // storage blocked (private mode, strict settings): attribution is optional
  }
}

export function getAttribution(): Attribution {
  try {
    const raw = sessionStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}
