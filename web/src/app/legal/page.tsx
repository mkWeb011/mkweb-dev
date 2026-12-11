import { getSiteSettings } from '@/lib/settings-server';
import { brand } from '@/site.config';
import { pageMeta } from '@/lib/seo';
import { breadcrumbNode, graph } from '@/lib/schema';
import { EmailLink } from '@/components/analytics/TrackedLinks';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'Legal details',
  description: 'Who runs mkweb-dev.com: owner, business form, company number (MB), tax ID (PIB), registration date and contact.',
  path: '/legal/',
});

/**
 * Legal / business details (research D-02, M-02). Values from site settings.
 * Empty fields are left out, never a placeholder in public HTML.
 * Owner decision (v1.8.2): the postal address is never rendered here, even
 * if one is stored in Sanity, while the business moves to Belgrade.
 */
export default async function LegalPage() {
  const settings = await getSiteSettings();
  const { legalEntity } = settings;
  const rows: [string, string][] = (
    [
      ['Owner', legalEntity.name],
      ['Trading as', brand.name],
      ['Business form', legalEntity.form ?? ''],
      ['Registered', legalEntity.registeredOn ?? ''],
      ['Company number (MB)', legalEntity.registration],
      ['Tax ID (PIB)', legalEntity.vat],
    ] as [string, string][]
  ).filter(([, v]) => v.trim() !== '');

  return (
    <article className="post-page legal wrap">
      <JsonLd json={graph(settings, breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Legal details', path: '/legal/' }]))} />
      <p className="mono muted">Legal</p>
      <h1>
        Legal <span className="serif">details.</span>
      </h1>
      <p className="page-text">
        mkweb-dev is the trading name of {legalEntity.name}, an independent web engineer working with clients in the UK, US, EU,
        Canada and the UAE. Contracts and invoices are issued by the registered business below.
      </p>
      <dl className="legal-dl">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="mono muted">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        <div>
          <dt className="mono muted">Contact</dt>
          <dd>
            <EmailLink location="legal" />
          </dd>
        </div>
        <div>
          <dt className="mono muted">Based in</dt>
          <dd>{brand.location}</dd>
        </div>
      </dl>
    </article>
  );
}
