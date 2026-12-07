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
    // Reading localStorage is only possible after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (readChoice() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener('mk:cookie-settings', reopen);
    return () => window.removeEventListener('mk:cookie-settings', reopen);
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
    <div className="consent" role="dialog" aria-labelledby="consent-h" aria-live="polite">
      <p id="consent-h" className="consent-title">
        Analytics cookies?
      </p>
      <p className="consent-text">
        I use Google Analytics and Microsoft Clarity to see which pages help people decide. Nothing loads until you accept. No ads, no selling data.{' '}
        <Link href="/privacy/">Privacy</Link>
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-btn" onClick={() => choose('denied')}>
          Reject
        </button>
        <button type="button" className="consent-btn" onClick={() => choose('granted')}>
          Accept analytics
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
