import { getSiteSettings } from '@/lib/settings-server';
import { pageMeta } from '@/lib/seo';
import { EmailLink } from '@/components/analytics/TrackedLinks';
import Link from 'next/link';
import { breadcrumbNode, graph } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { brand } from '@/site.config';

export const metadata = pageMeta({
  title: 'Privacy',
  description: 'What this site collects, why, which services process it and for how long.',
  path: '/privacy/',
});

const UPDATED = '11 December 2026';

/**
 * Plain-language privacy page. The controller line comes from site settings
 * (legalEntity) — no placeholder text is ever rendered (research A-03 / D-02).
 */
export default async function PrivacyPage() {
  const settings = await getSiteSettings();
  const { legalEntity } = settings;
  // Owner decision (v1.8.2): no postal address in public HTML; the city is enough here.
  const controller = [legalEntity.name, brand.location].filter(Boolean).join(', ');
  return (
    <article className="post-page legal wrap">
      <JsonLd json={graph(settings, breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Privacy', path: '/privacy/' }]))} />
      <p className="mono muted">Updated {UPDATED}</p>
      <h1>
        Privacy, <span className="serif">in plain words.</span>
      </h1>
      <section>
        <h2>Who is responsible</h2>
        <p>
          {controller}, trading as mkweb-dev. Contact: <EmailLink location="privacy" />. Full details on the{' '}
          <Link href="/legal/">legal page</Link>.
        </p>
      </section>
      <section>
        <h2>The project and audit forms</h2>
        <p>
          When you send a brief or request an audit, your answers, website address, name, email and company are emailed to me through Resend, an email delivery
          service. If you are a new contact, they are also stored in my HubSpot CRM so I can keep track of the
          conversation. I use them only to reply to you and, if we work together, for the project. They are deleted when no
          longer needed, at most 24 months after the last contact.
        </p>
        <p>
          The form also sends where your visit started (for example a LinkedIn link with UTM tags) and your answer to “How
          did you find me?”, so I know which channel works. A Cloudflare Turnstile check protects it from bots without
          tracking cookies.
        </p>
      </section>
      <section>
        <h2>Booking a call</h2>
        <p>
          The calendar on the booking page is provided by Cal.com (a US company). It loads only when you scroll to it. If
          you book, Cal.com processes your name, email, your answers to the booking questions and the time you chose, and
          sends the confirmation and reminders. I receive a copy of the booking by email and in HubSpot.
        </p>
      </section>
      <section>
        <h2>Analytics and cookies</h2>
        <p>
          Cloudflare Web Analytics counts visits without cookies. Google Analytics 4 (through Google Tag Manager) and
          Microsoft Clarity, which records anonymised page interactions, load only after you click “Accept analytics”;
          until then nothing from Google or Microsoft is loaded. If you accept, the page where your first visit started
          (and its UTM tags) is also remembered in your browser&apos;s local storage for 90 days, so a later brief can be
          credited to the right channel; rejecting removes it. No advertising cookies are used. You can change your
          choice any time with “Cookie settings” in the footer.
        </p>
      </section>
      <section>
        <h2>Who processes data for me</h2>
        <ul>
          <li>Cloudflare: hosting, bot protection, cookieless analytics</li>
          <li>Resend: delivery of form emails</li>
          <li>HubSpot: CRM for contacts and deals</li>
          <li>Cal.com: booking calls</li>
          <li>Google (Analytics, Tag Manager): only after consent</li>
          <li>Microsoft Clarity: only after consent</li>
        </ul>
      </section>
      <section>
        <h2>Hosting and fonts</h2>
        <p>The site is served by Cloudflare. Fonts are hosted on this domain, so no request goes to Google Fonts.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          You can ask what I hold about you, ask for a correction or deletion, or object to processing. Write to{' '}
          <EmailLink location="privacy" />. You can also complain to your data protection authority.
        </p>
      </section>
    </article>
  );
}
