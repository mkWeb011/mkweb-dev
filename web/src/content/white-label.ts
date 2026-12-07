/**
 * Extra sections of the white-label page (research section 23).
 * Facts only from the case studies; no prices (not public).
 */

export const lowRiskStarts = [
  {
    title: 'A code audit',
    // v1.8: "paid" removed — the audit is free during the campaign (master prompt §3).
    text: 'A review of one client site — performance, accessibility, code and plugins — with a prioritised fix list you can use with anyone.',
    href: '/technical-audit/',
    cta: 'About the audit',
  },
  {
    title: 'One small fixed-price ticket',
    text: 'Pick a real ticket from your backlog. You get a written quote first, then the work on staging — and see how I communicate before anything bigger.',
    href: '/book/?type=agency#brief',
    cta: 'Send the ticket',
  },
];

export const engagementModels = [
  { title: 'Fixed project', text: 'A scoped build, migration or feature at a fixed price, paid per milestone.' },
  { title: 'Monthly capacity block', text: 'Reserved hours every month for tickets and small projects — the same engineer every time.' },
  { title: 'White-label maintenance', text: 'Care for your clients’ sites under your brand: updates on staging, backups, monitoring, small fixes.' },
];

/** Partner vs. hire vs. marketplace (research section 19 #6). Qualitative, no numbers. */
export const comparison = {
  columns: ['Senior partner (me)', 'In-house hire', 'Marketplace freelancer'],
  rows: [
    { label: 'Time to start', values: ['Days', 'Months of hiring', 'Days — but vetting every time'] },
    { label: 'Cost when there is no work', values: ['None — book capacity when you need it', 'Full salary', 'None'] },
    { label: 'Same person on the next job', values: ['Yes', 'Yes', 'Not guaranteed'] },
    { label: 'Visible to your client', values: ['Never — white-label', 'Your team', 'Often, through the platform'] },
    { label: 'DevOps, hosting, CI/CD included', values: ['Yes', 'Depends on the hire', 'Rarely'] },
  ],
};

export const agencyStory = {
  title: 'Three years inside a US agency team',
  text: [
    'From 2020 to 2023 I worked inside newtarget, a Washington, DC agency, as web developer and DevOps engineer. One of the projects was the Infectious Diseases Society of America: a Drupal to WordPress migration with an ACF content model across 100+ pages.',
    'Since then I have led web development for a marketing agency in Toronto and Dubai and worked white-label for others. I know what your account manager needs from a developer: clear estimates, quiet delivery and no surprises in front of the client.',
  ],
};
