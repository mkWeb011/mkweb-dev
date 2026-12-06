import { isBannerActive, type CallKind } from '@/lib/settings';
import type { SiteSettings } from '@/site.config';
import { CtaPair } from '@/components/analytics/TrackedLinks';

/** Last section of a page: both ways to start + the availability banner (research 38 #10). */
export function FinalCta({
  settings,
  title = 'Have a project or a backlog?',
  accent = 'Let’s look at it.',
  kind = 'intro',
  location = 'final',
}: {
  settings: SiteSettings;
  title?: string;
  accent?: string;
  kind?: CallKind;
  location?: string;
}) {
  const banner = isBannerActive(settings.availabilityBanner) && settings.availability !== 'booked' ? settings.availabilityBanner : null;
  return (
    <section className="final-cta wrap" aria-labelledby={`${location}-h`}>
      {banner && (
        <p className="final-banner mono">
          <span className="dot" aria-hidden="true" /> {banner.text}
        </p>
      )}
      <h2 id={`${location}-h`}>
        {title} <span className="serif">{accent}</span>
      </h2>
      <div className="hero-ctas">
        <CtaPair location={location} kind={kind} />
      </div>
      <p className="mono muted">{settings.workingHoursText}</p>
    </section>
  );
}
