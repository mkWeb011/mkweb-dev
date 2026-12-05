'use client';

/**
 * Small page-level signals:
 *  - remembers the first landing's UTM/referrer (for the brief form),
 *  - pricing_view when a [data-track="pricing"] block is 50% in view,
 *  - case_study_view after 30 s of engaged time on /work/<slug>/.
 */
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { rememberAttribution, track } from '@/lib/analytics';

export function PageSignals() {
  const pathname = usePathname() ?? '/';

  useEffect(() => {
    rememberAttribution();
  }, []);

  useEffect(() => {
    const cleanups: (() => void)[] = [];

    const pricing = document.querySelector('[data-track="pricing"]');
    if (pricing && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            track('pricing_view', { page: pathname });
            io.disconnect();
          }
        },
        { threshold: 0.5 },
      );
      io.observe(pricing);
      cleanups.push(() => io.disconnect());
    }

    const match = pathname.match(/^\/work\/([^/]+)\/?$/);
    if (match) {
      let seconds = 0;
      const platform = document.querySelector('[data-platform]')?.getAttribute('data-platform') ?? '';
      const timer = window.setInterval(() => {
        if (document.visibilityState !== 'visible') return; // engaged time only
        seconds += 1;
        if (seconds === 30) {
          track('case_study_view', { slug: match[1], platform });
          window.clearInterval(timer);
        }
      }, 1000);
      cleanups.push(() => window.clearInterval(timer));
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
