import { services as localServices, type Service } from '@/content/services';
import { getSanityServices } from '@/sanity/api';

/*
 * Service repository — same idea as the project repository: Sanity
 * "service" documents win, the local seed fills every gap. A Sanity
 * document with the slug of a seed service overrides only the fields the
 * editor filled in; a new slug adds a new page.
 */

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
const strArr = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && x.trim() !== '') : []);

/** Pure: repair one raw Sanity document against an optional seed (tested). */
export function normalizeService(raw: unknown, seed?: Service): Service | null {
  if (!isObj(raw)) return seed ?? null;
  const slug = str(raw.slug);
  const title = str(raw.title) ?? seed?.title;
  const answerFirst = str(raw.answerFirst) ?? seed?.answerFirst;
  if (!slug || !title || !answerFirst) return seed ?? null;
  const problems = Array.isArray(raw.problems)
    ? raw.problems.filter(isObj).flatMap((p) => (str(p.title) && str(p.text) ? [{ title: str(p.title)!, text: str(p.text)! }] : []))
    : [];
  const faqs = Array.isArray(raw.faqs)
    ? raw.faqs.filter(isObj).flatMap((f) => (str(f.question) && str(f.answer) ? [{ q: str(f.question)!, a: str(f.answer)! }] : []))
    : [];
  const seo = isObj(raw.seo) ? raw.seo : {};
  return {
    slug,
    title,
    navLabel: str(raw.navLabel) ?? seed?.navLabel ?? title,
    tier: raw.tier === 'core' || raw.tier === 'secondary' ? raw.tier : (seed?.tier ?? 'secondary'),
    parent: str(raw.parent) ?? seed?.parent,
    answerFirst,
    cardLine: str(raw.heroCopy) ?? seed?.cardLine ?? answerFirst.split('. ')[0]!,
    primaryKeyword: str(raw.primaryKeyword) ?? seed?.primaryKeyword ?? '',
    problems: problems.length ? problems : (seed?.problems ?? []),
    deliverables: strArr(raw.deliverables).length ? strArr(raw.deliverables) : (seed?.deliverables ?? []),
    proof: strArr(raw.proof).length ? strArr(raw.proof) : (seed?.proof ?? []),
    faqs: faqs.length ? faqs : (seed?.faqs ?? []),
    notAFit: strArr(raw.notAFit).length ? strArr(raw.notAFit) : (seed?.notAFit ?? []),
    audience: seed?.audience ?? 'all',
    seo: {
      title: str(seo.title) ?? seed?.seo.title ?? title,
      description: str(seo.description) ?? seed?.seo.description ?? answerFirst,
    },
  };
}

/** Pure: merge Sanity documents over the seed (tested). */
export function mergeServices(seed: Service[], raw: unknown[]): Service[] {
  const bySlug = new Map(seed.map((s) => [s.slug, s]));
  for (const doc of raw) {
    const slug = isObj(doc) ? str(doc.slug) : undefined;
    const merged = normalizeService(doc, slug ? bySlug.get(slug) : undefined);
    if (merged) bySlug.set(merged.slug, merged);
  }
  return [...bySlug.values()];
}

let cached: Promise<Service[]> | null = null;

export function getServices(): Promise<Service[]> {
  cached ??= getSanityServices().then((raw) => mergeServices(localServices, raw));
  return cached;
}

export async function getService(slug: string): Promise<Service | undefined> {
  return (await getServices()).find((s) => s.slug === slug);
}
