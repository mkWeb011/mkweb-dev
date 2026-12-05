/**
 * JSON-LD builders (schema.org). One @graph per page.
 * Every value comes from site.config.ts or page data — nothing invented,
 * no Review/AggregateRating (no verified reviews in markup yet).
 */
import { siteConfig } from '@/site.config';

type Node = Record<string, unknown>;

const BASE = siteConfig.url;
export const PERSON_ID = `${BASE}/#person`;
export const SERVICE_ID = `${BASE}/#service`;
export const WEBSITE_ID = `${BASE}/#website`;

export function personNode(): Node {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: siteConfig.name,
    jobTitle: siteConfig.jobTitle,
    url: `${BASE}/`,
    image: `${BASE}/images/marko-kostic.webp`,
    email: `mailto:${siteConfig.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Belgrade', addressCountry: 'RS' },
    sameAs: [siteConfig.linkedin, siteConfig.github, siteConfig.upwork].filter(Boolean),
    knowsAbout: ['WordPress', 'WooCommerce', 'Drupal', 'Webflow', 'Next.js', 'Technical SEO'],
  };
}

export function websiteNode(): Node {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, name: siteConfig.name, url: `${BASE}/`, publisher: { '@id': PERSON_ID } };
}

export function serviceNode(): Node {
  return {
    '@type': 'ProfessionalService',
    '@id': SERVICE_ID,
    name: `${siteConfig.name} — Web Engineering`,
    url: `${BASE}/`,
    image: `${BASE}/images/marko-kostic.webp`,
    areaServed: ['GB', 'US', 'EU'],
    provider: { '@id': PERSON_ID },
    makesOffer: siteConfig.offers.map((offer) => ({
      '@type': 'Offer',
      name: offer.name,
      description: offer.includes.join('. '),
      priceSpecification: {
        '@type': offer.unit ? 'UnitPriceSpecification' : 'PriceSpecification',
        minPrice: offer.price,
        priceCurrency: offer.currency,
        ...(offer.unit ? { unitCode: offer.unit === 'HOUR' ? 'HUR' : 'MON' } : {}),
      },
    })),
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

/** Must match the visible FAQ on the page word for word. */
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
export function graph(...pageNodes: Node[]): string {
  const data = { '@context': 'https://schema.org', '@graph': [websiteNode(), personNode(), serviceNode(), ...pageNodes] };
  // `<` escaped: a "</script>" inside any text can never close the tag early.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
