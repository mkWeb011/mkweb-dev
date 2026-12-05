import Link from 'next/link';
import { BookLink } from '@/components/analytics/TrackedLinks';

/** Rendered for notFound() and unknown URLs (exported as out/404.html). */
export default function NotFound() {
  return (
    <section className="post-page wrap">
      <p className="mono muted">404</p>
      <h1>
        This page is <span className="serif">not here.</span>
      </h1>
      <p className="post-lead">
        It may have moved. Try <Link href="/">Home</Link>, <Link href="/work/">Work</Link> or{' '}
        <Link href="/for-agencies/">For agencies</Link>.
      </p>
      <p>
        <BookLink location="404" className="btn btn-primary" />
      </p>
    </section>
  );
}
