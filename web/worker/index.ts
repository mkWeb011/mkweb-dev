/**
 * Cloudflare Worker for mkweb-dev.com
 *
 * The site itself is the static export in `out/`, served by Cloudflare as
 * static assets (free, unlimited). This Worker runs ONLY for /api/* —
 * see `assets.run_worker_first` in wrangler.jsonc — and has one job:
 * receive the project brief, email it via Resend and (optionally) create a
 * contact + deal in HubSpot.
 *
 *   POST /api/inquiry
 *     Accept: application/json  → { ok: true } | { ok: false, errors }        (fetch from StartProject)
 *     otherwise                  → 303 redirect to /thank-you/?type=…        (no-JS browser form post)
 *
 * Protection: honeypot field + Cloudflare Turnstile (verified here when the
 * TURNSTILE_SECRET_KEY secret is set) + server-side validation.
 * Personal data is never written to logs.
 *
 * Order of side effects: the email is required (no email = error for the
 * visitor, so they can use the mailto fallback). HubSpot runs after a sent
 * email and is best-effort: a CRM outage must never lose a lead that has
 * already reached the inbox.
 */
import { AUDIT_FORM_NAME, INQUIRY_FORM_NAME, audienceOf, audienceStep, auditSteps, stepsFor, type Segment } from '../src/content/inquiry';
import { defaultSettings } from '../src/site.config';
import {
  firstInvalidStep,
  parseAttribution,
  parseInquiry,
  summarizeInquiry,
  validateStep,
  type InquiryStep,
  type InquiryValues,
} from '../src/lib/inquiry';

/** Bindings and settings — `vars` in wrangler.jsonc, secrets in the dashboard. */
export interface Env {
  /** Static files from `out/` (assets.binding in wrangler.jsonc). */
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** Secret: Resend API key. Never in code or wrangler.jsonc. */
  RESEND_API_KEY?: string;
  /** Where briefs are delivered. */
  INQUIRY_TO: string;
  /** Sender on your verified Resend domain, e.g. "mkweb-dev <inquiry@mkweb-dev.com>". */
  INQUIRY_FROM: string;
  /** Secret: Turnstile secret key. Unset → Turnstile is not checked (local dev). */
  TURNSTILE_SECRET_KEY?: string;
  /** Secret: HubSpot private-app token (scopes: crm.objects.contacts.write, crm.objects.deals.write). Unset → no CRM. */
  HUBSPOT_TOKEN?: string;
  /** Deal stage id for new briefs. Default: first stage of HubSpot's default pipeline. */
  HUBSPOT_DEAL_STAGE?: string;
  /** Deal stage id for "Call booked" (Cal.com webhook). Unset → the contact is updated, no deal stage change. */
  HUBSPOT_STAGE_CALL_BOOKED?: string;
  /** "off" → send standard HubSpot properties only (before the custom ones exist). */
  HUBSPOT_CUSTOM_PROPS?: string;
  /** Secret: Cal.com webhook signing secret. Unset → /api/cal-booking answers 404. */
  CAL_WEBHOOK_SECRET?: string;
  /**
   * v1.8.1 — the simple HubSpot path (no token): a HubSpot form receives every lead.
   * Portal ID = the number in your HubSpot URL; Form ID = the form's GUID. Not secrets.
   * Used when HUBSPOT_TOKEN is not set. Creates or updates the contact; deals are made by hand.
   */
  HUBSPOT_PORTAL_ID?: string;
  HUBSPOT_FORM_ID?: string;
  /** Forms API host. Default api.hsforms.com; EU-hosted accounts may need api-eu1.hsforms.com. */
  HUBSPOT_FORMS_HOST?: string;
  /** Optional Workers rate-limit binding (wrangler.jsonc "ratelimits"). Unset → no limit (WAF rule still applies). */
  RATE_LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

/** Which form sent the lead. */
export type LeadKind = 'brief' | 'audit';

export interface Lead {
  kind?: LeadKind;
  values: InquiryValues;
  segment: Segment;
  attribution: Record<string, string>;
  summary: string;
}

export type ForwardLead = (lead: Lead, env: Env) => Promise<void>;

export type VerifyHuman = (token: string, secret: string, ip: string | null) => Promise<boolean>;

export interface Email {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  text: string;
}

export type SendEmail = (email: Email, env: Env) => Promise<void>;

/** Anything bigger than this is not a project brief. */
const MAX_BODY_BYTES = 32 * 1024;

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/inquiry' || pathname === '/api/inquiry/') {
      return handleInquiry(request, env);
    }
    if (pathname === '/api/cal-booking' || pathname === '/api/cal-booking/') {
      return handleCalBooking(request, env);
    }
    if (pathname.startsWith('/api/')) {
      return json({ ok: false, error: 'Not found' }, 404);
    }
    // Not reached in production (run_worker_first only covers /api/*),
    // but keeps `wrangler dev` and future routes safe.
    return env.ASSETS.fetch(request);
  },
};

