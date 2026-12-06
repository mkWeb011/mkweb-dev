import { pageMeta } from '@/lib/seo';
import { Moved } from '@/components/ui/Moved';

/** v1.7.0: /blog/ became /writing/ (301 in public/_redirects). */
export const metadata = pageMeta({ title: 'Moved to Writing', description: 'This page moved to /writing/.', path: '/writing/', noindex: true });

export default function BlogMoved() {
  return <Moved to="/writing/" label="Writing" />;
}
