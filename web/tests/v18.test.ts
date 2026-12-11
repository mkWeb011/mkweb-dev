import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleInquiry, handleCalBooking, hmacHex, parseCalBooking, safeEqualHex, type Email, type Env } from '../worker/index';
import { AUDIT_FORM_NAME, auditSteps, CONSENT_FIELD, stepsFor, AGENCY } from '../src/content/inquiry';
import { emptyValues, firstInvalidStep, parseInquiry, validateField } from '../src/lib/inquiry';
import { formatOfferDate, isAuditFree, mergeSettings } from '../src/lib/settings';
import { firstTouchValid } from '../src/lib/analytics';
import { fitDescription, fitTitle, HOME_TITLE, ogNameFor } from '../src/lib/seo';
import { serviceFaqs, homeFaq, SHARED_FAQ } from '../src/content/faqs';
import { services } from '../src/content/services';
import { caseCtaKind } from '../src/lib/projects';
import { AREA_SERVED } from '../src/lib/schema';
import { portableTextPlain, readingMinutes } from '../src/lib/format';
import { defaultSettings } from '../src/site.config';

const env: Env = {
  ASSETS: { fetch: async () => new Response('static') },
  RESEND_API_KEY: 'k',
  INQUIRY_TO: 'me@example.com',
  INQUIRY_FROM: 'mkweb-dev <inquiry@mkweb-dev.com>',
};
const fakeSend = () => {
  const sent: Email[] = [];
  return { sent, send: async (e: Email) => void sent.push(e) };
};
const post = (fields: Record<string, string>, json = true) =>
  new Request('https://mkweb-dev.com/api/inquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', ...(json ? { Accept: 'application/json' } : {}) },
    body: new URLSearchParams(fields).toString(),
  });

const audit = {
  'form-name': AUDIT_FORM_NAME,
  currentSite: 'shop.example',
  platform: 'WooCommerce',
  problem: 'Slow site or store',
  name: 'Mia Shop',
  email: 'mia@shop.example',
  audience: 'A store owner',
  consent: 'yes',
};

// ---- §3 consent ------------------------------------------------------------

test('consent: required box must be ticked; parse accepts yes/on only', () => {
  assert.ok(validateField(CONSENT_FIELD, ''));
  assert.equal(validateField(CONSENT_FIELD, 'yes'), null);
  const form = { getAll: (n: string) => (n === 'consent' ? ['on'] : []) };
  assert.equal(parseInquiry([{ id: 'x', label: 'x', title: 'x', accent: 'x', fields: [CONSENT_FIELD] }], form).consent, 'yes');
  const bad = { getAll: (n: string) => (n === 'consent' ? ['maybe'] : []) };
  assert.equal(parseInquiry([{ id: 'x', label: 'x', title: 'x', accent: 'x', fields: [CONSENT_FIELD] }], bad).consent, '');
});

test('every brief path ends with the consent box', () => {
  for (const audience of ['An agency', 'A store owner', 'A company or organisation']) {
    const steps = stepsFor({ audience });
    assert.ok(steps.at(-1)!.fields.some((f) => f.kind === 'consent'), audience);
  }
  assert.ok(auditSteps.at(-1)!.fields.some((f) => f.kind === 'consent'));
  assert.equal(firstInvalidStep(stepsFor({ audience: AGENCY }), emptyValues(stepsFor({ audience: AGENCY }))), 0);
});

// ---- §3 audit form ---------------------------------------------------------

test('audit request: email subject, lead_source=free_audit, no-JS redirect', async () => {
  const { sent, send } = fakeSend();
  const leads: unknown[] = [];
  const res = await handleInquiry(post(audit), { ...env, HUBSPOT_TOKEN: 't' }, send, undefined, async (l) => void leads.push(l));
  assert.equal(res.status, 200);
  assert.match(sent[0]!.subject, /free audit request: Mia Shop — shop\.example/);
  assert.equal((leads[0] as { kind: string }).kind, 'audit');
  const noJs = await handleInquiry(post(audit, false), env, send);
  assert.equal(noJs.headers.get('Location'), '/thank-you/?type=audit');
});

test('audit request: URL, problem and consent are required', async () => {
  const { send } = fakeSend();
  for (const key of ['currentSite', 'problem', 'consent']) {
    const res = await handleInquiry(post({ ...audit, [key]: '' }), env, send);
    assert.equal(res.status, 422, key);
  }
});

