'use client';

/**
 * Cal.com inline embed (research D-05), loaded only on /book/.
 * Events (Cal.com embed docs, checked 6 Dec 2026):
 *   linkReady            → booking_started { event_type }   (calendar opened)
 *   bookingSuccessfulV2  → call_booked     { event_type }   (and the older
 *   bookingSuccessful, which V2 deprecates — whichever fires first counts)
 * The Cal.com script is loaded from app.cal.com only when this component
 * mounts; the privacy page lists Cal.com as a processor.
 */
import { useEffect, useRef } from 'react';
import { track } from '@/lib/analytics';
import { calLink } from '@/lib/settings';

type CalFn = ((...args: unknown[]) => void) & { q?: unknown[]; ns?: Record<string, CalFn>; loaded?: boolean };

declare global {
  interface Window {
    Cal?: CalFn;
  }
}

/** Cal.com's official loader snippet, verbatim (it queues calls until embed.js arrives). */
const CAL_SNIPPET = `(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");`;

function loadCal(): CalFn {
  if (!window.Cal) {
    const s = document.createElement('script');
    s.textContent = CAL_SNIPPET;
    document.head.appendChild(s);
  }
  return window.Cal!;
}

export type CalEventType = 'intro' | 'partner' | 'audit-review';

/**
 * Loads Cal.com only when the calendar scrolls near the viewport (or never,
 * if the visitor uses the plain link), so it cannot slow down the first
 * paint of /book/ (master prompt §6.7). The plain link is also the keyboard
 * and no-JS fallback (§6.8).
 */
export function CalEmbed({ url, eventType, title }: { url: string; eventType: CalEventType; title: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!url || !el) return;
    let started = false;
    let booked = false;

    const mount = () => {
      const ns = `mk-${eventType}`;
      const Cal = loadCal();
      Cal('init', ns, { origin: 'https://cal.com' });
      const api = Cal.ns![ns]!;
      api('inline', { elementOrSelector: el, calLink: calLink(url), config: { theme: 'dark', layout: 'month_view' } });
      api('ui', { theme: 'dark', hideEventTypeDetails: false });
      api('on', {
        action: 'linkReady',
        callback: () => {
          if (started) return;
          started = true;
          track('booking_started', { event_type: eventType });
        },
      });
      const onBooked = () => {
        if (booked) return;
        booked = true;
        track('call_booked', { event_type: eventType });
      };
      api('on', { action: 'bookingSuccessfulV2', callback: onBooked });
      api('on', { action: 'bookingSuccessful', callback: onBooked });
    };

    if (!('IntersectionObserver' in window)) {
      mount();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          mount();
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [url, eventType]);

  return (
    <div className="cal-wrap">
      <div ref={box} className="cal-box" role="region" aria-label={title} />
      <p className="cal-fallback mono">
        Calendar not loading?{' '}
        <a href={url} target="_blank" rel="noopener noreferrer">
          Open it on Cal.com ↗
        </a>
      </p>
    </div>
  );
}
