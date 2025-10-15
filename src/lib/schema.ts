import { Product } from 'contentlayer/generated';
import { siteConfig } from '@/config/site';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.companyName,
  legalName: siteConfig.legalName,
  url: 'https://www.nextrillion.example',
  logo: '/logo.svg',
  sameAs: Object.values(siteConfig.social),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: siteConfig.phone,
    contactType: 'sales',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi'],
  },
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.companyName,
  address: siteConfig.address,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  openingHours: siteConfig.businessHours,
  image: ['/logo.svg'],
};

export const productSchema = (product: Product) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.body.raw.slice(0, 160),
  image: [product.heroImage, ...product.gallery],
  brand: {
    '@type': 'Brand',
    name: 'Nextrillion',
  },
  offers: {
    '@type': 'Offer',
    price: 'Contact for pricing',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
  },
});

export const faqSchema = siteConfig.faq.map((item) => ({
  '@type': 'Question',
  name: item.question,
  acceptedAnswer: {
    '@type': 'Answer',
    text: item.answer,
  },
}));
