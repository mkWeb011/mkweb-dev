import Link from 'next/link';
import { buyers } from '@/content/home';
import { SectionHead } from '@/components/ui/SectionHead';

/** Job: route the two buyer types to the page made for them. */
export function WhoIHelp() {
  return (
    <section className="who wrap" id="who" aria-labelledby="who-h">
      <SectionHead index="01 / Who I help" title="Two kinds of" accent="clients" aside="Pick the one that's you" id="who-h" />
      <div className="who-grid">
        {buyers.map((buyer, i) => (
          <Link key={buyer.id} className="who-card" href={buyer.href}>
            <span className="mono muted">0{i + 1}</span>
            <h3>{buyer.title}</h3>
            <p>{buyer.text}</p>
            <span className="who-cta mono">
              {buyer.cta} <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
      <p className="who-else">
        Something else? <Link href="/#start">Send a brief →</Link>
      </p>
    </section>
  );
}
