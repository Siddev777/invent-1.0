import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function WhatsAppButton({ className }: { className?: string }) {
  return (
    <Link
      href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^\d]/g, '')}`}
      className={`inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-emerald-600 ${className ?? ''}`}
    >
      <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
    </Link>
  );
}
