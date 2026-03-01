'use client';

import { MapPin, Package } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/components/site/cart/CartContext';

// RFC 5322-compliant email regex
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const formatted = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(total);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmed.length > 254) {
      setError('Email address is too long.');
      return;
    }

    setSubmitting(true);
    try {
      // Wiring point: POST to your order endpoint here, e.g.:
      // const res = await fetch('/api/orders', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email: trimmed, items }),
      // });
      // if (!res.ok) throw new Error('Order failed. Please try again.');

      // Placeholder: remove once backend is wired
      await new Promise<void>((resolve) => setTimeout(resolve, 800));

      // Only clear cart AFTER confirmed success
      clearCart();
      router.push('/checkout/success');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 md:px-6 py-12">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Checkout</h1>
      <p className="text-white/50 text-sm mb-8">Local pickup only — no shipping required.</p>

      {/* Pickup notice */}
      <div className="mb-8 flex gap-3 rounded-xl border border-[#d4b26a]/30 bg-[#d4b26a]/10 p-4">
        <MapPin className="h-5 w-5 text-[#d4b26a] flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-white">Local pickup only</p>
          <p className="text-xs text-white/50 mt-0.5">
            We&apos;ll email you pickup instructions after your order is confirmed.
          </p>
        </div>
      </div>

      {/* Order summary */}
      {items.length > 0 && (
        <div className="mb-8 rounded-xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
            Order Summary
          </p>
          <ul className="space-y-2 mb-4">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between text-sm">
                <span className="text-white/70">
                  {item.title}
                  {item.quantity > 1 && (
                    <span className="ml-1 text-white/40">×{item.quantity}</span>
                  )}
                </span>
                <span className="text-white font-medium">
                  {item.price !== null
                    ? new Intl.NumberFormat('en-GB', {
                        style: 'currency',
                        currency: 'GBP',
                      }).format((item.price ?? 0) * item.quantity)
                    : '—'}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-sm text-white/50">Total</span>
            <span className="text-lg font-bold text-white">{formatted}</span>
          </div>
        </div>
      )}

      {items.length === 0 && (
        <div className="mb-8 flex flex-col items-center gap-4 rounded-xl border border-white/10 bg-white/5 py-12 text-center">
          <Package className="h-12 w-12 text-white/20" />
          <p className="text-white/40 text-sm">Your cart is empty.</p>
          <Button variant="outline" size="sm" asChild>
            <Link href="/shop">Browse products</Link>
          </Button>
        </div>
      )}

      {/* Email form */}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2" htmlFor="email">
            Email address
          </label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            required
            autoComplete="email"
            maxLength={254}
            aria-describedby={error ? 'email-error' : undefined}
            aria-invalid={!!error}
          />
          {error && (
            <p id="email-error" className="mt-2 text-xs text-red-400" role="alert">
              {error}
            </p>
          )}
        </div>

        <p className="text-xs text-white/40">
          We&apos;ll send your pickup details to this email. No account needed.
        </p>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={submitting || items.length === 0}
        >
          {submitting ? 'Placing order…' : 'Place Order'}
        </Button>
      </form>
    </div>
  );
}
