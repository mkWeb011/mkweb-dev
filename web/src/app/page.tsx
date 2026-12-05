import { credentials, jobs } from '@/content/experience';
import { homeCaseStudies } from '@/content/work';
import { homeFaq } from '@/content/home';
import { getProjects } from '@/lib/project-repository';
import { faqNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { site } from '@/content/site';
import { getLatestPosts } from '@/sanity/api';
import { Hero } from '@/components/sections/Hero';
import { ProofStrip } from '@/components/home/ProofStrip';
import { WhoIHelp } from '@/components/home/WhoIHelp';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { AgencyProcess } from '@/components/home/AgencyProcess';
import { Testimonials } from '@/components/home/Testimonials';
import { Capabilities } from '@/components/sections/Capabilities';
import { Pricing } from '@/components/home/Pricing';
import { About } from '@/components/sections/About';
import { Writing } from '@/components/sections/Writing';
import { Faq } from '@/components/home/Faq';
import { StartProject } from '@/components/sections/StartProject';
import { JsonLd } from '@/components/seo/JsonLd';
import { SiteMotion } from '@/components/motion/SiteMotion';

export const metadata = pageMeta({
  title: site.title,
  absoluteTitle: true,
  description: site.description,
  path: '/',
});

/**
 * Home page — every section has one job, in this order:
 * problem → fit → proof → process → price → person → objections → action.
 * Runs at build time (static export): data is fetched once and baked in.
 */
export default async function HomePage() {
  const [posts, projects] = await Promise.all([getLatestPosts(3), getProjects()]);
  const featured = homeCaseStudies.flatMap((slug) => projects.filter((p) => p.slug === slug));

  return (
    <>
      <JsonLd json={graph(faqNode(homeFaq))} />
      <Hero />
      <ProofStrip />
      <WhoIHelp />
      <SelectedWork projects={featured} total={projects.length} />
      <AgencyProcess />
      <Testimonials />
      <Capabilities />
      <Pricing />
      <About credentials={credentials} jobs={jobs} />
      <Writing posts={posts} />
      <Faq items={homeFaq} />
      <StartProject />
      <SiteMotion />
    </>
  );
}