export default worker;

/**
 * The whole request → response flow. `send` is injectable so tests can
 * replace Resend with a fake and inspect the email instead of sending it.
 */
export async function handleInquiry(
  request: Request,
  env: Env,
  send: SendEmail = sendWithResend,
  verifyHuman: VerifyHuman = verifyTurnstile,
  forward: ForwardLead = defaultForward,
): Promise<Response> {
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');

  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed' }, 405, { Allow: 'POST' });
  }
  const length = Number(request.headers.get('Content-Length') ?? '0');
  if (length > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Too large' }, 413);
  }

  // Optional per-IP limit (the WAF rate-limiting rule in docs/security.md is the main guard).
  if (env.RATE_LIMITER) {
    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    const { success: allowed } = await env.RATE_LIMITER.limit({ key: `inquiry:${ip}` });
    if (!allowed) {
      return wantsJson ? json({ ok: false, error: 'Too many requests' }, 429) : html('Too many requests. Please try again in a minute.', 429);
    }
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: 'Expected form data' }, 400);
  }

  // Honeypot: people never see this field, bots fill everything.
  // Pretend success so the bot learns nothing — but send nothing.
  const bot = form.get('bot-field');
  if (typeof bot === 'string' && bot.trim() !== '') {
    return success(wantsJson, 'company');
  }

  // Same rules as the browser — imported from the same file.
  // The free audit (form-name=audit-request) has its own steps; for the brief,
  // step 0 (agency, store or company) decides which steps the rest must follow.
  const kind: LeadKind = form.get('form-name') === AUDIT_FORM_NAME ? 'audit' : 'brief';
  const steps = kind === 'audit' ? auditSteps : stepsFor(parseInquiry([audienceStep], form));
  const values = parseInquiry(steps, form);
  const invalid = firstInvalidStep(steps, values);
  if (invalid !== -1) {
    const errors = validateStep(steps[invalid]!, values);
    return wantsJson
      ? json({ ok: false, step: invalid, errors }, 422)
      : html('Some answers are missing. Please go back and complete the form.', 422);
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const token = form.get('cf-turnstile-response');
    const human = await verifyHuman(
      typeof token === 'string' ? token : '',
      env.TURNSTILE_SECRET_KEY,
      request.headers.get('CF-Connecting-IP'),
    );
    if (!human) {
      return wantsJson
        ? json({ ok: false, error: 'Verification failed' }, 403)
        : html('The security check failed. Please go back and try again.', 403);
    }
  }

  const attribution = parseAttribution(form);
  try {
    await send(buildEmail(values, env, steps, attribution, kind), env);
  } catch (error) {
    // The error text, never the form data (it holds personal details).
    console.error('[inquiry] email failed:', error instanceof Error ? error.message : 'unknown');
    return wantsJson
      ? json({ ok: false, error: 'Could not send' }, 502)
      : html(`The brief could not be sent. Please email ${defaultSettings.contactEmail} instead.`, 502);
  }

  if (hubspotEnabled(env)) {
    try {
      await forward(
        { kind, values, segment: audienceOf(values), attribution, summary: summarizeInquiry(steps, values) },
        env,
      );
    } catch (error) {
      console.error('[inquiry] HubSpot failed:', error instanceof Error ? error.message : 'unknown');
    }
  }

  return success(wantsJson, kind === 'audit' ? 'audit' : audienceOf(values));
}

