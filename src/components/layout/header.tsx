'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { cn } from '@/src/lib/utils';
import { useState } from 'react';
import { Menu, Phone, Sun, Moon, MessageCircle } from 'lucide-react';
import { useTheme } from 'next-themes';
import { NavigationMenuDemo } from '@/src/components/navigation/mega-menu';
import { MobileNav } from '@/src/components/navigation/mobile-nav';
import { GlobalSearch } from '@/src/components/search/global-search';

export function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg">
      <div className="border-b border-neutral-200/60 bg-white/80 dark:border-neutral-800/60 dark:bg-neutral-950/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-white shadow-soft">
                NR
              </span>
              <span className="hidden text-left text-sm leading-tight md:block">
                {siteConfig.companyName}
              </span>
            </Link>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <NavigationMenuDemo />
            {siteConfig.navigation.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition hover:text-brand',
                  pathname?.startsWith(item.href) ? 'text-brand' : 'text-neutral-700 dark:text-neutral-200',
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <GlobalSearch />
            <button
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition hover:border-brand hover:text-brand dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
              aria-label="Toggle dark mode"
            >
              {resolvedTheme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link
              href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^\d]/g, '')}`}
              className="hidden items-center gap-2 rounded-full border border-brand/20 bg-brand px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark md:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </Link>
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:border-brand hover:text-brand dark:border-neutral-800 dark:text-neutral-100 md:inline-flex"
            >
              <Phone className="h-4 w-4" />
              Get Quote
            </Link>
          </div>
        </div>
      </div>
      <MobileNav open={open} onOpenChange={setOpen} />
    </header>
  );
}
