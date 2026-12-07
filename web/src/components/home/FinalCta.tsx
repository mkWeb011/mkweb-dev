import { isBannerActive, type CallKind } from '@/lib/settings';
import type { SiteSettings } from '@/site.config';
import { CtaPair, Cta, EmailLink } from '@/components/analytics/TrackedLinks';
import { CalEmbed } from '@/components/booking/CalEmbed';

/** Last section of a page: both ways to start + the availability banner (research 38 #10). */
export function FinalCta({
  settings,
  title = 'Have a project or a backlog?',
  accent = 'Let’s look at it.',
  kind = 'intro',
  location = 'final',
  embed = false,
}: {
  /** Home (master prompt §7.8): the calendar inline + "or send a brief" + email. */
  embed?: boolean;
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
      {embed && settings.bookingUrlIntro ? (
        <>
          <div className="final-cal">
            <CalEmbed url={settings.bookingUrlIntro} eventType="intro" title="Book a 20-minute intro call" />
          </div>
          <p className="final-alt">
            or{' '}
            <Cta id={`${location}-brief`} href="/book/#brief" location={location} variant="ghost">
              send a brief
            </Cta>{' '}
            · <EmailLink location={location} />
          </p>
        </>
      ) : (
        <div className="hero-ctas">
          <CtaPair location={location} kind={kind} />
        </div>
      )}
      <p className="mono muted">{settings.workingHoursText}</p>
    </section>
  );
}
