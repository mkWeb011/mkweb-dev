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
 * It renders only the scroll-progress bar. useGSAP reverts every tween,
 * ScrollTrigger and SplitText created here when the page unmounts.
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
        .fromTo('.hero-sub, .hero-ctas, .hero-proof', { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.08 }, 0.7)
        // Once the hero has settled, a single light sweep over the main CTA.
        .call(() => document.querySelector('.hero .btn-primary')?.classList.add('is-shine'), [], 1.6);

      // The scroll cue has done its job as soon as the visitor starts scrolling.
      gsap.to('.scroll-cue', {
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { start: 0, end: 160, scrub: true },
      });

      /* ---------- Scroll progress bar ---------- */
      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      });

      /* ---------- Section focus: each section settles in as it arrives ----------
         Scrubbed to the scroll position, only on the way in: a section is fully
         clear by the time its top reaches the middle of the screen, and never
         fades while it is being read. */
      gsap.utils.toArray<HTMLElement>('#main > section:not(.hero)').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0.45, y: 28 },
          { opacity: 1, y: 0, ease: 'none', scrollTrigger: { trigger: section, start: 'top 95%', end: 'top 55%', scrub: 0.6 } },
        );
      });

      /* ---------- Section heads: heading lines rise, hairline draws in ---------- */
      gsap.utils.toArray<HTMLElement>('[data-reveal="head"]').forEach((head) => {
        const h2 = head.querySelector('h2');
        const t = gsap.timeline({ scrollTrigger: { trigger: head, start: 'top 85%' } });
        t.fromTo(head, { '--line-p': 0 }, { '--line-p': 1, duration: 1.6, ease: 'expo.inOut' }, 0);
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

      /* ---------- Portrait: unmasks from below, the photo settles in ---------- */
      gsap.utils.toArray<HTMLElement>('[data-reveal="portrait"]').forEach((fig) => {
        const t = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 82%' } });
        t.from(fig.querySelector('.portrait-frame'), { clipPath: 'inset(100% 0 0 0)', duration: 1.5, ease: 'expo.inOut' }, 0)
          .from(fig.querySelector('.portrait-frame img'), { scale: 1.18, duration: 1.8 }, 0)
          .from(fig.querySelectorAll('.portrait-cap > *'), { opacity: 0, y: 10, stagger: 0.08, duration: 0.9 }, 0.9);
      });

      /* ---------- Blog cards ---------- */
      gsap.utils.toArray<HTMLElement>('.post').forEach((post) => {
        gsap.from(post.querySelector('.post-vis'), {
          clipPath: 'inset(100% 0 0 0)',
          duration: 1.4,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: post, start: 'top 88%' },
        });
      });

      /* ---------- Final CTA: one light sweep when it comes into view ---------- */
      const finalCta = document.querySelector('.final-cta .btn-primary');
      if (finalCta) {
        ScrollTrigger.create({
          trigger: '.final-cta',
          start: 'top 70%',
          once: true,
          onEnter: () => finalCta.classList.add('is-shine'),
        });
      }

      return () => {
        root.classList.remove('has-motion');
        document.querySelectorAll('.is-shine').forEach((el) => el.classList.remove('is-shine'));
      };
    });

    /* ---------- Magnetic CTAs: a few px toward the cursor (mouse only) ---------- */
    mm.add(MQ.finePointer, () => {
      const offs = gsap.utils.toArray<HTMLElement>('.hero-ctas .btn').map((btn) => {
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'expo.out' });
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'expo.out' });
        const move = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.12);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.25);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        btn.addEventListener('pointermove', move);
        btn.addEventListener('pointerleave', leave);
        return () => {
          btn.removeEventListener('pointermove', move);
          btn.removeEventListener('pointerleave', leave);
        };
      });
      return () => offs.forEach((off) => off());
    });

    // Web fonts change text width → re-measure split lines and pin distances.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // Motion is set up (or skipped for reduced motion): lift the pre-paint guard
    // set by the inline script in app/layout.tsx.
    root.classList.remove('motion-pending');
  });

  return <div className="scroll-progress" aria-hidden="true" />;
}
