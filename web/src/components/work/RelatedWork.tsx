import Link from 'next/link';
import type { Project } from '@/lib/types';
import { metaFor } from '@/content/work';

/** 2–3 case-study cards matched to the page's buyer. */
export function RelatedWork({ projects, title }: { projects: Project[]; title: string }) {
  return (
    <section className="page-block wrap" aria-labelledby="related-h">
      <h2 id="related-h">{title}</h2>
      <div className="take-grid">
        {projects.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}/`} className="take-card related-card">
            <span className="mono muted">
              {metaFor(p.slug).badge ?? 'Case study'} · {p.tags.slice(0, 2).join(' · ')}
            </span>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <span className="mono">Case study →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
