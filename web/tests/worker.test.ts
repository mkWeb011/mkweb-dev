import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { buildEmail, handleInquiry, hubspotPayloads, type Email, type Env, type Lead } from '../worker/index';

const env: Env = {
  ASSETS: { fetch: async () => new Response('static', { status: 200 }) },
  RESEND_API_KEY: 'test-key',
  INQUIRY_TO: 'me@example.com',
  INQUIRY_FROM: 'mkweb-dev <inquiry@mkweb-dev.com>',
};

const valid = {
  audience: 'A company or organisation',
  needs: 'Migration, Integration',
  platform: 'Webflow',
  budget: '$5k–$10k / €4.5k–€9k / £4k–£8k',
  timeline: 'Flexible',
  name: 'Ana Petrović',
  email: 'ana@studio.rs',
  consent: 'yes',
  company: 'Studio Ana',
  message: 'Move our Webflow site to WordPress and keep the rankings.',
  howFound: 'An AI assistant (ChatGPT / Perplexity / Gemini)',
};

function post(fields: Record<string, string>, json = true): Request {
  return new Request('https://mkweb-dev.com/api/inquiry', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      ...(json ? { Accept: 'application/json' } : {}),
    },
    body: new URLSearchParams(fields).toString(),
  });
}

/** Fake Resend: records emails instead of sending them. */
function fakeSend() {
  const sent: Email[] = [];
  return { sent, send: async (email: Email) => void sent.push(email) };
}

test('valid brief → email sent, JSON ok', async () => {
  const { sent, send } = fakeSend();
  const res = await handleInquiry(post(valid), env, send);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0]!.reply_to, 'ana@studio.rs');
  assert.deepEqual(sent[0]!.to, ['me@example.com']);
  assert.match(sent[0]!.subject, /company brief: Ana Petrović — Migration, Integration/);
  assert.match(sent[0]!.text, /Budget: \$5k–\$10k/);
  assert.match(sent[0]!.text, /How did you find me\?: An AI assistant/);
  assert.match(sent[0]!.text, /Message:\nMove our Webflow site/);
});

test('no-JS form post → 303 redirect to /thank-you/?type=company', async () => {
  const { send } = fakeSend();
  const res = await handleInquiry(post(valid, false), env, send);
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('Location'), '/thank-you/?type=company');
});

test('store path: urgency and store URL are required', async () => {
  const { sent, send } = fakeSend();
  const store = {
    audience: 'A store owner',
    needs: 'Fix, Accessibility',
    budget: 'Under $1.5k / €1.3k / £1.1k',
    urgency: 'This week',
    name: 'Mia',
    email: 'mia@shop.example',
    consent: 'yes',
    company: 'Shop',
  };
  const missing = await handleInquiry(post(store), env, send);
  assert.equal(missing.status, 422, 'store URL missing');
  const ok = await handleInquiry(post({ ...store, currentSite: 'shop.example' }), env, send);
  assert.equal(ok.status, 200);
  assert.match(sent[0]!.subject, /store brief: Mia — Fix, Accessibility/);
});

test('agency path: short brief accepted, agency named in subject', async () => {
  const { sent, send } = fakeSend();
  const res = await handleInquiry(
    post({
      audience: 'An agency',
      needs: 'Overflow, Ongoing capacity',
      platform: 'WooCommerce',
      budget: 'Monthly capacity',
      timeline: 'ASAP',
      whiteLabel: 'Yes (under our brand)',
      name: 'Tom Hale',
      email: 'tom@north.studio',
      consent: 'yes',
      company: 'North Studio',
      currentSite: 'north.studio',
      utm_source: 'coldemail',
      utm_campaign: 'agency-overflow-dec26',
    }),
    env,
    send,
  );
  assert.equal(res.status, 200);
  assert.match(sent[0]!.subject, /agency brief: Tom Hale — Overflow, Ongoing capacity/);
  assert.match(sent[0]!.text, /utm_source: coldemail/);
});

test('Turnstile: checked when the secret is set; a failed check sends nothing', async () => {
  const { sent, send } = fakeSend();
  const secured = { ...env, TURNSTILE_SECRET_KEY: 'secret' };
  const denied = await handleInquiry(post(valid), secured, send, async () => false);
  assert.equal(denied.status, 403);
  assert.equal(sent.length, 0);
  const ok = await handleInquiry(post({ ...valid, 'cf-turnstile-response': 't' }), secured, send, async (token) => token === 't');
  assert.equal(ok.status, 200);
});