test('rate limit binding: 429 when the limiter says no', async () => {
  const { sent, send } = fakeSend();
  const res = await handleInquiry(post(audit), { ...env, RATE_LIMITER: { limit: async () => ({ success: false }) } }, send);
  assert.equal(res.status, 429);
  assert.equal(sent.length, 0);
});

// ---- §3 campaign switch ----------------------------------------------------

test('isAuditFree: until the end of freeUntil (UTC), never at 0 slots or without a date', () => {
  const offer = { freeUntil: '2026-12-21', slotsRemaining: 10, paidPrice: '' };
  assert.equal(isAuditFree(offer, new Date('2026-12-21T23:59:00Z')), true);
  assert.equal(isAuditFree(offer, new Date('2026-12-22T00:00:01Z')), false);
  assert.equal(isAuditFree({ ...offer, slotsRemaining: 0 }, new Date('2026-12-10T00:00:00Z')), false);
  assert.equal(isAuditFree({ ...offer, freeUntil: '' }), false);
  assert.equal(formatOfferDate('2026-12-21'), '21 December 2026');
});

test('mergeSettings: auditOffer from Sanity overrides field by field', () => {
  const s = mergeSettings(defaultSettings, { auditOffer: { slotsRemaining: 3 } } as never);
  assert.equal(s.auditOffer.slotsRemaining, 3);
  assert.equal(s.auditOffer.freeUntil, defaultSettings.auditOffer.freeUntil);
});

// ---- §4 Cal.com webhook ----------------------------------------------------

const calBody = JSON.stringify({
  triggerEvent: 'BOOKING_CREATED',
  payload: { type: 'intro-20', startTime: '2026-12-10T10:00:00Z', attendees: [{ name: 'Tom Hale', email: 'tom@north.studio' }] },
});
const calReq = async (body: string, secret = 's3cret', sig?: string) =>
  new Request('https://mkweb-dev.com/api/cal-booking', {
    method: 'POST',
    headers: { 'X-Cal-Signature-256': sig ?? (await hmacHex(secret, body)) },
    body,
  });

test('Cal webhook: bad signature → 401; no secret → 404', async () => {
  const { send } = fakeSend();
  assert.equal((await handleCalBooking(await calReq(calBody), env, send)).status, 404);
  const res = await handleCalBooking(await calReq(calBody, 'wrong'), { ...env, CAL_WEBHOOK_SECRET: 's3cret' }, send);
  assert.equal(res.status, 401);
});

test('Cal webhook: booking → email + HubSpot; HubSpot down twice → alert email, still 200', async () => {
  const { sent, send } = fakeSend();
  let calls = 0;
  const res = await handleCalBooking(
    await calReq(calBody),
    { ...env, CAL_WEBHOOK_SECRET: 's3cret', HUBSPOT_TOKEN: 't' },
    send,
    async () => {
      calls++;
      throw new Error('hubspot 500');
    },
  );
  assert.equal(res.status, 200);
  assert.equal(calls, 2, 'one retry');
  assert.match(sent[0]!.subject, /Call booked: Tom Hale — intro-20/);
  assert.match(sent[1]!.subject, /ALERT: HubSpot sync failed/);
});

test('parseCalBooking ignores other triggers; safeEqualHex is length-safe', () => {
  assert.equal(parseCalBooking({ triggerEvent: 'BOOKING_CANCELLED', payload: {} }), null);
  assert.equal(parseCalBooking(JSON.parse(calBody))!.email, 'tom@north.studio');
  assert.equal(safeEqualHex('ab', 'abc'), false);
  assert.equal(safeEqualHex('abc', 'abc'), true);
});

// ---- §5 analytics ----------------------------------------------------------

test('first touch kept 90 days only', () => {
  const now = new Date('2026-12-07T00:00:00Z').getTime();
  assert.equal(firstTouchValid(now - 89 * 864e5, now), true);
  assert.equal(firstTouchValid(now - 91 * 864e5, now), false);
});

// ---- §6 SEO ----------------------------------------------------------------

test('titles ≤ 60 and descriptions ≤ 155 for every service; home title fits', () => {
  assert.ok(HOME_TITLE.length <= 60, HOME_TITLE);
  for (const s of services) {
    assert.ok(fitTitle(s.seo.title).length <= 60, s.slug);
    assert.ok(fitDescription(s.seo.description).length <= 155, s.slug);
  }
  assert.equal(fitTitle('Book'), 'Book | mkweb-dev · Marko Kostić');
  assert.ok(fitDescription('word '.repeat(80)).endsWith('…'));
});

