import { useState } from 'react';
import Icon from '../ui/Icon.jsx';
import { CONTACT_REASONS } from '../../data/contact.js';
import { submitContactMessage } from '../../services/contactService.js';
import { isSupabaseConfigured } from '../../lib/supabase.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

const EMPTY_VALUES = { name: '', email: '', subject: '', reason: '', message: '' };

function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Please enter your name.';

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) errors.subject = 'Please enter a subject.';

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (values.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Your message must be at least ${MIN_MESSAGE_LENGTH} characters.`;
  }

  return errors;
}

const inputClass = (hasError) =>
  `w-full rounded-2xl border bg-white px-4 py-3 text-sm text-brand-950 shadow-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-brand-500/30 ${
    hasError
      ? 'border-rose-300 focus:border-rose-400'
      : 'border-slate-200 focus:border-brand-500'
  }`;

const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700';

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitError(false);
    setSubmitting(true);

    const { ok } = await submitContactMessage(values);

    setSubmitting(false);

    if (!ok) {
      setSubmitError(true);
      return;
    }

    setValues(EMPTY_VALUES);
    setErrors({});
    setSubmitted(true);
  };

  const handleClear = () => {
    setValues(EMPTY_VALUES);
    setErrors({});
    setSubmitError(false);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-100">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
          <Icon name="sparkle" size="2xl" />
        </span>
        <h3 className="mt-6 font-display text-xl font-bold text-brand-950">
          Thank you! Your message has been received.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
          {isSupabaseConfigured
            ? 'Our team will get back to you as soon as possible.'
            : 'This is a demo form — your message has not been sent or stored yet. Official messaging will be connected soon.'}
        </p>
        <button
          type="button"
          onClick={handleClear}
          className="group mt-7 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
        >
          Send Another Message
          <Icon
            name="arrowRight"
            size="sm"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100 md:p-9"
    >
      <h2 className="font-display text-xl font-bold text-brand-950">Send Us a Message</h2>
      <p className="mt-2 text-sm text-slate-600">
        Fill in the form below and the college team will get back to you.
      </p>

      {submitError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600">
            <Icon name="close" size="sm" />
          </span>
          <div>
            <p className="text-sm font-semibold text-rose-700">Something went wrong.</p>
            <p className="mt-0.5 text-sm text-rose-600">Please try again.</p>
          </div>
        </div>
      )}

      <div className="mt-7 space-y-5">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputClass(Boolean(errors.name))}
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputClass(Boolean(errors.email))}
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>

        <div>
          <label htmlFor="contact-subject" className={labelClass}>
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={handleChange}
            placeholder="What is this about?"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            className={inputClass(Boolean(errors.subject))}
          />
          <FieldError id="contact-subject-error" message={errors.subject} />
        </div>

        <div>
          <label htmlFor="contact-reason" className={labelClass}>
            How can we help?
          </label>
          <select
            id="contact-reason"
            name="reason"
            value={values.reason}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-brand-950 shadow-sm outline-none transition-all duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
          >
            <option value="">Select a topic (optional)</option>
            {CONTACT_REASONS.map((reason) => (
              <option key={reason} value={reason}>
                {reason}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows="5"
            value={values.message}
            onChange={handleChange}
            placeholder="Write your message here…"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${inputClass(Boolean(errors.message))} resize-y`}
          />
          <FieldError id="contact-message-error" message={errors.message} />
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-brand-600"
        >
          {submitting ? 'Sending…' : 'Send Message'}
          {!submitting && (
            <Icon
              name="arrowRight"
              size="sm"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          )}
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 transition-all duration-200 hover:bg-slate-50 hover:text-slate-800"
        >
          <Icon name="close" size="xs" />
          Clear
        </button>
      </div>
    </form>
  );
}