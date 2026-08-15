'use client';

import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Icon from './Icon';
import { site } from '@/data/site';

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const EMPTY = { name: '', email: '', subject: '', message: '' };

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
    errors.email = 'That email address looks incomplete.';
  }
  if (!message.trim()) {
    errors.message = 'Please write a short message.';
  } else if (message.trim().length < 10) {
    errors.message = 'A little more detail helps — 10 characters minimum.';
  }
  return errors;
}

const fieldClass = (hasError) =>
  `w-full rounded-tile border bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-faint
   transition-colors duration-200 focus:border-accent focus:outline-none
   ${hasError ? 'border-red-500/60' : ''}`;

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  // Bots fill hidden fields; humans don't.
  const honeypot = useRef('');

  const update = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (honeypot.current) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (!isConfigured) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: values.name,
          from_email: values.email,
          subject: values.subject || 'New message from your portfolio',
          message: values.message,
        },
        { publicKey: PUBLIC_KEY }
      );
      setStatus('success');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="tile tile-pad flex flex-col items-center justify-center gap-4 py-14 text-center sm:p-9">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-positive/10 text-positive">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <div>
          <p className="font-display text-xl font-semibold">Message sent</p>
          <p className="mt-2 text-sm text-ink-muted">
            Thanks for reaching out — I&apos;ll get back to you shortly.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn-ghost"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="tile tile-pad sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass(errors.name)}
            placeholder="Jane Doe"
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass(errors.email)}
            placeholder="jane@company.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="subject" className="mb-2 block text-sm font-medium">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={update('subject')}
            className={fieldClass(false)}
            placeholder="Front-end role, freelance project…"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-medium">
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={update('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`${fieldClass(errors.message)} resize-y`}
            placeholder="Tell me a bit about what you're building…"
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-xs text-red-400">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {/* Honeypot — visually hidden, never announced to screen readers. */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="company-website">Do not fill this in</label>
        <input
          id="company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          onChange={(e) => {
            honeypot.current = e.target.value;
          }}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-primary"
        >
          {status === 'sending' ? (
            <>
              <Icon name="spinner" className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Icon name="send" className="h-4 w-4" />
              Send message
            </>
          )}
        </button>

        <p aria-live="polite" className="text-sm">
          {status === 'error' && (
            <span className="text-red-400">
              {isConfigured ? (
                <>
                  Something went wrong. You can email me directly at{' '}
                  <a
                    href={`mailto:${site.email}`}
                    className="underline underline-offset-2"
                  >
                    {site.email}
                  </a>
                  .
                </>
              ) : (
                <>
                  The form isn&apos;t connected yet — add your EmailJS keys to{' '}
                  <code className="font-mono text-xs">.env.local</code>, or email{' '}
                  <a
                    href={`mailto:${site.email}`}
                    className="underline underline-offset-2"
                  >
                    {site.email}
                  </a>
                  .
                </>
              )}
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
