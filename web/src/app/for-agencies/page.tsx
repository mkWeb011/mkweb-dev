import { pageMeta } from '@/lib/seo';
import { Moved } from '@/components/ui/Moved';

/** v1.7.0: replaced by /white-label-wordpress-development/ (301 in public/_redirects). */
export const metadata = pageMeta({
  title: 'Moved',
  description: 'This page moved.',
  path: '/white-label-wordpress-development/',
  noindex: true,
});

export default function ForAgenciesMoved() {
  return <Moved to="/white-label-wordpress-development/" label="White-label WordPress development for agencies" />;
}
