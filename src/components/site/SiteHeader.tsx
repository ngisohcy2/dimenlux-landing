'use client';

import { Search, ShoppingCart, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useCallback, useState } from 'react';
import { useCart } from './cart/CartContext';

const MAX_QUERY_LEN = 100;

export function SiteHeader() {
  const { toggleCart, itemCount } = useCart();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = searchQuery.trim().slice(0, MAX_QUERY_LEN);
      if (trimmed) {
        router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
        setSearchOpen(false);
        setSearchQuery('');
      }
    },
    [searchQuery, router],
  );

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length <= MAX_QUERY_LEN) {
      setSearchQuery(e.target.value);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0b0f1a]/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        {/* Brand */}
        <Link href="/shop" className="flex items-center gap-2.5 flex-shrink-0 group">
          <div className="relative h-8 w-8 overflow-hidden rounded-lg">
            <Image
              src="/logo.png"
              alt="Dimenlux & Co logo"
              fill
              className="object-contain transition-transform duration-300 group-hover:scale-110"
              sizes="32px"
              priority
            />
          </div>
          <span className="text-base font-bold tracking-tight text-white hidden sm:block">
            Dimenlux <span className="text-[#a9b3d6] font-semibold">& Co</span>
          </span>
        </Link>

        {/* Desktop search */}
        <form
          onSubmit={handleSearch}
          className="relative hidden md:flex flex-1 max-w-md items-center"
          role="search"
        >
          <Search className="absolute left-3.5 h-4 w-4 text-white/40 pointer-events-none" />
          <input
            type="search"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleQueryChange}
            maxLength={MAX_QUERY_LEN}
            aria-label="Search products"
            className="h-10 w-full rounded-full border border-white/15 bg-white/5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 transition-all focus:outline-none focus:border-[#7aa7ff]/50 focus:ring-2 focus:ring-[#7aa7ff]/15"
          />
        </form>

        {/* Right side controls */}
        <div className="flex items-center gap-2">
          {/* Mobile search toggle */}
          <button
            onClick={() => setSearchOpen((v) => !v)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          {/* Nav links desktop */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {[
              { href: '/shop', label: 'Shop' },
              { href: '/about', label: 'About' },
              { href: '/contact', label: 'Contact' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="px-3 py-1.5 text-sm text-white/60 hover:text-white rounded-full hover:bg-white/10 transition-all"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Cart button */}
          <button
            onClick={toggleCart}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            aria-label={`Open cart${itemCount > 0 ? `, ${itemCount} item${itemCount !== 1 ? 's' : ''}` : ''}`}
          >
            <ShoppingCart className="h-4 w-4" />
            {itemCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-[#d4b26a] to-[#7aa7ff] text-[10px] font-bold text-[#0b0f1a]"
              >
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile search bar */}
      {searchOpen && (
        <div className="md:hidden border-t border-white/10 px-4 py-3">
          <form onSubmit={handleSearch} className="relative flex items-center" role="search">
            <Search className="absolute left-3.5 h-4 w-4 text-white/40 pointer-events-none" />
            <input
              type="search"
              autoFocus
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleQueryChange}
              maxLength={MAX_QUERY_LEN}
              aria-label="Search products"
              className="h-10 w-full rounded-full border border-white/15 bg-white/5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#7aa7ff]/50"
            />
          </form>
        </div>
      )}
    </header>
  );
}
