import React from 'react';
import { CartDrawer } from '@/components/site/cart/CartDrawer';
import { CartProvider } from '@/components/site/cart/CartContext';
import { MobileNav } from '@/components/site/MobileNav';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteHeader } from '@/components/site/SiteHeader';
import { AppShell } from '@/components/site/AppShell.client';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <CartDrawer />
        <main className="flex-1 pb-20 md:pb-0">
          <AppShell>{children}</AppShell>
        </main>
        <SiteFooter />
        <MobileNav />
      </div>
    </CartProvider>
  );
}
