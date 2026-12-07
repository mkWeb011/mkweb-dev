'use client';

/**
 * A small cookie banner — no CMP library.
 * "Accept analytics" and "Reject" have equal visual weight (a GDPR
 * requirement in practice: rejecting must be as easy as accepting).
 * Only analytics_storage can be granted; ad consent stays denied (no ads yet).
 * Nothing from Google or Microsoft loads before "Accept analytics" (Analytics.tsx).
 * The footer's "Cookie settings" button reopens it (event 'mk:cookie-settings').
 */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { persistFirstTouch } from '@/lib/analytics';

type Choice = 'granted' | 'denied';
const KEY = 'mk-consent';
/** Fired with the choice in `detail`; Analytics loads GTM/Clarity on 'granted'. */
export const CONSENT_EVENT = 'mk:consent';

export function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // v1.8.1: do not cover the hero on arrival. The banner appears after the
    // first scroll or after 6 s, whichever comes first. Nothing loads before a
    // choice anyway (Analytics.tsx), so waiting changes no data — it only lets
    // people see the page before being asked.
    const reopen = () => setOpen(true);
    window.addEventListener('mk:cookie-settings', reopen);
    if (readChoice() !== null) return () => window.removeEventListener('mk:cookie-settings', reopen);

    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setOpen(true);
      window.removeEventListener('scroll', show);
    };
    window.addEventListener('scroll', show, { passive: true, once: true });
    const timer = window.setTimeout(show, 6000);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', show);
      window.removeEventListener('mk:cookie-settings', reopen);
    };
  }, []);

  function choose(choice: Choice) {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      // storage blocked: the choice lasts for this page view only
    }
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.('consent', 'update', { analytics_storage: choice });
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }));
    if (choice === 'granted') persistFirstTouch();
    else {
      try {
        localStorage.removeItem('mk-first-touch'); // consent withdrawn: forget the 90-day first touch
      } catch {
        // storage blocked
      }
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="consent" role="dialog" aria-labelledby="consent-h" aria-describedby="consent-d" aria-live="polite">
      {/* Honest ask, equal buttons (EU rule: refusing must be as easy as allowing). */}
      <p id="consent-h" className="consent-title">
        Help me make this site better?
      </p>
      <p id="consent-d" className="consent-text">
        Anonymous stats on which pages are useful (Google Analytics, Microsoft Clarity). No ads, no selling data, nothing
        loads unless you allow it. <Link href="/privacy/">Details</Link>
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-btn" onClick={() => choose('denied')}>
          No thanks
        </button>
        <button type="button" className="consent-btn" onClick={() => choose('granted')}>
          Allow
        </button>
      </div>
    </div>
  );
}

/** Footer button that reopens the banner. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event('mk:cookie-settings'))}>
      Cookie settings
    </button>
  );
}
