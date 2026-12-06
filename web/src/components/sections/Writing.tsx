import Link from 'next/link';
import type { Post } from '@/lib/types';
import { PostCard } from '@/components/blog/PostCard';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * Job: show expertise. Only published Sanity posts (max 3, newest first).
 * Fewer than two posts → the section is not rendered (research section 38 #9).
 */
export function Writing({ posts, index = '08 / Writing' }: { posts: Post[]; index?: string }) {
  if (posts.length < 2) return null;
  return (
    <section className="blog wrap" id="writing" aria-labelledby="blog-h">
      <SectionHead index={index} title="Notes from the" accent="build" aside="Latest articles" id="blog-h" />
      <div className="posts">
        {posts.slice(0, 3).map((post, i) => (
          <PostCard key={post._id} kind="post" post={post} index={i} />
        ))}
      </div>
      <p className="blog-note mono">
        <span />
        <Link href="/writing/">All articles →</Link>
      </p>
    </section>
  );
}
