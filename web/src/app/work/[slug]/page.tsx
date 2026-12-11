import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { caseCtaKind, findProject, getNextProject, getPreviousProject, projectNumber } from '@/lib/projects';
import { getProjects } from '@/lib/project-repository';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import { CallCta, Cta } from '@/components/analytics/TrackedLinks';
import { AuditCta } from '@/components/audit/AuditOffer';
import { JsonLd } from '@/components/seo/JsonLd';
import { metaFor } from '@/content/work';
import { relatedServiceSlug, services } from '@/content/services';
import { breadcrumbNode, graph, PERSON_ID } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { getSiteSettings } from '@/lib/settings-server';
import { brand } from '@/site.config';
import type { Project } from '@/lib/types';

/*
 * Dynamic route: one file → one page per project.
 * The folder name [slug] becomes a parameter. With `output: 'export'`
 * every possible slug must be known at build time → generateStaticParams.
 */

// Next.js 16: params is a Promise — always `await` it.
type Props = { params: Promise<{ slug: string }> };

// Only the slugs listed below exist; anything else is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(await getProjects(), slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.name}: ${project.tags.slice(0, 2).join(' & ')} case study`,
    description: project.summary.slice(0, 155),
    path: `/work/${project.slug}/`,
    type: 'article',
  });
}

/** The question that matches the kind of project (master prompt §8: agency / store / default). */
function ctaFor(project: Project): string {
  const kind = caseCtaKind(project.tags, metaFor(project.slug).badge, metaFor(project.slug).buyerType);
  if (kind === 'agency') return 'Need white-label capacity?';
  if (kind === 'store') return 'Store with a similar problem? Start with an audit.';
  if (project.tags.includes('Migration')) return 'Planning a migration to WordPress?';
  if (project.tags.includes('WooCommerce')) return 'Store with a similar problem?';
  if (metaFor(project.slug).badge === 'Via agency') return 'Agency with similar work in the queue?';
  return 'Similar project in mind?';
}

/** Small layout helper: a labelled row of the case study. */
function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="cs-sec">
      <h2 className="mono">{label}</h2>
      <div className="cs-body">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const [all, settings] = await Promise.all([getProjects(), getSiteSettings()]);
  const project = findProject(all, slug);
  if (!project) notFound(); // renders app/not-found.tsx

  const next = getNextProject(project, all);
  const prev = getPreviousProject(project, all);
  const ctaKind = caseCtaKind(project.tags, metaFor(project.slug).badge, metaFor(project.slug).buyerType);
  // Research A-16 / D-11: every case points to the service it proves.
  const service = services.find((s) => s.slug === relatedServiceSlug(project.slug, project.tags));

  const path = `/work/${project.slug}/`;
  // Master prompt §6: CreativeWork + Breadcrumb.
  const creativeWork = {
    '@type': 'CreativeWork',
    name: project.name,
    description: project.summary,
    url: `${brand.url}${path}`,
    author: { '@id': PERSON_ID },
    about: project.tags,
  };

  return (
    <article className="case" data-case={project.slug} data-related-service={service?.slug ?? ''}>
      <JsonLd
        json={graph(
          settings,
          creativeWork,
          breadcrumbNode([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work/' },
            { name: project.name, path },
          ]),
        )}
      />
      <div className="case-top">
        <span className="mono muted">
          Case {projectNumber(project, all)} / {all.length}
        </span>
        <Link className="pill" href="/work/">
          ← All work
        </Link>
      </div>

      <p className="mono muted">{project.tags.join(' · ')}</p>
      <h1>{project.name}</h1>
      <p className="case-sub">{project.summary}</p>

      {metaFor(project.slug).badge && <p className="role-badge case-badge mono">{metaFor(project.slug).badge}</p>}
      <dl className="cs-meta">
        {project.client && (
          <div>
            <dt className="mono">Client</dt>
            <dd>{project.client}</dd>
          </div>
        )}
        {project.engagement && (
          <div>
            <dt className="mono">Engagement</dt>
            <dd>{project.engagement}</dd>
          </div>
        )}
        {project.period && (
          <div>
            <dt className="mono">Period</dt>
            <dd>{project.period}</dd>
          </div>
        )}
        <div>
          <dt className="mono">My role</dt>
          <dd>{project.role}</dd>
        </div>
      </dl>

      <div className="case-visual">
        <ProjectVisual project={project} />
      </div>

      {/* Master prompt §8 order: Client & industry · Challenge · What I did · Stack · Results · Live link · CTA */}
      <Section label="Client & industry">
        <p className="cs-lead">{project.overview}</p>
      </Section>

      {project.challenge && (
        <Section label="The challenge">
          <p>{project.challenge}</p>
        </Section>
      )}

      {(project.approach.length > 0 || project.delivered.length > 0) && (
        <Section label="What I did">
          {project.approach.length > 0 && (
            <ol className="steps">
              {project.approach.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          )}
          {project.delivered.length > 0 && (
            <ul className="deliv">
              {project.delivered.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </Section>
      )}

      {project.stack && (
        <Section label="Stack">
          <ul className="chips">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </Section>
      )}

      {/* Research D-11: outcomes appear only when they exist; otherwise the deliverables above speak. */}
      {project.outcome && project.outcome.length > 0 && (
        <Section label="Results">
          <ul className="deliv out">
            {project.outcome.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="cs-note muted">Figures on this site are published only when the client has confirmed them.</p>
        </Section>
      )}

      <div className="case-foot">
        {project.links.length > 0 ? (
          <div className="case-links">
            {project.links.map((link) => (
              <a key={link.url} className="big" href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}{' '}
                <span className="arr" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        ) : (
          <span className="mono muted">Private / not publicly linked</span>
        )}
      </div>

      <div className="case-cta">
        <p>{ctaFor(project)}</p>
        {service && (
          <p className="muted">
            Related service: <b>{service.title}</b>
          </p>
        )}
        {service?.slug !== 'white-label-wordpress-development' && (
          <p className="muted">
            Agency? I deliver work like this{' '}
            <Link href="/white-label-wordpress-development/">white-label, under your brand</Link>.
          </p>
        )}
        <div className="hero-ctas">
          {ctaKind === 'store' ? <AuditCta location="case" variant="primary" /> : <CallCta location="case" kind={ctaKind === 'agency' ? 'partner' : 'intro'} />}
          {service && (
            <Cta id="case-related-service" href={`/${service.slug}/`} location="case" variant="ghost">
              {/* v1.8: the label keeps its own capitals ("Wix → WordPress", not "wix → wordpress"). */}
              {`About ${service.navLabel}`}
            </Cta>
          )}
        </div>
      </div>

      <nav className="case-nav" aria-label="More case studies">
        <Link className="pill" href={`/work/${prev.slug}/`} rel="prev">
          ← Previous: {prev.name}
        </Link>
        <Link className="pill" href={`/work/${next.slug}/`} rel="next">
          Next: {next.name} →
        </Link>
      </nav>
    </article>
  );
}
