import Link from 'next/link';
import { CallCta } from '@/components/analytics/TrackedLinks';

/** Rendered for notFound() and unknown URLs (exported as out/404.html). */
export default function NotFound() {
  return (
    <section className="post-page wrap">
      <p className="mono muted">404</p>
      <h1>
        This page is <span className="serif">not here.</span>
      </h1>
      <p className="post-lead">
        It may have moved. Try <Link href="/">Home</Link>, <Link href="/services/">Services</Link>,{' '}
        <Link href="/work/">Work</Link> or <Link href="/white-label-wordpress-development/">White-label for agencies</Link>.
      </p>
      <p>
        <CallCta location="404" />
      </p>
    </section>
  );
}
