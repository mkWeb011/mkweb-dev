import type { FaqItem } from '@/lib/schema';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * Accessible accordion: native <details>/<summary> — keyboard and screen
 * readers work without JavaScript. The same items feed FAQPage JSON-LD.
 */
export function Faq({ items, index = '09 / FAQ', id = 'faq' }: { items: FaqItem[]; index?: string; id?: string }) {
  return (
    <section className="faq wrap" id={id} aria-labelledby={`${id}-h`}>
      <SectionHead index={index} title="Questions people" accent="ask first" id={`${id}-h`} />
      <div className="faq-list">
        {items.map((item) => (
          <details key={item.q} className="faq-item">
            <summary>
              <span>{item.q}</span>
              <span className="faq-icon" aria-hidden="true" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
