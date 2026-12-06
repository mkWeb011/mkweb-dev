import { testimonials, upworkContracts } from '@/content/home';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * What people said — quoted word for word, with the source on every card.
 * Upwork cards carry an "Upwork" source badge in the bottom-right corner.
 * (A text badge, not Upwork's logo file: drop an official SVG into
 * public/brands/upwork.svg and swap it in if you want the mark itself.)
 */
/** Hidden until there are at least two quotes (research D-27). */
export function Testimonials({ index = '07 / Feedback' }: { index?: string }) {
  if (testimonials.length < 2) return null;
  return (
    <section className="voices wrap" id="feedback" aria-labelledby="voices-h">
      <SectionHead index={index} title="What clients and" accent="colleagues say" aside="Upwork · LinkedIn" id="voices-h" />
      <div className="voices-grid">
        {testimonials.map((t) => (
          <figure key={t.quote.slice(0, 40)} className={`voice voice-${t.source}`}>
            {t.rating && (
              <p className="voice-stars" aria-label={`${t.rating.toFixed(1)} out of 5`}>
                <span aria-hidden="true">★★★★★</span> <span className="mono">{t.rating.toFixed(1)}</span>
              </p>
            )}
            <blockquote>
              <p>“{t.quote}”</p>
            </blockquote>
            <figcaption>
              <b>{t.author}</b>
              <span className="mono muted">
                {t.context} · {t.date}
              </span>
            </figcaption>
            <span className={`source-badge source-${t.source}`}>{t.source === 'upwork' ? 'Upwork' : 'LinkedIn'}</span>
          </figure>
        ))}
      </div>
      <div className="voices-contracts">
        <p className="mono muted">Recent Upwork contracts · all rated 5.0</p>
        <ul>
          {upworkContracts.map((c) => (
            <li key={c.title}>
              <span>{c.title}</span>
              <span className="mono muted">{c.date}</span>
            </li>
          ))}
        </ul>
        <span className="source-badge source-upwork">Upwork</span>
      </div>
    </section>
  );
}
