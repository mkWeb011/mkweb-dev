import type { Project } from '@/lib/types';

/**
 * Per-project publishing decisions that are NOT case-study text:
 * who sees it, how my role is labelled, and which buyer it proves.
 * Applies to Sanity AND to the local seed (lib/project-repository.ts),
 * so a project hidden here disappears everywhere — page, lists, sitemap.
 */
export type Disclosure = 'public' | 'anonymized' | 'hidden';
export type RoleBadge = 'Direct' | 'Via agency' | 'In-house';
export type BuyerType = 'agency' | 'woocommerce' | 'business';

export interface WorkMeta {
  disclosure: Disclosure;
  badge?: RoleBadge;
  buyerType?: BuyerType[];
  /** Shown instead of the client name when disclosure = 'anonymized'. */
  anonymizedLabel?: string;
}

/** FOUNDER_TODO: confirm disclosure + badge for every project. Unlisted = public, no badge. */
export const workMeta: Record<string, WorkMeta> = {
  zignify: { disclosure: 'public', badge: 'Direct', buyerType: ['business'] },
  idsa: { disclosure: 'public', badge: 'Via agency', buyerType: ['agency'] },
  'lumina-lumiere': { disclosure: 'public', badge: 'Direct', buyerType: ['business'] },
  'social-hype': { disclosure: 'public', badge: 'Via agency', buyerType: ['agency', 'woocommerce'] },
  'swan-learning-center': { disclosure: 'public', badge: 'Direct', buyerType: ['business'] },
  osenity: { disclosure: 'public', badge: 'Direct', buyerType: ['woocommerce'] },
  aprico: { disclosure: 'public', buyerType: ['woocommerce'] },
  // Owner decision 7 Dec 2026: newtarget is an employer (Experience on /about/), not a case study.
  newtarget: { disclosure: 'hidden' },
  // Removed from the portfolio (owner decision, 7 Dec 2026): 301 → /work/.
  'summit-sre': { disclosure: 'hidden' },
  'cz-finance': { disclosure: 'hidden' },
  // Removed from the portfolio (Dec 2026).
  'mc-adventure': { disclosure: 'hidden' },
  'diamond-rose-sanctuary': { disclosure: 'hidden' },
};

/** The 3–4 strongest case studies for the home page, in this order. */
// Research section 42: IDSA, Swan, Zignify + one WooCommerce case. Intelsat stays off until confirmed.
export const homeCaseStudies = ['idsa', 'swan-learning-center', 'zignify', 'osenity'];

export function metaFor(slug: string): WorkMeta {
  return workMeta[slug] ?? { disclosure: 'public' };
}

/** Pure: drop hidden projects and replace names of anonymized ones (tested). */
export function applyDisclosure(list: Project[]): Project[] {
  return list.flatMap((project) => {
    const meta = metaFor(project.slug);
    if (meta.disclosure === 'hidden') return [];
    if (meta.disclosure === 'anonymized') {
      const label = meta.anonymizedLabel ?? 'Client under NDA';
      return [{ ...project, name: label, client: label, links: [], cover: null }];
    }
    return [project];
  });
}
