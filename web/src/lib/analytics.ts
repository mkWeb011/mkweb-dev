import { ATTRIBUTION_KEYS } from './inquiry';

/**
 * The dataLayer event contract (docs/analytics-setup.md).
 * Components call track(); Google Tag Manager turns events into GA4 hits.
 * Rule: no personal data in parameters — no names, emails or messages.
 */

export type AnalyticsEvent =
  | 'generate_lead'
  | 'form_start'
  | 'form_step'
  | 'book_call_click'
  | 'book_call'
  | 'email_click'
  | 'social_click'
  | 'case_study_view'
  | 'pricing_view';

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
