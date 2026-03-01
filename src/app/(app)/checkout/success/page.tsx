import { CheckCircle, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Order Confirmed',
};

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto max-w-lg px-4 md:px-6 py-20 text-center">
      <div className="mb-6 flex justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#d4b26a]/30 to-[#7aa7ff]/30 border border-[#d4b26a]/30">
          <CheckCircle className="h-10 w-10 text-[#d4b26a]" />
        </div>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">Order Confirmed!</h1>
      <p className="text-white/60 text-sm leading-relaxed mb-8">
        Thank you for your order. We&apos;ve received it and will be in touch with pickup details
        shortly.
      </p>

      <div className="mb-10 space-y-3 text-left">
        {[
          {
            icon: CheckCircle,
            title: 'Order received',
            desc: 'Your order has been placed successfully.',
          },
          {
            icon: MapPin,
            title: 'Pickup instructions',
            desc: 'We\'ll email you the pickup location and times.',
          },
        ].map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <Icon className="h-5 w-5 text-[#d4b26a] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">{title}</p>
              <p className="text-xs text-white/50 mt-0.5">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <Button asChild className="w-full">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
        <Button variant="ghost" asChild className="w-full text-sm">
          <Link href="/contact">Questions? Contact us</Link>
        </Button>
      </div>
    </div>
  );
}
