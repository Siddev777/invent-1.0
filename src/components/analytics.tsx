'use client';

import Script from 'next/script';
import { siteConfig } from '@/config/site';

export function Analytics() {
  if (!siteConfig.analytics.plausibleDomain) {
    return null;
  }

  return (
    <Script
      defer
      data-domain={siteConfig.analytics.plausibleDomain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
