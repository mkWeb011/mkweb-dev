import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, portableTextPlain, readingMinutes } from '@/lib/format';
import { getProjects } from '@/lib/project-repository';
import { RelatedWork } from '@/components/work/RelatedWork';
import { getPostBySlug, getPostSlugs, PLACEHOLDER_SLUG } from '@/sanity/api';
import { urlFor } from '@/sanity/image';
import { PostBody } from '@/components/blog/PostBody';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbNode, faqNode, graph, ORG_ID, PERSON_ID } from '@/lib/schema';
import { Faq } from '@/components/home/Faq';
import { getSiteSettings } from '@/lib/settings-server';
import { services } from '@/content/services';
import { brand } from '@/site.config';
import { pageMeta } from '@/lib/seo';
import { Cta, CtaPair } from '@/components/analytics/TrackedLinks';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

/** Runs at build time: one static HTML page per published post. */
export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  // Static export fails on an empty list — see PLACEHOLDER_SLUG in sanity/api.ts.
  return (slugs.length ? slugs : [PLACEHOLDER_SLUG]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === PLACEHOLDER_SLUG) return pageMeta({ title: 'Writing — coming soon', description: 'Articles are on the way.', path: '/writing/', noindex: true });
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const meta = pageMeta({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.answerFirst || post.excerpt || post.title,
    path: `/writing/${post.slug}/`,
    type: 'article',
  });
  const image = post.mainImage ? urlFor(post.mainImage).width(1200).height(630).url() : undefined;
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt ?? undefined,
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
    },
  };
}

/**
 * Article template (research section 48 / D-22): answer first → body →
 * author box → CTA tied to the related service. Dates: published + updated.
 */
export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  if (slug === PLACEHOLDER_SLUG) {
    return (
      <article className="post-page">
        <p className="mono muted">Writing</p>
        <h1>First articles are on the way.</h1>
        <p className="post-lead">
          Until then, the <Link href="/work/">case studies</Link> show how I work.
        </p>
      </article>
    );
  }

  const [post, settings, projects] = await Promise.all([getPostBySlug(slug), getSiteSettings(), getProjects()]);
  if (!post) notFound();
  const related = services.find((s) => s.slug === post.relatedService);
  // v1.8: reading time + one related case (the first proof of the related service).
  const minutes = readingMinutes(`${post.answerFirst ?? ''} ${portableTextPlain(post.body as unknown[] | undefined)}`);
  const relatedCase = related ? related.proof.flatMap((p) => projects.filter((x) => x.slug === p))[0] : undefined;
  const updated = post.updatedAt && post.updatedAt.slice(0, 10) !== post.publishedAt?.slice(0, 10) ? post.updatedAt : null;

  const article = {
    // Master prompt §6: BlogPosting (a more specific Article).
    '@type': 'BlogPosting',
    mainEntityOfPage: `${brand.url}/writing/${post.slug}/`,
    timeRequired: `PT${minutes}M`,
    inLanguage: 'en',
    ...(post.answerFirst ? { abstract: post.answerFirst } : {}),
    ...(post.sources?.length ? { citation: post.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) } : {}),
    headline: post.title,
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.updatedAt ?? post.publishedAt ?? undefined,
    author: { '@id': PERSON_ID },
    publisher: { '@id': ORG_ID },
    url: `${brand.url}/writing/${post.slug}/`,
    ...(post.mainImage ? { image: urlFor(post.mainImage).width(1200).height(630).url() } : {}),
  };

  return (
    <article className="post-page" data-article={post.slug} data-cluster={post.cluster ?? ''}>
      <JsonLd
        json={graph(
          settings,
          article,
          ...(post.faqs?.length ? [faqNode(post.faqs)] : []),
          breadcrumbNode([
            { name: 'Home', path: '/' },
            { name: 'Writing', path: '/writing/' },
            { name: post.title, path: `/writing/${post.slug}/` },
          ]),
        )}
      />
      <Link className="pill" href="/writing/">
        ← All writing
      </Link>
      <p className="mono muted post-meta-line">
        <time dateTime={post.publishedAt ?? undefined}>{formatDate(post.publishedAt)}</time>
        {updated && (
          <>
            {' · Updated '}
            <time dateTime={updated}>{formatDate(updated)}</time>
          </>
        )}
        {` · ${minutes} min read`}
        {post.categories?.length ? ` · ${post.categories.join(' · ')}` : ''}
      </p>
      <h1>{post.title}</h1>
      {post.answerFirst ? (
        <p className="post-lead answer-first">{post.answerFirst}</p>
      ) : (
        post.excerpt && <p className="post-lead">{post.excerpt}</p>
      )}
      {post.mainImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="post-hero"
          src={urlFor(post.mainImage).width(1600).height(900).url()}
          alt={post.mainImage.alt ?? ''}
          width={1600}
          height={900}
        />
      )}
      {post.body && <PostBody value={post.body} />}

      {post.faqs && post.faqs.length > 0 && <Faq items={post.faqs} index="FAQ" id="post-faq" />}

      {post.sources && post.sources.length > 0 && (
        <section className="post-sources" aria-labelledby="sources-h">
          <h2 id="sources-h" className="mono muted">
            Sources
          </h2>
          <ol>
            {post.sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.title}
                </a>
              </li>
            ))}
          </ol>
          <p className="muted post-note">This article is general information, not legal advice.</p>
        </section>
      )}

      {related && (
        <aside className="post-cta" aria-label="Related service">
          <p className="mono muted">Have this problem on your site?</p>
          <h2>{related.title}</h2>
          <p>{related.cardLine}</p>
          <div className="hero-ctas">
            <Cta id="article-related-service" href={`/${related.slug}/`} location="article" variant="ghost">
              {`About ${related.navLabel}`}
            </Cta>
            <CtaPair location="article" />
          </div>
        </aside>
      )}

      {relatedCase && <RelatedWork projects={[relatedCase]} title="Related case study" />}

      <footer className="author-box">
        <Image src="/images/marko-kostic.webp" alt="" width={96} height={120} />
        <div>
          <p>
            <b>{brand.person}</b> — senior WordPress &amp; headless engineer behind {brand.name}. Builds, migrations and
            the pipeline behind them, for agencies and growing businesses.
          </p>
          <Link href="/about/">More about me →</Link>
        </div>
      </footer>
    </article>
  );
}
