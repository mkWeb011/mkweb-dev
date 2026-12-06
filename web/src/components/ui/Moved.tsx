import Link from 'next/link';

/**
 * Fallback for an old URL. The real 301 lives in public/_redirects
 * (Cloudflare answers before this page is ever served); this page only
 * exists so old links never 404 if the redirect file is missing.
 */
export function Moved({ to, label }: { to: string; label: string }) {
  return (
    <section className="page-hero wrap">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <p className="mono muted">Moved</p>
      <h1>This page has moved.</h1>
      <p className="page-lead">
        <Link href={to}>{label} →</Link>
      </p>
    </section>
  );
}
