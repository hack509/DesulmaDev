import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MapPin, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { ContactError, LIMITS, sendContact, validateContact, type ContactErrors, type ContactPayload } from '../lib/contact';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SocialIcon } from '../components/ui/Icon';

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'success' } | { kind: 'error'; message: string };

const EMPTY: ContactPayload = { name: '', email: '', subject: '', message: '' };
/** Bots usually submit instantly; humans need a few seconds. */
const MIN_FILL_MS = 2500;
const COOLDOWN_MS = 30_000;

export function Contact() {
  const [values, setValues] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const startedAt = useRef(0);
  const lastSentAt = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    return () => abortRef.current?.abort();
  }, []);

  const update = (field: keyof ContactPayload) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors(validateContact(next));
    if (status.kind === 'error' || status.kind === 'success') setStatus({ kind: 'idle' });
  };

  const blur = (field: keyof ContactPayload) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact(values));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.kind === 'sending') return;

    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    const firstInvalid = (Object.keys(found) as (keyof ContactPayload)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Spam protection: hidden honeypot field and minimum time on form.
    // Read the DOM too: bots often set .value directly without firing React events.
    const honeyField = formRef.current?.querySelector<HTMLInputElement>('input[name="_honey"]');
    if (honeyField?.value || Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus({ kind: 'error', message: 'Your message could not be verified. Please wait a moment and try again.' });
      return;
    }
    const sinceLast = Date.now() - lastSentAt.current;
    if (sinceLast < COOLDOWN_MS) {
      setStatus({
        kind: 'error',
        message: `Please wait ${Math.ceil((COOLDOWN_MS - sinceLast) / 1000)} seconds before sending another message.`,
      });
      return;
    }

    setStatus({ kind: 'sending' });
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15_000);

    try {
      await sendContact(values, controller.signal);
      lastSentAt.current = Date.now();
      setValues(EMPTY);
      setTouched({});
      setErrors({});
      setStatus({ kind: 'success' });
    } catch (err) {
      const message =
        err instanceof ContactError
          ? err.message
          : err instanceof DOMException && err.name === 'AbortError'
            ? 'The request timed out. Please try again.'
            : 'Something went wrong. Please try again.';
      setStatus({ kind: 'error', message });
    } finally {
      window.clearTimeout(timeout);
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  };

  const fieldError = (field: keyof ContactPayload) => (touched[field] ? errors[field] : undefined);
  const sending = status.kind === 'sending';

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Let's work together"
          description="Have a project, an internship opportunity or a collaboration in mind? Send me a message — I read every one."
        />

        <div className="contact">
          <aside className="contact__info" data-reveal>
            <ul className="contact__list">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    className="contact__item"
                    href={s.href}
                    {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="contact__icon">
                      <SocialIcon icon={s.icon} size={18} />
                    </span>
                    <span className="contact__text">
                      <span className="contact__label">{s.label}</span>
                      <span className="contact__value">{s.display}</span>
                    </span>
                  </a>
                </li>
              ))}
              {profile.phone && (
                <li>
                  <a className="contact__item" href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
                    <span className="contact__icon">
                      <SocialIcon icon="phone" size={18} />
                    </span>
                    <span className="contact__text">
                      <span className="contact__label">Phone</span>
                      <span className="contact__value">{profile.phone}</span>
                    </span>
                  </a>
                </li>
              )}
              <li>
                <div className="contact__item contact__item--static">
                  <span className="contact__icon">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span className="contact__text">
                    <span className="contact__label">Location</span>
                    <span className="contact__value">{profile.location} · Open to remote work</span>
                  </span>
                </div>
              </li>
            </ul>
          </aside>

          <form ref={formRef} className="card contact__form" onSubmit={onSubmit} noValidate aria-describedby="form-hint" data-reveal>
            <p id="form-hint" className="form-hint">
              All fields are required.
            </p>

            <div className="form-row">
              <Field
                id="name"
                label="Full Name"
                error={fieldError('name')}
                input={
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={LIMITS.name.max}
                    value={values.name}
                    onChange={update('name')}
                    onBlur={blur('name')}
                    aria-invalid={!!fieldError('name')}
                    aria-describedby={fieldError('name') ? 'name-error' : undefined}
                    required
                  />
                }
              />
              <Field
                id="email"
                label="Email"
                error={fieldError('email')}
                input={
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={254}
                    value={values.email}
                    onChange={update('email')}
                    onBlur={blur('email')}
                    aria-invalid={!!fieldError('email')}
                    aria-describedby={fieldError('email') ? 'email-error' : undefined}
                    required
                  />
                }
              />
            </div>

            <Field
              id="subject"
              label="Subject"
              error={fieldError('subject')}
              input={
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  maxLength={LIMITS.subject.max}
                  value={values.subject}
                  onChange={update('subject')}
                  onBlur={blur('subject')}
                  aria-invalid={!!fieldError('subject')}
                  aria-describedby={fieldError('subject') ? 'subject-error' : undefined}
                  required
                />
              }
            />

            <Field
              id="message"
              label="Message"
              error={fieldError('message')}
              counter={`${values.message.trim().length}/${LIMITS.message.max}`}
              input={
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  maxLength={LIMITS.message.max}
                  value={values.message}
                  onChange={update('message')}
                  onBlur={blur('message')}
                  aria-invalid={!!fieldError('message')}
                  aria-describedby={['message-counter', fieldError('message') ? 'message-error' : ''].filter(Boolean).join(' ')}
                  required
                />
              }
            />

            {/* Honeypot: invisible to people, tempting for bots. */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="company-website">Leave this field empty</label>
              <input
                id="company-website"
                name="_honey"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </div>

            <button type="submit" className="btn btn--primary btn--block" disabled={sending} aria-busy={sending} data-testid="contact-submit">
              {sending ? <Loader2 size={18} className="spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
              <span>{sending ? 'Sending…' : 'Send Message'}</span>
            </button>

            <div ref={statusRef} tabIndex={-1} className="form-status-wrap" role="status" aria-live="polite" data-testid="contact-status">
              {status.kind === 'success' && (
                <p className="form-status form-status--success">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Thank you! Your message has been received — I will reply as soon as possible.</span>
                </p>
              )}
              {status.kind === 'error' && (
                <p className="form-status form-status--error">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>
                    {status.message} You can also email me directly at{' '}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </span>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  input,
  error,
  counter,
}: {
  id: string;
  label: string;
  input: React.ReactNode;
  error?: string;
  counter?: string;
}) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <div className="field__top">
        <label htmlFor={id} className="field__label">
          {label} <span aria-hidden="true">*</span>
        </label>
        {counter && (
          <span id={`${id}-counter`} className="field__counter">
            {counter}
          </span>
        )}
      </div>
      {input}
      {error && (
        <p id={`${id}-error`} className="field__error">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}
