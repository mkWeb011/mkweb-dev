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
    defineField({ name: 'bookingUrlPartner', title: 'Cal.com link — 20-min partner call', type: 'url' }),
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
