import type { InquiryStep, InquiryValues } from '@/lib/inquiry';

/**
 * The "Start a project" questionnaire — content only, no logic.
 * Three paths after step 0 (research section 57):
 *   agency  → need, platform, budget, timeline, white-label? → contact
 *   store   → need, budget, urgency → contact
 *   company → need, current platform, budget, timeline → contact
 * Every path ends with "How did you find me?" (attribution the analytics
 * cannot see, e.g. AI assistants).
 * The browser form AND the Cloudflare Worker read this file, so client and
 * server validation can never drift apart.
 */
export const INQUIRY_FORM_NAME = 'project-inquiry';

export const AGENCY = 'An agency';
export const STORE = 'A store owner';
export const COMPANY = 'A company or organisation';

/** Research section 57 — one form, the first question routes. */
export const audienceStep: InquiryStep = {
  id: 'who',
  label: 'You are',
  title: 'Who are',
  accent: 'you?',
  fields: [
    {
      name: 'audience',
      kind: 'single',
      label: 'I’m…',
      required: true,
      options: [
        { value: AGENCY, note: 'White-label, overflow, ongoing capacity' },
        { value: STORE, note: 'A WooCommerce store of my own' },
        { value: COMPANY, note: 'A new site, a migration or an integration' },
      ],
    },
  ],
};

/** Budget bands in USD (research section 43). A range, not a commitment. */
const BUDGET_BANDS = [{ value: 'Under $1.5k' }, { value: '$1.5k–$5k' }, { value: '$5k–$10k' }, { value: '$10k+' }, { value: 'Not sure' }];
const BUDGET_HINT = 'A range helps me suggest the right scope — not a commitment.';

const HOW_FOUND = {
  name: 'howFound',
  kind: 'single' as const,
  label: 'How did you find me?',
  options: [
    { value: 'Google or another search engine' },
    { value: 'An AI assistant (ChatGPT / Perplexity / Gemini)' },
    { value: 'LinkedIn' },
    { value: 'Upwork' },
    { value: 'A referral' },
    { value: 'Other' },
  ],
};

/** GDPR consent — required on every form (master prompt §3, §6 WCAG). */
export const CONSENT_FIELD = {
  name: 'consent',
  kind: 'consent' as const,
  label: 'I agree that Marko may use these details to reply to this request.',
  link: { href: '/privacy/', text: 'Privacy policy' },
  required: true,
};

const contactStep = (id: string, company: string, site: string, siteRequired: boolean): InquiryStep => ({
  id,
  label: 'Contact',
  title: 'About',
  accent: 'you',
  fields: [
    { name: 'name', kind: 'text', label: 'Your name', required: true, autoComplete: 'name' },
    { name: 'email', kind: 'email', label: 'Business email', required: true, autoComplete: 'email' },
    { name: 'company', kind: 'text', label: company, required: true, autoComplete: 'organization' },
    { name: 'currentSite', kind: 'url', label: site, required: siteRequired, autoComplete: 'url' },
    {
      name: 'message',
      kind: 'textarea',
      label: 'Details (optional)',
      placeholder: 'Stack, links, deadlines — anything that helps me quote',
    },
    HOW_FOUND,
    CONSENT_FIELD,
  ],
});

export const agencySteps: InquiryStep[] = [
  {
    id: 'agency-need',
    label: 'Need',
    title: 'What does the',
    accent: 'agency need?',
    fields: [
      {
        name: 'needs',
        kind: 'multi',
        label: 'What do you need?',
        hint: 'Pick everything that applies.',
        required: true,
        options: [{ value: 'Overflow' }, { value: 'One project' }, { value: 'Ongoing capacity' }, { value: 'Maintenance' }],
      },
      {
        name: 'platform',
        kind: 'single',
        label: 'Platform',
        required: true,
        options: [{ value: 'WordPress' }, { value: 'WooCommerce' }, { value: 'Headless' }, { value: 'Other' }],
      },
      {
        name: 'budget',
        kind: 'single',
        label: 'Budget (USD)',
        hint: 'Monthly capacity, or a range per project.',
        required: true,
        options: [{ value: 'Monthly capacity' }, ...BUDGET_BANDS],
      },
      {
        name: 'timeline',
        kind: 'single',
        label: 'Timeline',
        required: true,
        options: [{ value: 'ASAP' }, { value: 'In 2–4 weeks' }, { value: 'Next quarter' }],
      },
      {
        name: 'whiteLabel',
        kind: 'single',
        label: 'White-label needed?',
        required: true,
        options: [{ value: 'Yes — under our brand' }, { value: 'No' }, { value: 'Not sure' }],
      },
    ],
  },
  contactStep('agency-you', 'Agency name', 'Agency website', true),
];

export const storeSteps: InquiryStep[] = [
  {
    id: 'store-need',
    label: 'Need',
    title: 'What does the',
    accent: 'store need?',
    fields: [
      {
        name: 'needs',
        kind: 'multi',
        label: 'What do you need?',
        hint: 'Pick everything that applies.',
        required: true,
        options: [
          { value: 'Fix', note: 'Something is broken or wrong' },
          { value: 'New feature' },
          { value: 'Performance' },
          { value: 'Accessibility' },
          { value: 'Maintenance' },
        ],
      },
      { name: 'budget', kind: 'single', label: 'Budget (USD)', hint: BUDGET_HINT, required: true, options: BUDGET_BANDS },
      {
        name: 'urgency',
        kind: 'single',
        label: 'How urgent?',
        required: true,
        options: [{ value: 'This week' }, { value: 'This month' }, { value: 'Later' }],
      },
    ],
  },
  contactStep('store-you', 'Store or company name', 'Store URL', true),
];

