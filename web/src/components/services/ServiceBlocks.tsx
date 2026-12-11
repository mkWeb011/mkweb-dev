import Link from 'next/link';
import type { Service, ServiceProblem } from '@/content/services';
import type { ProcessStep } from '@/site.config';

/*
 * Building blocks of a service page (research D-09 section order):
 * hero → problems → deliverables → how it works → proof → promises → not a fit → FAQ → final CTA.
 * Plain server components: no JavaScript is sent for them.
 */

export function ProblemList({ problems, title = 'Problems I solve' }: { problems: ServiceProblem[]; title?: string }) {
  if (problems.length === 0) return null;
  return (
    <section className="page-block wrap" aria-labelledby="problems-h">
      <h2 id="problems-h">{title}</h2>
      <div className="take-grid">
        {problems.map((p) => (
          <article key={p.title} className="take-card">
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Deliverables({ items, title = 'What you get' }: { items: string[]; title?: string }) {
  if (items.length === 0) return null;
  return (
    <section className="page-block wrap" aria-labelledby="deliver-h">
      <h2 id="deliver-h">{title}</h2>
      <ul className="check-list">
        {items.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    </section>
  );
}

/** Compact, numbered version of the process for service pages. */
export function ProcessList({ steps, showLink = true }: { steps: ProcessStep[]; showLink?: boolean }) {
  return (
    <section className="page-block wrap" aria-labelledby="how-h">
      <h2 id="how-h">How it works</h2>
      <ol className="step-list">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="mono muted">
              {String(i + 1).padStart(2, '0')}
              {s.responseTime ? ` · ${s.responseTime}` : ''}
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      {showLink && (
        <p>
          <Link href="/process/">The full process, tools and security handling →</Link>
        </p>
      )}
    </section>
  );
}

export function NotAFit({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="page-block wrap" aria-labelledby="notfit-h">
      <h2 id="notfit-h">Probably not a fit if…</h2>
      <ul className="problem-list">
        {items.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    </section>
  );
}

export function ChildServices({ items, title = 'By source platform' }: { items: Service[]; title?: string }) {
  if (items.length === 0) return null;
  return (
    <section className="page-block wrap" aria-labelledby="children-h">
      <h2 id="children-h">{title}</h2>
      <div className="take-grid">
        {items.map((s) => (
          <Link key={s.slug} className="take-card related-card" href={`/${s.slug}/`}>
            <h3>{s.navLabel}</h3>
            <p>{s.cardLine}</p>
            <span className="mono">Read more →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
