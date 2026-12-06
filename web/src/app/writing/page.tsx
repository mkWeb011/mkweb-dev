import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { getAllPosts } from '@/sanity/api';
import { PostCard } from '@/components/blog/PostCard';

/** Research D-22 / A-14: the index stays noindex until two articles are live. */
export async function generateMetadata() {
  const posts = await getAllPosts();
  return pageMeta({
    title: 'Writing',
    description: 'Notes from real builds: white-label partnerships, migrations, WooCommerce, headless and technical SEO.',
    path: '/writing/',
    noindex: posts.length < 2,
  });
}

export default async function WritingPage() {
  const posts = await getAllPosts();
  return (
    <section className="blog blog-page wrap" aria-labelledby="blog-title">
      <p className="mono muted">Writing</p>
      <h1 id="blog-title">
        Notes from the <span className="serif">build</span>
      </h1>
      {posts.length > 0 ? (
        <div className="posts">
          {posts.map((post, i) => (
            <PostCard key={post._id} kind="post" post={post} index={i} />
          ))}
        </div>
      ) : (
        <p className="post-lead">
          Articles from real builds are on the way. Until then, the <Link href="/work/">case studies</Link> show how I
          work.
        </p>
      )}
    </section>
  );
}
