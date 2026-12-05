import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { getProjects } from '@/lib/project-repository';
import { getAllPosts } from '@/sanity/api';

// Static export: generate sitemap.xml once at build time.
export const dynamic = 'force-static';

/**
 * Only indexable URLs: no /thank-you/, no hidden projects (content/work.ts
 * removes them in getProjects), no "coming soon" placeholder post.
 * Same trailing-slash format as canonicals and links.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/$/, '');
  const [posts, projects] = await Promise.all([getAllPosts(), getProjects()]);

  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/for-agencies/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/woocommerce-health-check/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/work/`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/blog/`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/privacy/`, changeFrequency: 'yearly', priority: 0.2 },
    ...projects.map((p) => ({
      url: `${base}/work/${p.slug}/`,
      changeFrequency: 'yearly' as const,
      priority: p.featured ? 0.7 : 0.5,
    })),
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}/`,
      lastModified: post.publishedAt ?? undefined,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
