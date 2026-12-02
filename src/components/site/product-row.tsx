import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types/database';

/**
 * The app icon: the product's real logo once one is uploaded, or a plain
 * initial on a brand-tinted square until then (swap in real app art later).
 * Only used as a small badge over the cover image, or as the whole header
 * when there is no cover image yet.
 */
function ProductIcon({ product, size = 56 }: { product: Product; size?: number }) {
  if (product.logo_url) {
    return (
      <div
        className="relative shrink-0 overflow-hidden rounded-2xl bg-paper shadow-sm ring-1 ring-ink/[0.06]"
        style={{ height: size, width: size }}
      >
        <Image
          src={product.logo_url}
          alt={`${product.name} logo`}
          fill
          sizes={`${size}px`}
          className="object-contain p-2"
          unoptimized
        />
      </div>
    );
  }

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-2xl bg-brand/[0.12] font-bold text-brand-strong"
      style={{ height: size, width: size, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      {product.name.charAt(0).toUpperCase()}
    </div>
  );
}

/**
 * Product card: once real cover art is uploaded, the card is the art — a
 * full banner with the logo as a small corner badge and nothing else
 * layered on top. No status pill, no boilerplate description competing
 * with it; the image already carries the brand. Falls back to the plain
 * icon + name tile only for a product that has no cover image yet.
 * Used on the homepage and the Products page. Wrap it in an <li>.
 */
export function ProductCard({ product }: { product: Product }) {
  if (product.image_url) {
    return (
      <Link
        href={`/products/${product.slug}`}
        className="card card-lift group block h-full overflow-hidden p-0"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
          <Image
            src={product.image_url}
            alt={`${product.name} — ${product.category ?? 'Softronics product'}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            unoptimized
          />
        </div>
        <div className="flex items-center gap-3 p-5">
          <ProductIcon product={product} size={40} />
          <div className="min-w-0">
            <h3 className="truncate text-[1.0625rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
              {product.name}
            </h3>
            {product.category && (
              <p className="truncate text-sm text-muted">{product.category}</p>
            )}
          </div>
          <span
            aria-hidden="true"
            className="ml-auto shrink-0 text-[0.9375rem] font-medium text-brand-strong transition-transform duration-500 ease-out group-hover:translate-x-1"
          >
            →
          </span>
        </div>
      </Link>
    );
  }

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
