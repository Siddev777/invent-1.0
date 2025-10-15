export const siteConfig = {
  companyName: 'Nextrillion Retail Private Limited',
  legalName: 'Nextrillion Retail Private Limited',
  tagline: 'Smart Displays for Smarter Businesses.',
  address: 'Level 5, Tech Park, Bengaluru, Karnataka 560001',
  phone: '+91-98765-43210',
  whatsappNumber: '+919876543210',
  email: 'sales@nextrillion.example',
  mapLink: 'https://maps.app.goo.gl/example',
  businessHours: 'Monday – Saturday: 9:00 AM – 7:00 PM IST',
  social: {
    linkedin: 'https://www.linkedin.com/company/nextrillion',
    youtube: 'https://youtube.com/@nextrillion',
    facebook: 'https://facebook.com/nextrillion',
    instagram: 'https://instagram.com/nextrillion',
  },
  defaultOGImage: '/og/default.svg',
  primaryColor: '#0B5FFF',
  analytics: {
    plausibleDomain: 'analytics.nextrillion.example',
  },
  navigation: [
    { name: 'Products', href: '/products' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Resources', href: '/resources' },
    { name: 'Support', href: '/support' },
    { name: 'About', href: '/about' },
  ],
  industries: ['Retail', 'Education', 'Hospitality', 'Corporate', 'Healthcare', 'Government'],
  reasons: [
    '2-Year On-Site Warranty',
    'PAN-India Service Network',
    'Custom Sizes & Branding',
    'Energy-Efficient Displays',
    'Dedicated Project Managers',
  ],
  faq: [
    {
      question: 'Do you provide installation support across India?',
      answer:
        'Yes. Our certified engineers offer installation and training in 200+ cities across India with standard SLAs.',
    },
    {
      question: 'What is the standard warranty on displays?',
      answer: 'Most displays ship with a 24-month on-site warranty, extendable to 36 months with AMC options.',
    },
    {
      question: 'Can we customize enclosures and branding?',
      answer:
        'Absolutely. We offer powder-coated finishes, vinyl branding, and custom hardware integrations tailored to your use case.',
    },
    {
      question: 'How do you handle content management?',
      answer:
        'We integrate with leading CMS platforms and offer cloud-based scheduling dashboards along with remote management service.',
    },
  ],
};

export type SiteConfig = typeof siteConfig;
