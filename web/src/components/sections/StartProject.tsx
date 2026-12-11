'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { site } from '@/content/site';
import { tracking } from '@/site.config';
import {
  AUDIENCE_VALUE,
  AUDIT_FORM_NAME,
  INQUIRY_FORM_NAME,
  allInquirySteps,
  auditSteps,
  audienceOf,
  stepsFor,
  type Segment,
} from '@/content/inquiry';
import { getAttribution, track } from '@/lib/analytics';
import { startPageTransition } from '@/lib/transition';
import { CallCta, EmailLink, SocialLink } from '@/components/analytics/TrackedLinks';
import { useSettings } from '@/components/providers/SettingsProvider';
import { Turnstile } from '@/components/form/Turnstile';
import {
  emptyValues,
  encodeInquiry,
  firstInvalidStep,
  summarizeInquiry,
  validateStep,
  type InquiryErrors,
  type InquiryField,
  type InquiryValues,
} from '@/lib/inquiry';
import { SectionHead } from '@/components/ui/SectionHead';
import styles from './StartProject.module.css';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Nothing to subscribe to: the value only changes from server to client. */
const noopSubscribe = () => () => {};

/**
 * "Start a project" — a multi-step brief for people who are not ready for a call.
 *
 * Progressive enhancement:
 *  - Server HTML (no JS): every step is visible, native `required` checks,
 *    the browser POSTs to the Worker, which answers with a redirect to /thank-you/.
 *  - After hydration (`enhanced`): one step at a time, our own validation,
 *    fetch() to the same endpoint asking for JSON, success screen in place.
 * `enhanced` comes from useSyncExternalStore: false on the server and during
 * hydration, true right after, so server and first
 * client render are identical — no hydration mismatch.
 */
