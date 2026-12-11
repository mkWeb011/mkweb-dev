import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjects } from '@/lib/project-repository';
import { getService, getServices } from '@/lib/services';
import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, faqNode, graph, serviceItemNode } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { CtaPair } from '@/components/analytics/TrackedLinks';
import { ChildServices, Deliverables, NotAFit, ProblemList, ProcessList, CapacityPlans } from '@/components/services/ServiceBlocks';
import { Promises } from '@/components/trust/Promises';
import { RelatedWork } from '@/components/work/RelatedWork';
import { Faq } from '@/components/home/Faq';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { AuditPromo } from '@/components/audit/AuditOffer';
import { serviceFaqs } from '@/content/faqs';
import { getAllPosts } from '@/sanity/api';
import { RelatedPosts } from '@/components/blog/RelatedPosts';

/** Pages with their own route file (more sections than the template). */
const OWN_ROUTE = new Set(['white-label-wordpress-development', 'technical-audit']);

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
  const [service, all, projects, settings, posts] = await Promise.all([getService(slug), getServices(), getProjects(), getSiteSettings(), getAllPosts()]);
  if (!service) notFound();

  const parent = service.parent ? all.find((s) => s.slug === service.parent) : undefined;
  const children = all.filter((s) => s.parent === service.slug);
  const proof = service.proof.flatMap((p) => projects.filter((x) => x.slug === p)).slice(0, 3);
  const faqs = serviceFaqs(service);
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
        json={graph(settings, serviceItemNode(service), breadcrumbNode(trail), faqNode(faqs))}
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

      {service.slug === 'white-label-woocommerce-development' && <CapacityPlans location="wlwoo" />}
      <ProblemList problems={service.problems} />
      <Deliverables items={service.deliverables} />
      <ChildServices items={children} title={service.slug === 'wordpress-migration' ? 'By source platform' : 'Specialist services'} />
      <ProcessList steps={settings.processSteps} />
      {proof.length > 0 && <RelatedWork projects={proof} title="Proof from real projects" />}
      <AuditPromo
        location={`service-${service.slug}`}
        text={
          service.slug === 'woocommerce-development'
            ? 'Send your store URL and the main problem. You get a written, prioritised fix plan in 24–48 hours.'
            : 'Not sure what the site needs first? A written, prioritised plan for your WordPress or WooCommerce site in 24–48 hours.'
        }
      />
      {service.audience === 'agency' && <Promises promises={settings.promises} index="Promises" />}
      <RelatedPosts posts={posts.filter((p) => p.relatedService === service.slug)} />
      <NotAFit items={service.notAFit} />
      {service.audience !== 'agency' && (
        <section className="page-block wrap" aria-labelledby="agency-h">
          <p className="mono muted" id="agency-h">
            For agencies
          </p>
          <p>
            Doing this for a client? I take on the same work{' '}
            <Link href="/white-label-wordpress-development/">white-label, under your agency&apos;s brand</Link>.
          </p>
        </section>
      )}
      <Faq items={faqs} index="FAQ" />
      <FinalCta settings={settings} kind={kind} location="service-final" title={`Need help with ${service.navLabel}?`} accent="Tell me about it." />
    </div>
  );
}
