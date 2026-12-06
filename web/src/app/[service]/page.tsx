import { notFound } from 'next/navigation';
import { getProjects } from '@/lib/project-repository';
import { getService, getServices } from '@/lib/services';
import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, faqNode, graph, serviceItemNode } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { CtaPair } from '@/components/analytics/TrackedLinks';
import { ChildServices, Deliverables, NotAFit, ProblemList, ProcessList } from '@/components/services/ServiceBlocks';
import { Promises } from '@/components/trust/Promises';
import { RelatedWork } from '@/components/work/RelatedWork';
import { Faq } from '@/components/home/Faq';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';

/** Pages with their own route file (more sections than the template). */
const OWN_ROUTE = new Set(['white-label-wordpress-development']);

type Props = { params: Promise<{ service: string }> };

/** Static export: one HTML file per service; unknown slugs are a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getServices()).filter((s) => !OWN_ROUTE.has(s.slug)).map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const service = await getService((await params).service);
  if (!service) return {};
  return pageMeta({ title: service.seo.title, description: service.seo.description, path: `/${service.slug}/` });
}

/**
 * One template for every service page (research D-09):
 * hero (answer first + CTA) → problems → deliverables → how it works →
 * proof → promises (agency pages) → not a fit → FAQ → final CTA.
 */
export default async function ServicePage({ params }: Props) {
  const slug = (await params).service;
  const [service, all, projects, settings] = await Promise.all([getService(slug), getServices(), getProjects(), getSiteSettings()]);
  if (!service) notFound();

  const parent = service.parent ? all.find((s) => s.slug === service.parent) : undefined;
  const children = all.filter((s) => s.parent === service.slug);
  const proof = service.proof.flatMap((p) => projects.filter((x) => x.slug === p)).slice(0, 3);
  const kind = service.audience === 'agency' ? 'partner' : 'intro';
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    ...(parent ? [{ name: parent.navLabel, path: `/${parent.slug}/` }] : []),
    { name: service.navLabel, path: `/${service.slug}/` },
  ];

  return (
    <div data-service={service.slug} data-tier={service.tier}>
      <JsonLd
        json={graph(settings, serviceItemNode(service), breadcrumbNode(trail), ...(service.faqs.length ? [faqNode(service.faqs)] : []))}
      />
      <section className="page-hero wrap">
        <p className="mono muted">
          Services{parent ? ` · ${parent.navLabel}` : ''} · {service.tier === 'core' ? 'Core service' : service.navLabel}
        </p>
        <h1>{service.title}</h1>
        <p className="page-lead answer-first">{service.answerFirst}</p>
        <div className="hero-ctas">
          <CtaPair location="service-hero" kind={kind} />
        </div>
        <p className="mono muted">{settings.workingHoursText}</p>
      </section>

      <ProblemList problems={service.problems} />
      <Deliverables items={service.deliverables} />
      <ChildServices items={children} />
      <ProcessList steps={settings.processSteps} />
      {proof.length > 0 && <RelatedWork projects={proof} title="Proof from real projects" />}
      {service.audience === 'agency' && <Promises promises={settings.promises} index="Promises" />}
      <NotAFit items={service.notAFit} />
      {service.faqs.length > 0 && <Faq items={service.faqs} index="FAQ" />}
      <FinalCta settings={settings} kind={kind} location="service-final" title={`Need help with ${service.navLabel}?`} accent="Tell me about it." />
    </div>
  );
}
