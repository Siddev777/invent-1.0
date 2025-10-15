import { Hero } from '@/src/components/home/hero';
import { getFeaturedProducts, getProducts } from '@/src/lib/data';
import { ProductCard } from '@/src/components/product/product-card';
import { siteConfig } from '@/config/site';
import { TestimonialCarousel } from '@/src/components/common/testimonial-carousel';
import Link from 'next/link';
import { FAQAccordion } from '@/src/components/common/faq-accordion';
import { WhatsAppButton } from '@/src/components/common/whatsapp-button';

const logos = ['acme', 'globex', 'initech', 'umbrella', 'wayne'];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts(4);
  return (
    <div className="space-y-24">
      <Hero />
      <section className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row">
          <div>
            <h2 className="text-3xl font-semibold text-neutral-900 dark:text-white">Product categories</h2>
            <p className="mt-2 max-w-xl text-neutral-600 dark:text-neutral-300">
              Explore smart displays engineered for reliability, remote management, and high-impact storytelling.
            </p>
          </div>
          <Link href="/products" className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:border-brand hover:text-brand dark:border-neutral-800 dark:text-neutral-100">
            View all products
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
      <section className="bg-neutral-50 py-16 dark:bg-neutral-900/50">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:flex-row">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold text-neutral-900 dark:text-white">Industries we empower</h2>
            <p className="mt-2 text-neutral-600 dark:text-neutral-300">
              Our deployment specialists orchestrate rollouts for retail chains, campuses, hospitals, and government facilities.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm font-semibold text-neutral-700 dark:text-neutral-200">
              {siteConfig.industries.map((industry) => (
                <li key={industry} className="rounded-2xl bg-white px-4 py-3 shadow-sm dark:bg-neutral-950/60">
                  {industry}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:w-1/2">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Why Nextrillion</h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-600 dark:text-neutral-300">
              {siteConfig.reasons.map((reason) => (
                <li key={reason} className="rounded-2xl border border-neutral-200 bg-white px-4 py-3 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60">
                  {reason}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-3xl border border-blue-100 bg-white/80 p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900/70">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-brand">Case study highlight</h4>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                A national QSR chain increased upsell conversions by 27% after launching dynamic menu boards with daypart scheduling.
              </p>
              <Link href="/resources" className="mt-4 inline-flex items-center text-sm font-semibold text-brand">
                Read more case studies →
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-semibold text-neutral-900 dark:text-white">Client partners</h2>
        <div className="mt-6 overflow-hidden">
          <div className="flex animate-marquee items-center gap-12 opacity-80">
            {logos.map((logo) => (
              <div key={logo} className="flex h-14 w-32 items-center justify-center rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-neutral-900 dark:text-white">What customers say</h2>
          <TestimonialCarousel />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-neutral-900 dark:text-white">Frequently asked questions</h2>
          <FAQAccordion items={siteConfig.faq} />
        </div>
      </section>
      <section className="bg-gradient-to-br from-brand to-brand-dark py-20 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center">
          <h2 className="text-3xl font-semibold">Ready to pilot a flagship experience?</h2>
          <p className="max-w-2xl text-base opacity-90">
            Book a discovery workshop with our solution architects to scope hardware, software, content, and deployment timelines.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton className="bg-white/10 hover:bg-white/20" />
            <Link href="/contact" className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold">
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