/** Plain-text email: easy to read on a phone, impossible to break with HTML injection. */
export function buildEmail(
  values: InquiryValues,
  env: Env,
  steps: InquiryStep[] = stepsFor(values),
  attribution: Record<string, string> = {},
  kind: LeadKind = 'brief',
): Email {
  const text = (name: string) => {
    const v = values[name];
    return Array.isArray(v) ? v.join(', ') : (v ?? '');
  };
  const name = text('name');
  const services = text('needs');
  return {
    from: env.INQUIRY_FROM,
    to: [env.INQUIRY_TO],
    // "Reply" in your mail app goes straight to the client.
    reply_to: text('email'),
    subject: (kind === 'audit'
      ? `New free audit request: ${name} — ${text('currentSite')}`
      : `New ${audienceOf(values)} brief: ${name}${services ? ` — ${services}` : ''}`
    ).slice(0, 180),
    text: [
      kind === 'audit' ? `New "${AUDIT_FORM_NAME}" (free audit) from mkweb-dev.com` : `New "${INQUIRY_FORM_NAME}" brief from mkweb-dev.com`,
      '',
      summarizeInquiry(steps, { ...values, message: '' }),
      '',
      'Message:',
      text('message'),
      ...(Object.keys(attribution).length
        ? ['', 'Source:', ...Object.entries(attribution).map(([k, v]) => `${k}: ${v}`)]
        : []),
    ].join('\n'),
  };
}

/** Resend REST API — one POST, no SDK needed. */
export const sendWithResend: SendEmail = async (email, env) => {
  if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(email),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
};

/** Pure: the HubSpot request bodies for one lead (tested). Standard properties only. */
/** HubSpot lead_source values (custom dropdown property, see docs/hubspot-setup.md). */
export const LEAD_SOURCE = { brief: 'brief', audit: 'free_audit', call: 'cal_booking' } as const;

/**
 * Pure: the HubSpot request bodies for one lead (tested).
 * `contact` carries the custom properties (lead_source, client_type,
 * budget_band, utm_*); `contactStandard` is the fallback with standard
 * properties only, used when HubSpot answers 400 (custom properties missing).
 */
export function hubspotPayloads(lead: Lead, stage: string) {
  const text = (name: string) => {
    const v = lead.values[name];
    return Array.isArray(v) ? v.join(', ') : (v ?? '');
  };
  const [first, ...rest] = text('name').trim().split(/\s+/);
  const site = text('currentSite');
  const contact = {
    properties: {
      email: text('email'),
      firstname: first ?? '',
      lastname: rest.join(' '),
      company: text('company'),
      ...(site ? { website: site } : {}),
    },
  };
  const custom: Record<string, string> = {
    lead_source: LEAD_SOURCE[lead.kind ?? 'brief'],
    client_type: lead.segment,
  };
  // v1.8.2: bands show USD / EUR / GBP; the CRM keeps the USD part so reports stay comparable.
  if (text('budget')) custom.budget_band = text('budget').split(' / ')[0]!;
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign'] as const) {
    if (lead.attribution[key]) custom[key] = lead.attribution[key]!;
  }
  const contactStandard = contact;
  const contactFull = { properties: { ...contact.properties, ...custom } };
  const source = Object.entries(lead.attribution)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
  const deal = {
    properties: {
      dealname: `${text('company') || text('name')} — ${lead.kind === 'audit' ? 'free audit' : `${lead.segment} brief`}`.slice(0, 200),
      pipeline: 'default',
      dealstage: stage,
      description: [
        `Lead source: ${LEAD_SOURCE[lead.kind ?? 'brief']}`,
        `Segment: ${lead.segment}`,
        `Budget: ${text('budget') || '—'}`,
        `Service: ${text('needs') || text('problem') || '—'}`,
        `How found: ${text('howFound') || '—'}`,
        '',
        lead.summary,
        ...(source ? ['', 'Source:', source] : []),
      ].join('\n'),
    },
  };
  return { contact: contactFull, contactStandard, deal };
}

