import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export const dynamic = 'force-static';

/*
 * Allow everything, including AI crawlers (GPTBot, ClaudeBot, PerplexityBot,
 * Google-Extended…): visibility in AI search is wanted.
 * To block one later, add a rule, e.g. { userAgent: 'GPTBot', disallow: '/' }.
 * /api/ is the form endpoint — nothing to index there.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${site.url.replace(/\/$/, '')}/sitemap.xml`,
  };
}
