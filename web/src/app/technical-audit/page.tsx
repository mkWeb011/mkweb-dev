import { notFound } from 'next/navigation';
import { getProjects } from '@/lib/project-repository';
import { getService } from '@/lib/services';
import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, faqNode, graph, serviceItemNode } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { formatOfferDate, isAuditFree } from '@/lib/settings';
import { serviceFaqs } from '@/content/faqs';
import { CallCta } from '@/components/analytics/TrackedLinks';
import { AuditHeadline, AuditLead, AuditOfferLine, AuditRequestCta } from '@/components/audit/AuditOffer';
import { Deliverables, NotAFit, ProblemList } from '@/components/services/ServiceBlocks';
import { RelatedWork } from '@/components/work/RelatedWork';
import { StartProject } from '@/components/sections/StartProject';
import { Faq } from '@/components/home/Faq';
import { JsonLd } from '@/components/seo/JsonLd';
import { getAllPosts } from '@/sanity/api';
import { RelatedPosts } from '@/components/blog/RelatedPosts';

const SLUG = 'technical-audit';

/** Master prompt §3 — the checks of the audit (wording from the brief, no new claims). */
const AUDIT_CHECKS = [
  'Performance and Core Web Vitals',
  'Security and updates',
  'Plugin and theme conflicts',
  'WooCommerce checkout',
  'Accessibility basics (WCAG-based)',
  'Technical SEO',
];

/** Title and description follow the campaign at BUILD time; any Sanity edit (or a rebuild after freeUntil) refreshes them. */
export async function generateMetadata() {
  const [service, settings] = await Promise.all([getService(SLUG), getSiteSettings()]);
  const free = isAuditFree(settings.auditOffer);
  return pageMeta({
    title: free ? 'Free WordPress & WooCommerce Audit' : (service?.seo.title ?? 'Technical audit'),
    description: free
      ? 'Free WordPress and WooCommerce audit for a limited time: performance, accessibility, code and security, with a written, prioritised plan in 24–48 hours.'
      : (service?.seo.description ?? 'Technical audit for WordPress and WooCommerce sites.'),
    path: `/${SLUG}/`,
    ...(service ? {} : { noindex: true }),
  });
}

/**
 * /technical-audit/ (master prompt §3). Own route because it carries the
 * free-audit campaign and the audit form. While the campaign runs
 * (siteSettings.auditOffer) the headline is the free offer; after the end
 * date or at 0 slots it switches to the paid version on its own.
 */
export default async function TechnicalAuditPage() {
  const [service, projects, settings, posts] = await Promise.all([getService(SLUG), getProjects(), getSiteSettings(), getAllPosts()]);
  if (!service) notFound();
  const proof = service.proof.flatMap((p) => projects.filter((x) => x.slug === p)).slice(0, 3);
  // During the campaign the cost answer names the free round (static: refreshed by the next build).
  const free = isAuditFree(settings.auditOffer);
  const faqs = serviceFaqs(service).map((f) =>
    free && /cost/i.test(f.q)
      ? { q: f.q, a: `In the current round it is free, until ${formatOfferDate(settings.auditOffer.freeUntil)} or until the slots are taken. After that: ${f.a.charAt(0).toLowerCase()}${f.a.slice(1)}` }
      : f,
  );
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    { name: service.navLabel, path: `/${SLUG}/` },
  ];

  return (
    <div data-service={SLUG} data-tier={service.tier}>
      <JsonLd json={graph(settings, serviceItemNode(service), breadcrumbNode(trail), faqNode(faqs))} />
      <section className="page-hero wrap audit-hero">
        <p className="mono muted">Services · Technical audit</p>
        <AuditHeadline paidTitle={service.title} />
        <AuditLead paidText={service.answerFirst} />
        <AuditOfferLine className="mono audit-offer-line" />
        <div className="hero-ctas">
          <AuditRequestCta location="audit-hero" />
          <CallCta location="audit-hero" variant="ghost" />
        </div>
        <p className="mono muted">{settings.workingHoursText} · NDA before details on request</p>
      </section>

      <ProblemList problems={service.problems} />
      <Deliverables items={AUDIT_CHECKS} title="What’s checked" />
      <section className="page-block wrap audit-get" aria-labelledby="audit-get-h">
        <h2 id="audit-get-h">What you get</h2>
        <ul className="audit-get-list">
          <li>A written, prioritised plan (PDF or doc): what to fix first, what each fix involves, what can wait.</li>
          <li>Effort for each item, so you can plan the work with me or any developer.</li>
          <li>No obligation — the plan is yours.</li>
        </ul>
        <h3 className="mono muted">Who it’s for</h3>
        <p className="page-text">Agencies (one client site, white-label if needed) and WooCommerce store owners.</p>
      </section>
      {proof.length > 0 && <RelatedWork projects={proof} title="Proof from real projects" />}
      <StartProject mode="audit" formPath="technical-audit" index="Free audit" />
      <RelatedPosts posts={posts.filter((p) => p.relatedService === SLUG)} />
      <NotAFit items={service.notAFit} />
      <Faq items={faqs} index="FAQ" />
    </div>
  );
}
