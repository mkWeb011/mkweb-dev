import { services } from '@/content/services';
/**
 * Page transitions as a tiny event bus.
 * Anything (the menu, a link) asks for a transition; <PageTransition>
 * (mounted once in the root layout) plays it and navigates.
 */
export interface TransitionRequest {
  href: string;
  /** Chapter title shown on the curtain, e.g. "For agencies". */
  label: string;
  /** Called when the curtain fully covers the screen (the menu closes then). */
  onCovered?: () => void;
}

export const TRANSITION_EVENT = 'mk:page-transition';

export function startPageTransition(request: TransitionRequest): void {
  window.dispatchEvent(new CustomEvent<TransitionRequest>(TRANSITION_EVENT, { detail: request }));
}

/** Pure: does this click target a different page of this site? (tested) */
export function isPageChange(href: string, current: string, origin: string): boolean {
  let url: URL;
  try {
    url = new URL(href, origin);
  } catch {
    return false;
  }
  if (url.origin !== origin) return false;
  const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  return norm(url.pathname) !== norm(current);
}

/** Pure: a readable chapter label from a path ("/for-agencies/" → "For agencies"). */
export function labelForPath(pathname: string): string {
  const known: Record<string, string> = {
    '/': 'Home',
    '/services/': 'Services',
    '/work/': 'Work',
    '/writing/': 'Writing',
    '/about/': 'About',
    '/process/': 'Process',
    '/book/': 'Book a call',
    '/legal/': 'Legal',
    '/privacy/': 'Privacy',
    '/thank-you/': 'Thank you',
  };
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (known[path]) return known[path]!;
  const service = services.find((s) => path === `/${s.slug}/`);
  if (service) return service.navLabel;
  if (path.startsWith('/work/')) return 'Case study';
  if (path.startsWith('/writing/')) return 'Article';
  return 'mkweb-dev';
}
