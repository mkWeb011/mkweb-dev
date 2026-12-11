import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { getProjects } from '@/lib/project-repository';
import { getServices } from '@/lib/services';
import { getAllPosts } from '@/sanity/api';

// Static export: generate sitemap.xml once at build time.
export const dynamic = 'force-static';

/**
 * Audit fix (v1.8.2): lastmod for pages whose content lives in this repo.
 * Update it with each release that changes page copy, so the date stays honest.
 */
export const SITE_UPDATED = '2026-12-11';

/**
 * Only indexable URLs: no /thank-you/, no moved pages (/blog/, /for-agencies/…),
 * no hidden projects (content/work.ts), no placeholder post, and /writing/
 * only once it has two articles (before that it is noindex — research A-14).
 * lastModified comes from Sanity (_updatedAt) where a date is known.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/$/, '');
  const [posts, projects, services] = await Promise.all([getAllPosts(), getProjects(), getServices()]);

  const entries: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/services/`, changeFrequency: 'monthly', priority: 0.9 },
    ...services.map((s) => ({
      url: `${base}/${s.slug}/`,
      changeFrequency: 'monthly' as const,
      priority: s.tier === 'core' ? 0.9 : 0.7,
    })),
    { url: `${base}/work/`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/about/`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/process/`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/book/`, changeFrequency: 'yearly', priority: 0.6 },
    ...(posts.length >= 2 ? [{ url: `${base}/writing/`, changeFrequency: 'weekly' as const, priority: 0.6 }] : []),
    { url: `${base}/legal/`, changeFrequency: 'yearly', priority: 0.1 },
    { url: `${base}/privacy/`, changeFrequency: 'yearly', priority: 0.2 },
    ...projects.map((p) => ({
      url: `${base}/work/${p.slug}/`,
      changeFrequency: 'yearly' as const,
      priority: p.featured ? 0.7 : 0.5,
    })),
    ...posts.map((post) => ({
      url: `${base}/writing/${post.slug}/`,
      lastModified: post.updatedAt ?? post.publishedAt ?? undefined,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
  return entries.map((e) => ({ ...e, lastModified: e.lastModified ?? SITE_UPDATED }));
}