test('service FAQ: 5–7 questions, no duplicate topics; home FAQ has 6', () => {
  for (const s of services) {
    const faqs = serviceFaqs(s);
    assert.ok(faqs.length >= 5 && faqs.length <= 7, `${s.slug}: ${faqs.length}`);
    assert.equal(new Set(faqs.map((f) => f.q)).size, faqs.length, s.slug);
  }
  assert.equal(homeFaq.length, 6);
  assert.ok(homeFaq.includes(SHARED_FAQ.nda));
});

test('schema areaServed includes Canada and UAE; OG names follow paths', () => {
  assert.deepEqual(AREA_SERVED, ['US', 'GB', { '@type': 'Place', name: 'European Union' }, 'CA', 'AE']);
  assert.equal(ogNameFor('/'), 'home');
  assert.equal(ogNameFor('/work/idsa/'), 'work-idsa');
});

test('reading time from Portable Text', () => {
  const body = [{ _type: 'block', children: [{ text: 'word '.repeat(440) }] }, { _type: 'image' }];
  assert.equal(readingMinutes(portableTextPlain(body)), 2);
});

// ---- §8 case CTA -----------------------------------------------------------

test('case CTA kind: agency → partner call, store → audit', () => {
  assert.equal(caseCtaKind(['WordPress'], 'Via agency'), 'agency');
  assert.equal(caseCtaKind(['WooCommerce'], 'Direct'), 'store');
  assert.equal(caseCtaKind(['Migration'], 'Direct', ['business']), 'default');
});

test('newtarget is experience only: no case study, still in the career timeline', async () => {
  const { applyDisclosure } = await import('../src/content/work');
  const { projects } = await import('../src/content/projects');
  const { jobs } = await import('../src/content/experience');
  assert.equal(applyDisclosure(projects).some((p) => p.slug === 'newtarget'), false);
  assert.ok(jobs.some((j) => /newtarget/i.test(j.company)));
});

test('pageMeta uses the per-page OG image when one exists, else the default', async () => {
  const { pageMeta } = await import('../src/lib/seo');
  const img = (p: string) => (pageMeta({ title: 'T', description: 'D', path: p }).openGraph as { images: { url: string }[] }).images[0]!.url;
  assert.equal(img('/'), '/og/home.png');
  assert.equal(img('/work/idsa/'), '/og/work-idsa.png');
  assert.equal(img('/writing/european-accessibility-act-woocommerce-2026/'), '/og/writing-european-accessibility-act-woocommerce-2026.png');
  assert.equal(img('/nothing-here/'), '/og-default.png');
});

test('removed cases stay hidden (summit-sre, cz-finance, newtarget)', async () => {
  const { applyDisclosure } = await import('../src/content/work');
  const { projects } = await import('../src/content/projects');
  const visible = applyDisclosure(projects).map((p) => p.slug);
  for (const slug of ['summit-sre', 'cz-finance', 'newtarget']) assert.ok(!visible.includes(slug), slug);
});

test('HubSpot without a token: the form payload carries contact + custom fields, no empty values', async () => {
  const { hubspotFormPayload, hubspotEnabled } = await import('../worker/index');
  const body = hubspotFormPayload({
    kind: 'audit',
    values: { name: 'Mia Shop', email: 'mia@shop.example', currentSite: 'shop.example', budget: '', message: 'Slow checkout' },
    segment: 'store',
    attribution: { utm_source: 'linkedin', utm_campaign: '2026-12-free-audit' },
    summary: '',
  });
  const names = body.fields.map((f) => f.name);
  assert.deepEqual(names.sort(), ['client_type', 'email', 'firstname', 'lastname', 'lead_source', 'message', 'utm_campaign', 'utm_source', 'website'].sort());
  assert.equal(body.fields.find((f) => f.name === 'lead_source')!.value, 'free_audit');
  assert.equal(body.context.pageUri, 'https://mkweb-dev.com/technical-audit/');
  assert.equal(hubspotEnabled({ HUBSPOT_PORTAL_ID: '1', HUBSPOT_FORM_ID: 'x' } as never), true);
  assert.equal(hubspotEnabled({} as never), false);
});

test('HubSpot form path: inquiry forwards when portal + form are set (no token)', async () => {
  const { handleInquiry } = await import('../worker/index');
  const leads: unknown[] = [];
  const res = await handleInquiry(
    post(audit),
    { ...env, HUBSPOT_PORTAL_ID: '123', HUBSPOT_FORM_ID: 'abc' },
    fakeSend().send,
    undefined,
    async (l) => void leads.push(l),
  );
  assert.equal(res.status, 200);
  assert.equal(leads.length, 1);
});
