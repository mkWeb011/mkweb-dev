import { BLOG_COVERS } from '@/content/blog-covers';
import { urlFor } from '@/sanity/image';
import type { Post } from '@/lib/types';

/**
 * Featured image for an article (v1.8.2). An image uploaded in Sanity
 * (Main image) wins; otherwise the generated cover in public/blog-covers/
 * (scripts/blog-covers.py); otherwise null and the card draws its wave art.
 */
export function postCover(post: Pick<Post, 'slug' | 'mainImage' | 'title'>, w = 1600, h = 900): { src: string; alt: string } | null {
  if (post.mainImage) return { src: urlFor(post.mainImage).width(w).height(h).url(), alt: post.mainImage.alt ?? '' };
  if (BLOG_COVERS.includes(post.slug)) return { src: `/blog-covers/${post.slug}.webp`, alt: '' };
  return null;
}

/** "What is HPOS?" → "what-is-hpos". Shared by the h2 ids and the table of contents. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

/** H2 headings of a Portable Text body, for the "On this page" list. */
export function postHeadings(body: unknown[] | undefined): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  for (const b of body ?? []) {
    const block = b as { _type?: string; style?: string; children?: { text?: string }[] };
    if (block._type !== 'block' || block.style !== 'h2') continue;
    const text = (block.children ?? []).map((c) => c.text ?? '').join('').trim();
    if (text) out.push({ id: headingId(text), text });
  }
  return out;
}
