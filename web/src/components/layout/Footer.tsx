import Link from 'next/link';
import { siteConfig } from '@/site.config';
import { EmailLink, SocialLink } from '@/components/analytics/TrackedLinks';
import { CookieSettingsButton } from '@/components/analytics/ConsentBanner';

export function Footer() {
  // Runs at build time for a static export — the year is "frozen" at build.
  const year = new Date().getFullYear();

  return (
    <footer className="foot foot-v2 wrap">
      <div className="foot-main">
        <p className="foot-title">
          Senior WordPress &amp; WooCommerce engineering, <span className="serif">white-label.</span>
        </p>
        <div className="foot-contact mono">
          <EmailLink location="footer" />
          <SocialLink network="linkedin" href={siteConfig.linkedin} location="footer">
            LinkedIn ↗
          </SocialLink>
          <SocialLink network="github" href={siteConfig.github} location="footer">
            GitHub ↗
          </SocialLink>
          <SocialLink network="upwork" href={siteConfig.upwork} location="footer">
            Upwork ↗
          </SocialLink>
          <span className="muted">Based in Belgrade, Serbia (CET)</span>
        </div>
      </div>
      <div className="foot-bottom mono">
        <span>
          © {year} {siteConfig.companyName || siteConfig.name}
        </span>
        <nav aria-label="Footer">
          <Link href="/work/">Work</Link>
          <Link href="/blog/">Writing</Link>
          <Link href="/privacy/">Privacy</Link>
          {siteConfig.gtmId && <CookieSettingsButton className="foot-btn" />}
        </nav>
      </div>
    </footer>
  );
}
