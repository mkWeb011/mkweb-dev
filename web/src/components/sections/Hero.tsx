import { hero } from '@/content/home';
import { availabilityText, type SiteSettings } from '@/site.config';
import { CallCta } from '@/components/analytics/TrackedLinks';
import { AuditCta } from '@/components/audit/AuditOffer';
import { HeroCanvas } from '@/components/motion/HeroCanvas';

/**
 * Job (research section 38 #1): say who this is for and what they get, in
 * one line, with both ways to start right under it.
 * Server Component; the canvas and the buttons are the only client islands.
 * The portrait lives in the About section (Portrait); the headline is the LCP element here.
 */
export function Hero({ settings }: { settings: SiteSettings }) {
  return (
    <section className="hero hero-v2" id="top" aria-labelledby="hero-h">
      <HeroCanvas />
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-role mono muted">{hero.eyebrow}</p>
          <h1 className="hero-title" id="hero-h">
            {hero.title} <span className="serif">{hero.accent}</span>
          </h1>
          <p className="hero-sub">{hero.sub}</p>
          <div className="hero-ctas">
            {/* Master prompt §7.1: call first, the free audit second (paid wording after the campaign). */}
            <CallCta location="hero" />
            <AuditCta location="hero" />
          </div>
          <p className="hero-trust mono">{hero.trust}</p>
          <p className="hero-proof mono muted">
            <span className="hero-avail">
              <span className="dot" aria-hidden="true" /> {availabilityText[settings.availability]}
            </span>
            <span>{settings.workingHoursText}</span>
          </p>
        </div>
      </div>
      <a className="scroll-cue mono" href="#work" aria-label="Scroll to the next section">
        <span className="scroll-cue-label" aria-hidden="true">
          Scroll
        </span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}
