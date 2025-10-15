import Link from 'next/link';
import { siteConfig } from '@/config/site';

const footerLinks = [
  {
    title: 'Company',
    links: [
      { name: 'About', href: '/about' },
      { name: 'Solutions', href: '/solutions' },
      { name: 'Careers', href: '/about#careers' },
      { name: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { name: 'Warranty', href: '/support#warranty' },
      { name: 'Service Request', href: '/support#service' },
      { name: 'Downloads', href: '/resources#downloads' },
      { name: 'FAQ', href: '/support#faq' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Use', href: '/terms' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/80 dark:border-neutral-800 dark:bg-neutral-950/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="text-lg font-semibold">
            {siteConfig.companyName}
          </Link>
          <p className="text-sm text-neutral-600 dark:text-neutral-300">{siteConfig.tagline}</p>
          <div className="space-y-2 text-sm text-neutral-500 dark:text-neutral-400">
            <p>{siteConfig.address}</p>
            <p>{siteConfig.businessHours}</p>
            <p>
              <a href={`tel:${siteConfig.phone}`} className="hover:text-brand">
                {siteConfig.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-brand">
                {siteConfig.email}
              </a>
            </p>
          </div>
        </div>
        {footerLinks.map((section) => (
          <div key={section.title} className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-700 dark:text-neutral-200">
              {section.title}
            </h3>
            <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-brand">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-neutral-200/80 bg-white/50 py-6 text-center text-xs text-neutral-500 dark:border-neutral-800/80 dark:bg-neutral-950/50">
        © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
