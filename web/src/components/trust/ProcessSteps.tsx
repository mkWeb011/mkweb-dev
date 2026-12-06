'use client';

/**
 * "How working together looks" (research sections 23 #4 and 38 #5).
 * Two screens tall on desktop: the left panel stays pinned (CSS sticky)
 * while the steps scroll past; the active step lights up and the big
 * number follows it. IntersectionObserver only. Mobile: a plain list.
 * Steps come from site settings (Sanity or site.config defaults).
 */
import { useEffect, useRef, useState } from 'react';
import type { ProcessStep } from '@/site.config';
import type { CallKind } from '@/lib/settings';
import { CallCta } from '@/components/analytics/TrackedLinks';

export function ProcessSteps({
  steps,
  id = 'process',
  index = '04 / How it works',
  callKind = 'intro',
}: {
  steps: ProcessStep[];
  id?: string;
  index?: string;
  callKind?: CallKind;
}) {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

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
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const total = String(steps.length).padStart(2, '0');

  return (
    <section className="process wrap" id={id} aria-labelledby={`${id}-h`}>
      <div className="process-pin">
        <p className="mono muted">{index}</p>
        <h2 id={`${id}-h`}>
          From brief to <span className="serif">handover.</span>
        </h2>
        <p className="process-big" aria-hidden="true">
          {String(active + 1).padStart(2, '0')}
          <span className="mono muted"> / {total}</span>
        </p>
        <div className="process-bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${(active + 1) / steps.length})` }} />
        </div>
        <CallCta location={id} kind={callKind} />
      </div>

      <div className="process-flow">
      <ol className="process-steps">
        {steps.map((step, i) => (
          <li
            key={step.title}
            data-step={i}
            ref={(el) => {
              items.current[i] = el;
            }}
            className={i === active ? 'is-active' : undefined}
          >
            <span className="mono muted">
              Step {i + 1}
              {step.responseTime ? ` · ${step.responseTime}` : ''}
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
