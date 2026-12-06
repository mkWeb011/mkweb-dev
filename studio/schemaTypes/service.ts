import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * Service page (research section 59). Optional: web/src/content/services.ts
 * is the seed. A document with the same slug overrides only the fields you
 * fill in; a new slug becomes a new page after the next build.
 */
export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'navLabel', title: 'Short label', type: 'string' }),
    defineField({ name: 'order', type: 'number' }),
    defineField({ name: 'tier', type: 'string', options: { list: ['core', 'secondary'], layout: 'radio' } }),
    defineField({ name: 'parentService', title: 'Parent service', type: 'reference', to: [{ type: 'service' }] }),
    defineField({
      name: 'answerFirst',
      title: 'Answer first',
      type: 'text',
      rows: 4,
      description: '40–60 words that answer the page’s main question.',
      validation: (r) => r.max(500),
    }),
    defineField({ name: 'heroCopy', title: 'Card line', type: 'string' }),
    defineField({ name: 'primaryKeyword', title: 'Primary keyword', type: 'string' }),
    defineField({
      name: 'problems',
      type: 'array',
      of: [defineArrayMember({ type: 'object', fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'text', type: 'text', rows: 2 })] })],
    }),
    defineField({ name: 'deliverables', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({ name: 'proof', title: 'Proof (case studies)', type: 'array', of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })] }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [defineArrayMember({ type: 'object', fields: [defineField({ name: 'question', type: 'string' }), defineField({ name: 'answer', type: 'text', rows: 3 })] })],
    }),
    defineField({ name: 'notAFit', title: 'Not a fit if…', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({
      name: 'seo',
      type: 'object',
      fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'description', type: 'text', rows: 2 })],
    }),
  ],
});
