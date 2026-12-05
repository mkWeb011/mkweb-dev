import Link from 'next/link';
import { siteConfig } from '@/site.config';
import { pageMeta } from '@/lib/seo';
import { BookLink } from '@/components/analytics/TrackedLinks';

export const metadata = pageMeta({
  title: 'Thanks — brief received',
  description: 'Your brief has been received.',
  path: '/thank-you/',
  noindex: true,
});

/**
 * After a successful brief (JS: page transition; no JS: Worker 303).
 * ?type=agency|business is read by GTM if needed; the copy works for both.
 */
export default function ThankYouPage() {
  return (
    <section className="post-page thanks wrap">
      <p className="mono muted">Brief received</p>
      <h1>
        Thanks — <span className="serif">I&apos;ll reply within {siteConfig.responseHours} working hours (CET).</span>
      </h1>
      <ol className="thanks-steps">
        <li>
          <span className="mono muted">01</span> I read the brief properly and check your site.
        </li>
        <li>
          <span className="mono muted">02</span> You get a reply with questions and a suggested next step — by email.
        </li>
        <li>
          <span className="mono muted">03</span> If it fits, we book a 20-minute intro and agree a start.
        </li>
      </ol>
      <p className="thanks-cta">
        Want to skip the email? <BookLink location="thank-you" className="btn btn-primary">Book a slot now</BookLink>
      </p>
      <p className="muted">
        Meanwhile: <Link href="/work/">see selected work →</Link>
      </p>
    </section>
  );
}
