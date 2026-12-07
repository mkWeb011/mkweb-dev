import Link from 'next/link';
import type { Post } from '@/lib/types';

/** Articles tied to a service (post.relatedService) — internal links service → writing (v1.8). */
export function RelatedPosts({ posts, title = 'Related reading' }: { posts: Post[]; title?: string }) {
  if (posts.length === 0) return null;
  return (
    <section className="page-block wrap related-posts" aria-labelledby="related-posts-h">
      <h2 id="related-posts-h">{title}</h2>
      <ul>
        {posts.slice(0, 3).map((p) => (
          <li key={p._id}>
            <Link href={`/writing/${p.slug}/`}>
              {p.title} <span aria-hidden="true">→</span>
            </Link>
            {p.excerpt && <p className="muted">{p.excerpt}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
