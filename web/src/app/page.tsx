import { homeCaseStudies } from '@/content/work';
import { coreServices, services } from '@/content/services';
import { getProjects } from '@/lib/project-repository';
import { getSiteSettings } from '@/lib/settings-server';
import { graph } from '@/lib/schema';
import { HOME_TITLE, pageMeta } from '@/lib/seo';
import { getLatestPosts } from '@/sanity/api';
import { Hero } from '@/components/sections/Hero';
import { WhoIHelp } from '@/components/home/WhoIHelp';
import { ServiceCards } from '@/components/services/ServiceCards';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { ProcessSteps } from '@/components/trust/ProcessSteps';
import { Promises } from '@/components/trust/Promises';
import { AboutTeaser } from '@/components/home/AboutTeaser';
import { Testimonials } from '@/components/home/Testimonials';
import { Writing } from '@/components/sections/Writing';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { SiteMotion } from '@/components/motion/SiteMotion';

export const metadata = pageMeta({
  title: HOME_TITLE,
  absoluteTitle: true,
  description:
    'Senior WordPress, WooCommerce and headless engineering for agencies and growing businesses — builds, migrations and the pipeline behind them, from one accountable engineer. White-label when you need it.',
  path: '/',
});

/**
 * Home page — research section 38, in this order:
 * hero → who → services → work → process → promises → about → feedback → writing → final CTA.
 * The full project table lives on /work/, the career timeline on /about/,
 * the brief form on /book/.
 */
export default async function HomePage() {
  const [posts, projects, settings] = await Promise.all([getLatestPosts(3), getProjects(), getSiteSettings()]);
  const featured = homeCaseStudies.flatMap((slug) => projects.filter((p) => p.slug === slug)).slice(0, 4);

  return (
    <>
      <JsonLd json={graph(settings)} />
      <Hero settings={settings} />
      <WhoIHelp />
      <ServiceCards core={coreServices} secondary={services.filter((s) => s.tier === 'secondary' && !s.parent)} />
      <SelectedWork projects={featured} total={projects.length} />
      <ProcessSteps steps={settings.processSteps} />
      <Promises promises={settings.promises} />
      <AboutTeaser settings={settings} />
      <Testimonials />
      <Writing posts={posts} />
      <FinalCta settings={settings} />
      <SiteMotion />
    </>
  );
}
