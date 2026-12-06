import type { PartnerPromise } from '@/site.config';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * The partner promises (research C-02). Only promises Marko confirmed are in
 * the settings — the component renders whatever is there, nothing more.
 */
export function Promises({
  promises,
  index = '05 / Promises',
  id = 'promises',
  title = 'What you can',
  accent = 'count on',
}: {
  promises: PartnerPromise[];
  index?: string;
  id?: string;
  title?: string;
  accent?: string;
}) {
  if (promises.length === 0) return null;
  return (
    <section className="promises wrap" id={id} aria-labelledby={`${id}-h`}>
      <SectionHead index={index} title={title} accent={accent} aside="In writing" id={`${id}-h`} />
      <ul className="promise-grid">
        {promises.map((p) => (
          <li key={p.id} className="promise">
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
