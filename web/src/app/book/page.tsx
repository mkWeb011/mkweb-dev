import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { CalEmbed } from '@/components/booking/CalEmbed';
import { StartProject } from '@/components/sections/StartProject';
import { EmailLink } from '@/components/analytics/TrackedLinks';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'Book a 20-min call or send a brief',
  description: 'Book a 20-minute call with Marko or send a short project brief. A fixed, written quote within one working day. NDA first on request.',
  path: '/book/',
});

/**
 * /book/ (master prompt §4): the calendar sits ABOVE the brief.
 * Every call CTA on the site links to /book/#call; ?call=partner opens
 * the agency partner calendar first. Without a Cal.com link yet, the page
 * is the brief alone and says so.
 */
export default async function BookPage() {
  const settings = await getSiteSettings();
  const intro = settings.bookingUrlIntro;
  const partner = settings.bookingUrlPartner;
  const hasCalendar = Boolean(intro);

  return (
    <>
      <JsonLd json={graph(settings, breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Book', path: '/book/' }]))} />
      <section className="page-hero wrap">
        <p className="mono muted">Book · Brief</p>
        <h1>
          {hasCalendar ? 'Book a 20-minute call' : 'Send a project brief'}{' '}
          <span className="serif">{hasCalendar ? 'or send a brief.' : 'with a fixed quote in 1 working day.'}</span>
        </h1>
        <p className="page-lead">
          {hasCalendar
            ? 'Ready to talk? Pick a time below. Prefer to describe it first? The brief takes about two minutes.'
            : 'Describe the work in about two minutes. You get a written scope and a fixed price within one working day, or questions if something is unclear.'}
        </p>
        <p className="mono muted">{settings.workingHoursText} · NDA before details on request</p>
      </section>

      {hasCalendar && (
        <section className="page-block wrap book-cal" id="call" aria-labelledby="cal-h">
          <h2 id="cal-h">
            Prefer to talk? <span className="serif">Book 20 minutes.</span>
          </h2>
          <div className="book-cal-grid">
            <div id="call-intro">
              <h3 className="mono muted">20-min intro call</h3>
              <CalEmbed url={intro} eventType="intro" title="Book a 20-minute intro call" />
            </div>
            {partner && partner !== intro && (
              <div id="call-partner">
                <h3 className="mono muted">30-min partner call (agencies)</h3>
                <CalEmbed url={partner} eventType="partner" title="Book a 30-minute agency partner call" />
              </div>
            )}
          </div>
          <p className="mono muted book-cal-alt">
            No time that works? <EmailLink location="book-call" />
          </p>
        </section>
      )}

      <StartProject formPath="book" index={hasCalendar ? 'Or send a brief' : 'Project brief'} />
    </>
  );
}
