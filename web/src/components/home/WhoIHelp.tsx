import Link from 'next/link';
import { buyers } from '@/content/home';
import { SectionHead } from '@/components/ui/SectionHead';

/** Job: route each of the three audiences to the page written for them. */
export function WhoIHelp() {
  return (
    <section className="who wrap" id="who" aria-labelledby="who-h">
      <SectionHead index="01 / Who I work with" title="Three kinds of" accent="clients" aside="Pick the one that's you" id="who-h" />
      <div className="who-grid who-grid-3">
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
    </section>
  );
}
