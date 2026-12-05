import { proofStrip } from '@/content/home';

/** Job: instant credibility. No client logos until permission is confirmed. */
export function ProofStrip() {
  return (
    <section className="proof wrap" aria-label="Experience at a glance">
      <ul className="mono">
        {proofStrip.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
