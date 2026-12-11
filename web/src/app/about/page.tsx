import { credentials, jobs } from '@/content/experience';
import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { About } from '@/components/sections/About';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'About Marko Kostić, senior WordPress engineer | mkweb-dev',
  absoluteTitle: true,
  description:
    'Marko Kostić is the senior WordPress and headless engineer in Belgrade behind mkweb-dev. Nine years of builds and migrations, three inside a US agency team.',
  path: '/about/',
});

export default async function AboutPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <JsonLd json={graph(settings, breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'About', path: '/about/' }]))} />
      <section className="page-hero wrap">
        <p className="mono muted">About</p>
        <h1>
          The engineer <span className="serif">behind mkweb-dev.</span>
        </h1>
      </section>
      <About credentials={credentials} jobs={jobs} settings={settings} />
      <FinalCta settings={settings} location="about-final" />
    </>
  );
}