test('missing answers → 422 with the first invalid step', async () => {
  const { sent, send } = fakeSend();
  const res = await handleInquiry(post({ ...valid, budget: '', email: 'nope' }), env, send);
  assert.equal(res.status, 422);
  const body = (await res.json()) as { step: number; errors: Record<string, string> };
  assert.equal(body.step, 1); // step 0 is "who are you", budget is on step 1
  assert.ok(body.errors.budget);
  assert.equal(sent.length, 0);
});

test('honeypot filled → looks like success, sends nothing', async () => {
  const { sent, send } = fakeSend();
  const res = await handleInquiry(post({ ...valid, 'bot-field': 'http://spam' }), env, send);
  assert.equal(res.status, 200);
  assert.equal(sent.length, 0);
});

test('email provider down → 502, nothing hidden', async () => {
  const res = await handleInquiry(post(valid), env, async () => {
    throw new Error('Resend 500');
  });
  assert.equal(res.status, 502);
});

test('GET is rejected; oversized body is rejected', async () => {
  const get = await handleInquiry(new Request('https://mkweb-dev.com/api/inquiry'), env);
  assert.equal(get.status, 405);
  const big = new Request('https://mkweb-dev.com/api/inquiry', {
    method: 'POST',
    headers: { 'Content-Length': String(100_000) },
    body: 'x',
  });
  assert.equal((await handleInquiry(big, env)).status, 413);
});

test('router: unknown /api path is 404, everything else goes to static assets', async () => {
  assert.equal((await worker.fetch(new Request('https://mkweb-dev.com/api/nope'), env)).status, 404);
  const page = await worker.fetch(new Request('https://mkweb-dev.com/work/idsa/'), env);
  assert.equal(await page.text(), 'static');
});

test('buildEmail: plain text, subject capped', () => {
  const email = buildEmail({ name: 'x'.repeat(300), needs: ['New site'], email: 'a@b.co', message: 'Hi' }, env);
  assert.ok(email.subject.length <= 180);
  assert.equal(email.from, env.INQUIRY_FROM);
});


test('HubSpot: runs after the email, only with a token, and never fails the lead', async () => {
  const { sent, send } = fakeSend();
  const leads: Lead[] = [];
  const crm = { ...env, HUBSPOT_TOKEN: 'pat-test' };
  const ok = await handleInquiry(post(valid), crm, send, undefined, async (lead) => void leads.push(lead));
  assert.equal(ok.status, 200);
  assert.equal(leads.length, 1);
  assert.equal(leads[0]!.segment, 'company');
  const down = await handleInquiry(post(valid), crm, send, undefined, async () => {
    throw new Error('HubSpot 500');
  });
  assert.equal(down.status, 200, 'a CRM outage must not lose a lead that reached the inbox');
  assert.equal(sent.length, 2);
  const noToken: Lead[] = [];
  await handleInquiry(post(valid), env, send, undefined, async (lead) => void noToken.push(lead));
  assert.equal(noToken.length, 0);
});

test('hubspotPayloads: standard properties, segment/budget/source in the deal', () => {
  const { contact, contactStandard, deal } = hubspotPayloads(
    {
      values: { name: 'Ana Maria Petrović', email: 'ana@studio.rs', company: 'Studio Ana', currentSite: 'studio.rs', needs: ['Migration'], budget: '$5k–$10k / €4.5k–€9k / £4k–£8k', howFound: 'LinkedIn' },
      segment: 'company',
      attribution: { utm_source: 'linkedin' },
      summary: 'What do you need?: Migration',
    },
    'appointmentscheduled',
  );
  assert.deepEqual(contactStandard.properties, { email: 'ana@studio.rs', firstname: 'Ana', lastname: 'Maria Petrović', company: 'Studio Ana', website: 'studio.rs' });
  // v1.8: custom properties on top (master prompt §4); utm_* only when present.
  assert.deepEqual(contact.properties, {
    ...contactStandard.properties,
    lead_source: 'brief',
    client_type: 'company',
    budget_band: '$5k–$10k',
    utm_source: 'linkedin',
  });
  assert.equal(deal.properties.dealstage, 'appointmentscheduled');
  assert.match(deal.properties.description, /Segment: company/);
  assert.match(deal.properties.description, /Budget: \$5k–\$10k/);
  assert.match(deal.properties.description, /utm_source: linkedin/);
});
