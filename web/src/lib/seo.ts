import type { Metadata } from 'next';
import { siteConfig } from '@/site.config';

/**
 * Metadata for one page: unique title + description, a self-referencing
 * canonical (always with the trailing slash, like the sitemap and links),
 * Open Graph + Twitter, and robots.
 */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly, without " — Marko Kostić". */
  absoluteTitle?: boolean;
  noindex?: boolean;
  type?: 'website' | 'article';
}): Metadata {
  const index = siteConfig.allowIndexing && !opts.noindex;
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: opts.type ?? 'website',
      siteName: siteConfig.name,
      title: opts.title,
      description: opts.description,
      url: opts.path,
      images: [{ url: '/og-default.png', width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: ['/og-default.png'] },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
  };
}
