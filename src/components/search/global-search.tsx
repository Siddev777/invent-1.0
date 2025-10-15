'use client';

import { useEffect, useMemo, useState } from 'react';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/src/components/ui/command';
import { Dialog, DialogContent, DialogTrigger } from '@/src/components/ui/dialog';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Fuse from 'fuse.js';
import { getProducts, getResources } from '@/src/lib/data';

const fuseOptions = {
  keys: ['name', 'category', 'title', 'summary'],
  threshold: 0.4,
};

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  const data = useMemo(() => {
    const products = getProducts().map((item) => ({
      type: 'Product' as const,
      name: item.name,
      url: `/products/${item.slug}`,
      category: item.category,
    }));
    const resources = getResources().map((item) => ({
      type: 'Resource' as const,
      name: item.title,
      url: item.url,
      category: item.category,
    }));
    return [...products, ...resources];
  }, []);

  const fuse = useMemo(() => new Fuse(data, fuseOptions), [data]);
  const results = query ? fuse.search(query).map((res) => res.item) : data.slice(0, 8);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-neutral-200 px-3 text-sm text-neutral-600 transition hover:border-brand hover:text-brand dark:border-neutral-800 dark:text-neutral-200"
          aria-label="Open search"
        >
          <Search className="h-4 w-4" />
          <span className="hidden md:inline">Search</span>
          <kbd className="ml-2 hidden rounded border border-neutral-300 px-1 text-[10px] uppercase tracking-wide text-neutral-400 md:inline">
            ⌘K
          </kbd>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-lg rounded-2xl border border-neutral-200 bg-white p-0 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950">
        <Command shouldFilter={false} className="rounded-2xl">
          <CommandInput
            placeholder="Search products or resources..."
            value={query}
            onValueChange={setQuery}
            className="h-12 border-b border-neutral-200 px-4 text-sm focus:outline-none dark:border-neutral-800"
          />
          <CommandList className="max-h-80 overflow-y-auto">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Results">
              {results.map((item) => (
                <CommandItem
                  key={item.url}
                  value={item.url}
                  onSelect={(value) => {
                    router.push(value);
                    setOpen(false);
                    setQuery('');
                  }}
                  className="flex items-center justify-between rounded-xl px-3 py-2"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="text-xs text-neutral-500">{item.type}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
