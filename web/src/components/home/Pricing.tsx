import Link from 'next/link';
import { siteConfig, type Offer } from '@/site.config';
import { BookLink } from '@/components/analytics/TrackedLinks';
import { SectionHead } from '@/components/ui/SectionHead';

/** Job: qualify and lower the risk of asking. All prices come from site.config.ts. */
export function Pricing({ only, index = '06 / Engagements & pricing' }: { only?: Offer['id'][]; index?: string }) {
  const offers = only ? siteConfig.offers.filter((o) => only.includes(o.id)) : siteConfig.offers;
  return (
    <section className="pricing wrap" id="pricing" aria-labelledby="pricing-h" data-track="pricing">
      <SectionHead index={index} title="Ways to" accent="start" aside="Starting prices, in writing" id="pricing-h" />
      <div className="pricing-grid">
        {offers.map((offer) => (
          <article key={offer.id} className="price-card">
            <p className="mono muted">{offer.forWho}</p>
            <h3>{offer.name}</h3>
            <p className="price">{offer.priceLabel}</p>
            <ul>
              {offer.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {offer.cta.href === '#book' ? (
              <BookLink location={`pricing-${offer.id}`} className="btn btn-ghost" />
            ) : (
              <Link className="btn btn-ghost" href={offer.cta.href}>
                {offer.cta.label} <span aria-hidden="true">→</span>
              </Link>
            )}
          </article>
        ))}
      </div>
      <p className="pricing-note mono muted">Fixed-scope projects are quoted after a short call.</p>
    </section>
  );
}
