import Link from 'next/link';
import { getProjects } from '@/lib/project-repository';
import { getService, getServices } from '@/lib/services';
import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, faqNode, graph, serviceItemNode } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { agencyStory, comparison, engagementModels, lowRiskStarts } from '@/content/white-label';
import { services } from '@/content/services';
import { CtaPair } from '@/components/analytics/TrackedLinks';
import { CapacityPlans, ChildServices, Deliverables, NotAFit } from '@/components/services/ServiceBlocks';
import { ProcessSteps } from '@/components/trust/ProcessSteps';
import { Promises } from '@/components/trust/Promises';
import { RelatedWork } from '@/components/work/RelatedWork';
import { Testimonials } from '@/components/home/Testimonials';
import { Faq } from '@/components/home/Faq';
import { StartProject } from '@/components/sections/StartProject';
import { JsonLd } from '@/components/seo/JsonLd';
import { AuditPromo } from '@/components/audit/AuditOffer';
import { serviceFaqs } from '@/content/faqs';

const SLUG = 'white-label-wordpress-development';
const seed = services.find((s) => s.slug === SLUG)!;

export const metadata = pageMeta({ title: seed.seo.title, description: seed.seo.description, path: `/${SLUG}/` });

/**
 * The page for the first market — agencies (research section 23, 11 sections).
 * Outreach links point here.
 */
export default async function WhiteLabelPage() {
  const [service, projects, settings, all] = await Promise.all([getService(SLUG), getProjects(), getSiteSettings(), getServices()]);
  const children = all.filter((x) => x.parent === SLUG);
  const s = service ?? seed;
  const faqs = serviceFaqs(s);
  const proof = s.proof.flatMap((p) => projects.filter((x) => x.slug === p)).slice(0, 3);

  return (
    <div data-service={SLUG} data-tier="core">
      <JsonLd
        json={graph(
          settings,
          serviceItemNode(s),
          breadcrumbNode([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
            { name: 'White-label', path: `/${SLUG}/` },
          ]),
          faqNode(faqs),
        )}
      />

      {/* 1. Hero */}
      <section className="page-hero wrap">
        <p className="mono muted">For agencies · white-label</p>
        <h1>
          White-label WordPress development <span className="serif">for agencies.</span>
        </h1>
        <p className="page-lead answer-first">{s.answerFirst}</p>
        <div className="hero-ctas">
          <CtaPair location="wl-hero" kind="partner" />
        </div>
        <p className="mono muted">{settings.workingHoursText}</p>
      </section>

      {/* 1b. Monthly capacity (owner decision v1.8.2) */}
      <CapacityPlans location="wl" />

      {/* 2. What you can hand over */}
      <Deliverables items={s.deliverables} title="What you can hand over" />

      {/* 3. The partner promises */}
      <Promises promises={settings.promises} index="Partner promises" id="wl-promises" title="The" accent="partner promises" />

      {/* 4. How it works */}
      <ProcessSteps steps={settings.processSteps} id="wl-process" index="How it works" callKind="partner" />

      {/* 5. Two low-risk ways to start */}
      <section className="page-block wrap" aria-labelledby="start-small-h">
        <h2 id="start-small-h">Two low-risk ways to start</h2>
        <div className="take-grid">
          {lowRiskStarts.map((o) => (
            <Link key={o.title} className="take-card related-card" href={o.href}>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <span className="mono">{o.cta} →</span>
            </Link>
          ))}
        </div>
      </section>
      <AuditPromo
        location="wl-low-risk"
        text="Test the partnership on one client site: a written, prioritised fix plan in 24–48 hours, white-label if you need it."
      />

      {/* 6. Proof */}
      <section className="page-block wrap" aria-labelledby="story-h">
        <h2 id="story-h">{agencyStory.title}</h2>
        {agencyStory.text.map((p) => (
          <p key={p.slice(0, 24)} className="page-text">
            {p}
          </p>
        ))}
      </section>
      <ChildServices items={children} title="Specialist white-label work" />
      {proof.length > 0 && <RelatedWork projects={proof} title="Agency work on this site" />}
      <Testimonials index="Feedback" />

      {/* 7. Engagement models */}
      <section className="page-block wrap" aria-labelledby="models-h">
        <h2 id="models-h">Ways to work together</h2>
        <div className="take-grid">
          {engagementModels.map((m) => (
            <article key={m.title} className="take-card">
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </article>
          ))}
        </div>
        <p className="mono muted">Capacity from $900/month. Fixed-price projects are quoted per scope after a partner call.</p>
      </section>

      {/* 8. Partner vs. hire vs. marketplace */}
      <section className="page-block wrap" aria-labelledby="compare-h">
        <h2 id="compare-h">Partner, hire or marketplace?</h2>
        <div className="table-scroll">
          <table className="compare">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Question</span>
                </th>
                {comparison.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.values.map((v, i) => (
                    <td key={i}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 9. Who this is not for */}
      <NotAFit items={s.notAFit} />

      {/* 10. FAQ */}
      <Faq items={faqs} index="FAQ" />

      {/* 11. Agency brief */}
      <StartProject formPath="white-label" audience="agency" index="Agency brief" />
    </div>
  );
}
