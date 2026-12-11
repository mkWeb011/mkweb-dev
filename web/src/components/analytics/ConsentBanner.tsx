'use client';

/**
 * Cookie consent as a centred modal dialog (v1.8.2, owner decision): the
 * visitor makes a choice before using the site. No CMP library.
 *
 * Stays legal (GDPR / ePrivacy):
 *  - "Only necessary" and "Accept analytics" have the same size and style;
 *    refusing is exactly as easy as accepting. Nothing is pre-selected.
 *  - No auto-accept on scroll, timeout or close. Escape does not dismiss it.
 *  - Nothing from Google or Microsoft loads before "Accept analytics" (Analytics.tsx).
 *  - The privacy policy opens in a new tab so it can be read before choosing.
 * Only analytics_storage can be granted; ad consent stays denied (no ads yet).
 * The footer's "Cookie settings" button reopens it (event 'mk:cookie-settings').
 * Uses the native <dialog> + showModal(): focus is trapped, the page behind is
 * inert, and screen readers announce it as a modal.
 */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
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

const lockScroll = (locked: boolean) => {
  document.documentElement.classList.toggle('consent-open', locked);
  window.dispatchEvent(new CustomEvent('mk:scroll-lock', { detail: locked }));
};

export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener('mk:cookie-settings', reopen);
    let timer = 0;
    if (readChoice() === null) {
      // Wait for the home intro (850 ms) so the brand animation is not cut off.
      timer = window.setTimeout(() => setOpen(true), 900);
    }
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('mk:cookie-settings', reopen);
    };
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    // Focus the dialog, not a button: neither choice is pre-selected.
    dialog.focus();
    lockScroll(true);
    // Escape must not close it without a choice (no silent "accept" or "reject").
    const onCancel = (e: Event) => e.preventDefault();
    dialog.addEventListener('cancel', onCancel);
    return () => {
      dialog.removeEventListener('cancel', onCancel);
      lockScroll(false);
    };
  }, [open]);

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
    ref.current?.close();
    setOpen(false);
  }

  if (!open) return null;

  return (
    <dialog ref={ref} className="consent" tabIndex={-1} aria-labelledby="consent-h" aria-describedby="consent-d">
      <p className="consent-kicker mono">Privacy choice</p>
      <h2 id="consent-h" className="consent-title">
        Can I count your visit?
      </h2>
      <p id="consent-d" className="consent-text">
        Anonymous statistics show me which pages are useful (Google Analytics, Microsoft Clarity). No ads and no selling
        of data. Nothing loads unless you accept, and you can change your mind any time under “Cookie settings” in the
        footer.{' '}
        <Link href="/privacy/" target="_blank" rel="noopener">
          Privacy policy
        </Link>
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-btn" onClick={() => choose('denied')}>
          Only necessary
        </button>
        <button type="button" className="consent-btn" onClick={() => choose('granted')}>
          Accept analytics
        </button>
      </div>
    </dialog>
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
