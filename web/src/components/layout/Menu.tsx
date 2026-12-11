'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent, type RefObject } from 'react';
import { site, type MenuItem } from '@/content/site';
import { availabilityText } from '@/site.config';
import { coreServices } from '@/content/services';
import { gsap } from '@/lib/gsap';
import { labelForPath, startPageTransition } from '@/lib/transition';
import { CallCta, EmailLink, SocialLink } from '@/components/analytics/TrackedLinks';
import { useSettings } from '@/components/providers/SettingsProvider';
import { useLocalTime } from '@/hooks/useLocalTime';
import { scrollToHash, useLenis } from '@/components/motion/SmoothScroll';
import styles from './Menu.module.css';

interface MenuProps {
  open: boolean;
  onClose: () => void;
  /** Where focus goes back when the menu closes (the menu button). */
  returnFocusTo: RefObject<HTMLButtonElement | null>;
  /** False while /writing/ has no articles: the entry is left out. */
  hasWriting?: boolean;
}

/**
 * Fullscreen menu overlay — the table of contents of the story.
 *
 * Two kinds of entries (content/site.ts):
 *  - 'page'    → the page-transition curtain slides in from the right over
 *                the menu; the menu disappears behind it, the new page arrives.
 *  - 'section' → the menu slides out to the LEFT, then the home page
 *                scrolls to that section (or the curtain takes you home first).
 *
 * `open` is the *wish* (from the parent). `rendered` is the *reality*:
 * on close we keep the overlay in the DOM until the exit animation ends,
 * then unmount it ("animate out before unmount").
 */
export function Menu({ open, onClose, returnFocusTo, hasWriting = true }: MenuProps) {
  const [rendered, setRendered] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pendingHref = useRef<string | null>(null);
  const instantClose = useRef(false);
  const lenis = useLenis();
  const pathname = usePathname();
  const time = useLocalTime(site.timeZone);
  const settings = useSettings();

  // Mount as soon as the parent asks to open.
  // (Unmounting happens in the exit animation below.)
  if (open && !rendered) setRendered(true);

  // Declared before the effect that calls it (after the exit animation).
  // An arrow function is not hoisted, so order matters here.
  const navigate = (href: string) => {
    const url = new URL(href, window.location.origin);
    if (url.pathname === pathname) scrollToHash(url.hash || '#top', lenis);
    else startPageTransition({ href, label: labelForPath(url.pathname) });
  };

  // Enter / exit animation + side effects (scroll lock, focus).
  useEffect(() => {
    const root = rootRef.current;
    if (!rendered || !root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const labels = root.querySelectorAll('[data-menu-label]');
    const side = root.querySelectorAll('[data-menu-side]');

    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
      root.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
      if (reduce) return;
      const tl = gsap
        .timeline()
        .fromTo(
          root,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' },
        )
        .fromTo(labels, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.05 }, 0.35)
        .fromTo(side, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.06 }, 0.6);
      return () => {
        tl.kill();
      };
    }

    // Closing: run the exit animation, THEN unmount and navigate.
    const finish = () => {
      document.documentElement.style.overflow = '';
      lenis?.start();
      setRendered(false);
      const href = pendingHref.current;
      pendingHref.current = null;
      if (href) navigate(href);
      else returnFocusTo.current?.focus({ preventScroll: true });
    };
    if (reduce || instantClose.current) {
      instantClose.current = false;
      finish();
      return;
    }
    // Leaving for a section: the whole menu slides away to the left.
    const toSection = pendingHref.current !== null;
    const tl = toSection
      ? gsap
          .timeline({ onComplete: finish })
          .to(labels, { xPercent: -30, opacity: 0, duration: 0.5, stagger: 0.02, ease: 'power3.in' }, 0)
          .to(root, { xPercent: -100, duration: 0.85, ease: 'expo.inOut' }, 0.1)
          .set(root, { xPercent: 0 })
      : gsap
          .timeline({ onComplete: finish })
          .to(labels, { yPercent: -110, duration: 0.5, stagger: 0.025, ease: 'power3.in' }, 0)
          .to(side, { opacity: 0, duration: 0.3 }, 0)
          .to(root, { clipPath: 'inset(100% 0 0 0)', duration: 0.8, ease: 'expo.inOut' }, 0.2);
    return () => {
      tl.kill();
    };
    // navigate is stable enough for this effect; listing it would restart animations.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, rendered, lenis, returnFocusTo]);

  // Keyboard: Escape closes, Tab stays inside (focus trap).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !rootRef.current) return;
      const focusables = [returnFocusTo.current, ...rootRef.current.querySelectorAll<HTMLElement>('a[href]')].filter(
        (el): el is HTMLElement => el !== null,
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose, returnFocusTo]);

  function onLinkClick(e: MouseEvent<HTMLAnchorElement>, item: MenuItem) {
    e.preventDefault();
    const url = new URL(item.href, window.location.origin);
    if (item.kind === 'page' && url.pathname !== pathname) {
      // The curtain covers the menu first; then the menu just vanishes behind it.
      startPageTransition({
        href: item.href,
        label: labelForPath(url.pathname),
        onCovered: () => {
          instantClose.current = true;
          onClose();
        },
      });
      return;
    }
    pendingHref.current = item.href; // section: slide out left, then scroll
    onClose();
  }

  if (!rendered) return null;

  return (
    <div
      ref={rootRef}
      id="site-menu"
      className={styles.menu}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      data-menu
      data-lenis-prevent
    >
      <div className={styles.inner}>
        <nav className={styles.nav} aria-label="Sections">
          <ol>
            {(site.menu as readonly MenuItem[]).filter((item) => hasWriting || item.href !== '/writing/').map((item: MenuItem, i) => (
              <li key={item.href} data-kind={item.kind}>
                <a href={item.href} onClick={(e) => onLinkClick(e, item)}>
                  <span className={`${styles.num} mono`}>{String(i).padStart(2, '0')}</span>
                  <span className={styles.mask}>
                    <span className={styles.label} data-menu-label>
                      {item.label}
                      {item.accent ? ' ' : ''}
                      {item.accent ? <em>{item.accent}</em> : null}
                    </span>
                  </span>
                  {item.note && <span className={`${styles.note} mono`}>{item.note}</span>}
                  <span className={styles.arrow} aria-hidden="true">
                    {item.kind === 'page' ? '→' : '↓'}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <dl className={styles.side}>
          <div data-menu-side>
            <dt className="mono">Core services</dt>
            <dd className={styles.services}>
              {coreServices.map((s) => (
                <a key={s.slug} href={`/${s.slug}/`} onClick={(e) => onLinkClick(e, { href: `/${s.slug}/`, label: s.navLabel, kind: 'page' })}>
                  {s.navLabel}
                </a>
              ))}
            </dd>
          </div>
          <div data-menu-side>
            <dt className="mono">Next step</dt>
            <dd>
              <CallCta location="menu" className={styles.menuBook} />
            </dd>
          </div>
          <div data-menu-side>
            <dt className="mono">Belgrade, local time</dt>
            <dd>
              {time} <span className="mono muted">CET</span>
              <br />
              <span className="muted">{availabilityText[settings.availability]}</span>
            </dd>
          </div>
          <div data-menu-side>
            <dt className="mono">Elsewhere</dt>
            <dd>
              <EmailLink location="menu" />
              <br />
              <SocialLink network="linkedin" location="menu">
                LinkedIn ↗
              </SocialLink>
            </dd>
          </div>
        </dl>

        <div className={`${styles.foot} mono`} data-menu-side>
          <span>
            {site.name}: {site.line}
          </span>
          <span>→ new page · ↓ section</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
