import { profile } from '../data/profile';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export const LIMITS = {
  name: { min: 2, max: 80 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 3000 },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Please enter your full name.';
  else if (name.length < LIMITS.name.min) errors.name = `Name must be at least ${LIMITS.name.min} characters.`;
  else if (name.length > LIMITS.name.max) errors.name = `Name must be at most ${LIMITS.name.max} characters.`;

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email) || email.length > 254) errors.email = 'Please enter a valid email address.';

  if (!subject) errors.subject = 'Please enter a subject.';
  else if (subject.length < LIMITS.subject.min) errors.subject = `Subject must be at least ${LIMITS.subject.min} characters.`;
  else if (subject.length > LIMITS.subject.max) errors.subject = `Subject must be at most ${LIMITS.subject.max} characters.`;

  if (!message) errors.message = 'Please write a message.';
  else if (message.length < LIMITS.message.min) errors.message = `Message must be at least ${LIMITS.message.min} characters.`;
  else if (message.length > LIMITS.message.max) errors.message = `Message must be at most ${LIMITS.message.max} characters.`;

  return errors;
}

/**
 * Real delivery: VITE_CONTACT_ENDPOINT (e.g. Formspree) when configured,
 * otherwise FormSubmit's AJAX endpoint, which e-mails the address in profile.ts.
 * FormSubmit asks the owner to confirm the address once, on the first submission.
 */
export const CONTACT_ENDPOINT: string =
  import.meta.env.VITE_CONTACT_ENDPOINT || `https://formsubmit.co/ajax/${profile.email}`;

export class ContactError extends Error {}

export async function sendContact(values: ContactPayload, signal?: AbortSignal): Promise<void> {
  const body = {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
    _subject: `[Portfolio] ${values.subject.trim()}`,
    _replyto: values.email.trim(),
    _template: 'table',
    _captcha: 'false',
  };

  let response: Response;
  try {
    response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new ContactError('Network error — please check your connection and try again.');
  }

  let data: { success?: boolean | string; message?: string; error?: string } = {};
  try {
    data = await response.json();
  } catch {
    /* some endpoints answer with an empty body */
  }

  const explicitFailure = data.success === false || data.success === 'false';
  if (!response.ok || explicitFailure) {
    // FormSubmit refuses every message until the owner clicks the activation link it e-mailed.
    // Never show that setup message to visitors; point the owner to it in the console instead.
    if (/activat/i.test(data.message ?? '')) {
      console.warn(
        `[contact] FormSubmit is not activated yet for ${profile.email}. Open the "Activate Form" e-mail sent to that address and click the button once.`,
      );
      throw new ContactError('The contact form is temporarily unavailable.');
    }
    throw new ContactError(
      data.message || data.error || `The message could not be sent (error ${response.status}). Please try again later.`,
    );
  }
}
