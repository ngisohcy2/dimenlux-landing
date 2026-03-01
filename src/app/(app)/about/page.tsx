import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about Dimenlux & Co.',
};

const VALUES = [
  {
    title: 'Premium Quality',
    desc: 'Every product in our collection is carefully selected for quality, design, and value.',
  },
  {
    title: 'Transparent Pricing',
    desc: 'No hidden fees. What you see is what you pay — clear, honest pricing always.',
  },
  {
    title: 'Personal Service',
    desc: 'We\'re a small team that genuinely cares about your experience from browse to pickup.',
  },
  {
    title: 'UK Based',
    desc: 'Proudly operating from the UK, serving local customers with a focus on community.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 md:px-6 py-12">
      {/* Hero */}
      <div className="mb-16 text-center">
        <div className="mb-4 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/50">
          Our story
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Built on trust,{' '}
          <span className="bg-gradient-to-r from-[#d4b26a] to-[#7aa7ff] bg-clip-text text-transparent">
            curated with care
          </span>
        </h1>
        <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          Dimenlux & Co is a premium online store focused on delivering a curated selection of
          quality products. We exist to make shopping feel personal, clear, and trustworthy.
        </p>
      </div>

      {/* Values grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16">
        {VALUES.map(({ title, desc }) => (
          <div
            key={title}
            className="rounded-2xl border border-white/10 bg-[#10182b]/80 p-6 hover:border-white/20 transition-colors duration-200"
          >
            <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
            <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Mission statement */}
      <div className="mb-16 rounded-2xl border border-[#d4b26a]/20 bg-gradient-to-br from-[#d4b26a]/10 to-[#7aa7ff]/10 p-8 text-center">
        <blockquote className="text-lg md:text-xl font-medium text-white/80 italic leading-relaxed">
          &ldquo;We believe shopping should feel premium without being complicated. Simple,
          honest, and personal — that&apos;s Dimenlux.&rdquo;
        </blockquote>
        <p className="mt-4 text-sm text-white/40">— The Dimenlux & Co team</p>
      </div>

      {/* CTA */}
      <div className="text-center flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button size="lg" asChild>
          <Link href="/shop">Browse our collection</Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link href="/contact">Get in touch</Link>
        </Button>
      </div>
    </div>
  );
}
