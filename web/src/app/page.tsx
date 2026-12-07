import { homeCaseStudies } from '@/content/work';
import { getProjects } from '@/lib/project-repository';
import { getSiteSettings } from '@/lib/settings-server';
import { faqNode, graph } from '@/lib/schema';
import { HOME_TITLE, pageMeta } from '@/lib/seo';
import { Hero } from '@/components/sections/Hero';
import { WhoAndServices } from '@/components/home/WhoAndServices';
import { Faq } from '@/components/home/Faq';
import { homeFaq } from '@/content/faqs';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { ProcessSteps } from '@/components/trust/ProcessSteps';
import { Promises } from '@/components/trust/Promises';
import { AboutTeaser } from '@/components/home/AboutTeaser';
import { Testimonials } from '@/components/home/Testimonials';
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
 * Home page — master prompt §7 (v1.8), in this order:
 * hero → selected work → who + services → feedback → how it works + promises
 * → about → FAQ → final CTA (calendar + brief + email).
 * The full project table lives on /work/, the career timeline on /about/,
 * the brief form on /book/.
 */
export default async function HomePage() {
  const [projects, settings] = await Promise.all([getProjects(), getSiteSettings()]);
  const featured = homeCaseStudies.flatMap((slug) => projects.filter((p) => p.slug === slug)).slice(0, 4);

  return (
    <>
      <JsonLd json={graph(settings, faqNode(homeFaq))} />
      <Hero settings={settings} />
      <SelectedWork projects={featured} total={projects.length} index="01 / Selected work" />
      <WhoAndServices index="02 / Who & what" />
      <Testimonials index="03 / Feedback" />
      <ProcessSteps steps={settings.processSteps} />
      <Promises promises={settings.promises} />
      <AboutTeaser settings={settings} index="06 / About" />
      <Faq items={homeFaq} index="07 / FAQ" />
      <FinalCta settings={settings} embed location="home-final" />
      <SiteMotion />
    </>
  );
}
