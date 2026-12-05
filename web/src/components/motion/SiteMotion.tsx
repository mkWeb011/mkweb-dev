'use client';

import { gsap, ScrollTrigger, SplitText, useGSAP, MQ } from '@/lib/gsap';

/**
 * The home page's "motion director".
 *
 * Sections are Server Components (plain HTML, no JS). This single client
 * component finds them by class / data attribute after hydration and adds
 * scroll animations. Benefits:
 *  - sections stay simple and fast,
 *  - all motion timing lives in one file (one easing language),
 *  - with JS disabled or reduced motion, everything is simply visible.
 *
 * It renders nothing. useGSAP reverts every tween, ScrollTrigger and
 * SplitText created here when the page unmounts.
 */
export function SiteMotion() {
  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      root.classList.add('has-motion');

      /* ---------- Hero intro: headline lines rise, then the rest ---------- */
      const title = document.querySelector('.hero-title');
      const tl = gsap.timeline({ delay: 0.15 });
      if (title) {
        const lines = SplitText.create(title, { type: 'lines', mask: 'lines' }).lines;
        gsap.set(title, { visibility: 'visible' });
        tl.from(lines, { yPercent: 105, duration: 1.4, stagger: 0.08 }, 0);
      }
      tl.fromTo('.hero-role', { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5)
        .fromTo('.hero-sub, .hero-ctas, .hero-proof', { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.08 }, 0.7);
      // The portrait is the LCP image: it is never hidden, only drifts on scroll.
      gsap.to('.hero-portrait img', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      /* ---------- Section heads: heading lines rise from a mask ---------- */
      gsap.utils.toArray<HTMLElement>('[data-reveal="head"]').forEach((head) => {
        const h2 = head.querySelector('h2');
        const t = gsap.timeline({ scrollTrigger: { trigger: head, start: 'top 85%' } });
        if (h2) {
          const lines = SplitText.create(h2, { type: 'lines', mask: 'lines' }).lines;
          t.from(lines, { yPercent: 100, stagger: 0.08, duration: 1.3 }, 0);
        }
        t.from(head.querySelectorAll('.idx, .aside'), { opacity: 0, duration: 1 }, 0.2);
      });

      /* ---------- Lists ---------- */
      gsap.from('.work-list .row', {
        y: 50,
        opacity: 0,
        stagger: 0.07,
        scrollTrigger: { trigger: '.work-list', start: 'top 80%' },
      });
      gsap.utils.toArray<HTMLElement>('.who-card, .caps2-card, .price-card, .voice').forEach((card, i) => {
        gsap.from(card, { y: 40, opacity: 0, duration: 1.1, delay: (i % 4) * 0.06, scrollTrigger: { trigger: card, start: 'top 88%' } });
      });

      /* ---------- About ---------- */
      const lead = document.querySelector('#about-lead');
      if (lead) {
        const lines = SplitText.create(lead, { type: 'lines', mask: 'lines' }).lines;
        gsap.from(lines, {
          yPercent: 100,
          stagger: 0.09,
          duration: 1.4,
          scrollTrigger: { trigger: lead, start: 'top 80%' },
        });
      }

      /* ---------- Blog cards ---------- */
      gsap.utils.toArray<HTMLElement>('.post').forEach((post) => {
        gsap.from(post.querySelector('.post-vis'), {
          clipPath: 'inset(100% 0 0 0)',
          duration: 1.4,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: post, start: 'top 88%' },
        });
      });

      return () => root.classList.remove('has-motion');
    });

    // Web fonts change text width → re-measure split lines and pin distances.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // Motion is set up (or skipped for reduced motion): lift the pre-paint guard
    // set by the inline script in app/layout.tsx.
    root.classList.remove('motion-pending');
  });

  return null;
}
