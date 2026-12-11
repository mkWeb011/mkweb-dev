import type { Credential, Job } from '@/lib/types';
import { availabilityText, type SiteSettings } from '@/site.config';
import { Portrait } from '@/components/ui/Portrait';

const FACTS: [string, string][] = [
  ['Based', 'Belgrade, Serbia (CET)'],
  ['Experience', '9+ years, since 2017'],
  ['Clients in', 'UK · US · EU · Canada · UAE'],
  ['Languages', 'English · Serbian'],
];

const GOOD_AT = [
  'Structured WordPress builds (ACF, Gutenberg) that editors can run',
  'Migrations from Drupal, Wix and Webflow that keep content and URLs',
  'WooCommerce logic, integrations and performance',
  'Next.js + Sanity builds, like this site',
  'Hosting, DNS and CI/CD: the pipeline behind the site',
];

const NOT_FOR_ME = [
  'Brand identity and visual design from scratch (I build from approved designs)',
  'Paid ads and content marketing retainers',
  'Shopify development',
];

/**
 * The /about/ page body (research section 41): bio → good at / not for me →
 * timeline → how I work → credentials. Server component.
 */
export function About({ credentials, jobs, settings }: { credentials: Credential[]; jobs: Job[]; settings: SiteSettings }) {
  return (
    <div className="about about-v2 wrap">
      <div className="about2-grid">
        <div className="about2-bio">
          <p className="about-lead">
            I&apos;m Marko Kostić, a senior web engineer in Belgrade. mkweb-dev is the name I work under: one engineer,
            not an agency. Since 2017 I&apos;ve built, migrated and maintained WordPress, WooCommerce and custom sites for
            agencies and businesses in the UK, US, EU, Canada and the UAE.
          </p>
          <p>
            Three of those years were inside newtarget, a Washington, DC agency, as web developer and DevOps engineer. Most
            of my work still happens inside other teams: I pick up tickets in your tools, ship to staging first and write
            down what I changed. I also work in Webflow when a project needs it.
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
                {availabilityText[settings.availability]}
              </dd>
            </div>
          </dl>
          <div className="about-lists">
            <div>
              <h2 className="mono muted">Good at</h2>
              <ul className="check-list">
                {GOOD_AT.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mono muted">Not for me</h2>
              <ul className="problem-list">
                {NOT_FOR_ME.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="about2-side">
          <Portrait className="about-portrait" sizes="(max-width: 860px) 78vw, 340px" priority />
          <h2 className="mono muted">Experience</h2>
          <ol className="timeline">
            {jobs.map((job) => (
              <li key={job.company + job.dates}>
                <span className="mono muted">{job.years}</span>
                <span>
                  <b>{job.company}</b> · {job.role}
                </span>
                <span className="mono muted">{job.kind}</span>
              </li>
            ))}
          </ol>
          <h2 className="mono muted">How I work</h2>
          <ul className="timeline">
            <li>
              <span />
              <span>{settings.workingHoursText}</span>
              <span />
            </li>
            <li>
              <span />
              <span>Your Slack, Teams, ClickUp or email · weekly written updates · Git and staging</span>
              <span />
            </li>
          </ul>
          <h2 className="mono muted">Education &amp; certifications</h2>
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
    </div>
  );
}
