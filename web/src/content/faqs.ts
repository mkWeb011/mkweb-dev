import type { FaqItem } from '@/lib/schema';
import type { Service } from '@/content/services';
import { generalFaq } from '@/content/home';

/**
 * Shared FAQ answers (master prompt §6: 5–7 questions per service page —
 * NDA, time zone, pricing model, tools, handover, warranty).
 * Every answer restates a promise Marko confirmed on 6 Dec 2026; nothing new
 * is promised here. Prices are not public: no numbers.
 */
export const SHARED_FAQ = {
  nda: {
    q: 'Do you sign an NDA?',
    a: 'Yes. I sign your NDA before you share any details, and for agency work I never contact your client unless you ask me to.',
  },
  timezone: {
    q: 'What time zone do you work in?',
    a: 'Belgrade (CET): the full UK and EU working day and US East Coast mornings. I usually reply within 4 working hours.',
  },
  pricing: {
    q: 'How is the work priced?',
    a: 'A fixed, written price for an agreed scope, sent within one working day of your brief. Agencies can also book monthly capacity.',
  },
  tools: {
    q: 'Which tools do you work with?',
    a: 'Git with your repository, a staging site for every change, and the project board and chat your team already uses.',
  },
  handover: {
    q: 'What do we get at handover?',
    a: 'The code, the logins and the notes are yours from day one — in your repository and your password manager — so any developer can continue.',
  },
  warranty: {
    q: 'What if something breaks after launch?',
    a: 'Bugs in my work are fixed free of charge for 30 days after launch.',
  },
} satisfies Record<string, FaqItem>;

/** A page question containing one of these words already covers that shared topic. */
const TOPIC_WORDS: Record<keyof typeof SHARED_FAQ, string[]> = {
  nda: ['nda', 'confidential'],
  pricing: ['cost', 'price', 'pricing', 'charge', 'rate'],
  timezone: ['time zone', 'timezone', 'hours'],
  tools: ['tools', 'jira', 'slack', 'git'],
  handover: ['handover', 'hand over', 'own the', 'owns the'],
  warranty: ['warranty', 'after delivery', 'after launch', 'breaks'],
};

const SHARED_ORDER: (keyof typeof SHARED_FAQ)[] = ['nda', 'pricing', 'timezone', 'handover', 'warranty', 'tools'];

/** Normalised question for de-duplication ("Do you sign an NDA?" ≈ "Do you sign NDAs?"). */
const key = (q: string) => q.toLowerCase().replace(/[^a-z]/g, '').slice(0, 18);

/**
 * The page's own questions first, then shared ones until there are `max`
 * (default 7, at least 5 when enough shared answers exist). Questions that
 * repeat a topic already asked are skipped.
 */
export function serviceFaqs(service: Pick<Service, 'faqs'>, max = 7): FaqItem[] {
  const out: FaqItem[] = [...service.faqs].slice(0, max);
  const seen = new Set(out.map((f) => key(f.q)));
  const topics = out.map((f) => f.q.toLowerCase());
  for (const id of SHARED_ORDER) {
    if (out.length >= max) break;
    const item = SHARED_FAQ[id];
    if (seen.has(key(item.q)) || topics.some((t) => TOPIC_WORDS[id].some((w) => t.includes(w)))) continue;
    out.push(item);
    seen.add(key(item.q));
  }
  return out;
}

/** Home page FAQ (master prompt §7.7): six questions, FAQPage schema. */
export const homeFaq: FaqItem[] = [SHARED_FAQ.nda, ...generalFaq].slice(0, 6);
