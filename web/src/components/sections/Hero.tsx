import Image from 'next/image';
import Link from 'next/link';
import { hero } from '@/content/home';
import { siteConfig } from '@/site.config';
import { BookLink } from '@/components/analytics/TrackedLinks';
import { HeroCanvas } from '@/components/motion/HeroCanvas';

/**
 * Job: make an agency owner think "this is for me" in 5 seconds.
 * Server Component; the canvas is the only client island.
 * The portrait is the LCP image: fixed size, eager, high priority.
 */
export function Hero() {
  return (
    <section className="hero hero-v2" id="top" aria-labelledby="hero-h">
      <HeroCanvas />
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-role mono muted">{hero.eyebrow}</p>
          <h1 className="hero-title" id="hero-h">
            {hero.title} <span className="serif">{hero.accent}</span>
          </h1>
          <p className="hero-sub">{hero.sub}</p>
          <div className="hero-ctas">
            <BookLink location="hero" className="btn btn-primary" />
            <Link className="btn btn-ghost" href="/for-agencies/">
              How I work with agencies <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="hero-proof mono muted">
            Usually replies within {siteConfig.responseHours} working hours · NDA and white-label by default
          </p>
        </div>
        <figure className="hero-portrait">
          <Image
            src="/images/marko-kostic.webp"
            alt="Marko Kostić, senior WordPress and WooCommerce engineer"
            width={720}
            height={900}
            sizes="(max-width: 860px) 200px, 360px"
            priority
          />
          <figcaption className="mono">
            <span className="dot" aria-hidden="true" /> {siteConfig.availabilityText[siteConfig.availability]}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
