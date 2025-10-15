'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/src/lib/utils';

const STORAGE_KEY = 'nextrillion-consent';

type ConsentState = 'pending' | 'accepted' | 'rejected';

export function CookieConsent() {
  const [consent, setConsent] = useState<ConsentState>('pending');

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as ConsentState | null;
    if (stored) {
      setConsent(stored);
    }
  }, []);

  useEffect(() => {
    if (consent !== 'pending') {
      window.localStorage.setItem(STORAGE_KEY, consent);
    }
  }, [consent]);

  if (consent !== 'pending') {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="flex w-full max-w-3xl flex-col gap-3 rounded-2xl bg-neutral-900/90 p-4 text-sm text-neutral-100 shadow-soft md:flex-row md:items-center md:justify-between">
        <p className="md:max-w-xl">
          We use analytics cookies to understand traffic. You can decline non-essential cookies.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setConsent('rejected')}
            className={cn(
              'rounded-full border border-neutral-100/50 px-4 py-2 text-xs font-semibold uppercase tracking-wide transition hover:bg-neutral-100/10',
            )}
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => setConsent('accepted')}
            className="rounded-full bg-brand px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-soft transition hover:bg-brand-dark"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
