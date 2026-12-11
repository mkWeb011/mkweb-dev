import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { services } from '../src/content/services';
import { projects } from '../src/content/projects';
import { defaultSettings } from '../src/site.config';
import { allInquirySteps, audienceOf, stepsFor, SAAS } from '../src/content/inquiry';
import { serviceFaqs } from '../src/content/faqs';

const NEW_SERVICES = [
  'hubspot-wordpress-integration',
  'ga4-gtm-tracking',
  'ai-automation',
  'wordpress-plugin-development',
  'white-label-woocommerce-development',
  'saas-web-app-development',
];

test('v1.8.2: six new service pages with real proof, 5–7 FAQs, no prices', () => {
  const slugs = new Set(projects.map((p) => p.slug));
  for (const slug of NEW_SERVICES) {
    const s = services.find((x) => x.slug === slug);
    assert.ok(s, slug);
    assert.ok(s.proof.length > 0 && s.proof.every((p) => slugs.has(p)), `${slug}: proof slugs exist`);
    const n = serviceFaqs(s).length;
    assert.ok(n >= 5 && n <= 7, `${slug}: ${n} FAQs`);
    assert.doesNotMatch(JSON.stringify(s), /[$€£]\s?\d/, `${slug}: no prices`);
    if (s.parent) assert.ok(services.some((x) => x.slug === s.parent), `${slug}: parent exists`);
  }
});

test('v1.8.2: the five rewritten case studies have at least 400 words of copy', () => {
  for (const slug of ['aprico', 'jdh-capital', 'kudanil', 'mitsubishi-electric', 'septeni-global']) {
    const p = projects.find((x) => x.slug === slug)!;
    const text = [p.summary, p.overview, p.challenge ?? '', ...p.approach.flatMap((a) => [a.title, a.description]), ...p.delivered].join(' ');
    const words = text.split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 400, `${slug}: ${words} words`);
    assert.equal(p.outcome, null, `${slug}: no invented outcomes`);
  }
});

test('v1.8.2: legal details have MB, PIB and date, and never an address', () => {
  const l = defaultSettings.legalEntity;
  assert.equal(l.registration, '68196981');
  assert.equal(l.vat, '115225702');
  assert.equal(l.address, '');
  const page = readFileSync(join(process.cwd(), 'src/app/legal/page.tsx'), 'utf8');
  assert.doesNotMatch(page, /legalEntity\.address/);
  assert.doesNotMatch(page, /Knjaževac|Radičevića/);
});

test('v1.8.2: SaaS path exists and no option value contains a comma', () => {
  assert.equal(audienceOf({ audience: SAAS }), 'saas');
  assert.equal(stepsFor({ audience: SAAS }).length, 3);
  for (const step of allInquirySteps)
    for (const f of step.fields) if ('options' in f && f.options) for (const o of f.options) assert.ok(!o.value.includes(','), o.value);
});

/** Visible copy only: strings in .ts/.tsx outside comments, plus llms.txt. */
function* files(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (/\.(ts|tsx)$/.test(name)) yield p;
  }
}

test('v1.8.2: no em dash in visible site copy', () => {
  const offenders: string[] = [];
  for (const file of files(join(process.cwd(), 'src'))) {
    readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        const t = line.trim();
        if (!t.includes('—') || t.startsWith('//') || t.startsWith('*') || t.startsWith('/*') || t.startsWith('{/*')) return;
        const code = t.replace(/\/\/.*$/, '').replace(/\/\*.*?\*\//g, '');
        if (code.includes('—')) offenders.push(`${file}:${i + 1}`);
      });
  }
  assert.deepEqual(offenders, []);
  assert.ok(!readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8').includes('—'));
});
