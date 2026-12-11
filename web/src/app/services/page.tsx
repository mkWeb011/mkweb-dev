import { getServices } from '@/lib/services';
import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { ServiceCards } from '@/components/services/ServiceCards';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'Services',
  description:
    'White-label for agencies, custom WordPress, WooCommerce and headless builds, migrations, audits, maintenance, integrations, tracking and AI automation.',
  path: '/services/',
});

/** The services hub (research section 40). */
export default async function ServicesHub() {
  const [all, settings] = await Promise.all([getServices(), getSiteSettings()]);
  const core = all.filter((s) => s.tier === 'core');
  const secondary = all.filter((s) => s.tier === 'secondary');

  return (
    <>
      <JsonLd json={graph(settings, breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }]))} />
      <section className="page-hero wrap">
        <p className="mono muted">Services</p>
        <h1>
          Build it, move it, <span className="serif">run it.</span>
        </h1>
        <p className="page-lead answer-first">
          Four core services (white-label development for agencies, custom WordPress, WooCommerce and headless builds)
          and the work around them: migrations, technical audits, maintenance, integrations and technical SEO. Every
          project gets a fixed, written quote within one working day.
        </p>
      </section>
      <ServiceCards core={core} secondary={[]} headingLevel="h1" />
      <section className="page-block wrap" aria-labelledby="more-h">
        <h2 id="more-h">Also available</h2>
        <div className="take-grid">
          {secondary.map((s) => (
            <a key={s.slug} className="take-card related-card" href={`/${s.slug}/`}>
              <span className="mono muted">{s.parent ? (all.find((p) => p.slug === s.parent)?.navLabel ?? 'Service') : 'Service'}</span>
              <h3>{s.navLabel}</h3>
              <p>{s.cardLine}</p>
              <span className="mono">Read more →</span>
            </a>
          ))}
        </div>
      </section>
      <FinalCta settings={settings} location="services-final" />
    </>
  );
}
