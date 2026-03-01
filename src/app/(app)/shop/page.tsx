import type { Metadata } from 'next';
import { Suspense } from 'react';
import { fetchProducts } from '@/app/(app)/_data/products';
import { ShopClient } from './shopClient';

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Browse our premium collection of products.',
};

function ShopSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
      <div className="mb-8 space-y-3">
        <div className="h-10 w-48 rounded-xl bg-white/5 animate-pulse" />
        <div className="h-5 w-32 rounded-lg bg-white/5 animate-pulse" />
      </div>
      <div className="h-12 w-full rounded-full bg-white/5 animate-pulse mb-6" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden animate-pulse">
            <div className="aspect-[4/3] bg-white/5" />
            <div className="p-4 space-y-2">
              <div className="h-4 rounded bg-white/5" />
              <div className="h-4 w-2/3 rounded bg-white/5" />
              <div className="flex justify-between pt-1">
                <div className="h-5 w-16 rounded bg-white/5" />
                <div className="h-8 w-8 rounded-full bg-white/5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = await fetchProducts();

  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopClient products={products} initialQuery={q} />
    </Suspense>
  );
}
