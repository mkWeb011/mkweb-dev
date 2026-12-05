'use client';

/**
 * Job: remove the agency buyer's fears.
 * Storytelling section, two screens tall on desktop: the left panel stays
 * pinned (CSS position: sticky) while the four steps scroll past on the
 * right; the active step lights up and the big number follows it.
 * No animation library — IntersectionObserver only. Mobile: a plain list.
 */
import { useEffect, useRef, useState } from 'react';
import { agencySteps, workingTerms } from '@/content/home';
import { BookLink } from '@/components/analytics/TrackedLinks';

export function AgencyProcess({ id = 'process', compact = false }: { id?: string; compact?: boolean }) {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }, // the step crossing the middle band is "now"
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className={`process wrap${compact ? ' process-compact' : ''}`} id={id} aria-labelledby={`${id}-h`}>
      <div className="process-pin">
        <p className="mono muted">03 / How I work with agencies</p>
        <h2 id={`${id}-h`}>
          From first call to <span className="serif">monthly capacity.</span>
        </h2>
        <p className="process-big" aria-hidden="true">
          0{active + 1}
          <span className="mono muted"> / 0{agencySteps.length}</span>
        </p>
        <div className="process-bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${(active + 1) / agencySteps.length})` }} />
        </div>
        <BookLink location="agencies" className="btn btn-primary" />
      </div>

      <div className="process-flow">
        <ol className="process-steps">
          {agencySteps.map((step, i) => (
            <li
              key={step.title}
              data-step={i}
              ref={(el) => {
                steps.current[i] = el;
              }}
              className={i === active ? 'is-active' : undefined}
            >
              <span className="mono muted">Step {i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="terms">
          <h3 className="mono muted">Working terms</h3>
          <ul>
            {workingTerms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
