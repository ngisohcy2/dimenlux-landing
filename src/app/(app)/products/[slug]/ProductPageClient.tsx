'use client';

import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/site/cart/CartContext';

interface ProductData {
  id: string;
  title: string;
  slug: string;
  price: number | null;
  image: string;
  inStock: boolean;
}

interface Props {
  product: ProductData;
}

export function ProductPageClient({ product }: Props) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      slug: product.slug,
    });
  };

  return (
    <>
      {/* Desktop CTAs */}
      <div className="hidden md:flex flex-col gap-3">
        <Button
          size="lg"
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="w-full"
        >
          <ShoppingCart className="h-4 w-4" />
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
        <Button
          size="lg"
          variant="outline"
          disabled={!product.inStock}
          className="w-full"
          asChild
        >
          <Link href="/checkout">Buy Now · Pickup Only</Link>
        </Button>
      </div>

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-16 left-0 right-0 z-30 md:hidden border-t border-white/10 bg-[#0b0f1a]/95 backdrop-blur-lg p-4 flex gap-3">
        <Button
          variant="outline"
          className="flex-1"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <ShoppingCart className="h-4 w-4" />
          Cart
        </Button>
        <Button className="flex-1" asChild disabled={!product.inStock}>
          <Link href="/checkout">Buy Now</Link>
        </Button>
      </div>
    </>
  );
}
