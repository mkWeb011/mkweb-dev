import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { CalEmbed } from '@/components/booking/CalEmbed';
import { StartProject } from '@/components/sections/StartProject';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'Book a call or send a brief',
  description: 'Book a 20-minute call or send a short project brief. A fixed, written quote within one working day.',
  path: '/book/',
});

/**
 * /book/ — calendar and brief side by side (research section 57, X-01).
 * Without a Cal.com link yet, the page is the brief form alone and says so.
 */
export default async function BookPage() {
  const settings = await getSiteSettings();
  const intro = settings.bookingUrlIntro;
  const partner = settings.bookingUrlPartner || intro;
  const hasCalendar = Boolean(intro);

  return (
    <>
      <JsonLd json={graph(settings, breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Book', path: '/book/' }]))} />
      <section className="page-hero wrap">
        <p className="mono muted">Book · Brief</p>
        <h1>
          {hasCalendar ? 'Book a 20-minute call' : 'Send a project brief'}{' '}
          <span className="serif">{hasCalendar ? 'or send a brief.' : '— fixed quote in 1 working day.'}</span>
        </h1>
        <p className="page-lead">
          {hasCalendar
            ? 'Ready to talk? Pick a time. Prefer to describe it first? The brief takes about two minutes.'
            : 'Describe the work in about two minutes. You get a written scope and a fixed price within one working day, or questions if something is unclear.'}
        </p>
        <p className="mono muted">{settings.workingHoursText} · NDA before details on request</p>
      </section>

      {hasCalendar && (
        <section className="page-block wrap book-cal" aria-labelledby="cal-h">
          <h2 id="cal-h">Pick a time</h2>
          <div className="book-cal-grid">
            <div>
              <h3 className="mono muted">20-min intro</h3>
              <CalEmbed url={intro} eventType="intro" />
            </div>
            {partner !== intro && (
              <div>
                <h3 className="mono muted">20-min partner call (agencies)</h3>
                <CalEmbed url={partner} eventType="partner" />
              </div>
            )}
          </div>
        </section>
      )}

      <StartProject formPath="book" index={hasCalendar ? 'Or send a brief' : 'Project brief'} />
    </>
  );
}
