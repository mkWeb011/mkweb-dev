import { getPostSlugs, PLACEHOLDER_SLUG } from '@/sanity/api';
import { pageMeta } from '@/lib/seo';
import { Moved } from '@/components/ui/Moved';

/** v1.7.0: /blog/<slug>/ became /writing/<slug>/ (301 in public/_redirects). */
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return (slugs.length ? slugs : [PLACEHOLDER_SLUG]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMeta({ title: 'Moved', description: 'This article moved to /writing/.', path: `/writing/${slug}/`, noindex: true });
}

export default async function BlogPostMoved({ params }: Props) {
  const { slug } = await params;
  return <Moved to={`/writing/${slug}/`} label="Read the article" />;
}
