import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/src/components/theme-provider';
import { siteConfig } from '@/config/site';
import { cn } from '@/src/lib/utils';
import { Toaster } from '@/src/components/toaster';
import { Analytics } from '@/src/components/analytics';
import { CookieConsent } from '@/src/components/cookie-consent';
import { Header } from '@/src/components/layout/header';
import { Footer } from '@/src/components/layout/footer';
import { DefaultSEO } from '@/src/components/seo/default-seo';
import { faqSchema, localBusinessSchema, organizationSchema } from '@/src/lib/schema';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nextrillion.example'),
  title: {
    default: `${siteConfig.companyName} | Smart Displays for Smarter Businesses`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description:
    'Smart displays, kiosks, and interactive panels with on-site warranty and PAN-India installation from Nextrillion Retail Private Limited.',
  keywords: ['smart tv', 'digital kiosk', 'video wall', 'interactive panel', 'nextrillion'],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.className, 'min-h-screen bg-white text-neutral-900 antialiased')}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <DefaultSEO />
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <script
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationSchema),
            }}
          />
          <script
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(localBusinessSchema),
            }}
          />
          <script
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqSchema,
              }),
            }}
          />
          <CookieConsent />
          <Toaster />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
