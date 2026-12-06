import { getProjects } from '@/lib/project-repository';
import { getSiteSettings } from '@/lib/settings-server';
import { breadcrumbNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { ProjectIndex } from '@/components/sections/ProjectIndex';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'Work — case studies',
  description: 'Case studies: WordPress and WooCommerce builds, Drupal and Wix to WordPress migrations, headless Next.js and agency work.',
  path: '/work/',
});

/** The full, filterable project index (moved here from the home page). */
export default async function WorkPage() {
  const [projects, settings] = await Promise.all([getProjects(), getSiteSettings()]);
  return (
    <div className="work-page">
      <JsonLd json={graph(settings, breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work/' }]))} />
      <h1 className="sr-only">Work</h1>
      <ProjectIndex projects={projects} />
    </div>
  );
}
