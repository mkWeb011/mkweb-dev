import { getProjects } from '@/lib/project-repository';
import { breadcrumbNode, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { ProjectIndex } from '@/components/sections/ProjectIndex';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = pageMeta({
  title: 'Work — WordPress, WooCommerce & Webflow case studies',
  description: 'Case studies: WordPress and WooCommerce builds, Drupal to WordPress migrations, Webflow from Figma and headless Next.js.',
  path: '/work/',
});

/** The full, filterable project index (moved here from the home page). */
export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <div className="work-page">
      <JsonLd json={graph(breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work/' }]))} />
      <h1 className="sr-only">Work</h1>
      <ProjectIndex projects={projects} />
    </div>
  );
}
