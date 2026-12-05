'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '@/site.config';
import { cx } from '@/lib/format';
import { BookLink } from '@/components/analytics/TrackedLinks';
import { Menu } from './Menu';
import styles from './Header.module.css';

/**
 * Fixed header: brand · availability · "Book a 20-min intro" · Menu.
 * No horizontal nav on any screen size: the big Menu button opens the
 * full-screen menu, which is where the story's chapters live.
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Hide on scroll down, show on scroll up. A ref (not state) keeps the last
  // position: changing it must NOT re-render the component.
  const lastY = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY.current && y > window.innerHeight * 0.8);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const status = siteConfig.availability;

  return (
    <>
      <header
        className={cx(styles.header, scrolled && styles.scrolled, hidden && !menuOpen && styles.hidden, menuOpen && styles.menuOpen)}
      >
        <Link className={styles.brand} href="/" aria-label={`${siteConfig.name} — home`}>
          <b>{siteConfig.name}</b>
          <span className="mono">WordPress · WooCommerce</span>
        </Link>

        <div className={styles.right}>
          {status !== 'booked' && (
            <span className={cx(styles.status, 'mono')}>
              <span className="dot" aria-hidden="true" />
              <span className={styles.long}>{siteConfig.availabilityText[status]}</span>
            </span>
          )}

          <BookLink location="header" className={styles.book}>
            <span className={styles.long}>{siteConfig.bookingLabel}</span>
            <span className={styles.short}>Book intro</span>
          </BookLink>

          <button
            ref={buttonRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={styles.label} aria-hidden="true">
              <span>Menu</span>
              <span>Close</span>
            </span>
            <span className={styles.lines} aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </header>

      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} returnFocusTo={buttonRef} />
    </>
  );
}
