import ThankYouPage from '../thank-you/page';
import { pageMeta } from '@/lib/seo';

/**
 * v1.4 used /thanks/. Since v1.5.0 the real page is /thank-you/.
 * This route only keeps old links and bookmarks working: same content,
 * canonical points to /thank-you/, never indexed. Safe to delete later.
 */
export const metadata = pageMeta({
  title: 'Thanks — brief received',
  description: 'Your brief has been received.',
  path: '/thank-you/',
  noindex: true,
});

export default ThankYouPage;
