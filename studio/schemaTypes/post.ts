import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * Blog post. Field names here are exactly what GROQ queries read
 * in web/src/sanity/queries.ts — rename one side, rename the other.
 */
export const post = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required().max(90),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      description: 'URL part: /writing/<slug>/. Click "Generate" after writing the title.',
      options: { source: 'title', maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      rows: 3,
      description: 'One or two sentences. Used on cards and as the meta description.',
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'answerFirst',
      title: 'Answer first',
      type: 'text',
      rows: 4,
      description: '40–60 words that answer the article’s main question. Shown at the top and used as the meta description.',
      validation: (rule) => rule.max(500),
    }),
    defineField({
      name: 'cluster',
      type: 'string',
      description: 'Topic cluster (research section 44), used in analytics.',
      options: {
        list: ['wordpress', 'migrations', 'headless', 'woocommerce', 'white-label', 'technical-seo', 'accessibility', 'integrations'],
      },
    }),
    defineField({
      name: 'relatedService',
      title: 'Related service (slug)',
      type: 'string',
      description: 'e.g. white-label-wordpress-development — the CTA block at the end links here.',
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated at',
      type: 'datetime',
      description: 'Set when you review the article. Shown as “Updated …”.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      description: 'Posts without a date are drafts for the website (not built).',
    }),
    defineField({
      name: 'categories',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'category' }] })],
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Describe the image for screen readers and search engines.',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
    }),
    // v1.8 — AEO/GEO: questions answered directly (FAQPage schema) and the sources cited.
    defineField({
      name: 'faqs',
      title: 'FAQ (3–6 questions)',
      type: 'array',
      description: 'Real questions with a direct 2–3 sentence answer. Shown under the article and as FAQPage schema.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'faq',
          fields: [
            defineField({ name: 'q', title: 'Question', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'a', title: 'Answer', type: 'text', rows: 3, validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'q' } },
        }),
      ],
    }),
    defineField({
      name: 'sources',
      title: 'Sources',
      type: 'array',
      description: 'Primary sources (laws, regulators, official docs). Listed at the end and in the schema as citations.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'source',
          fields: [
            defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'url', type: 'url', validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'title', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title (optional, ≤ 60 characters with the brand)',
      type: 'string',
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Meta description (optional, ≤ 155 characters)',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(155),
    }),
  ],
  orderings: [{ title: 'Newest first', name: 'publishedDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', date: 'publishedAt', media: 'mainImage' },
    prepare: ({ title, date, media }) => ({
      title,
      subtitle: date ? new Date(date).toLocaleDateString('en-GB') : 'Not published',
      media,
    }),
  },
});
