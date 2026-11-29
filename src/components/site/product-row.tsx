import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types/database';
import { ProductStatusBadge } from './status-badge';

/**
 * The app icon: the product's real logo once one is uploaded, or a plain
 * initial on a brand-tinted square until then (swap in real app art later).
 */
function ProductIcon({ product }: { product: Product }) {
  if (product.logo_url) {
    return (
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-paper shadow-sm ring-1 ring-ink/[0.06]">
        <Image
          src={product.logo_url}
          alt={`${product.name} logo`}
          fill
          sizes="56px"
          className="object-contain p-2"
          unoptimized
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand/[0.12] text-2xl font-bold text-brand-strong"
      aria-hidden="true"
    >
      {product.name.charAt(0).toUpperCase()}
    </div>
  );
}

/**
 * Product card: a flat, quiet tile — icon, name, category, status, a short
 * line of description, and a "Learn more" link. No hero image: the product
 * speaks for itself once real app art is in, not a stock banner.
 * Used on the homepage and the Products page. Wrap it in an <li>.
 */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="card card-soft card-lift group flex h-full flex-col gap-4 p-6 md:p-7"
    >
      <div className="flex items-center gap-4">
        <ProductIcon product={product} />
        <div className="min-w-0">
          <h3 className="truncate text-[1.1875rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
            {product.name}
          </h3>
          {product.category && (
            <p className="truncate text-sm font-medium text-brand-strong">{product.category}</p>
          )}
        </div>
      </div>

      <ProductStatusBadge status={product.status} className="self-start" />

      {product.short_description && (
        <p className="line-clamp-2 text-[0.9375rem] leading-relaxed text-muted">
          {product.short_description}
        </p>
      )}

      <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[0.9375rem] font-medium text-brand-strong">
        Learn more
        <span
          aria-hidden="true"
          className="transition-transform duration-500 ease-out group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}

/** Same card under the older names, so existing pages keep working. */
export const ProductRow = ProductCard;
export const ProductLine = ProductCard;
