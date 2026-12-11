'use client';

import type { ReactNode } from 'react';
import { SocialLink } from '@/components/analytics/TrackedLinks';
import type { SocialProfile } from '@/site.config';

/**
 * Social profiles as a thin vertical rail on the right edge, next to the
 * scrollbar (v1.8.2). Desktop only; on smaller screens the footer carries
 * the same links. Each link is tracked like every other CTA (SocialLink).
 * Icons are simple monoline marks drawn for this site, in currentColor.
 */
const ICONS: Partial<Record<SocialProfile['network'], { label: string; icon: ReactNode }>> = {
  linkedin: {
    label: 'LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7.5 10.5v6M7.5 7.5v.01M11.5 16.5v-6M11.5 13.2c0-1.6 1-2.7 2.5-2.7s2.5 1 2.5 2.7v3.3" />
      </svg>
    ),
  },
  github: {
    label: 'GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    ),
  },
  wordpress: {
    label: 'WordPress.org',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M5.5 8.5h4M14 8.5h4.5M7 8.5l3.6 10M12.4 8.5l3.4 9.6 2.7-7.6M10.4 13.6 12.4 8.5" />
      </svg>
    ),
  },
  upwork: {
    label: 'Upwork',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6v5a3.5 3.5 0 0 0 7 0V6M10 11c1 3 2.6 4.5 4.6 4.5a3.5 3.5 0 1 0 0-7C12.4 8.5 11 10.6 10.4 13l-1.6 6" />
      </svg>
    ),
  },
};

const ORDER: SocialProfile['network'][] = ['linkedin', 'github', 'wordpress', 'upwork'];

export function SocialRail() {
  return (
    <nav className="social-rail" aria-label="Profiles">
      <ul>
        {ORDER.map((network) => {
          const item = ICONS[network]!;
          return (
            <li key={network}>
              <SocialLink network={network} location="social-rail">
                {item.icon}
                <span className="rail-tip">{item.label}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </SocialLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
