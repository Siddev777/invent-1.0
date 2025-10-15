'use client';

import { DefaultSeo } from 'next-seo';
import { siteConfig } from '@/config/site';

export function DefaultSEO() {
  return (
    <DefaultSeo
      titleTemplate={`%s | ${siteConfig.companyName}`}
      defaultTitle={`${siteConfig.companyName} | Smart Displays for Smarter Businesses`}
      description="Smart displays, kiosks, and digital signage with on-site warranty and PAN-India installation."
      openGraph={{
        type: 'website',
        locale: 'en_IN',
        siteName: siteConfig.companyName,
        images: [
          {
            url: siteConfig.defaultOGImage,
            width: 1200,
            height: 630,
            alt: siteConfig.companyName,
          },
        ],
      }}
      twitter={{
        handle: '@nextrillion',
        site: '@nextrillion',
        cardType: 'summary_large_image',
      }}
    />
  );
}
