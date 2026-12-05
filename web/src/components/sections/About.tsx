import type { Credential, Job } from '@/lib/types';
import { siteConfig } from '@/site.config';
import { SectionHead } from '@/components/ui/SectionHead';

const FACTS: [string, string][] = [
  ['Based', 'Belgrade, Serbia — CET'],
  ['Experience', '9+ years, since 2017'],
  ['Clients in', 'UK · US · EU · Canada · UAE'],
  ['Languages', 'English · Serbian'],
];

/**
 * Job: the human. Bio + compact timeline (merged from the old Experience
 * section) + education. The portrait lives in the hero.
 */
export function About({ credentials, jobs }: { credentials: Credential[]; jobs: Job[] }) {
  return (
    <section className="about about-v2 wrap" id="about" aria-labelledby="about-h">
      <SectionHead index="07 / About" title="The person" accent="behind the code" aside="Independent engineer" id="about-h" />
      <div className="about2-grid">
        <div className="about2-bio">
          <p className="about-lead" id="about-lead">
            I&apos;m Marko, an independent web engineer in Belgrade. Since 2017 I&apos;ve built, migrated and maintained
            WordPress, WooCommerce and Webflow sites for agencies and businesses in the UK, US, EU, Canada and the UAE.
          </p>
          <p>
            Most of my work happens inside other teams: I pick up tickets in your tools, ship to staging first and write
            down what I changed. Around the site I also handle hosting, DNS, Cloudflare, tracking and technical SEO.
          </p>
          <dl className="facts mono">
            {FACTS.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div>
              <dt>Status</dt>
              <dd>
                <span className="dot" style={{ marginRight: 8 }} aria-hidden="true" />
                {siteConfig.availabilityText[siteConfig.availability]}
              </dd>
            </div>
          </dl>
        </div>

        <div className="about2-side">
          <h3 className="mono muted">Experience</h3>
          <ol className="timeline">
            {jobs.map((job) => (
              <li key={job.company + job.dates}>
                <span className="mono muted">{job.years}</span>
                <span>
                  <b>{job.company}</b> — {job.role}
                </span>
                <span className="mono muted">{job.kind}</span>
              </li>
            ))}
          </ol>
          <h3 className="mono muted">Education &amp; certifications</h3>
          <ul className="timeline">
            {credentials.map((c) => (
              <li key={c.title}>
                <span />
                <span>{c.title}</span>
                <span className="mono muted">{c.meta}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
