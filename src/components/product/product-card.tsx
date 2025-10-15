import Image from 'next/image';
import Link from 'next/link';
import { Product } from 'contentlayer/generated';
import { cn } from '@/src/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <article className={cn('group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-900', className)}>
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image src={product.heroImage} alt={product.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-brand">{product.category}</span>
          <h3 className="mt-2 text-lg font-semibold text-neutral-900 dark:text-neutral-100">{product.name}</h3>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
            {product.size} • {product.resolution} • {product.orientation}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between text-sm font-semibold">
          <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-200">
            Price on request
          </span>
          <Link href={`/products/${product.slug}`} className="text-brand transition hover:text-brand-dark">
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
