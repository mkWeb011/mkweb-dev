import { siteConfig } from '@/site.config';
import { pageMeta } from '@/lib/seo';
import { EmailLink } from '@/components/analytics/TrackedLinks';

export const metadata = pageMeta({
  title: 'Privacy',
  description: 'What this site collects, why, where it is stored and for how long.',
  path: '/privacy/',
});

const UPDATED = '6 December 2026';

/** Plain-language privacy page. FOUNDER_TODO: legal name and address. */
export default function PrivacyPage() {
  return (
    <article className="post-page legal wrap">
      <p className="mono muted">Updated {UPDATED}</p>
      <h1>
        Privacy, <span className="serif">in plain words.</span>
      </h1>
      <section>
        <h2>Who is responsible</h2>
        <p>
          {siteConfig.companyName || siteConfig.name}, Belgrade, Serbia. [FOUNDER INPUT: postal address]. Contact: <EmailLink location="privacy" />.
        </p>
      </section>
      <section>
        <h2>The project form</h2>
        <p>
          When you send a brief, the form sends your answers, name, email and company to me by email (through Resend, an
          email delivery service). I use them only to reply to you. Briefs are not stored on this website; they live in
          my mailbox and are deleted when they are no longer needed for the conversation or a contract, at most 24 months
          after the last contact.
        </p>
        <p>
          The form also sends where your visit started (for example a LinkedIn link with UTM tags) so I know which
          channel works. A Cloudflare Turnstile check protects it from bots without tracking cookies.
        </p>
      </section>
      <section>
        <h2>Analytics and cookies</h2>
        <p>
          Cloudflare Web Analytics counts visits without cookies. Google Analytics 4 runs through Google Tag Manager only
          if you click “Accept analytics”; until then it sets no cookies. No advertising cookies are used. You can change
          your choice any time with “Cookie settings” in the footer.
        </p>
      </section>
      <section>
        <h2>Hosting</h2>
        <p>The site is served by Cloudflare. Fonts are hosted on this domain — no request goes to Google Fonts.</p>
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
