import Link from 'next/link';
import type { Post } from '@/lib/types';
import { PostCard } from '@/components/blog/PostCard';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * Job: show expertise. Only published Sanity posts (max 3, newest first).
 * No posts → the section is not rendered at all (no "coming soon").
 */
export function Writing({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="blog wrap" id="writing" aria-labelledby="blog-h">
      <SectionHead index="08 / Writing" title="Notes from the" accent="build" aside="Latest articles" id="blog-h" />
      <div className="posts">
        {posts.slice(0, 3).map((post, i) => (
          <PostCard key={post._id} kind="post" post={post} index={i} />
        ))}
      </div>
      <p className="blog-note mono">
        <span />
        <Link href="/blog/">All articles →</Link>
      </p>
    </section>
  );
}
