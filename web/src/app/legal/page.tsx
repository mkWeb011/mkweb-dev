import { getSiteSettings } from '@/lib/settings-server';
import { brand } from '@/site.config';
import { pageMeta } from '@/lib/seo';
import { EmailLink } from '@/components/analytics/TrackedLinks';

export const metadata = pageMeta({
  title: 'Legal details',
  description: 'Who runs mkweb-dev.com: name, address and contact.',
  path: '/legal/',
});

/**
 * Legal / business details (research D-02, M-02). Values from site settings.
 * Empty fields are left out — never a placeholder in public HTML.
 */
export default async function LegalPage() {
  const { legalEntity } = await getSiteSettings();
  const rows: [string, string][] = (
    [
      ['Name', legalEntity.name],
      ['Trading as', brand.name],
      ['Address', legalEntity.address],
      ['Registration number', legalEntity.registration],
      ['VAT / PIB', legalEntity.vat],
    ] as [string, string][]
  ).filter(([, v]) => v.trim() !== '');

  return (
    <article className="post-page legal wrap">
      <p className="mono muted">Legal</p>
      <h1>
        Legal <span className="serif">details.</span>
      </h1>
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
