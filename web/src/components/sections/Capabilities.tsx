import { capabilityGroups } from '@/content/home';
import { SectionHead } from '@/components/ui/SectionHead';

/** Job: let technical buyers check fit — four outcome groups, not a skills cloud. */
export function Capabilities() {
  return (
    <section className="caps2 wrap" id="capabilities" aria-labelledby="caps-h">
      <SectionHead index="05 / Capabilities" title="What I" accent="do" aside="Grouped by outcome" id="caps-h" />
      <div className="caps2-grid">
        {capabilityGroups.map((group, i) => (
          <article key={group.title} className="caps2-card">
            <span className="mono muted">0{i + 1}</span>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
