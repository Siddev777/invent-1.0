'use client';

import Link from 'next/link';
import { Sheet, SheetContent } from '@/src/components/ui/sheet';
import { siteConfig } from '@/config/site';
import { MessageCircle, Phone } from 'lucide-react';

interface MobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-[300px] bg-white dark:bg-neutral-950">
        <div className="flex h-full flex-col gap-6 pt-10">
          <nav className="space-y-4 text-lg font-semibold">
            {siteConfig.navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => onOpenChange(false)} className="block">
                {item.name}
              </Link>
            ))}
            <Link href="/resources" onClick={() => onOpenChange(false)} className="block">
              Resources
            </Link>
          </nav>
          <div className="mt-auto space-y-3">
            <Link
              href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^\d]/g, '')}`}
              className="flex items-center gap-2 rounded-full border border-brand/20 bg-brand px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:border-brand hover:text-brand dark:border-neutral-800 dark:text-neutral-100"
              onClick={() => onOpenChange(false)}
            >
              <Phone className="h-4 w-4" /> Get Quote
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
