import { getProductFilters, getProducts } from '@/src/lib/data';
import { ProductCard } from '@/src/components/product/product-card';
import { CompareDrawer } from '@/src/components/product/compare-drawer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Explore smart TVs, kiosks, digital standees, video walls, and interactive panels from Nextrillion.',
};

export default function ProductsPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const products = getProducts();
  const { sizes, resolutions, orientations } = getProductFilters();
  const activeCategory = typeof searchParams.category === 'string' ? searchParams.category : undefined;

  const filteredProducts = products.filter((product) => !activeCategory || product.category === activeCategory);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-16">
      <header className="space-y-4 text-center md:text-left">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Product catalogue</h1>
        <p className="text-neutral-600 dark:text-neutral-300">
          Filter by size, resolution, or orientation to shortlist the perfect display configuration for your environment.
        </p>
      </header>
      <section className="grid gap-6 md:grid-cols-[280px,1fr]">
        <aside className="space-y-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">Size</h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
              {sizes.map((size) => (
                <li key={size}>{size}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">Resolution</h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
              {resolutions.map((resolution) => (
                <li key={resolution}>{resolution}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">Orientation</h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
              {orientations.map((orientation) => (
                <li key={orientation}>{orientation}</li>
              ))}
            </ul>
          </div>
        </aside>
        <div className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <CompareDrawer products={filteredProducts} />
        </div>
      </section>
    </div>
  );
}
