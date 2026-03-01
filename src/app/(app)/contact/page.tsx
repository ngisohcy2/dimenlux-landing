'use client';

import { Mail, MapPin, MessageSquare } from 'lucide-react';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Wiring point: POST to your contact/email endpoint here
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setSubmitted(true);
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
            <form onSubmit={handleSubmit} className="space-y-4">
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
                  required
                />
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
                  required
                  autoComplete="email"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-white/70 mb-2"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 transition-all resize-none focus:outline-none focus:border-[#7aa7ff]/60 focus:ring-2 focus:ring-[#7aa7ff]/20"
                />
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
