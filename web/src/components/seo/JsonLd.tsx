/** Renders one JSON-LD block. `json` comes from lib/schema.ts (already escaped). */
export function JsonLd({ json }: { json: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