/** HubSpot CRM v3: upsert the contact (409 = already exists), then a deal associated with it. */
export const forwardToHubSpot: ForwardLead = async (lead, env) => {
  const headers = { Authorization: `Bearer ${env.HUBSPOT_TOKEN}`, 'Content-Type': 'application/json' };
  const { contact, contactStandard, deal } = hubspotPayloads(lead, env.HUBSPOT_DEAL_STAGE || 'appointmentscheduled');
  const api = 'https://api.hubapi.com/crm/v3/objects';
  const useCustom = env.HUBSPOT_CUSTOM_PROPS !== 'off';

  let res = await fetch(`${api}/contacts`, { method: 'POST', headers, body: JSON.stringify(useCustom ? contact : contactStandard) });
  if (res.status === 400 && useCustom) {
    // A custom property does not exist yet → retry with standard properties only.
    console.warn('[hubspot] custom properties rejected, retrying with standard ones');
    res = await fetch(`${api}/contacts`, { method: 'POST', headers, body: JSON.stringify(contactStandard) });
  }
  let contactId: string | undefined;
  if (res.status === 409) {
    // "Contact already exists. Existing ID: 123"
    contactId = /Existing ID: (\d+)/.exec(await res.text())?.[1];
  } else if (res.ok) {
    contactId = ((await res.json()) as { id?: string }).id;
  } else {
    throw new Error(`contact ${res.status}`);
  }

  res = await fetch(`${api}/deals`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      ...deal,
      ...(contactId
        ? { associations: [{ to: { id: contactId }, types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 3 }] }] }
        : {}),
    }),
  });
  if (!res.ok) throw new Error(`deal ${res.status}`);
};

// ---------------------------------------------------------------------------

function success(wantsJson: boolean, type: Segment | 'audit'): Response {
  return wantsJson
    ? json({ ok: true }, 200)
    : new Response(null, { status: 303, headers: { Location: `/thank-you/?type=${type}` } });
}

/** Turnstile siteverify — fails closed (no answer = not human). */
export const verifyTurnstile: VerifyHuman = async (token, secret, ip) => {
  if (!token || token.length > 2048) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { success?: unknown };
    return data.success === true;
  } catch {
    return false;
  }
};

function json(body: unknown, status: number, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  });
}

