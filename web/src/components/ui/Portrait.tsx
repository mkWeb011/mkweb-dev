import Image from 'next/image';

/**
 * Marko's portrait, framed to sit in the dark palette: thin hairline frame,
 * a soft fade into the page background and a faint blue light from below.
 * Used by the home About teaser and the /about/ page. Server Component;
 * the reveal on scroll (if any) is added by the motion layer via data-reveal.
 */
export function Portrait({
  sizes,
  status,
  className,
  priority = false,
}: {
  sizes: string;
  status?: string;
  className?: string;
  /** Above the fold (the /about/ page): load eagerly with high priority. */
  priority?: boolean;
}) {
  return (
    <figure className={className ? `portrait ${className}` : 'portrait'} data-reveal="portrait">
      <div className="portrait-frame">
        <Image
          src="/images/marko-kostic.webp"
          alt="Marko Kostić, senior WordPress and headless engineer behind mkweb-dev"
          width={720}
          height={900}
          sizes={sizes}
          priority={priority}
        />
      </div>
      <figcaption className="portrait-cap mono">
        <span className="portrait-name">Marko Kostić</span>
        <span className="muted">WordPress &amp; headless engineer</span>
        {status ? (
          <span className="portrait-status">
            <span className="dot" aria-hidden="true" /> {status}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
