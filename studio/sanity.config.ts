import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';

/**
 * Sanity Studio configuration — the "wp-admin" of this site.
 * structureTool = the document list/editor UI.
 * visionTool    = a GROQ playground: test queries before putting them in code.
 */
export default defineConfig({
  name: 'default',
  title: 'mkweb-dev — Content',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  plugins: [
    structureTool({
      // "Site settings" is a singleton: one fixed document, not a list.
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem().title('Site settings').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            ...S.documentTypeListItems().filter((item: { getId(): string | undefined }) => item.getId() !== 'siteSettings'),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
