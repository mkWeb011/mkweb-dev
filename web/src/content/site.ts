/**
 * Navigation and a few site-wide words. Contact data and links live in
 * site settings (site.config.ts defaults + Sanity), brand data in `brand`.
 */
import { brand } from '@/site.config';

/**
 * Menu entries. `kind` decides the transition:
 *  - 'page'    → a new page slides in from the right (a new chapter)
 *  - 'section' → the menu slides out to the left and the page scrolls there
 */
export interface MenuItem {
  href: string;
  label: string;
  accent?: string;
  kind: 'page' | 'section';
  note?: string;
}

export const site = {
  name: brand.name,
  person: brand.person,
  line: brand.line,
  url: brand.url,
  timeZone: brand.timeZone,

  /**
   * Where the brief form POSTs: the Cloudflare Worker in web/worker/index.ts.
   * Locally: `npm run build && npx wrangler dev`.
   */
  inquiryEndpoint: '/api/inquiry',

  /** Research D-13: Services · White-label · Work · Writing · About (+ Book a call as the button). */
  menu: [
    { href: '/services/', label: 'Services', kind: 'page', note: 'Build · migrate · run' },
    { href: '/white-label-wordpress-development/', label: 'White-', accent: 'label', kind: 'page', note: 'For agencies' },
    { href: '/work/', label: 'Work', kind: 'page', note: 'Case studies' },
    { href: '/writing/', label: 'Writing', kind: 'page' },
    { href: '/about/', label: 'About', kind: 'page' },
    { href: '/process/', label: 'Process', kind: 'page', note: 'How we work together' },
  ] satisfies MenuItem[],
} as const;

export type Site = typeof site;
