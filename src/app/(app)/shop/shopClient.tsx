'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useCallback, useMemo, useState, useTransition } from 'react';
import type { Product } from '@/app/(app)/_data/products';
import { extractCategories } from '@/app/(app)/_data/products';
import { ProductCard } from '@/components/site/ProductCard';
import { cn } from '@/lib/utils';

export const MAX_QUERY_LEN = 100;

interface ShopClientProps {
  products: Product[];
  initialQuery?: string;
}

export function ShopClient({ products, initialQuery = '' }: ShopClientProps) {
  const router = useRouter();
  // Use only the server-provided initialQuery — avoids useSearchParams hydration
  // mismatch (useSearchParams requires its own Suspense boundary in Next 15).
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [, startTransition] = useTransition();

  const categories = useMemo(() => ['All', ...extractCategories(products)], [products]);

  const filtered = useMemo(() => {
    let list = products;
    if (activeCategory !== 'All') {
      list = list.filter((p) =>
        p.categories?.some((c) => c.label === activeCategory),
      );
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q),
      );
    }
    return list;
  }, [products, query, activeCategory]);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = query.trim().slice(0, MAX_QUERY_LEN);
      startTransition(() => {
        if (trimmed) {
          router.replace(`/shop?q=${encodeURIComponent(trimmed)}`);
        } else {
          router.replace('/shop');
        }
      });
    },
    [query, router],
  );

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length <= MAX_QUERY_LEN) {
      setQuery(e.target.value);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setActiveCategory('All');
    startTransition(() => router.replace('/shop'));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Our{' '}
          <span className="bg-gradient-to-r from-[#d4b26a] to-[#7aa7ff] bg-clip-text text-transparent">
            Collection
          </span>
        </h1>
        <p className="text-white/50 text-sm md:text-base">
          {filtered.length === products.length
            ? `${products.length} product${products.length !== 1 ? 's' : ''} available`
            : `${filtered.length} of ${products.length} products`}
        </p>
      </div>

      <form onSubmit={handleSearch} className="relative mb-6 flex items-center">
        <Search className="absolute left-4 h-4 w-4 text-white/40 pointer-events-none" />
        <input
          type="search"
          placeholder="Search products..."
          value={query}
          onChange={handleQueryChange}
          maxLength={MAX_QUERY_LEN}
          aria-label="Search products"
          className="h-12 w-full rounded-full border border-white/15 bg-white/5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 transition-all focus:outline-none focus:border-[#7aa7ff]/50 focus:ring-2 focus:ring-[#7aa7ff]/15"
        />
      </form>

      {categories.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200',
                activeCategory === cat
                  ? 'border-[#d4b26a]/50 bg-gradient-to-r from-[#d4b26a]/20 to-[#7aa7ff]/20 text-white'
                  : 'border-white/15 text-white/50 hover:border-white/30 hover:text-white',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
          <div className="text-6xl text-white/10 font-bold select-none" aria-hidden="true">?</div>
          <p className="text-white/50 text-lg font-medium">No products found</p>
          <p className="text-white/30 text-sm">
            {query ? `No results for "${query}". Try a different search.` : 'Check back soon.'}
          </p>
          {(query || activeCategory !== 'All') && (
            <button
              onClick={clearSearch}
              className="mt-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/60 hover:text-white hover:border-white/40 transition-all"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, delay: Math.min(i * 0.03, 0.3) }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
