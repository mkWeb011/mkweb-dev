'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { brand } from '@/site.config';
import { cx } from '@/lib/format';
import { isBannerActive } from '@/lib/settings';
import { CallCta, Cta } from '@/components/analytics/TrackedLinks';
import { useSettings } from '@/components/providers/SettingsProvider';
import { Menu } from './Menu';
import styles from './Header.module.css';

/**
 * Fixed header, identical on every page: brand · availability banner ·
 * White-label · call button · Menu. No horizontal nav (owner decision,
 * 6 Dec 2026): the big Menu button opens the full-screen menu, which holds
 * the research D-13 structure (Services, White-label, Work, Writing, About).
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

  const settings = useSettings();
  // Expiry is checked again in the browser: a static page built before the
  // date must not keep showing an expired banner.
  const [bannerOn, setBannerOn] = useState(true);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBannerOn(isBannerActive(settings.availabilityBanner));
  }, [settings.availabilityBanner]);
  const banner = bannerOn && settings.availability !== 'booked' ? settings.availabilityBanner : null;

  return (
    <>
      <header
        className={cx(styles.header, scrolled && styles.scrolled, hidden && !menuOpen && styles.hidden, menuOpen && styles.menuOpen)}
      >
        <Link className={styles.brand} href="/" aria-label={`${brand.name} — home`}>
          <b>{brand.name}</b>
          <span className="mono">{brand.person}</span>
        </Link>

        <div className={styles.right}>
          {banner && (
            <span className={cx(styles.status, 'mono')}>
              <span className="dot" aria-hidden="true" />
              <span className={styles.long}>{banner.text}</span>
            </span>
          )}

          <Cta id="header-white-label" href="/white-label-wordpress-development/" location="header" className={styles.wl}>
            For agencies
          </Cta>

          <CallCta location="header" className={styles.book} />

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
