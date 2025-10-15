'use client';

import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { productCategories, getProducts } from '@/src/lib/data';

export function NavigationMenuDemo() {
  const products = getProducts();
  return (
    <NavigationMenu.Root className="relative">
      <NavigationMenu.List className="flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-200">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className="group inline-flex items-center gap-1 rounded-full px-3 py-2 transition hover:bg-neutral-100 hover:text-brand dark:hover:bg-neutral-800">
            Products
            <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="absolute left-0 top-full mt-4 w-[600px] rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl dark:border-neutral-800 dark:bg-neutral-900">
            <div className="grid grid-cols-2 gap-4">
              {productCategories.map((category) => (
                <div key={category} className="rounded-xl border border-neutral-100 p-4 hover:border-brand dark:border-neutral-800">
                  <h3 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">{category}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
                    {products
                      .filter((product) => product.category === category)
                      .slice(0, 2)
                      .map((product) => (
                        <li key={product.slug}>
                          <Link href={`/products/${product.slug}`} className="hover:text-brand">
                            {product.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                  <Link
                    href={`/products?category=${encodeURIComponent(category)}`}
                    className="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-wide text-brand"
                  >
                    View all
                  </Link>
                </div>
              ))}
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Viewport className="absolute left-0 top-full mt-2 h-4 w-full" />
    </NavigationMenu.Root>
  );
}
