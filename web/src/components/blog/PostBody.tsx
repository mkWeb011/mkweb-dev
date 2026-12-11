import { PortableText, type PortableTextComponents } from '@portabletext/react';
import type { PortableTextBlock, SanityImage } from '@/lib/types';
import { urlFor } from '@/sanity/image';
import { headingId } from '@/lib/post-cover';

/**
 * Renders Sanity's Portable Text (rich text stored as JSON, not HTML).
 * We decide how each block type becomes HTML — editors cannot inject
 * arbitrary markup, and the design stays consistent.
 * Think of it as `the_content()` with your own, strict filter.
 */
const components: PortableTextComponents = {
  block: {
    // v1.8.2: ids on h2 so the "On this page" list can link to each section.
    h2: ({ children, value }) => {
      const text = ((value as { children?: { text?: string }[] }).children ?? []).map((c) => c.text ?? '').join('');
      return (
        <h2 className="pt-h2" id={headingId(text)}>
          {children}
        </h2>
      );
    },
    h3: ({ children }) => <h3 className="pt-h3">{children}</h3>,
    blockquote: ({ children }) => <blockquote className="pt-quote">{children}</blockquote>,
    normal: ({ children }) => <p>{children}</p>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = typeof value?.href === 'string' ? value.href : '#';
      const external = href.startsWith('http');
      return (
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      );
    },
    code: ({ children }) => <code className="pt-code">{children}</code>,
  },
  types: {
    image: ({ value }: { value: SanityImage }) => (
      <figure className="pt-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={urlFor(value).width(1400).url()} alt={value.alt ?? ''} loading="lazy" />
        {value.alt && <figcaption className="mono muted">{value.alt}</figcaption>}
      </figure>
    ),
    // v1.8.2: simple data tables in articles. The first row is the header row.
    table: ({ value }: { value: { rows?: { _key?: string; cells?: string[] }[] } }) => {
      const rows = (value.rows ?? []).filter((r) => (r.cells ?? []).length > 0);
      if (rows.length === 0) return null;
      const [head, ...body] = rows;
      return (
        <div className="table-scroll pt-table">
          <table className="compare">
            <thead>
              <tr>
                {head!.cells!.map((c, i) => (
                  <th key={i} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={r._key ?? ri}>
                  {r.cells!.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
    code: ({ value }: { value: { code?: string; language?: string } }) => (
      <pre className="pt-pre" data-language={value.language}>
        <code>{value.code}</code>
      </pre>
    ),
  },
};

export function PostBody({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className="pt">
      <PortableText value={value} components={components} />
    </div>
  );
}
