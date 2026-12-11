import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, portableTextPlain, readingMinutes } from '@/lib/format';
import { getProjects } from '@/lib/project-repository';
import { RelatedWork } from '@/components/work/RelatedWork';
import { getPostBySlug, getPostSlugs, PLACEHOLDER_SLUG } from '@/sanity/api';
import { postCover, postHeadings } from '@/lib/post-cover';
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
  if (slug === PLACEHOLDER_SLUG) return pageMeta({ title: 'Blog: coming soon', description: 'Articles are on the way.', path: '/blog/', noindex: true });
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const meta = pageMeta({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.answerFirst || post.excerpt || post.title,
    path: `/blog/${post.slug}/`,
    type: 'article',
  });
  const image = post.mainImage ? postCover(post, 1200, 630)?.src : undefined;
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
const CLUSTER_LABELS: Record<string, string> = {
  wordpress: 'WordPress',
  migrations: 'Migrations',
  headless: 'Headless',
  woocommerce: 'WooCommerce',
  'white-label': 'White-label',
  'technical-seo': 'Technical SEO',
  accessibility: 'Accessibility',
  integrations: 'Integrations',
};

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  if (slug === PLACEHOLDER_SLUG) {
    return (
      <article className="post-page">
        <p className="mono muted">Blog</p>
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
  // v1.8.2: featured image (Sanity upload or generated cover), table of contents, topic label.
  const cover = postCover(post);
  const headings = postHeadings(post.body as unknown[] | undefined);
  const cluster = post.cluster ? (CLUSTER_LABELS[post.cluster] ?? null) : null;

  const article = {
    // Master prompt §6: BlogPosting (a more specific Article).
    '@type': 'BlogPosting',
    mainEntityOfPage: `${brand.url}/blog/${post.slug}/`,
    timeRequired: `PT${minutes}M`,
    inLanguage: 'en',
    ...(post.answerFirst ? { abstract: post.answerFirst } : {}),
    ...(post.sources?.length ? { citation: post.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) } : {}),
    headline: post.title,
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.updatedAt ?? post.publishedAt ?? undefined,
    author: { '@id': PERSON_ID },
    publisher: { '@id': ORG_ID },
    url: `${brand.url}/blog/${post.slug}/`,
    ...(cover ? { image: cover.src.startsWith('http') ? cover.src : `${brand.url}${cover.src}` } : {}),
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
            { name: 'Blog', path: '/blog/' },
            { name: post.title, path: `/blog/${post.slug}/` },
          ]),
        )}
      />
      <header className="post-head wrap">
        <nav className="crumbs mono" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog/">Blog</Link>
          {cluster && (
            <>
              <span aria-hidden="true">/</span>
              <span>{cluster}</span>
            </>
          )}
        </nav>
        <p className="mono muted post-meta-line">
          <time dateTime={post.publishedAt ?? undefined}>{formatDate(post.publishedAt)}</time>
          {updated && (
            <>
              {' · Updated '}
              <time dateTime={updated}>{formatDate(updated)}</time>
            </>
          )}
          {` · ${minutes} min read · ${brand.person}`}
        </p>
        <h1>{post.title}</h1>
        {post.answerFirst ? (
          <div className="post-answer">
            <p className="mono">Short answer</p>
            <p className="answer-first">{post.answerFirst}</p>
          </div>
        ) : (
          post.excerpt && <p className="post-lead">{post.excerpt}</p>
        )}
      </header>

      {cover && (
        <figure className="post-cover wrap">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export: Sanity CDN / pre-built webp */}
          <img src={cover.src} alt={cover.alt} width={1600} height={900} fetchPriority="high" />
        </figure>
      )}

      <div className="post-layout wrap">
        <div className="post-main">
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
            <Image src="/images/marko-kostic.webp" alt="Marko Kostić" width={96} height={120} />
            <div>
              <p>
                <b>{brand.person}</b>, senior WordPress &amp; headless engineer behind {brand.name}. Builds, migrations and
                the pipeline behind them, for agencies and growing businesses.
              </p>
              <Link href="/about/">More about me →</Link>
            </div>
          </footer>
        </div>

        <aside className="post-aside" aria-label="Article tools">
          <div className="post-aside-inner">
            {headings.length >= 3 && (
              <nav className="post-toc" aria-labelledby="toc-h">
                <p className="mono muted" id="toc-h">
                  On this page
                </p>
                <ol>
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="post-aside-card">
              <p className="mono muted">Free audit</p>
              <p>A written, prioritised fix plan for one site. White-label for agencies.</p>
              <Cta id="article-aside-audit" href="/technical-audit/" location="article-aside">
                Request a free audit
              </Cta>
              {related && (
                <Link className="post-aside-link" href={`/${related.slug}/`}>
                  {related.navLabel} →
                </Link>
              )}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
