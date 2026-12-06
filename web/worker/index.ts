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
import { INQUIRY_FORM_NAME, audienceOf, audienceStep, stepsFor, type Segment } from '../src/content/inquiry';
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
}

export interface Lead {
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
  forward: ForwardLead = forwardToHubSpot,
): Promise<Response> {
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');

  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed' }, 405, { Allow: 'POST' });
  }
  const length = Number(request.headers.get('Content-Length') ?? '0');
  if (length > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Too large' }, 413);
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
  // Step 0 (agency, store or company) decides which steps the rest must follow.
  const audience = parseInquiry([audienceStep], form);
  const steps = stepsFor(audience);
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
    await send(buildEmail(values, env, steps, attribution), env);
  } catch (error) {
    // The error text, never the form data (it holds personal details).
    console.error('[inquiry] email failed:', error instanceof Error ? error.message : 'unknown');
    return wantsJson
      ? json({ ok: false, error: 'Could not send' }, 502)
      : html(`The brief could not be sent. Please email ${defaultSettings.contactEmail} instead.`, 502);
  }

  if (env.HUBSPOT_TOKEN) {
    try {
      await forward(
        { values, segment: audienceOf(values), attribution, summary: summarizeInquiry(steps, values) },
        env,
      );
    } catch (error) {
      console.error('[inquiry] HubSpot failed:', error instanceof Error ? error.message : 'unknown');
    }
  }

  return success(wantsJson, audienceOf(values));
}

/** Plain-text email: easy to read on a phone, impossible to break with HTML injection. */
export function buildEmail(
  values: InquiryValues,
  env: Env,
  steps: InquiryStep[] = stepsFor(values),
  attribution: Record<string, string> = {},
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
    subject: `New ${audienceOf(values)} brief: ${name}${services ? ` — ${services}` : ''}`.slice(0, 180),
    text: [
      `New "${INQUIRY_FORM_NAME}" brief from mkweb-dev.com`,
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
  const source = Object.entries(lead.attribution)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
  const deal = {
    properties: {
      dealname: `${text('company') || text('name')} — ${lead.segment} brief`.slice(0, 200),
      pipeline: 'default',
      dealstage: stage,
      description: [
        `Segment: ${lead.segment}`,
        `Budget: ${text('budget') || '—'}`,
        `Service: ${text('needs') || '—'}`,
        `How found: ${text('howFound') || '—'}`,
        '',
        lead.summary,
        ...(source ? ['', 'Source:', source] : []),
      ].join('\n'),
    },
  };
  return { contact, deal };
}

/** HubSpot CRM v3: upsert the contact (409 = already exists), then a deal associated with it. */
export const forwardToHubSpot: ForwardLead = async (lead, env) => {
  const headers = { Authorization: `Bearer ${env.HUBSPOT_TOKEN}`, 'Content-Type': 'application/json' };
  const { contact, deal } = hubspotPayloads(lead, env.HUBSPOT_DEAL_STAGE || 'appointmentscheduled');
  const api = 'https://api.hubapi.com/crm/v3/objects';

  let res = await fetch(`${api}/contacts`, { method: 'POST', headers, body: JSON.stringify(contact) });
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

function success(wantsJson: boolean, type: Segment): Response {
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
