import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageTypeFor, readAttribution } from '../src/lib/analytics';
import { isPageChange, labelForPath } from '../src/lib/transition';
import { applyDisclosure, homeCaseStudies } from '../src/content/work';
import { projects } from '../src/content/projects';
import { generalFaq, testimonials } from '../src/content/home';
import { relatedServiceSlug, serviceSlugs, services } from '../src/content/services';
import { faqNode, graph, serviceItemNode } from '../src/lib/schema';
import { callCta, calLink, isBannerActive, mergeSettings } from '../src/lib/settings';
import { mergeServices, normalizeService } from '../src/lib/services';
import { defaultSettings } from '../src/site.config';

test('removed projects are gone from the seed and hidden from any source', () => {
  const slugs = projects.map((p) => p.slug);
  assert.ok(!slugs.includes('mc-adventure'));
  assert.ok(!slugs.includes('diamond-rose-sanctuary'));
  const fromCms = [...projects, { ...projects[0]!, slug: 'mc-adventure' }];
  assert.ok(!applyDisclosure(fromCms).some((p) => p.slug === 'mc-adventure'));
});

test('home: at most four case studies, all exist, Intelsat not featured (research 42)', () => {
  assert.ok(homeCaseStudies.length <= 4);
  assert.ok(!homeCaseStudies.includes('ses-intelsat'));
  for (const slug of homeCaseStudies) assert.ok(projects.some((p) => p.slug === slug), slug);
});

test('attribution: UTMs and landing page, no own-site referrer', () => {
  const a = readAttribution('https://mkweb-dev.com/book/?utm_source=coldemail&utm_campaign=x&other=1', 'https://mkweb-dev.com/');
  assert.deepEqual(a, { utm_source: 'coldemail', utm_campaign: 'x', landing_page: '/book/' });
  const b = readAttribution('https://mkweb-dev.com/', 'https://www.linkedin.com/');
  assert.equal(b.referrer, 'https://www.linkedin.com/');
});

test('page_view page_type per template (research 54)', () => {
  assert.equal(pageTypeFor('/', serviceSlugs), 'home');
  assert.equal(pageTypeFor('/wordpress-development/', serviceSlugs), 'service');
  assert.equal(pageTypeFor('/services/', serviceSlugs), 'service');
  assert.equal(pageTypeFor('/work/idsa/', serviceSlugs), 'case');
  assert.equal(pageTypeFor('/blog/some-post/', serviceSlugs), 'article');
  assert.equal(pageTypeFor('/work/', serviceSlugs), 'other');
});

test('page transitions: only real page changes; labels for new pages', () => {
  const origin = 'https://mkweb-dev.com';
  assert.equal(isPageChange('/work/', '/', origin), true);
  assert.equal(isPageChange('/#about', '/', origin), false);
  assert.equal(isPageChange('/work', '/work/', origin), false);
  assert.equal(isPageChange('https://www.linkedin.com/in/mkweb/', '/', origin), false);
  assert.equal(labelForPath('/white-label-wordpress-development/'), 'White-label');
  assert.equal(labelForPath('/work/idsa/'), 'Case study');
  assert.equal(labelForPath('/blog/x/'), 'Article');
});

test('JSON-LD: Person worksFor the mkweb-dev Organization, shared sameAs, no prices, no ratings', () => {
  const json = graph(defaultSettings, faqNode(generalFaq), serviceItemNode(services[0]!));
  const nodes = (JSON.parse(json) as { '@graph': Record<string, unknown>[] })['@graph'];
  const person = nodes.find((n) => n['@type'] === 'Person')!;
  const org = nodes.find((n) => Array.isArray(n['@type']) && (n['@type'] as string[]).includes('Organization'))!;
  assert.equal((person.worksFor as { '@id': string })['@id'], org['@id']);
  assert.equal(org.name, 'mkweb-dev');
  assert.deepEqual(person.sameAs, org.sameAs);
  assert.ok(nodes.some((n) => n['@type'] === 'Service'));
  for (const banned of ['AggregateRating', '"Review"', 'makesOffer', 'priceSpecification', '</script']) {
    assert.ok(!json.includes(banned), banned);
  }
});

test('services: unique slugs, 4 core, children point to a parent, proof cases exist', () => {
  assert.equal(new Set(serviceSlugs).size, serviceSlugs.length);
  assert.equal(services.filter((s) => s.tier === 'core').length, 4);
  for (const s of services) {
    if (s.parent) assert.ok(serviceSlugs.includes(s.parent), s.slug);
    for (const p of s.proof) assert.ok(projects.some((x) => x.slug === p), `${s.slug} → ${p}`);
    const words = s.answerFirst.split(/\s+/).length;
    assert.ok(words >= 35 && words <= 75, `${s.slug}: answer-first is ${words} words`);
  }
  assert.ok(!serviceSlugs.some((s) => s.includes('webflow')), 'no Webflow service page (research 39)');
});

