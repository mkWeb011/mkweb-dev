'use client';

import { useSyncExternalStore } from 'react';
import { useSettings } from '@/components/providers/SettingsProvider';
import { Cta } from '@/components/analytics/TrackedLinks';
import { formatOfferDate, isAuditFree } from '@/lib/settings';

const noopSubscribe = () => () => {};
const BUILD_TIME = process.env.NEXT_PUBLIC_BUILD_TIME;

/** Text shown when the free campaign is over and no price is set (master prompt §3). */
export const PAID_PRICE_FALLBACK = 'Fixed price, quoted within 1 working day';

/**
 * Is the free audit campaign running? Static HTML is built once, so:
 * SSR + hydration use the build time (identical on both sides → no mismatch),
 * then the visitor's clock takes over. After `freeUntil` (or at 0 slots) every
 * free-audit mention switches to the paid version without a rebuild.
 */
export function useAuditFree(): boolean {
  const { auditOffer } = useSettings();
  return useSyncExternalStore(
    noopSubscribe,
    () => isAuditFree(auditOffer, new Date()),
    () => isAuditFree(auditOffer, BUILD_TIME ? new Date(BUILD_TIME) : new Date()),
  );
}

/** Secondary CTA used in the hero, service pages and the white-label page. */
export function AuditCta({ location, variant = 'ghost' }: { location: string; variant?: 'primary' | 'ghost' }) {
  const free = useAuditFree();
  return (
    <Cta id={`${location}-audit`} href="/technical-audit/" location={location} variant={variant}>
      {free ? 'Get a free audit' : 'Get a technical audit'}
    </Cta>
  );
}

/** "Free until 21 December 2026 · 10 audits in this round" or the paid line. */
export function AuditOfferLine({ className = 'mono muted' }: { className?: string }) {
  const { auditOffer } = useSettings();
  const free = useAuditFree();
  return (
    <p className={className} data-audit-state={free ? 'free' : 'paid'}>
      {free
        ? `Free until ${formatOfferDate(auditOffer.freeUntil)} · ${auditOffer.slotsRemaining} ${auditOffer.slotsRemaining === 1 ? 'audit' : 'audits'} in this round`
        : auditOffer.paidPrice || PAID_PRICE_FALLBACK}
    </p>
  );
}

/** H1 of /technical-audit/ — the offer is the headline while it runs. */
export function AuditHeadline({ paidTitle }: { paidTitle: string }) {
  const free = useAuditFree();
  return free ? (
    <h1>
      Free WordPress &amp; WooCommerce audit <span className="serif">with a written plan in 24–48 hours.</span>
    </h1>
  ) : (
    <h1>{paidTitle}</h1>
  );
}

/** Lead paragraph of /technical-audit/: the free offer while it runs, the approved service text after. */
export function AuditLead({ paidText }: { paidText: string }) {
  const free = useAuditFree();
  return (
    <p className="page-lead answer-first">
      {free
        ? 'For a limited round the audit is free. Send your URL and the main problem; within 24–48 hours you get a written, prioritised plan covering performance, accessibility, code and plugin health, security basics and tracking, yours to use with any developer. No obligation.'
        : paidText}
    </p>
  );
}

/** Primary CTA on the audit page. */
export function AuditRequestCta({ location }: { location: string }) {
  const free = useAuditFree();
  return (
    <Cta id={`${location}-request`} href="#audit-form" location={location}>
      {free ? 'Request the free audit' : 'Request an audit'}
    </Cta>
  );
}

/**
 * Promo block for service pages, white-label and WooCommerce (internal link
 * to the audit, master prompt §6). Free campaign → the offer; after it → a
 * plain link to the paid audit, so the internal link never disappears.
 */
export function AuditPromo({ location, text }: { location: string; text: string }) {
  const free = useAuditFree();
  return (
    <aside className="audit-promo wrap" aria-label={free ? 'Free audit offer' : 'Technical audit'} data-audit-state={free ? 'free' : 'paid'}>
      <div>
        <p className="mono muted">{free ? 'Free audit · limited round' : 'Not sure where to start?'}</p>
        <p className="audit-promo-text">{text}</p>
        {free && <AuditOfferLine />}
      </div>
      <Cta id={`${location}-audit-promo`} href="/technical-audit/" location={location} variant="ghost">
        {free ? 'Get a free audit' : 'See the technical audit'}
      </Cta>
    </aside>
  );
}
