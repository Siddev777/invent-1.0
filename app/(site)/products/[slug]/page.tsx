import { notFound } from 'next/navigation';
import { allProducts } from 'contentlayer/generated';
import { getProductBySlug, getRelatedProducts } from '@/src/lib/data';
import { Metadata } from 'next';
import { Gallery } from '@/src/components/product/gallery';
import { SpecTable } from '@/src/components/product/spec-table';
import { FAQAccordion } from '@/src/components/common/faq-accordion';
import { ContactForm } from '@/src/components/forms/contact-form';
import { siteConfig } from '@/config/site';
import { productSchema } from '@/src/lib/schema';
import { ProductCard } from '@/src/components/product/product-card';
import { MDXContent } from '@/src/components/mdx/mdx-content';

interface ProductPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return {};
  }
  return {
    title: product.name,
    description: `${product.name} — ${product.size} ${product.resolution} ${product.orientation}`,
    openGraph: {
      title: product.name,
      description: product.body.raw.slice(0, 140),
      images: [product.heroImage],
    },
  };
}

export async function generateStaticParams() {
  return allProducts.map((product) => ({ slug: product.slug }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }
  const related = getRelatedProducts(product);

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-16">
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema(product)) }} />
      <div className="grid gap-10 md:grid-cols-2">
        <Gallery product={product} />
        <div className="space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-brand">{product.category}</span>
            <h1 className="mt-3 text-4xl font-bold text-neutral-900 dark:text-white">{product.name}</h1>
            <div className="prose prose-neutral mt-4 max-w-none dark:prose-invert">
              <MDXContent code={product.body.code} />
            </div>
          </div>
          <SpecTable product={product} />
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">Request a tailored quote</h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              Share deployment details, and our consultants will respond within one business day.
            </p>
            <ContactForm defaultValues={{ message: `Interested in ${product.name}` }} endpoint="/api/quote" />
          </div>
        </div>
      </div>
      <section className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Common questions</h2>
          <FAQAccordion items={siteConfig.faq} />
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Downloads</h2>
          <a href="/resources/catalogue.pdf" className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:border-brand hover:text-brand dark:border-neutral-800 dark:text-neutral-100">
            PDF Datasheet
          </a>
          <h3 className="mt-6 text-lg font-semibold text-neutral-900 dark:text-white">Related products</h3>
          <div className="grid gap-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} className="border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
