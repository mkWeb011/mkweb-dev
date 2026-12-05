/**
 * Site-wide copy and navigation. Contact data, prices and IDs live in
 * src/site.config.ts — this file only adds the words around them.
 */
import { siteConfig } from '@/site.config';

/**
 * Menu entries. `kind` decides the transition:
 *  - 'page'    → a new page slides in from the right (a new chapter)
 *  - 'section' → the menu slides out to the left and the home page scrolls there
 */
export interface MenuItem {
  href: string;
  label: string;
  accent?: string;
  kind: 'page' | 'section';
  note?: string;
}

export const site = {
  name: siteConfig.name,
  role: siteConfig.roleLine,
  location: siteConfig.location,
  timeZone: siteConfig.timeZone,
  url: siteConfig.url,
  title: 'Marko Kostić — Senior WordPress & WooCommerce Engineer',
  description:
    'White-label WordPress and WooCommerce engineering for agencies and growing stores. 9+ years, UK hours, NDA by default.',
  email: siteConfig.email,
  linkedin: siteConfig.linkedin,
  github: siteConfig.github,
  upwork: siteConfig.upwork,

  /**
   * Where the "Start a project" form POSTs: the Cloudflare Worker in
   * web/worker/index.ts. Locally: `npm run build && npx wrangler dev`.
   */
  inquiryEndpoint: '/api/inquiry',

  menu: [
    { href: '/', label: 'Home', kind: 'page' },
    { href: '/work/', label: 'Work', kind: 'page', note: 'Case studies' },
    { href: '/for-agencies/', label: 'For', accent: 'agencies', kind: 'page', note: 'White-label' },
    { href: '/woocommerce-health-check/', label: 'WooCommerce', kind: 'page', note: 'Health check' },
    { href: '/blog/', label: 'Writing', kind: 'page' },
    { href: '/#about', label: 'About', kind: 'section' },
    { href: '/#start', label: 'Start a', accent: 'project', kind: 'section' },
  ] satisfies MenuItem[],
} as const;

export type Site = typeof site;
