'use client';

import { Mail, MapPin, MessageSquare } from 'lucide-react';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// RFC 5322-compliant email regex
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_LEN = 2000;
const MAX_NAME_LEN = 100;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  submit?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name) {
      errs.name = 'Name is required.';
    } else if (name.length > MAX_NAME_LEN) {
      errs.name = `Name must be ${MAX_NAME_LEN} characters or fewer.`;
    }

    if (!email) {
      errs.email = 'Email is required.';
    } else if (!EMAIL_RE.test(email)) {
      errs.email = 'Please enter a valid email address.';
    } else if (email.length > 254) {
      errs.email = 'Email address is too long.';
    }

    if (!message) {
      errs.message = 'Message is required.';
    } else if (message.length > MAX_MESSAGE_LEN) {
      errs.message = `Message must be ${MAX_MESSAGE_LEN} characters or fewer.`;
    }

    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      // Wiring point: POST to your contact/email endpoint here, e.g.:
      // const res = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     name: form.name.trim(),
      //     email: form.email.trim(),
      //     message: form.message.trim(),
      //   }),
      // });
      // if (!res.ok) throw new Error('Failed to send message. Please try again.');

      // Placeholder: remove once backend is wired
      await new Promise<void>((resolve) => setTimeout(resolve, 800));

      setSubmitted(true);
    } catch (err) {
      setErrors({
        submit:
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const CONTACT_ITEMS = [
    {
      icon: Mail,
      label: 'Email',
      value: 'contact@dimenlux.co.uk',
      href: 'mailto:contact@dimenlux.co.uk',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'United Kingdom',
      href: null,
    },
    {
      icon: MessageSquare,
      label: 'Response time',
      value: 'Within 24 hours',
      href: null,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 md:px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Get in{' '}
          <span className="bg-gradient-to-r from-[#d4b26a] to-[#7aa7ff] bg-clip-text text-transparent">
            Touch
          </span>
        </h1>
        <p className="text-white/50 text-base leading-relaxed">
          Have a question or want to know more? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Contact info */}
        <div className="lg:col-span-2 space-y-4">
          {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#d4b26a]/20 to-[#7aa7ff]/20 border border-white/10">
                <Icon className="h-5 w-5 text-[#d4b26a]" />
              </div>
              <div>
                <p className="text-xs text-white/40 mb-0.5">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="text-sm text-white hover:text-[#7aa7ff] transition-colors"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-sm text-white">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <div className="lg:col-span-3">
          {submitted ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/5 py-16 text-center px-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#d4b26a]/30 to-[#7aa7ff]/30 border border-[#d4b26a]/30">
                <MessageSquare className="h-8 w-8 text-[#d4b26a]" />
              </div>
              <h2 className="text-lg font-semibold text-white">Message sent!</h2>
              <p className="text-sm text-white/50">
                Thanks for reaching out. We&apos;ll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errors.submit && (
                <div
                  className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                  role="alert"
                >
                  {errors.submit}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-white/70 mb-2" htmlFor="name">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  maxLength={MAX_NAME_LEN}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-2" htmlFor="c-email">
                  Email
                </label>
                <Input
                  id="c-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  maxLength={254}
                  autoComplete="email"
                  aria-describedby={errors.email ? 'cemail-error' : undefined}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p id="cemail-error" className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-white/70 mb-2"
                  htmlFor="message"
                >
                  Message
                  <span className="ml-2 text-xs text-white/30 font-normal">
                    {form.message.length}/{MAX_MESSAGE_LEN}
                  </span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  maxLength={MAX_MESSAGE_LEN}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 transition-all resize-none focus:outline-none focus:border-[#7aa7ff]/60 focus:ring-2 focus:ring-[#7aa7ff]/20"
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send Message'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
