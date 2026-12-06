'use client';

/**
 * Page-level events (research section 54):
 *  - page_view { page_type, page_path } on every route change
 *    (GA4's own automatic page_view must be off in GTM — docs/analytics-setup.md),
 *  - service_page_view { service_slug, service_tier } on [data-service] pages,
 *  - case_study_view { case_slug, related_service } on [data-case] pages,
 *  - article_scroll { article_slug, percent } at 25/50/75/100 %,
 *  - article_read { article_slug, cluster } at 60 % scroll AND 45 s engaged.
 * Also remembers the first landing's UTM/referrer for the brief form.
 */
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { pageTypeFor, rememberAttribution, track } from '@/lib/analytics';
import { serviceSlugs } from '@/content/services';

export function PageSignals() {
  const pathname = usePathname() ?? '/';

  useEffect(() => {
    rememberAttribution();
  }, []);

  useEffect(() => {
    track('page_view', { page_type: pageTypeFor(pathname, serviceSlugs), page_path: pathname });

    const service = document.querySelector<HTMLElement>('[data-service]');
    if (service) {
      track('service_page_view', { service_slug: service.dataset.service, service_tier: service.dataset.tier });
    }
    const caseEl = document.querySelector<HTMLElement>('[data-case]');
    if (caseEl) {
      track('case_study_view', { case_slug: caseEl.dataset.case, related_service: caseEl.dataset.relatedService });
    }

    const article = document.querySelector<HTMLElement>('[data-article]');
    if (!article) return;
    const slug = article.dataset.article;
    const sent = new Set<number>();
    let seconds = 0;
    let deepEnough = false;
    let read = false;
    const check = () => {
      if (!read && deepEnough && seconds >= 45) {
        read = true;
        track('article_read', { article_slug: slug, cluster: article.dataset.cluster });
      }
    };
    const onScroll = () => {
      const rect = article.getBoundingClientRect();
      const seen = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / Math.max(rect.height, 1)));
      for (const mark of [25, 50, 75, 100]) {
        if (seen * 100 >= mark && !sent.has(mark)) {
          sent.add(mark);
          track('article_scroll', { article_slug: slug, percent: mark });
        }
      }
      if (seen >= 0.6) deepEnough = true;
      check();
    };
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') seconds += 1; // engaged time only
      check();
    }, 1000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  return null;
}
