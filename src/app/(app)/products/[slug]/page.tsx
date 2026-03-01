import { ArrowLeft, Package, Zap } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';
import {
  fetchProductBySlug,
  formatPrice,
  resolveProductImages,
  resolvePrice,
  type Product,
} from '@/app/(app)/_data/products';
import { ProductPageClient } from './ProductPageClient';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.title,
    description: typeof product.description === 'string' ? product.description : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const images = resolveProductImages(product);
  const price = resolvePrice(product);
  const formattedPrice = formatPrice(product);
  const inStock =
    product.inventory === undefined ||
    product.inventory === null ||
    product.inventory > 0;

  const description =
    typeof product.description === 'string'
      ? product.description
      : 'Premium quality product from Dimenlux & Co.';

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
        <Link
          href="/shop"
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to shop
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d1525]">
              {images[0] ? (
                <Image
                  src={images[0]}
                  alt={product.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-white/10 text-8xl font-bold select-none">
                  {product.title.charAt(0)}
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.slice(0, 6).map((img, i) => (
                  <div
                    key={i}
                    className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border border-white/20 opacity-80 hover:opacity-100 transition-opacity"
                  >
                    <Image
                      src={img}
                      alt={`${product.title} ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-3">
                {product.title}
              </h1>
              <p className="text-3xl font-bold text-[#d4b26a]">{formattedPrice}</p>
            </div>

            {/* Stock indicator */}
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${inStock ? 'bg-emerald-400' : 'bg-red-400'}`} />
              <span className="text-sm text-white/60">
                {inStock
                  ? product.inventory
                    ? `${product.inventory} in stock`
                    : 'In stock'
                  : 'Out of stock'}
              </span>
            </div>

            {/* Description */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-white/70 leading-relaxed">{description}</p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Package, label: 'Local pickup' },
                { icon: Zap, label: 'Fast processing' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <Icon className="h-4 w-4 text-[#d4b26a]" />
                  <span className="text-xs text-white/60">{label}</span>
                </div>
              ))}
            </div>

            {/* Client CTA (desktop + mobile sticky) */}
            <ProductPageClient
              product={{
                id: product.id,
                title: product.title,
                slug: product.slug,
                price,
                image: images[0] ?? '',
                inStock,
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
