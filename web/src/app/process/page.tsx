import { generalFaq } from '@/content/home';
import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, faqNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { ProcessList } from '@/components/services/ServiceBlocks';
import { Promises } from '@/components/trust/Promises';
import { Faq } from '@/components/home/Faq';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'How working together looks',
  description:
    'Response times, tools, staging and Git, QA, handover, warranty, availability and security: how a project with mkweb-dev runs from brief to handover.',
  path: '/process/',
});

/** What research section 41 says the process page must answer. */
const DETAILS: { title: string; text: string }[] = [
  { title: 'Response times', text: 'A reply within 4 working hours (CET). A written scope and fixed price within 1 working day of a complete brief.' },
  { title: 'Communication', text: 'In your channel: Slack, Teams, ClickUp or email. A short written update at least once a week, more often during a sprint.' },
  { title: 'Staging and Git', text: 'All work in a Git repository and on a staging site. Production changes only after your approval, at an agreed time.' },
  { title: 'Testing and QA', text: 'Checked on current Chrome, Safari and Firefox, on phones and desktops, before you review. Forms and tracking tested end to end.' },
  { title: 'Handover', text: 'Handover notes, a list of every credential (in your password manager), and a short video walkthrough of what changed.' },
  { title: 'Warranty', text: 'Bugs in my code found within 30 days of handover are fixed at no cost.' },
  { title: 'If I am unavailable', text: 'You hear from me the same day with a realistic new date. Code, credentials and notes always live in your systems, so work can continue.' },
  { title: 'Security', text: 'A password manager and 2FA everywhere, the least access a task needs, no client data on personal devices, and access removed when the project ends.' },
];

export default async function ProcessPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <JsonLd json={graph(settings, breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Process', path: '/process/' }]), faqNode(generalFaq))} />
      <section className="page-hero wrap">
        <p className="mono muted">Process</p>
        <h1>
          How working together <span className="serif">looks.</span>
        </h1>
        <p className="page-lead answer-first">
          You send a brief or we talk for 20 minutes. Within one working day you get a written scope and a fixed price.
          The work happens on staging, in your tools, with weekly written updates. You review, I hand over code, notes and
          credentials, and fix my own bugs for 30 days.
        </p>
        <p className="page-text">
          White-label capacity starts from $900/month. Fixed-price projects and maintenance are quoted after a short call.
        </p>
        <p className="mono muted">{settings.workingHoursText}</p>
      </section>
      <ProcessList steps={settings.processSteps} showLink={false} />
      <section className="page-block wrap" aria-labelledby="details-h">
        <h2 id="details-h">The details</h2>
        <div className="take-grid">
          {DETAILS.map((d) => (
            <article key={d.title} className="take-card">
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </article>
          ))}
        </div>
      </section>
      <Promises promises={settings.promises} index="Promises" />
      <Faq items={generalFaq} index="FAQ" />
      <FinalCta settings={settings} location="process-final" />
    </>
  );
}
