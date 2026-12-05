import { agencyFaq, agencyProblems, agencyTakeOn } from '@/content/pages';
import { getProjects } from '@/lib/project-repository';
import { metaFor } from '@/content/work';
import { breadcrumbNode, faqNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { BookLink } from '@/components/analytics/TrackedLinks';
import { AgencyProcess } from '@/components/home/AgencyProcess';
import { Faq } from '@/components/home/Faq';
import { Pricing } from '@/components/home/Pricing';
import { RelatedWork } from '@/components/work/RelatedWork';
import { StartProject } from '@/components/sections/StartProject';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'White-Label WordPress Developer for Agencies | Marko Kostić',
  absoluteTitle: true,
  description:
    'Overflow WordPress and WooCommerce engineering under your brand. Paid test task from $150, then reserved hours at $30/h. CET, full UK overlap.',
  path: '/for-agencies/',
});

/** The page outreach links point to. Primary CTA: book an intro. */
export default async function ForAgenciesPage() {
  const projects = await getProjects();
  const related = projects.filter((p) => metaFor(p.slug).buyerType?.includes('agency')).slice(0, 3);

  return (
    <>
      <JsonLd json={graph(faqNode(agencyFaq), breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'For agencies', path: '/for-agencies/' }]))} />
      <section className="page-hero wrap">
        <p className="mono muted">For agencies · white-label</p>
        <h1>
          White-label WordPress &amp; WooCommerce engineering <span className="serif">for agencies.</span>
        </h1>
        <p className="page-lead">
          I take overflow WordPress and WooCommerce work under your brand — from Figma builds to fixes, maintenance and
          technical SEO. Start with one paid ticket; keep going with reserved monthly hours.
        </p>
        <div className="hero-ctas">
          <BookLink location="agencies-hero" className="btn btn-primary" />
          <a className="btn btn-ghost" href="#start">
            Send a ticket for a quote <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="page-block wrap" aria-labelledby="problem-h">
        <h2 id="problem-h">The problem</h2>
        <ul className="problem-list">
          {agencyProblems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="page-block wrap" aria-labelledby="take-h">
        <h2 id="take-h">What I take on</h2>
        <div className="take-grid">
          {agencyTakeOn.map((item) => (
            <article key={item.title} id={item.id} className="take-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <AgencyProcess id="agency-process" />
      {related.length > 0 && <RelatedWork projects={related} title="Relevant work" />}
      <Pricing only={['test-task', 'retainer']} index="Pricing" />
      <Faq items={agencyFaq} index="FAQ" id="agency-faq" />
      <StartProject formPath="for-agencies" audience="agency" index="Send a ticket" />
    </>
  );
}
