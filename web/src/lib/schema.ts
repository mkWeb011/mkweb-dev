/**
 * JSON-LD builders (schema.org). One @graph per page.
 *
 * Entity model (research section 47): the Person "Marko Kostić" works for
 * the Organization/ProfessionalService "mkweb-dev"; both carry the same
 * sameAs links, so search engines and AI assistants can tell this Marko
 * Kostić apart from others with the same name.
 *
 * Nothing invented: no prices (not public), no Review/AggregateRating.
 */
import { brand, type SiteSettings } from '@/site.config';
import type { Service } from '@/content/services';

type Node = Record<string, unknown>;

const BASE = brand.url;
/** Master prompt §6: where clients are (approved: US, UK, EU, Canada, UAE). */
/** ISO country codes, plus the EU as a named place (EU is not an ISO 3166 code). */
export const AREA_SERVED: (string | { '@type': 'Place'; name: string })[] = [
  'US',
  'GB',
  { '@type': 'Place', name: 'European Union' },
  'CA',
  'AE',
];

export const PERSON_ID = `${BASE}/#person`;
export const ORG_ID = `${BASE}/#organization`;
export const WEBSITE_ID = `${BASE}/#website`;

const sameAs = (s: SiteSettings) => s.socialProfiles.map((p) => p.url);

export function personNode(s: SiteSettings): Node {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: brand.person,
    jobTitle: 'Senior WordPress & Headless Engineer',
    url: `${BASE}/about/`,
    image: `${BASE}/images/marko-kostic.webp`,
    email: `mailto:${s.contactEmail}`,
    worksFor: { '@id': ORG_ID },
    address: { '@type': 'PostalAddress', addressLocality: 'Belgrade', addressCountry: 'RS' },
    sameAs: sameAs(s),
    knowsAbout: ['WordPress', 'WooCommerce', 'Headless CMS', 'Next.js', 'Sanity', 'Drupal to WordPress migration', 'Technical SEO', 'CI/CD'],
  };
}

export function organizationNode(s: SiteSettings): Node {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: brand.name,
    description: `${brand.line}. ${brand.descriptor} for agencies and growing businesses.`,
    url: `${BASE}/`,
    logo: { '@type': 'ImageObject', url: `${BASE}/brand/logo-512.png`, width: 512, height: 512 },
    image: `${BASE}/images/marko-kostic.webp`,
    email: `mailto:${s.contactEmail}`,
    founder: { '@id': PERSON_ID },
    address: { '@type': 'PostalAddress', addressLocality: 'Belgrade', addressCountry: 'RS' },
    areaServed: AREA_SERVED,
    ...(s.legalEntity.vat ? { taxID: s.legalEntity.vat } : {}),
    sameAs: sameAs(s),
  };
}

export function websiteNode(): Node {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, name: brand.name, url: `${BASE}/`, publisher: { '@id': ORG_ID } };
}

/** schema.org Service for one service page. */
export function serviceItemNode(service: Service): Node {
  return {
    '@type': 'Service',
    '@id': `${BASE}/${service.slug}/#service`,
    name: service.title,
    serviceType: service.navLabel,
    description: service.answerFirst,
    url: `${BASE}/${service.slug}/`,
    provider: { '@id': ORG_ID },
    areaServed: AREA_SERVED,
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

/**
 * Must match the visible FAQ on the page word for word. Google no longer
 * shows FAQ rich results (May 2026); the markup stays because it is cheap
 * and describes visible content.
 */
export function faqNode(items: FaqItem[]): Node {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
  };
}

export function breadcrumbNode(trail: { name: string; path: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({ '@type': 'ListItem', position: i + 1, name: step.name, item: `${BASE}${step.path}` })),
  };
}

/** Site-wide nodes + whatever the page adds. */
export function graph(s: SiteSettings, ...pageNodes: Node[]): string {
  const data = { '@context': 'https://schema.org', '@graph': [websiteNode(), organizationNode(s), personNode(s), ...pageNodes] };
  // `<` escaped: a "</script>" inside any text can never close the tag early.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
