const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000';

export interface MediaItem {
  id: string;
  url: string;
  filename: string;
  alt?: string;
}

export interface GalleryItem {
  image: MediaItem;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description?: unknown;
  price?: number | null;
  priceInUSD?: number | null;
  inventory?: number | null;
  gallery?: GalleryItem[];
  categories?: { label?: string }[];
  status?: string;
}

/** Make a relative URL absolute using the server URL */
export function absolutizeUrl(url: string | undefined | null): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${SERVER_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

/** Resolve the primary image URL from a product */
export function resolveProductImage(product: Product): string {
  const firstItem = product.gallery?.[0];
  if (!firstItem) return '';
  const raw = firstItem.image?.url;
  return absolutizeUrl(raw);
}

/** Resolve all image URLs from a product gallery */
export function resolveProductImages(product: Product): string[] {
  if (!product.gallery?.length) return [];
  return product.gallery
    .map((item) => absolutizeUrl(item.image?.url))
    .filter(Boolean);
}

/** Resolve price as a number in GBP */
export function resolvePrice(product: Product): number | null {
  const raw = product.price ?? product.priceInUSD ?? null;
  if (raw === null) return null;
  // If value looks like pence (e.g. 5000 => £50.00), convert
  if (raw > 1000) return raw / 100;
  return raw;
}

/** Format price in GBP */
export function formatPrice(product: Product): string {
  const price = resolvePrice(product);
  if (price === null) return 'Price on request';
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(price);
}

/** Fetch products list */
export async function fetchProducts(): Promise<Product[]> {
  try {
    const url = `${SERVER_URL}/api/products?limit=80&depth=5`;
    const res = await fetch(url, {
      next: { revalidate: 60 },
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.docs as Product[]) ?? [];
  } catch {
    return [];
  }
}

/** Fetch a single product by slug */
export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  try {
    const url = `${SERVER_URL}/api/products?where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=8`;
    const res = await fetch(url, {
      next: { revalidate: 60 },
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const docs = json?.docs as Product[];
    return docs?.[0] ?? null;
  } catch {
    return null;
  }
}

/** Extract unique categories from products */
export function extractCategories(products: Product[]): string[] {
  const seen = new Set<string>();
  for (const p of products) {
    for (const cat of p.categories ?? []) {
      if (cat.label) seen.add(cat.label);
    }
  }
  return Array.from(seen);
}
