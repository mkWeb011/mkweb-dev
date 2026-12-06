import { pageMeta } from '@/lib/seo';
import { Moved } from '@/components/ui/Moved';

/** v1.7.0: replaced by /technical-audit/ (301 in public/_redirects). */
export const metadata = pageMeta({ title: 'Moved', description: 'This page moved.', path: '/technical-audit/', noindex: true });

export default function HealthCheckMoved() {
  return <Moved to="/technical-audit/" label="Technical audit: performance, accessibility and code" />;
}
