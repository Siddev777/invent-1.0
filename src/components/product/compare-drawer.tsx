'use client';

import { useEffect, useState } from 'react';
import { Product } from 'contentlayer/generated';
import { Sheet, SheetContent, SheetTrigger } from '@/src/components/ui/sheet';
import { Columns } from 'lucide-react';

interface CompareDrawerProps {
  products: Product[];
}

export function CompareDrawer({ products }: CompareDrawerProps) {
  const [selected, setSelected] = useState<Product[]>([]);

  const toggleProduct = (product: Product) => {
    setSelected((current) => {
      if (current.find((item) => item.slug === product.slug)) {
        return current.filter((item) => item.slug !== product.slug);
      }
      if (current.length >= 3) {
        return [...current.slice(1), product];
      }
      return [...current, product];
    });
  };

  useEffect(() => {
    setSelected((current) => current.filter((item) => products.some((product) => product.slug === item.slug)));
  }, [products]);

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Compare products</h3>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">Select up to three products to compare specifications.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {products.map((product) => {
          const active = selected.some((item) => item.slug === product.slug);
          return (
            <button
              key={product.slug}
              onClick={() => toggleProduct(product)}
              className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${active ? 'border-brand bg-brand/10 text-brand' : 'border-neutral-200 hover:border-brand hover:text-brand dark:border-neutral-800 dark:hover:border-brand'}`}
            >
              {product.name}
            </button>
          );
        })}
      </div>
      <Sheet>
        <SheetTrigger
          disabled={selected.length === 0}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-neutral-400"
        >
          <Columns className="h-4 w-4" /> View comparison
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[70vh] overflow-auto bg-white dark:bg-neutral-950">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Comparison</h3>
          <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6">
            {selected.map((product) => (
              <div key={product.slug} className="space-y-4 rounded-2xl border border-neutral-200 p-4 dark:border-neutral-800">
                <h4 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">{product.name}</h4>
                <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
                  {Object.entries(product.specs).slice(0, 8).map(([key, value]) => (
                    <li key={key}>
                      <span className="font-medium">{key}:</span> {String(value)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
