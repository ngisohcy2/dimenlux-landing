'use client';

import { Home, Info, Mail, ShoppingBag, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { cn } from '@/lib/utils';
import { useCart } from './cart/CartContext';

const NAV_ITEMS = [
  { href: '/shop', label: 'Home', icon: Home },
  { href: '/shop', label: 'Shop', icon: ShoppingBag },
  { href: '/about', label: 'About', icon: Info },
  { href: '/contact', label: 'Contact', icon: Mail },
];

export function MobileNav() {
  const pathname = usePathname();
  const { toggleCart, itemCount } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-white/10 bg-[#0b0f1a]/95 backdrop-blur-lg safe-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/shop' && pathname.startsWith(href));
          return (
            <Link
              key={`${href}-${label}`}
              href={href}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200',
                isActive ? 'text-[#d4b26a]' : 'text-white/40 hover:text-white/70',
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}

        {/* Cart button */}
        <button
          onClick={toggleCart}
          className="relative flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-white/40 hover:text-white/70 transition-all duration-200"
          aria-label="Open cart"
        >
          <ShoppingCart className="h-5 w-5" />
          <span className="text-[10px] font-medium">Cart</span>
          {itemCount > 0 && (
            <span className="absolute top-1 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-[#d4b26a] to-[#7aa7ff] text-[9px] font-bold text-[#0b0f1a]">
              {itemCount > 9 ? '9+' : itemCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
