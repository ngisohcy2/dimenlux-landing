'use client';

import { ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import type { Product } from '@/app/(app)/_data/products';
import { formatPrice, resolveProductImage } from '@/app/(app)/_data/products';
import { useCart } from './cart/CartContext';
import { resolvePrice } from '@/app/(app)/_data/products';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const imageUrl = resolveProductImage(product);
  const price = resolvePrice(product);
  const formattedPrice = formatPrice(product);
  const inStock = product.inventory === undefined || product.inventory === null || product.inventory > 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      title: product.title,
      price,
      image: imageUrl,
      slug: product.slug,
    });
  };

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10182b]/80 shadow-xl shadow-black/30 transition-all duration-300 hover:border-white/20 hover:shadow-2xl hover:-translate-y-0.5"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0d1525]">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="text-white/10 text-4xl font-bold select-none">
              {product.title.charAt(0)}
            </div>
          </div>
        )}

        {/* Stock badge */}
        {!inStock && (
          <div className="absolute top-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-white/70 backdrop-blur-sm">
            Out of stock
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-sm font-semibold text-white line-clamp-2 leading-snug group-hover:text-[#d4b26a] transition-colors duration-200">
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-base font-bold text-[#d4b26a]">{formattedPrice}</span>

          <button
            onClick={handleAddToCart}
            disabled={!inStock}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/60 transition-all duration-200 hover:bg-gradient-to-r hover:from-[#d4b26a] hover:to-[#7aa7ff] hover:text-[#0b0f1a] hover:border-transparent disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </Link>
  );
}