export const companySteps: InquiryStep[] = [
  {
    id: 'company-need',
    label: 'Need',
    title: 'What are we',
    accent: 'building?',
    fields: [
      {
        name: 'needs',
        kind: 'multi',
        label: 'What do you need?',
        hint: 'Pick everything that applies.',
        required: true,
        options: [{ value: 'New site' }, { value: 'Migration' }, { value: 'Integration' }, { value: 'Other' }],
      },
      {
        name: 'platform',
        kind: 'single',
        label: 'Current platform',
        required: true,
        options: [{ value: 'WordPress' }, { value: 'Wix' }, { value: 'Drupal' }, { value: 'Webflow' }, { value: 'Other' }, { value: 'None yet' }],
      },
      { name: 'budget', kind: 'single', label: 'Budget (USD)', hint: BUDGET_HINT, required: true, options: BUDGET_BANDS },
      {
        name: 'timeline',
        kind: 'single',
        label: 'Timeline',
        required: true,
        options: [{ value: 'As soon as possible' }, { value: 'In 1–3 months' }, { value: 'In 3+ months' }, { value: 'Flexible' }],
      },
    ],
  },
  contactStep('company-you', 'Company or organisation', 'Current website', false),
];

/** Every step of every path — used to create empty values for all fields. */
export const allInquirySteps: InquiryStep[] = [audienceStep, ...agencySteps, ...storeSteps, ...companySteps];

export type Segment = 'agency' | 'store' | 'company';

/** The segment from the answer to step 0 (company until chosen). */
export function audienceOf(values: InquiryValues): Segment {
  if (values.audience === AGENCY) return 'agency';
  if (values.audience === STORE) return 'store';
  return 'company';
}

const PATHS: Record<Segment, InquiryStep[]> = { agency: agencySteps, store: storeSteps, company: companySteps };

/** The steps this visitor walks through, step 0 included. */
export function stepsFor(values: InquiryValues): InquiryStep[] {
  return [audienceStep, ...PATHS[audienceOf(values)]];
}

/** The answer to step 0 for a segment (used to pre-select from ?type=). */
export const AUDIENCE_VALUE: Record<Segment, string> = { agency: AGENCY, store: STORE, company: COMPANY };

/** Back-compat for code that expects one list (no-JS form = company path). */
export const inquirySteps: InquiryStep[] = stepsFor({});

// ---------------------------------------------------------------------------
// Free audit request (master prompt §3) — a separate, shorter form.
// The Worker tells the two forms apart by form-name.
// ---------------------------------------------------------------------------

export const AUDIT_FORM_NAME = 'audit-request';

export const AUDIT_PROBLEMS = [
  { value: 'Slow site or store' },
  { value: 'Checkout or payment issues' },
  { value: 'Plugin conflicts or errors' },
  { value: 'Security or updates' },
  { value: 'Accessibility' },
  { value: 'Something else' },
];

export const auditSteps: InquiryStep[] = [
  {
    id: 'audit-site',
    label: 'Site',
    title: 'Your',
    accent: 'site',
    fields: [
      { name: 'currentSite', kind: 'url', label: 'Website URL', required: true, autoComplete: 'url' },
      {
        name: 'platform',
        kind: 'single',
        label: 'Platform',
        required: true,
        options: [{ value: 'WordPress' }, { value: 'WooCommerce' }, { value: 'Other' }],
      },
      { name: 'problem', kind: 'single', label: 'Main problem', required: true, options: AUDIT_PROBLEMS },
      {
        name: 'message',
        kind: 'textarea',
        label: 'Tell me a bit more (optional)',
        placeholder: 'What happens, since when, which pages',
      },
    ],
  },
  {
    id: 'audit-you',
    label: 'Contact',
    title: 'About',
    accent: 'you',
    fields: [
      { name: 'name', kind: 'text', label: 'Your name', required: true, autoComplete: 'name' },
      { name: 'email', kind: 'email', label: 'Business email', required: true, autoComplete: 'email' },
      {
        name: 'audience',
        kind: 'single',
        label: 'I’m…',
        required: true,
        options: [{ value: AGENCY }, { value: STORE }, { value: COMPANY }],
      },
      {
        name: 'revenue',
        kind: 'single',
        label: 'Monthly store revenue (optional)',
        hint: 'Only for stores — helps me prioritise fixes.',
        options: [{ value: 'Under $10k' }, { value: '$10k–$50k' }, { value: '$50k–$250k' }, { value: '$250k+' }, { value: 'Prefer not to say' }],
      },
      {
        name: 'budget',
        kind: 'single',
        label: 'Budget for fixes (optional)',
        hint: BUDGET_HINT,
        options: BUDGET_BANDS,
      },
      HOW_FOUND,
      CONSENT_FIELD,
    ],
  },
];
