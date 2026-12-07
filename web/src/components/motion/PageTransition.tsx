'use client';

/**
 * Storytelling page transition: a curtain slides in from the RIGHT with the
 * next chapter's title, the route changes underneath, then the curtain
 * leaves to the LEFT — like turning to the next page of a story.
 *
 * Works for the menu and for every internal link that changes the page
 * (one delegated click listener). Same-page #anchors are left to
 * SmoothScroll. Reduced motion → plain navigation, no curtain.
 */
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { isPageChange, labelForPath, startPageTransition, TRANSITION_EVENT, type TransitionRequest } from '@/lib/transition';

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname() ?? '/';
  const curtain = useRef<HTMLDivElement>(null);
  const waitingFor = useRef<string | null>(null);
  const [label, setLabel] = useState('');

  // 1) Delegate: internal links to another page get the transition.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!(a instanceof HTMLAnchorElement)) return;
      if (a.target === '_blank' || a.hasAttribute('download') || a.dataset.noTransition !== undefined) return;
      if (a.closest('[data-menu]')) return; // the menu calls startPageTransition itself
      if (!isPageChange(a.href, window.location.pathname, window.location.origin)) return;
      e.preventDefault();
      e.stopPropagation(); // Next's <Link> must not navigate as well
      const url = new URL(a.href);
      startPageTransition({ href: url.pathname + url.search + url.hash, label: labelForPath(url.pathname) });
    };
    document.addEventListener('click', onClick, true); // capture: before React's handlers
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // 2) Play the "in" half, then navigate.
  useEffect(() => {
    const onRequest = (event: Event) => {
      const { href, label: next, onCovered } = (event as CustomEvent<TransitionRequest>).detail;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const el = curtain.current;
      if (reduce || !el) {
        onCovered?.();
        router.push(href);
        return;
      }
      setLabel(next);
      waitingFor.current = new URL(href, window.location.origin).pathname;
      gsap.killTweensOf(el);
      gsap
        .timeline({
          onComplete: () => {
            onCovered?.();
            router.push(href);
          },
        })
        .set(el, { visibility: 'visible', xPercent: 100 })
        .to(el, { xPercent: 0, duration: 0.75, ease: 'expo.inOut' })
        .fromTo(el.querySelectorAll('[data-curtain-text]'), { yPercent: 110 }, { yPercent: 0, duration: 0.6, stagger: 0.06 }, 0.35);
    };
    window.addEventListener(TRANSITION_EVENT, onRequest);
    return () => window.removeEventListener(TRANSITION_EVENT, onRequest);
  }, [router]);

  // 3) The new page is rendered: play the "out" half to the left.
  useEffect(() => {
    const el = curtain.current;
    const target = waitingFor.current;
    if (!el || !target) return;
    const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
    if (norm(target) !== norm(pathname)) return;
    waitingFor.current = null;
    gsap
      .timeline({ delay: 0.15, onComplete: () => void gsap.set(el, { visibility: 'hidden' }) })
      .to(el.querySelectorAll('[data-curtain-text]'), { yPercent: -110, duration: 0.45, stagger: 0.04, ease: 'power3.in' })
      .to(el, { xPercent: -100, duration: 0.8, ease: 'expo.inOut' }, 0.15);
  }, [pathname]);

  return (
    <div ref={curtain} className="curtain" aria-hidden="true">
      <div className="curtain-inner">
        <span className="curtain-mask">
          <span className="mono curtain-kicker" data-curtain-text>
            {/* Text only while a transition runs: crawlers and text-mode readers
                must not see a stray "Next chapter" label (audit 2.6). */}
            {label ? 'Next chapter' : ''}
          </span>
        </span>
        <span className="curtain-mask">
          <span className="curtain-title" data-curtain-text>
            {label}
          </span>
        </span>
      </div>
    </div>
  );
}
