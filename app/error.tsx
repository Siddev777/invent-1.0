'use client';

import Link from 'next/link';

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-6 px-4 text-center">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 text-red-500">500</div>
      <h1 className="text-3xl font-semibold text-neutral-900 dark:text-white">Something went wrong</h1>
      <p className="max-w-xl text-neutral-600 dark:text-neutral-300">
        Our team has been notified. Please retry or reach out via WhatsApp for assistance.
      </p>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="rounded-full border border-neutral-200 px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-brand hover:text-brand dark:border-neutral-800 dark:text-neutral-100"
        >
          Try again
        </button>
        <Link href="/contact" className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-soft">
          Contact support
        </Link>
      </div>
    </div>
  );
}
