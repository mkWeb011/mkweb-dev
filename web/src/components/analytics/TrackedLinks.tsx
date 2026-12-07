'use client';

/**
 * The shared CTA components (research D-07). Every call-to-action on the
 * site is one of these, so every click reaches the dataLayer the same way:
 *   cta_click { cta_id, cta_text, location, target }
 * They render plain <a> tags and work without JavaScript.
 */
import type { ReactNode } from 'react';
import { track } from '@/lib/analytics';
import { callCta, profileUrl, type CallKind } from '@/lib/settings';
import { useSettings } from '@/components/providers/SettingsProvider';
import type { SocialProfile } from '@/site.config';

type Variant = 'primary' | 'ghost' | 'link';

const variantClass: Record<Variant, string> = {
  primary: 'btn btn-primary',
  ghost: 'btn btn-ghost',
  link: 'text-link',
};

interface CtaProps {
  /** Stable id for analytics, e.g. "hero-call", "case-related-service". */
  id: string;
  href: string;
  /** Where on the page: header, hero, inline, footer, menu… */
  location: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  /** Text sent as cta_text when children is not plain text. */
  text?: string;
  /** Event name; cta_click unless it is a LinkedIn link. */
  event?: 'cta_click' | 'linkedin_click';
}

export function Cta({ id, href, location, variant = 'primary', className, children, text, event = 'cta_click' }: CtaProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      className={className ?? variantClass[variant]}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={() =>
        track(event, {
          cta_id: id,
          cta_text: text ?? (typeof children === 'string' ? children : undefined),
          cta_location: location,
          target: href,
        })
      }
    >
      {children}
    </a>
  );
}

interface CallProps {
  location: string;
  kind?: CallKind;
  variant?: Variant;
  className?: string;
}

/** "Book a 20-min call" when a calendar exists, otherwise "Send a project brief". */
export function CallCta({ location, kind = 'intro', variant = 'primary', className }: CallProps) {
  const settings = useSettings();
  const { label, href } = callCta(settings, kind);
  return (
    <Cta id={`${location}-${kind === 'partner' ? 'partner-call' : 'call'}`} href={href} location={location} variant={variant} className={className}>
      {label}
    </Cta>
  );
}

/**
 * The two contact options side by side (research X-01): calendar + brief.
 * Without a calendar only one button is shown, so both never lead to the same place.
 */
export function CtaPair({ location, kind = 'intro' }: { location: string; kind?: CallKind }) {
  const settings = useSettings();
  const { hasCalendar } = callCta(settings, kind);
  return (
    <>
      <CallCta location={location} kind={kind} />
      {hasCalendar && (
        <Cta
          id={`${location}-brief`}
          href={kind === 'partner' ? '/book/?type=agency#brief' : '/book/#brief'}
          location={location}
          variant="ghost"
        >
          {kind === 'partner' ? 'Send an agency brief' : 'Send a project brief'}
        </Cta>
      )}
    </>
  );
}

export function EmailLink({ location, className, children }: { location: string; className?: string; children?: ReactNode }) {
  const { contactEmail } = useSettings();
  return (
    <a
      className={className}
      href={`mailto:${contactEmail}`}
      onClick={() => track('email_click', { cta_location: location })}
    >
      {children ?? contactEmail}
    </a>
  );
}

export function SocialLink({
  network,
  location,
  className,
  children,
}: {
  network: SocialProfile['network'];
  location: string;
  className?: string;
  children?: ReactNode;
}) {
  const href = profileUrl(useSettings(), network);
  if (!href) return null;
  return (
    <Cta
      id={`social-${network}`}
      href={href}
      location={location}
      className={className ?? ''}
      text={network}
      event={network === 'linkedin' ? 'linkedin_click' : 'cta_click'}
    >
      {children ?? network}
    </Cta>
  );
}
