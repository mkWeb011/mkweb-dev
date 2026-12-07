import Link from 'next/link';
import { buyers } from '@/content/home';
import { services } from '@/content/services';
import { SectionHead } from '@/components/ui/SectionHead';

/** Which services each audience usually needs (links only — no new claims). */
const SERVICES_FOR: Record<string, string[]> = {
  agencies: ['white-label-wordpress-development', 'wordpress-development', 'maintenance'],
  stores: ['woocommerce-development', 'technical-audit', 'maintenance'],
  companies: ['wordpress-development', 'wordpress-migration', 'headless-development', 'integrations-automation'],
};

/**
 * Master prompt §7.3: "Who I work with" and "Services" merged into three
 * columns — each audience with the services it buys, so a visitor needs
 * one decision, not two.
 */
export function WhoAndServices({ index = '02 / Who & what' }: { index?: string }) {
  const bySlug = new Map(services.map((s) => [s.slug, s]));
  return (
    <section className="who wrap" id="who" aria-labelledby="who-h">
      <SectionHead index={index} title="Who I work with," accent="and what I do for them" aside="Pick the one that's you" id="who-h" />
      <div className="who-grid who-grid-3">
        {buyers.map((buyer, i) => (
          <article key={buyer.id} className="who-card who-col">
            <span className="mono muted">0{i + 1}</span>
            <h3>
              <Link href={buyer.href}>{buyer.title}</Link>
            </h3>
            <p>{buyer.text}</p>
            <ul className="who-services">
              {(SERVICES_FOR[buyer.id] ?? []).flatMap((slug) => {
                const s = bySlug.get(slug);
                return s
                  ? [
                      <li key={slug}>
                        <Link href={`/${slug}/`}>
                          {s.navLabel} <span aria-hidden="true">→</span>
                        </Link>
                      </li>,
                    ]
                  : [];
              })}
            </ul>
          </article>
        ))}
      </div>
      <p className="svc-more">
        <Link href="/services/">All services →</Link>
      </p>
    </section>
  );
}