test('only the agreed public price (capacity from $900/month); no hourly rate', () => {
  // Owner decision v1.8.2: "from $900/month" and the capacity table are public; nothing else.
  const text = JSON.stringify({ services, generalFaq }).replaceAll('$900/month', '');
  assert.ok(!/\$\s?\d|€\s?\d|£\s?\d|\/h\b|per hour/.test(text));
});

test('every case study maps to an existing service', () => {
  for (const p of projects) assert.ok(serviceSlugs.includes(relatedServiceSlug(p.slug, p.tags)), p.slug);
});

test('settings: Sanity values win field by field; empty lists never empty the site', () => {
  const merged = mergeSettings(defaultSettings, {
    contactEmail: 'hello@mkweb-dev.com',
    workingHoursText: '  ',
    promises: [],
    processSteps: [{ title: 'Only', text: 'One step' }],
    availability: 'nonsense',
  });
  assert.equal(merged.contactEmail, 'hello@mkweb-dev.com');
  assert.equal(merged.workingHoursText, defaultSettings.workingHoursText);
  assert.deepEqual(merged.promises, defaultSettings.promises);
  assert.equal(merged.processSteps.length, 1);
  assert.equal(merged.availability, defaultSettings.availability);
  assert.deepEqual(mergeSettings(defaultSettings, null), defaultSettings);
});

test('only confirmed promises are listed (no DPA/SCC claim yet)', () => {
  const text = JSON.stringify(defaultSettings.promises);
  assert.ok(!/DPA|SCC|GDPR/.test(text));
  assert.ok(defaultSettings.promises.some((p) => p.id === 'warranty'));
});

test('availability banner expires at the end of its day', () => {
  const banner = { text: 'x', expiresAt: '2027-01-31' };
  assert.equal(isBannerActive(banner, new Date('2027-01-31T20:00:00Z')), true);
  assert.equal(isBannerActive(banner, new Date('2027-02-01T00:00:01Z')), false);
  assert.equal(isBannerActive({ text: 'x', expiresAt: '' }), true);
  assert.equal(isBannerActive(null), false);
});

test('call CTA: label matches the destination (research A-06)', () => {
  const none = callCta({ ...defaultSettings, bookingUrlIntro: '', bookingUrlPartner: '' });
  assert.deepEqual(none, { label: 'Send a project brief', href: '/book/#brief', hasCalendar: false });
  const withCal = callCta({ ...defaultSettings, bookingUrlIntro: 'https://cal.com/mkweb/intro', bookingUrlPartner: '' }, 'partner');
  assert.equal(withCal.label, 'Book a partner call');
  // v1.8 (master prompt §4): every call CTA goes to /book/#call, never straight to Cal.com.
  assert.equal(withCal.href, '/book/?call=partner#call');
  assert.equal(callCta({ ...defaultSettings, bookingUrlIntro: 'https://cal.com/mkweb/intro' }).href, '/book/#call');
  assert.equal(calLink('https://cal.com/mkweb/intro/'), 'mkweb/intro');
});

test('services from Sanity override the seed field by field and can add pages', () => {
  const merged = mergeServices(services, [
    { slug: 'wordpress-development', title: 'WordPress, rewritten', answerFirst: '' },
    { slug: 'new-thing', title: 'New thing', answerFirst: 'Answer.' },
    { slug: '', title: 'broken' },
  ]);
  const wp = merged.find((s) => s.slug === 'wordpress-development')!;
  assert.equal(wp.title, 'WordPress, rewritten');
  assert.equal(wp.answerFirst, services.find((s) => s.slug === 'wordpress-development')!.answerFirst);
  assert.ok(merged.some((s) => s.slug === 'new-thing'));
  assert.equal(merged.length, services.length + 1);
  assert.equal(normalizeService('nope'), null);
});

test('testimonials are quoted with a source and no invented ratings', () => {
  for (const t of testimonials) {
    assert.ok(t.quote.length > 10);
    if (t.source === 'linkedin') assert.equal(t.rating, undefined);
  }
});

test('no Google Meet link or Gmail address in public settings', () => {
  const text = JSON.stringify(defaultSettings);
  assert.ok(!text.includes('meet.google.com'));
  assert.ok(!text.includes('gmail.com'));
});