export function StartProject({
  formPath = 'book',
  audience,
  index = 'Project brief',
  mode = 'brief',
}: {
  /** 'audit' = the free audit request (master prompt §3): shorter form, inline thank-you. */
  mode?: 'brief' | 'audit';
  /** Reported with form events: which page the form sits on. */
  formPath?: string;
  /** Pre-select step 0 (the white-label page uses 'agency'). Otherwise ?type= in the URL is used. */
  audience?: Segment;
  index?: string;
} = {}) {
  const settings = useSettings();
  /** research section 54: form_id = brief | agency. */
  const isAudit = mode === 'audit';
  const formName = isAudit ? AUDIT_FORM_NAME : INQUIRY_FORM_NAME;
  const formIdForEvents = isAudit ? 'audit' : audience === 'agency' ? 'agency' : 'brief';
  // false on the server and during hydration, true right after it.
  const enhanced = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [current, setCurrent] = useState(0);
  const [values, setValues] = useState<InquiryValues>(() => ({
    ...emptyValues([...allInquirySteps, ...auditSteps]),
    ...(audience ? { audience: AUDIENCE_VALUE[audience] } : {}),
  }));
  const [token, setToken] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0); // new Turnstile widget after a failed send
  const started = useRef(false);
  // /book/?type=agency pre-selects the path (links from the white-label page).
  useEffect(() => {
    if (audience || isAudit) return;
    const type = new URLSearchParams(window.location.search).get('type');
    if (type === 'agency' || type === 'store' || type === 'company' || type === 'saas') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValues((v) => (v.audience ? v : { ...v, audience: AUDIENCE_VALUE[type] }));
    }
  }, [audience, isAudit]);

  // The path (agency / store / company) decides the steps — derived, never stored.
  const steps = isAudit ? auditSteps : stepsFor(values);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [botField, setBotField] = useState('');

  const formId = useId();
  const stepHeadings = useRef<(HTMLLegendElement | null)[]>([]);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false); // skip focusing on the very first render

  // Move focus to the new step's heading so keyboard and screen-reader
  // users continue from the right place (not from the "Next" button).
  useEffect(() => {
    if (!moved.current) return;
    stepHeadings.current[current]?.focus({ preventScroll: false });
  }, [current]);

  useEffect(() => {
    if (status === 'sent') doneHeading.current?.focus();
  }, [status]);

  const step = steps[current]!;
  const isLast = current === steps.length - 1;

  function update(name: string, value: string | string[]) {
    if (!started.current) {
      started.current = true;
      track('form_start', { form_id: formIdForEvents, segment: audienceOf(values), form_path: formPath });
    }
    setValues((v) => ({ ...v, [name]: value }));
    // Clear the error as soon as the user fixes the field.
    if (errors[name]) {
      setErrors((prev) => {
        const rest = { ...prev };
        delete rest[name];
        return rest;
      });
    }
  }

  function toggle(name: string, option: string) {
    const list = (values[name] as string[]) ?? [];
    update(name, list.includes(option) ? list.filter((o) => o !== option) : [...list, option]);
  }

  function focusFirstError(found: InquiryErrors) {
    const first = Object.keys(found)[0];
    if (!first) return;
    // requestAnimationFrame: wait until React has rendered the error state.
    requestAnimationFrame(() => {
      document.querySelector<HTMLElement>(`[data-field="${formId}-${first}"]`)?.focus();
    });
  }

  function goTo(index: number) {
    moved.current = true;
    setCurrent(index);
    track('form_step', { form_id: formIdForEvents, step: index + 1, form_path: formPath });
  }

  function next() {
    const found = validateStep(step, values);
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(found);
    goTo(current + 1);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    if (!enhanced) return; // no JS → let the browser do a normal POST
    event.preventDefault();
    if (!isLast) return next(); // Enter key on an earlier step = "Next"

    const invalid = firstInvalidStep(steps, values);
    if (invalid !== -1) {
      const found = validateStep(steps[invalid]!, values);
      setErrors(found);
      if (invalid !== current) goTo(invalid);
      return focusFirstError(found);
    }

    setStatus('sending');
    try {
      const res = await fetch(site.inquiryEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          // Tells the Worker to answer with JSON instead of a redirect.
          Accept: 'application/json',
        },
        body: encodeInquiry(formName, values, {
          'bot-field': botField,
          'cf-turnstile-response': token ?? '',
          ...getAttribution(),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const type = audienceOf(values);
      // Fired only after the Worker confirmed (res.ok) — never on a failed send.
      track(isAudit ? 'audit_request' : 'brief_submit', {
        form_id: formIdForEvents,
        segment: type,
        budget_band: typeof values.budget === 'string' ? values.budget.split(' / ')[0] : undefined,
        service: Array.isArray(values.needs) ? values.needs[0] : undefined,
        form_path: formPath,
      });
      setStatus('sent');
      // The audit thanks in place (with a booking link); the brief goes to /thank-you/.
      if (!isAudit) startPageTransition({ href: `/thank-you/?type=${type}`, label: 'Thank you' });
    } catch (error) {
      console.warn('[inquiry] send failed:', error);
      setStatus('error');
      setToken(null); // a Turnstile token works once…
      setAttempt((a) => a + 1); // …so render a fresh widget
    }
  }

  const mailto = `mailto:${settings.contactEmail}?subject=${encodeURIComponent('Project inquiry')}&body=${encodeURIComponent(
    summarizeInquiry(steps, values),
  )}`;
  const auditReviewHref = settings.bookingUrlAuditReview ? settings.bookingUrlAuditReview : '/book/#call';

  return (
    <section className={styles.start} id={isAudit ? 'audit-form' : 'brief'} aria-labelledby={`${formId}-h`}>
      <SectionHead
        index={index}
        title={isAudit ? 'Request the' : 'Tell me about the'}
        accent={isAudit ? 'audit' : 'work'}
        aside={isAudit ? '~1 min · written plan in 24–48 hours' : '~2 min · fixed quote within 1 working day'}
        id={`${formId}-h`}
      />

      <div className={`${styles.layout} ${styles.swap}`}>
        {/* ---- Left: progress rail ---------------------------------------- */}
        <aside className={styles.rail} aria-label="Form progress">
          {isAudit ? (
            <p className={styles.lead}>
              Send the URL and the main problem. I review the site and send a written, prioritised plan: what to fix
              first, what it involves and what can wait.
            </p>
          ) : (
          <p className={styles.lead}>
            A short brief instead of a long email. You get a written scope and a fixed price within one working day, or
            questions if something is unclear. No sales sequence.
          </p>
          )}
          {enhanced && status !== 'sent' && (
            <ol className={styles.steps}>
              {steps.map((s, i) => (
                <li key={s.id} className={styles.stepItem} data-state={i < current ? 'done' : i === current ? 'now' : 'next'}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <span>{s.label}</span>
                  {i === current && <span className="sr-only">(current step)</span>}
                </li>
              ))}
            </ol>
          )}
          <PreferToTalk />
        </aside>

        {/* ---- Right: the form -------------------------------------------- */}
        {status === 'sent' && isAudit ? (
          <div className={styles.done} role="status">
            <h3 ref={doneHeading} tabIndex={-1}>
              Got it. <span className="serif">Your plan arrives within 24–48 hours.</span>
            </h3>
            <p>
              Want to talk it through?{' '}
              <a
                href={auditReviewHref}
                onClick={() => track('cta_click', { cta_location: 'audit_thanks', cta_text: 'Book 20 min' })}
              >
                Book 20 min →
              </a>
            </p>
          </div>
        ) : status === 'sent' ? (
          <div className={styles.done} role="status">
            <h3 ref={doneHeading} tabIndex={-1}>
              Thanks{typeof values.name === 'string' && values.name.trim() ? `, ${values.name.trim().split(' ')[0]}` : ''}.{' '}
              <span className="serif">Brief received.</span>
            </h3>
            <p>I&apos;ll read it properly and reply by email with questions and a suggested next step.</p>
            <dl className={styles.summary}>
              {steps.flatMap((s) =>
                s.fields
                  .filter((f) => f.name !== 'message' && f.kind !== 'consent')
                  .map((f) => {
                    const v = values[f.name];
                    const text = Array.isArray(v) ? v.join(', ') : (v ?? '');
                    return text ? (
                      <div key={f.name}>
                        <dt className="mono">{f.label}</dt>
                        <dd>{text}</dd>
                      </div>
                    ) : null;
                  }),
              )}
            </dl>
          </div>
        ) : (
          <form
            className={styles.form}
            name={formName}
            method="POST"
            action={site.inquiryEndpoint}
            noValidate={enhanced}
            onSubmit={submit}
            aria-describedby={enhanced ? `${formId}-progress` : undefined}
          >
            <input type="hidden" name="form-name" value={formName} />
            {/* Honeypot: hidden from people, irresistible to bots. */}
            <p className={styles.honey} aria-hidden="true">
              <label>
                Leave empty
                <input name="bot-field" tabIndex={-1} autoComplete="off" value={botField} onChange={(e) => setBotField(e.target.value)} />
              </label>
            </p>

            {enhanced && (
              <div className={styles.progress} aria-hidden="true">
                <i style={{ transform: `scaleX(${(current + 1) / steps.length})` }} />
              </div>
            )}
            <p id={`${formId}-progress`} className="sr-only" aria-live="polite">
              {enhanced ? `Step ${current + 1} of ${steps.length}: ${step.label}` : ''}
            </p>

            {steps.map((s, i) => (
              <fieldset
                key={s.id}
                className={styles.step}
                hidden={enhanced && i !== current}
                data-active={enhanced && i === current ? '' : undefined}
              >
                <legend
                  className={styles.legend}
                  tabIndex={-1}
                  ref={(el) => {
                    stepHeadings.current[i] = el;
                  }}
                >
                  <span className="mono muted">
                    Step {i + 1} / {steps.length}
                  </span>
                  <span className={styles.stepTitle}>
                    {s.title} <span className="serif">{s.accent}</span>
                  </span>
                </legend>
                {s.fields.map((field) => (
                  <Field
                    key={field.name}
                    field={field}
                    id={`${formId}-${field.name}`}
                    value={values[field.name]}
                    error={errors[field.name]}
                    native={!enhanced}
                    onText={(v) => update(field.name, v)}
                    onToggle={(o) => toggle(field.name, o)}
                  />
                ))}
              </fieldset>
            ))}

            <div className={styles.actions}>
              {enhanced && current > 0 && (
                <button type="button" className="pill" onClick={() => goTo(current - 1)}>
                  ← Back
                </button>
              )}
              {/*
                Different `key`s force React to create a NEW <button> instead of
                turning the clicked type="button" into type="submit" mid-click;
                otherwise the browser would submit the form on the last "Next".
              */}
              {enhanced && !isLast ? (
                <button key="next" type="button" className={styles.primary} onClick={next}>
                  Next: {steps[current + 1]!.label} <span aria-hidden="true">→</span>
                </button>
              ) : (
                <button key="submit" type="submit" className={styles.primary} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : isAudit ? 'Request the free audit' : 'Send the brief'} <span aria-hidden="true">→</span>
                </button>
              )}
            </div>

            {enhanced && isLast && (
              <Turnstile key={attempt} siteKey={tracking.turnstileSiteKey} onToken={setToken} />
            )}

            {status === 'error' && (
              <p className={styles.error} role="alert">
                The {isAudit ? 'request' : 'brief'} didn&apos;t send. My fault, not yours. <a href={mailto}>Send it by email instead</a> (your
                answers are already filled in).
              </p>
            )}
          </form>
        )}

        {/* Phones: the call option comes AFTER the form, not between stepper and questions. */}
        <PreferToTalk mobile />
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------

function PreferToTalk({ mobile = false }: { mobile?: boolean }) {
  const settings = useSettings();
  return (
    <div className={mobile ? styles.altMobile : styles.alt}>
      <span className="mono muted">Prefer to talk?</span>
      {settings.bookingUrlIntro && <CallCta location="brief" />}
      <span className="muted">Usually replies within 4 working hours. {settings.workingHoursText}.</span>
      <EmailLink location="brief" className={styles.altLink} />
      <SocialLink network="linkedin" location="brief" className={styles.altLink}>
        LinkedIn ↗
      </SocialLink>
    </div>
  );
}

/** " *" for required fields (hidden from screen readers — inputs carry `required`
 *  or the error text), "optional" spelled out for the rest. */
function RequiredMark({ required }: { required?: boolean }) {
  return required ? <span aria-hidden="true"> *</span> : <span className={styles.optional}> (optional)</span>;
}

interface FieldProps {
  field: InquiryField;
  id: string;
  value: string | string[] | undefined;
  error: string | undefined;
  /** No JS yet → rely on native `required` validation. */
  native: boolean;
  onText: (value: string) => void;
  onToggle: (option: string) => void;
}

/** One question. Option groups are a fieldset of real radios/checkboxes. */
function Field({ field, id, value, error, native, onText, onToggle }: FieldProps) {
  const hintId = field.hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  if (field.kind === 'single' || field.kind === 'multi') {
    const selected = Array.isArray(value) ? value : value ? [value] : [];
    const type = field.kind === 'single' ? 'radio' : 'checkbox';
    return (
      <fieldset className={styles.group} aria-describedby={describedBy}>
        <legend className={styles.label}>
          {field.label}
          <RequiredMark required={field.required} />
        </legend>
        {field.hint && (
          <p id={hintId} className={styles.hint}>
            {field.hint}
          </p>
        )}
        <div className={styles.options} data-many={field.options.length > 5 ? '' : undefined}>
          {field.options.map((option, i) => {
            const checked = selected.includes(option.value);
            return (
              <label key={option.value} className={styles.option} data-checked={checked ? '' : undefined}>
                <input
                  type={type}
                  name={field.name}
                  value={option.value}
                  checked={checked}
                  // Native fallback: one required radio is enough for the group.
                  required={native && field.required && type === 'radio' && i === 0}
                  data-field={i === 0 ? id : undefined}
                  onChange={() => (type === 'radio' ? onText(option.value) : onToggle(option.value))}
                />
                <span className={styles.optionText}>
                  <span>{option.value}</span>
                  {option.note && <span className={styles.note}>{option.note}</span>}
                </span>
                <span className={styles.tick} aria-hidden="true" />
              </label>
            );
          })}
        </div>
        {error && (
          <p id={errorId} className={styles.fieldError}>
            {error}
          </p>
        )}
      </fieldset>
    );
  }

  if (field.kind === 'consent') {
    return (
      <div className={styles.consent}>
        <label className={styles.consentLabel}>
          <input
            type="checkbox"
            name={field.name}
            value="yes"
            checked={value === 'yes'}
            required={native && field.required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            data-field={id}
            onChange={(e) => onText(e.target.checked ? 'yes' : '')}
          />
          <span>
            {field.label}
            <RequiredMark required={field.required} />
          </span>
        </label>
        {field.link && (
          <a className={styles.consentLink} href={field.link.href} target="_blank" rel="noopener">
            {field.link.text} ↗
          </a>
        )}
        {error && (
          <p id={errorId} className={styles.fieldError}>
            {error}
          </p>
        )}
      </div>
    );
  }

  const common = {
    id,
    name: field.name,
    value: typeof value === 'string' ? value : '',
    required: native && field.required,
    autoComplete: 'autoComplete' in field ? field.autoComplete : undefined,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    'data-field': id,
    placeholder: 'placeholder' in field ? field.placeholder : undefined,
    className: styles.input,
  } as const;

  return (
    <div className={styles.textField}>
      <label htmlFor={id} className={styles.label}>
        {field.label}
        <RequiredMark required={field.required} />
      </label>
      {field.hint && (
        <p id={hintId} className={styles.hint}>
          {field.hint}
        </p>
      )}
      {field.kind === 'textarea' ? (
        <textarea {...common} rows={6} onChange={(e) => onText(e.target.value)} />
      ) : (
        <input
          {...common}
          type={field.kind === 'url' ? 'text' : field.kind}
          inputMode={field.kind === 'url' ? 'url' : undefined}
          onChange={(e) => onText(e.target.value)}
        />
      )}
      {error && (
        <p id={errorId} className={styles.fieldError}>
          {error}
        </p>
      )}
    </div>
  );
}
