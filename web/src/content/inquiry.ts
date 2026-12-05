import type { InquiryStep, InquiryValues } from '@/lib/inquiry';

/**
 * The "Start a project" questionnaire — content only, no logic.
 * Two paths after step 0:
 *   agency   → 2 short steps (white-label work)
 *   business → 4 steps (stores, SMB)
 * The browser form AND the Cloudflare Worker read this file, so client and
 * server validation can never drift apart.
 */
export const INQUIRY_FORM_NAME = 'project-inquiry';

export const AGENCY = 'An agency (white-label work)';
export const BUSINESS = 'A business / store owner';

export const audienceStep: InquiryStep = {
  id: 'who',
  label: 'You are',
  title: 'Who are',
  accent: 'you?',
  fields: [
    {
      name: 'audience',
      kind: 'single',
      label: 'I am…',
      required: true,
      options: [
        { value: AGENCY, note: 'Overflow, maintenance, SEO implementation' },
        { value: BUSINESS, note: 'A website or WooCommerce store of my own' },
      ],
    },
  ],
};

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
        options: [
          { value: 'Overflow capacity' },
          { value: 'One project' },
          { value: 'Maintenance for client sites' },
          { value: 'Technical SEO implementation' },
          { value: 'Drupal legacy / migration' },
          { value: 'Not sure' },
        ],
      },
      {
        name: 'monthlyHours',
        kind: 'single',
        label: 'Monthly hours (if you need capacity)',
        options: [{ value: '<10' }, { value: '10–20' }, { value: '20–40' }, { value: '40+' }, { value: 'Not sure' }],
      },
      {
        name: 'start',
        kind: 'single',
        label: 'Start',
        required: true,
        options: [{ value: 'ASAP' }, { value: 'In 2–4 weeks' }, { value: 'Next quarter' }],
      },
    ],
  },
  {
    id: 'agency-you',
    label: 'Contact',
    title: 'About the',
    accent: 'agency',
    fields: [
      { name: 'name', kind: 'text', label: 'Your name', required: true, autoComplete: 'name' },
      { name: 'email', kind: 'email', label: 'Work email', required: true, autoComplete: 'email' },
      { name: 'company', kind: 'text', label: 'Agency name', required: true, autoComplete: 'organization' },
      { name: 'currentSite', kind: 'url', label: 'Website', autoComplete: 'url' },
      {
        name: 'message',
        kind: 'textarea',
        label: 'Short message',
        placeholder: 'Stack, typical tickets, how you work today',
        required: true,
      },
    ],
  },
];

export const businessSteps: InquiryStep[] = [
  {
    id: 'scope',
    label: 'Scope',
    title: 'What are we',
    accent: 'building?',
    fields: [
      {
        name: 'services',
        kind: 'multi',
        label: 'What do you need?',
        hint: 'Pick everything that applies.',
        required: true,
        options: [
          { value: 'WooCommerce health check', note: 'Speed, checkout, plugins — a prioritised fix list' },
          { value: 'Ongoing care plan', note: 'Updates, backups, monitoring, small fixes' },
          { value: 'New website', note: 'From brief or Figma to launch' },
          { value: 'Redesign', note: 'Keep content, rebuild the experience' },
          { value: 'Migration', note: 'Wix, Drupal, WordPress, Webflow…' },
          { value: 'E-commerce', note: 'WooCommerce features and integrations' },
          { value: 'SEO & performance', note: 'Core Web Vitals, technical SEO' },
          { value: 'Headless / Next.js', note: 'CMS behind a fast frontend' },
        ],
      },
    ],
  },
  {
    id: 'shape',
    label: 'Shape',
    title: 'The',
    accent: 'shape of it',
    fields: [
      {
        name: 'platform',
        kind: 'single',
        label: 'Platform or CMS',
        required: true,
        options: [
          { value: 'WordPress' },
          { value: 'WooCommerce' },
          { value: 'Webflow' },
          { value: 'Headless CMS + Next.js' },
          { value: 'Not sure — recommend one' },
        ],
      },
      {
        name: 'pages',
        kind: 'single',
        label: 'Roughly how many pages?',
        required: true,
        options: [{ value: '1–5' }, { value: '6–15' }, { value: '16–40' }, { value: '40+' }, { value: 'Not sure' }],
      },
      { name: 'currentSite', kind: 'url', label: 'Current website', autoComplete: 'url' },
    ],
  },
  {
    id: 'budget',
    label: 'Budget',
    title: 'Budget &',
    accent: 'timing',
    fields: [
      {
        name: 'currency',
        kind: 'single',
        label: 'Currency',
        options: [{ value: 'EUR' }, { value: 'USD' }, { value: 'GBP' }],
      },
      {
        name: 'budget',
        kind: 'single',
        label: 'Budget range',
        hint: 'A range helps me suggest the right scope — not a commitment.',
        required: true,
        options: [{ value: 'Under 1k' }, { value: '1k–3k' }, { value: '3k–8k' }, { value: '8k+' }, { value: 'Not sure yet' }],
      },
      {
        name: 'timeline',
        kind: 'single',
        label: 'Ideal start',
        required: true,
        options: [{ value: 'As soon as possible' }, { value: 'In 1–3 months' }, { value: 'In 3+ months' }, { value: 'Flexible' }],
      },
    ],
  },
  {
    id: 'you',
    label: 'You',
    title: 'About',
    accent: 'you',
    fields: [
      { name: 'name', kind: 'text', label: 'Your name', required: true, autoComplete: 'name' },
      { name: 'email', kind: 'email', label: 'Email', required: true, autoComplete: 'email' },
      { name: 'company', kind: 'text', label: 'Company', autoComplete: 'organization' },
      {
        name: 'message',
        kind: 'textarea',
        label: 'Tell me about the project',
        hint: 'Goals, what exists today, what is not working.',
        required: true,
      },
    ],
  },
];

/** Every step of both paths — used to create empty values for all fields. */
export const allInquirySteps: InquiryStep[] = [audienceStep, ...agencySteps, ...businessSteps];

/** 'agency' | 'business' from the answer to step 0 (business until chosen). */
export function audienceOf(values: InquiryValues): 'agency' | 'business' {
  return values.audience === AGENCY ? 'agency' : 'business';
}

/** The steps this visitor walks through, step 0 included. */
export function stepsFor(values: InquiryValues): InquiryStep[] {
  return [audienceStep, ...(audienceOf(values) === 'agency' ? agencySteps : businessSteps)];
}

/** Back-compat for code that expects one list (no-JS form = business path). */
export const inquirySteps: InquiryStep[] = stepsFor({});