function html(message: string, status: number): Response {
  const page = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Start a project</title><body style="font:18px/1.5 system-ui;background:#131313;color:#f2efe9;padding:10vh 8vw"><p>${message}</p><p><a style="color:#9cc2ff" href="/book/#brief">Back to the form</a></p>`;
  return new Response(page, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

// ---------------------------------------------------------------------------
// Cal.com webhook → email + HubSpot "Call booked" (master prompt §4)
// Cal.com → Settings → Developer → Webhooks: URL https://mkweb-dev.com/api/cal-booking,
// trigger BOOKING_CREATED, secret = CAL_WEBHOOK_SECRET. Cal.com signs the raw body
// with HMAC-SHA256 in the X-Cal-Signature-256 header (hex).
// ---------------------------------------------------------------------------

/** Pure: constant-time comparison of two hex strings. */
export function safeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function hmacHex(secret: string, body: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export interface CalBooking {
  name: string;
  email: string;
  eventType: string;
  start: string;
}

/** Pure: the fields we need from a Cal.com BOOKING_CREATED payload (null for anything else). */
export function parseCalBooking(data: unknown): CalBooking | null {
  if (!data || typeof data !== 'object') return null;
  const d = data as { triggerEvent?: unknown; payload?: Record<string, unknown> };
  if (d.triggerEvent !== 'BOOKING_CREATED' || !d.payload) return null;
  const p = d.payload;
  const attendees = Array.isArray(p.attendees) ? (p.attendees as Array<Record<string, unknown>>) : [];
  const first = attendees[0] ?? {};
  const str = (v: unknown) => (typeof v === 'string' ? v.slice(0, 200) : '');
  const email = str(first.email);
  if (!email) return null;
  return { name: str(first.name), email, eventType: str(p.type) || str(p.eventTitle) || str(p.title), start: str(p.startTime) };
}

export type ForwardBooking = (booking: CalBooking, env: Env) => Promise<void>;

export async function handleCalBooking(
  request: Request,
  env: Env,
  send: SendEmail = sendWithResend,
  forward: ForwardBooking = defaultBookingForward,
): Promise<Response> {
  if (!env.CAL_WEBHOOK_SECRET) return json({ ok: false, error: 'Not found' }, 404);
  if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405, { Allow: 'POST' });
  const body = await request.text();
  if (body.length > MAX_BODY_BYTES * 2) return json({ ok: false, error: 'Too large' }, 413);
  const signature = (request.headers.get('X-Cal-Signature-256') ?? '').toLowerCase();
  if (!safeEqualHex(signature, await hmacHex(env.CAL_WEBHOOK_SECRET, body))) {
    return json({ ok: false, error: 'Bad signature' }, 401);
  }
  let booking: CalBooking | null = null;
  try {
    booking = parseCalBooking(JSON.parse(body));
  } catch {
    return json({ ok: false, error: 'Bad JSON' }, 400);
  }
  if (!booking) return json({ ok: true, ignored: true }, 200); // other triggers (cancel, ping…)

  const notice = (subject: string, lines: string[]): Email => ({
    from: env.INQUIRY_FROM,
    to: [env.INQUIRY_TO],
    reply_to: booking!.email,
    subject: subject.slice(0, 180),
    text: lines.join('\n'),
  });

  try {
    await send(notice(`Call booked: ${booking.name} — ${booking.eventType}`, [
      'New Cal.com booking from mkweb-dev.com',
      '',
      `Name: ${booking.name}`,
      `Email: ${booking.email}`,
      `Event: ${booking.eventType}`,
      `Start: ${booking.start}`,
    ]), env);
  } catch (error) {
    console.error('[cal] email failed:', error instanceof Error ? error.message : 'unknown');
  }

  if (hubspotEnabled(env)) {
    // One retry, then an alert email so a booking is never silently lost.
    let lastError = '';
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        await forward(booking, env);
        lastError = '';
        break;
      } catch (error) {
        lastError = error instanceof Error ? error.message : 'unknown';
      }
    }
    if (lastError) {
      console.error('[cal] HubSpot failed:', lastError);
      try {
        await send(notice(`ALERT: HubSpot sync failed for ${booking.email}`, [
          'The Cal.com booking was received but could not be written to HubSpot.',
          `Error: ${lastError}`,
          'Add the contact by hand: ' + booking.email,
        ]), env);
      } catch {
        /* nothing left to try — the log line above remains */
      }
    }
  }
  return json({ ok: true }, 200);
}

/** Upsert the contact with lead_source=cal_booking; move its newest deal to "Call booked" when configured. */
export const forwardBookingToHubSpot: ForwardBooking = async (booking, env) => {
  const headers = { Authorization: `Bearer ${env.HUBSPOT_TOKEN}`, 'Content-Type': 'application/json' };
  const api = 'https://api.hubapi.com/crm/v3/objects';
  const [first, ...rest] = booking.name.trim().split(/\s+/);
  const standard = { email: booking.email, firstname: first ?? '', lastname: rest.join(' ') };
  const body = (props: Record<string, string>) => JSON.stringify({ properties: props });
  let res = await fetch(`${api}/contacts`, { method: 'POST', headers, body: body({ ...standard, lead_source: LEAD_SOURCE.call }) });
  if (res.status === 400) res = await fetch(`${api}/contacts`, { method: 'POST', headers, body: body(standard) });
  let contactId: string | undefined;
  if (res.status === 409) contactId = /Existing ID: (\d+)/.exec(await res.text())?.[1];
  else if (res.ok) contactId = ((await res.json()) as { id?: string }).id;
  else throw new Error(`contact ${res.status}`);

  if (!env.HUBSPOT_STAGE_CALL_BOOKED || !contactId) return;
  const assoc = await fetch(`https://api.hubapi.com/crm/v4/objects/contacts/${contactId}/associations/deals`, { headers });
  const deals = assoc.ok ? (((await assoc.json()) as { results?: Array<{ toObjectId?: number | string }> }).results ?? []) : [];
  const dealId = deals.map((d) => String(d.toObjectId ?? '')).filter(Boolean).sort((a, b) => Number(b) - Number(a))[0];
  if (dealId) {
    res = await fetch(`${api}/deals/${dealId}`, { method: 'PATCH', headers, body: body({ dealstage: env.HUBSPOT_STAGE_CALL_BOOKED }) });
  } else {
    res = await fetch(`${api}/deals`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        properties: { dealname: `${booking.name || booking.email} — call booked`, pipeline: 'default', dealstage: env.HUBSPOT_STAGE_CALL_BOOKED },
        associations: [{ to: { id: contactId }, types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 3 }] }],
      }),
    });
  }
  if (!res.ok) throw new Error(`deal ${res.status}`);
};

