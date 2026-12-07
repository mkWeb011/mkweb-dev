import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * Site settings — one document (fixed id "siteSettings", see sanity.config.ts).
 * Empty fields fall back to web/src/site.config.ts, so the site never breaks
 * because a field is blank. Field names match SITE_SETTINGS_QUERY.
 */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({
      name: 'contactEmail',
      title: 'Contact email',
      type: 'string',
      validation: (rule) =>
        rule.custom((v) => (!v || /@mkweb-dev\.com$/.test(v) ? true : 'Use an @mkweb-dev.com address (research D-01).')),
    }),
    defineField({ name: 'bookingUrlIntro', title: 'Cal.com link — 20-min intro', type: 'url' }),
    defineField({ name: 'bookingUrlPartner', title: 'Cal.com link — agency partner call (30 min)', type: 'url' }),
    defineField({ name: 'bookingUrlAuditReview', title: 'Cal.com link — walk through my audit plan (20 min)', type: 'url' }),
    defineField({
      name: 'auditOffer',
      title: 'Free audit campaign',
      type: 'object',
      description: 'Real values only — the site shows them as they are. After the end date (or at 0 slots) the paid audit is shown automatically.',
      fields: [
        defineField({ name: 'freeUntil', title: 'Free until (inclusive)', type: 'date' }),
        defineField({ name: 'slotsRemaining', title: 'Slots remaining', type: 'number', validation: (r) => r.min(0) }),
        defineField({ name: 'paidPrice', title: 'Price after the campaign', type: 'string', description: 'Empty = "Fixed price — quoted within 1 working day".' }),
      ],
    }),
    defineField({ name: 'workingHoursText', title: 'Working hours line', type: 'string' }),
    defineField({
      name: 'availability',
      type: 'string',
      options: { list: ['available', 'limited', 'booked'], layout: 'radio' },
    }),
    defineField({
      name: 'availabilityBanner',
      title: 'Availability banner',
      type: 'object',
      description: 'Hidden automatically after the end date.',
      fields: [
        defineField({ name: 'text', type: 'string' }),
        defineField({ name: 'expiresAt', title: 'Show until', type: 'date' }),
      ],
    }),
    defineField({
      name: 'socialProfiles',
      title: 'Profiles (sameAs)',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'network',
              type: 'string',
              options: { list: ['linkedin', 'github', 'upwork', 'clutch', 'goodfirms', 'wordpress'] },
            }),
            defineField({ name: 'url', type: 'url' }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'legalEntity',
      title: 'Legal details',
      type: 'object',
      fields: [
        defineField({ name: 'name', type: 'string' }),
        defineField({ name: 'address', type: 'text', rows: 2 }),
        defineField({ name: 'registration', title: 'Registration number', type: 'string' }),
        defineField({ name: 'vat', title: 'VAT / PIB', type: 'string' }),
      ],
    }),
    defineField({
      name: 'promises',
      title: 'Partner promises',
      description: 'Only promises you can keep today.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'key', title: 'Id', type: 'string' }),
            defineField({ name: 'title', type: 'string' }),
            defineField({ name: 'text', type: 'text', rows: 2 }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'processSteps',
      title: 'Process steps',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', type: 'string' }),
            defineField({ name: 'text', type: 'text', rows: 2 }),
            defineField({ name: 'responseTime', title: 'Response time label', type: 'string' }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});
