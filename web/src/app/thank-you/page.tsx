import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { CallCta } from '@/components/analytics/TrackedLinks';

export const metadata = pageMeta({
  title: 'Thanks, brief received',
  description: 'Your brief has been received.',
  path: '/thank-you/',
  noindex: true,
});

/**
 * After a successful brief (JS: page transition; no JS: Worker 303).
 * ?type=agency|store|company|saas is available to GTM; the copy works for all.
 */
export default function ThankYouPage() {
  return (
    <section className="post-page thanks wrap">
      <p className="mono muted">Brief received</p>
      <h1>
        Thanks. <span className="serif">I&apos;ll reply within 4 working hours (CET).</span>
      </h1>
      <ol className="thanks-steps">
        <li>
          <span className="mono muted">01</span> I read the brief properly and look at your site.
        </li>
        <li>
          <span className="mono muted">02</span> Within one working day you get a written scope and a fixed price, or
          questions if something is unclear.
        </li>
        <li>
          <span className="mono muted">03</span> If it fits, we agree a start date. NDA first if you need one.
        </li>
      </ol>
      <p className="thanks-cta">
        <CallCta location="thank-you" />
      </p>
      <p className="muted">
        Meanwhile: <Link href="/work/">see selected work →</Link>
      </p>
    </section>
  );
}
