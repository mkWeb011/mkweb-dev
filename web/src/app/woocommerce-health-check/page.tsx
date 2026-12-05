import { healthChecks, healthDeliverables, healthFaq } from '@/content/pages';
import { metaFor } from '@/content/work';
import { getProjects } from '@/lib/project-repository';
import { breadcrumbNode, faqNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { siteConfig } from '@/site.config';
import { BookLink } from '@/components/analytics/TrackedLinks';
import { Faq } from '@/components/home/Faq';
import { RelatedWork } from '@/components/work/RelatedWork';
import { StartProject } from '@/components/sections/StartProject';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'WooCommerce Health Check — Speed, Checkout & Plugins | Marko Kostić',
  absoluteTitle: true,
  description:
    'A WooCommerce health check that tells you what to fix first: speed, checkout, plugins, tracking and backups. Report, video walkthrough and fix list from €250.',
  path: '/woocommerce-health-check/',
});

export default async function HealthCheckPage() {
  const offer = siteConfig.offers.find((o) => o.id === 'health-check')!;
  const projects = await getProjects();
  const related = projects.filter((p) => metaFor(p.slug).buyerType?.includes('woocommerce')).slice(0, 3);

  return (
    <>
      <JsonLd
        json={graph(faqNode(healthFaq), breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'WooCommerce health check', path: '/woocommerce-health-check/' }]))}
      />
      <section className="page-hero wrap">
        <p className="mono muted">For WooCommerce stores</p>
        <h1>
          A WooCommerce health check that tells you <span className="serif">what to fix first.</span>
        </h1>
        <p className="page-lead">
          I review the 12 things that most often slow a store down or break its checkout, and give you a prioritised fix
          list with effort estimates. {offer.priceLabel}, delivered in about a week.
        </p>
        <div className="hero-ctas">
          <BookLink location="health-hero" className="btn btn-primary" />
          <a className="btn btn-ghost" href="#start">
            Send a brief <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="page-block wrap" aria-labelledby="check-h">
        <h2 id="check-h">What I check</h2>
        <ol className="check-list">
          {healthChecks.map((item, i) => (
            <li key={item}>
              <span className="mono muted">{String(i + 1).padStart(2, '0')}</span> {item}
            </li>
          ))}
        </ol>
      </section>

      <section className="page-block wrap" aria-labelledby="get-h">
        <h2 id="get-h">What you get</h2>
        <div className="take-grid">
          {healthDeliverables.map((d) => (
            <article key={d.title} className="take-card">
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </article>
          ))}
        </div>
        <p className="price-line" data-track="pricing">
          <b>{offer.priceLabel}</b> · report in 3–5 working days after access
        </p>
      </section>

      {related.length > 0 && <RelatedWork projects={related} title="Relevant work" />}
      <Faq items={healthFaq} index="FAQ" id="health-faq" />
      <StartProject formPath="woocommerce-health-check" index="Start" />
    </>
  );
}
