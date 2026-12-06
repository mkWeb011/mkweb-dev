import Link from 'next/link';
import type { Service } from '@/content/services';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * Four core services as cards + the secondary ones as one line of links
 * (research section 38 #3). Used on the home page and the /services/ hub.
 */
export function ServiceCards({
  core,
  secondary,
  index = '02 / Services',
  headingLevel = 'h2',
}: {
  core: Service[];
  secondary: Service[];
  index?: string;
  headingLevel?: 'h1' | 'h2';
}) {
  return (
    <section className="svc wrap" id="services" aria-labelledby="svc-h">
      {headingLevel === 'h2' ? (
        <SectionHead index={index} title="What I" accent="build and run" aside="Four core services" id="svc-h" />
      ) : (
        <span id="svc-h" className="sr-only">
          Services
        </span>
      )}
      <div className="svc-grid">
        {core.map((s, i) => (
          <Link key={s.slug} className="svc-card" href={`/${s.slug}/`}>
            <span className="mono muted">0{i + 1}</span>
            <h3>{s.navLabel}</h3>
            <p>{s.cardLine}</p>
            <span className="who-cta mono">
              {s.title} <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
      {secondary.length > 0 && (
        <p className="svc-more">
          <span className="mono muted">Also:</span>{' '}
          {secondary.map((s, i) => (
            <span key={s.slug}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              <Link href={`/${s.slug}/`}>{s.navLabel}</Link>
            </span>
          ))}
        </p>
      )}
    </section>
  );
}