// ---------------------------------------------------------------------------
// HubSpot without a token (v1.8.1): the Forms API.
// HubSpot stopped creating new legacy private apps in autumn 2026, and a token
// now needs a CLI-built app. A HubSpot form needs no token at all, so it is the
// default way in; set HUBSPOT_TOKEN later to switch to the full CRM API (deals).
// ---------------------------------------------------------------------------

/** HubSpot is on when there is a token or a form. */
export function hubspotEnabled(env: Env): boolean {
  return Boolean(env.HUBSPOT_TOKEN || (env.HUBSPOT_PORTAL_ID && env.HUBSPOT_FORM_ID));
}

/** Pure: the Forms API body for one lead (tested). Only non-empty fields are sent. */
export function hubspotFormPayload(lead: Lead) {
  const { contact } = hubspotPayloads(lead, '');
  const props: Record<string, string> = { ...(contact.properties as Record<string, string>) };
  const message = Array.isArray(lead.values.message) ? lead.values.message.join(', ') : (lead.values.message ?? '');
  if (message.trim()) props.message = message.trim().slice(0, 5000);
  const page = lead.kind === 'audit' ? 'technical-audit' : 'book';
  return {
    fields: Object.entries(props)
      .filter(([, v]) => typeof v === 'string' && v.trim() !== '')
      .map(([name, value]) => ({ objectTypeId: '0-1', name, value })),
    context: { pageUri: `https://mkweb-dev.com/${page}/`, pageName: lead.kind === 'audit' ? 'Free audit' : 'Project brief' },
  };
}

async function submitHubSpotForm(env: Env, body: unknown): Promise<void> {
  const host = env.HUBSPOT_FORMS_HOST || 'api.hsforms.com';
  const res = await fetch(`https://${host}/submissions/v3/integration/submit/${env.HUBSPOT_PORTAL_ID}/${env.HUBSPOT_FORM_ID}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`form ${res.status}: ${(await res.text()).slice(0, 200)}`);
}

export const forwardToHubSpotForm: ForwardLead = (lead, env) => submitHubSpotForm(env, hubspotFormPayload(lead));

export const forwardBookingToHubSpotForm: ForwardBooking = (booking, env) => {
  const [first, ...rest] = booking.name.trim().split(/\s+/);
  const props: Record<string, string> = { email: booking.email, firstname: first ?? '', lastname: rest.join(' '), lead_source: LEAD_SOURCE.call };
  return submitHubSpotForm(env, {
    fields: Object.entries(props)
      .filter(([, v]) => v)
      .map(([name, value]) => ({ objectTypeId: '0-1', name, value })),
    context: { pageUri: 'https://mkweb-dev.com/book/', pageName: `Call booked: ${booking.eventType}` },
  });
};

/** Token → CRM API (contact + deal); no token → the form. */
const defaultForward: ForwardLead = (lead, env) => (env.HUBSPOT_TOKEN ? forwardToHubSpot(lead, env) : forwardToHubSpotForm(lead, env));
const defaultBookingForward: ForwardBooking = (b, env) =>
  env.HUBSPOT_TOKEN ? forwardBookingToHubSpot(b, env) : forwardBookingToHubSpotForm(b, env);
