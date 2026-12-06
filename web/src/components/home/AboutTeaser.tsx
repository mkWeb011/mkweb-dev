import Link from 'next/link';
import { aboutTeaser } from '@/content/home';
import { availabilityText, type SiteSettings } from '@/site.config';
import { SectionHead } from '@/components/ui/SectionHead';
import { Portrait } from '@/components/ui/Portrait';

/** About in three lines + portrait + link (research section 38 #7). The timeline lives on /about/. */
export function AboutTeaser({ settings, index = '06 / About' }: { settings: SiteSettings; index?: string }) {
  return (
    <section className="about-teaser wrap" id="about" aria-labelledby="about-h">
      <SectionHead index={index} title="The engineer" accent="behind mkweb-dev" id="about-h" />
      <div className="about-teaser-grid">
        <Portrait sizes="(max-width: 860px) 78vw, 360px" status={availabilityText[settings.availability]} />
        <div className="about-teaser-copy">
          {aboutTeaser.map((line) => (
            <p key={line.slice(0, 20)}>{line}</p>
          ))}
          <p>
            <Link className="btn btn-ghost" href="/about/">
              More about me <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
