import type { Metadata } from 'next';
import { Suspense } from 'react';
import { fetchProducts } from '@/app/(app)/_data/products';
import { ShopClient } from './shopClient';

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Browse our premium collection of products.',
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = await fetchProducts();

  return (
    <Suspense>
      <ShopClient products={products} initialQuery={q} />
    </Suspense>
  );
}
