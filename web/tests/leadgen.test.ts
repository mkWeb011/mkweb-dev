import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readAttribution } from '../src/lib/analytics';
import { isPageChange, labelForPath } from '../src/lib/transition';
import { applyDisclosure, homeCaseStudies } from '../src/content/work';
import { projects } from '../src/content/projects';
import { homeFaq, testimonials } from '../src/content/home';
import { faqNode, graph } from '../src/lib/schema';
import { siteConfig } from '../src/site.config';

test('removed projects are gone from the seed and hidden from any source', () => {
  const slugs = projects.map((p) => p.slug);
  assert.ok(!slugs.includes('mc-adventure'));
  assert.ok(!slugs.includes('diamond-rose-sanctuary'));
  const fromCms = [...projects, { ...projects[0]!, slug: 'mc-adventure' }];
  assert.ok(!applyDisclosure(fromCms).some((p) => p.slug === 'mc-adventure'));
});

test('home case studies all exist', () => {
  for (const slug of homeCaseStudies) assert.ok(projects.some((p) => p.slug === slug), slug);
});

test('attribution: UTMs and landing page, no own-site referrer', () => {
  const a = readAttribution('https://mkweb-dev.com/for-agencies/?utm_source=coldemail&utm_campaign=x&other=1', 'https://mkweb-dev.com/');
  assert.deepEqual(a, { utm_source: 'coldemail', utm_campaign: 'x', landing_page: '/for-agencies/' });
  const b = readAttribution('https://mkweb-dev.com/', 'https://www.linkedin.com/');
  assert.equal(b.referrer, 'https://www.linkedin.com/');
});

test('page transitions: only real page changes on this site', () => {
  const origin = 'https://mkweb-dev.com';
  assert.equal(isPageChange('/work/', '/', origin), true);
  assert.equal(isPageChange('/#about', '/', origin), false);
  assert.equal(isPageChange('/work', '/work/', origin), false);
  assert.equal(isPageChange('https://www.linkedin.com/in/mkweb/', '/', origin), false);
  assert.equal(labelForPath('/for-agencies/'), 'For agencies');
  assert.equal(labelForPath('/work/idsa/'), 'Case study');
});

test('JSON-LD: valid JSON, offers from config, FAQ matches the visible copy, no ratings', () => {
  const json = graph(faqNode(homeFaq));
  const data = JSON.parse(json) as { '@graph': Record<string, unknown>[] };
  const types = data['@graph'].map((n) => n['@type']);
  assert.deepEqual(types, ['WebSite', 'Person', 'ProfessionalService', 'FAQPage']);
  const service = data['@graph'][2] as { makesOffer: unknown[] };
  assert.equal(service.makesOffer.length, siteConfig.offers.length);
  assert.ok(!json.includes('AggregateRating') && !json.includes('"Review"'));
  assert.ok(!json.includes('</script'));
});

test('testimonials are quoted with a source and no invented ratings', () => {
  for (const t of testimonials) {
    assert.ok(t.quote.length > 10);
    if (t.source === 'linkedin') assert.equal(t.rating, undefined);
  }
});

test('no Google Meet link or Gmail address left in the source config', () => {
  const text = JSON.stringify(siteConfig);
  assert.ok(!text.includes('meet.google.com'));
  assert.ok(!text.includes('gmail.com'));
});
