import Link from 'next/link';
import { brand, tracking } from '@/site.config';
import { coreServices } from '@/content/services';
import { EmailLink, SocialLink } from '@/components/analytics/TrackedLinks';
import { CookieSettingsButton } from '@/components/analytics/ConsentBanner';

/** Same footer on every page: brand line, contact, services, legal links (research D-02). */
export function Footer({ hasWriting = true }: { hasWriting?: boolean }) {
  // Runs at build time for a static export — the year is "frozen" at build.
  const year = new Date().getFullYear();

  return (
    <footer className="foot foot-v2 wrap">
      <div className="foot-main">
        <p className="foot-title">
          {brand.name}: {brand.line}. <span className="serif">{brand.person}.</span>
        </p>
        <div className="foot-contact mono">
          <EmailLink location="footer" />
          <SocialLink network="linkedin" location="footer">
            LinkedIn ↗
          </SocialLink>
          <SocialLink network="github" location="footer">
            GitHub ↗
          </SocialLink>
          <SocialLink network="wordpress" location="footer">
            WordPress.org ↗
          </SocialLink>
          <SocialLink network="upwork" location="footer">
            Upwork ↗
          </SocialLink>
          <span className="muted">Based in Belgrade, Serbia (CET)</span>
        </div>
      </div>
      <nav className="foot-services mono" aria-label="Services">
        {coreServices.map((s) => (
          <Link key={s.slug} href={`/${s.slug}/`}>
            {s.navLabel}
          </Link>
        ))}
        <Link href="/services/">All services</Link>
      </nav>
      <div className="foot-bottom mono">
        <span>
          © {year} {brand.person} · {brand.name}
        </span>
        <nav aria-label="Footer">
          <Link href="/work/">Work</Link>
          {hasWriting && <Link href="/writing/">Writing</Link>}
          <Link href="/process/">Process</Link>
          <Link href="/legal/">Legal</Link>
          <Link href="/privacy/">Privacy</Link>
          {(tracking.gtmId || tracking.clarityId) && <CookieSettingsButton className="foot-btn" />}
        </nav>
      </div>
    </footer>
  );
}
