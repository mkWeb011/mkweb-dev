'use client';

/**
 * Links that report a click to the dataLayer: booking, email, social.
 * They render plain <a> tags, so they work without JavaScript too.
 */
import type { ReactNode } from 'react';
import { track } from '@/lib/analytics';
import { bookingHref, siteConfig } from '@/site.config';

interface BaseProps {
  /** Where on the site the link sits: header, hero, pricing, thank-you… */
  location: string;
  className?: string;
  children?: ReactNode;
}

export function BookLink({ location, className, children }: BaseProps) {
  const href = bookingHref();
  const external = href.startsWith('http');
  return (
    <a
      className={className}
      href={href}
      // Same tab, as the brief asks: the booking page keeps the UTM trail.
      onClick={() => track('book_call_click', { cta_location: location })}
      data-external={external || undefined}
    >
      {children ?? siteConfig.bookingLabel}
    </a>
  );
}

export function EmailLink({ location, className, children }: BaseProps) {
  return (
    <a className={className} href={`mailto:${siteConfig.email}`} onClick={() => track('email_click', { cta_location: location })}>
      {children ?? siteConfig.email}
    </a>
  );
}

export function SocialLink({
  network,
  href,
  location,
  className,
  children,
}: BaseProps & { network: 'linkedin' | 'github' | 'upwork'; href: string }) {
  if (!href) return null;
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('social_click', { network, cta_location: location })}
    >
      {children}
    </a>
  );
}
