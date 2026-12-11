import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AGENCY, COMPANY, STORE, agencySteps, allInquirySteps, audienceOf, inquirySteps, stepsFor } from '../src/content/inquiry';
import {
  emptyValues,
  encodeInquiry,
  firstInvalidStep,
  MAX_LENGTH,
  parseInquiry,
  summarizeInquiry,
  validateField,
  validateStep,
  type InquiryField,
} from '../src/lib/inquiry';

test('field names are unique within each path', () => {
  for (const audience of [AGENCY, STORE, COMPANY]) {
    const names = stepsFor({ audience }).flatMap((s) => s.fields.map((f) => f.name));
    assert.equal(new Set(names).size, names.length, audience);
  }
});

test('step 0 decides the path: three segments, 3 steps each', () => {
  assert.equal(stepsFor({ audience: AGENCY }).length, 1 + agencySteps.length);
  for (const audience of [AGENCY, STORE, COMPANY]) assert.equal(stepsFor({ audience }).length, 3);
  assert.equal(audienceOf({ audience: AGENCY }), 'agency');
  assert.equal(audienceOf({ audience: STORE }), 'store');
  assert.equal(audienceOf({}), 'company');
});

test('every path asks "How did you find me?" and uses USD budget bands', () => {
  for (const audience of [AGENCY, STORE, COMPANY]) {
    const fields = stepsFor({ audience }).flatMap((s) => s.fields);
    assert.ok(fields.some((f) => f.name === 'howFound'), audience);
    const budget = fields.find((f) => f.name === 'budget');
    assert.ok(budget && 'options' in budget && budget.options.some((o) => o.value.startsWith('$10k+')), audience);
    assert.ok(!fields.some((f) => f.name === 'currency'), 'no currency switch any more');
  }
});

test('agency path: complete answers are valid, agency name is required', () => {
  const steps = stepsFor({ audience: AGENCY });
  const values = {
    ...emptyValues(steps),
    audience: AGENCY,
    needs: ['Overflow'],
    platform: 'WooCommerce',
    budget: 'Monthly capacity',
    timeline: 'ASAP',
    whiteLabel: 'Yes (under our brand)',
    name: 'Tom',
    email: 'tom@agency.co.uk',
    consent: 'yes',
    company: '',
    currentSite: 'north.studio',
  };
  assert.equal(firstInvalidStep(steps, values), 2);
  assert.equal(firstInvalidStep(steps, { ...values, company: 'North Studio' }), -1);
});

test('required multi-select needs one option', () => {
  const f: InquiryField = { name: 'x', kind: 'multi', label: 'X', required: true, options: [{ value: 'a' }] };
  assert.ok(validateField(f, []));
  assert.equal(validateField(f, ['a']), null);
});

test('email, url and message rules', () => {
  const email: InquiryField = { name: 'e', kind: 'email', label: 'E', required: true };
  assert.ok(validateField(email, 'not-an-email'));
  assert.equal(validateField(email, 'ana@studio.rs'), null);

  const url: InquiryField = { name: 'u', kind: 'url', label: 'U' };
  assert.equal(validateField(url, ''), null, 'optional and empty is fine');
  assert.equal(validateField(url, 'example.com'), null);
  assert.equal(validateField(url, 'https://www.example.co.uk/about'), null);
  assert.ok(validateField(url, 'not a url'));

  const msg: InquiryField = { name: 'm', kind: 'textarea', label: 'M', required: true };
  assert.ok(validateField(msg, 'too short'));
  assert.equal(validateField(msg, 'A new Webflow site with a booking flow.'), null);
  const optional: InquiryField = { name: 'm', kind: 'textarea', label: 'Details (optional)' };
  assert.equal(validateField(optional, ''), null, 'details are optional in v2');
});

test('a fresh form is invalid at step 0; a complete one is valid', () => {
  const values = emptyValues(inquirySteps);
  assert.equal(firstInvalidStep(inquirySteps, values), 0);
  Object.assign(values, {
    audience: COMPANY,
    needs: ['Migration'],
    platform: 'Wix',
    budget: '$1.5k–$5k / €1.3k–€4.5k / £1.1k–£4k',
    timeline: 'Flexible',
    name: 'Ana Petrović',
    email: 'ana@studio.rs',
    consent: 'yes',
    company: 'Studio Ana',
  });
  assert.equal(firstInvalidStep(inquirySteps, values), -1);
  assert.deepEqual(validateStep(inquirySteps[2]!, values), {});
});

test('encodeInquiry joins checkbox groups and adds form-name', () => {
  const body = new URLSearchParams(
    encodeInquiry('project-inquiry', { needs: ['New site', 'Migration'], name: '  Ana  ' }, { 'bot-field': '' }),
  );
  assert.equal(body.get('form-name'), 'project-inquiry');
  assert.equal(body.get('needs'), 'New site, Migration');
  assert.equal(body.get('name'), 'Ana');
  assert.equal(body.get('bot-field'), '');
});

test('summary skips empty answers', () => {
  const text = summarizeInquiry(inquirySteps, { ...emptyValues(inquirySteps), platform: 'Webflow' });
  assert.equal(text, 'Current platform: Webflow');
});

// --- parseInquiry: the server never trusts the browser ---

test('parseInquiry keeps only known fields and allowed options', () => {
  const form = new URLSearchParams({
    needs: 'New site, Migration, Hacking',
    platform: 'WordPress',
    budget: '$999k',
    evil: 'ignored',
    name: '  Ana  ',
  });
  const v = parseInquiry(inquirySteps, form);
  assert.deepEqual(v.needs, ['New site', 'Migration']);
  assert.equal(v.platform, 'WordPress');
  assert.equal(v.budget, '', 'value not in the option list is dropped');
  assert.equal(v.name, 'Ana');
  assert.equal('evil' in v, false);
});

test('parseInquiry accepts the no-JS shape (one entry per checkbox)', () => {
  const form = new URLSearchParams();
  form.append('needs', 'New site');
  form.append('needs', 'Migration');
  form.append('needs', 'New site');
  assert.deepEqual(parseInquiry(inquirySteps, form).needs, ['New site', 'Migration']);
});

test('parseInquiry caps long text', () => {
  const v = parseInquiry(inquirySteps, new URLSearchParams({ message: 'x'.repeat(9000), name: 'y'.repeat(500) }));
  assert.equal((v.message as string).length, MAX_LENGTH.message);
  assert.equal((v.name as string).length, MAX_LENGTH.short);
});

test('browser encoding → server parsing round trip', () => {
  const values = {
    ...emptyValues(inquirySteps),
    needs: ['Integration', 'Other'],
    platform: 'None yet',
    name: 'Ana',
  };
  const parsed = parseInquiry(inquirySteps, new URLSearchParams(encodeInquiry('project-inquiry', values)));
  assert.deepEqual(parsed.needs, values.needs);
  assert.equal(parsed.platform, values.platform);
});

test('option values never contain a comma (the server splits multi-selects on ", ")', () => {
  for (const step of allInquirySteps) {
    for (const field of step.fields) {
      if ('options' in field) for (const o of field.options) assert.ok(!o.value.includes(','), o.value);
    }
  }
});
