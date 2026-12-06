import type { Metadata } from 'next';
import { brand, tracking } from '@/site.config';

/** Title template (owner decision): "Page — mkweb-dev | Marko Kostić". */
export const TITLE_TEMPLATE = `%s — ${brand.name} | ${brand.person}`;
export const HOME_TITLE = `${brand.name} — Senior WordPress & Headless Engineering | ${brand.person}`;

/**
 * Metadata for one page: unique title + description, a self-referencing
 * canonical (always with the trailing slash, like the sitemap and links),
 * Open Graph + Twitter, and robots.
 */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly, without the template. */
  absoluteTitle?: boolean;
  noindex?: boolean;
  type?: 'website' | 'article';
}): Metadata {
  const index = tracking.allowIndexing && !opts.noindex;
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: opts.type ?? 'website',
      siteName: brand.name,
      title: opts.title,
      description: opts.description,
      url: opts.path,
      images: [{ url: '/og-default.png', width: 1200, height: 630, alt: `${brand.name} — ${brand.person}` }],
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: ['/og-default.png'] },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
  };
}
