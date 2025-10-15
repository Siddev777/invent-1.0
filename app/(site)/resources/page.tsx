import { getResources } from '@/src/lib/data';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Resources',
  description: 'Articles, case studies, and downloads from Nextrillion Retail Private Limited.',
};

export default function ResourcesPage() {
  const resources = getResources();
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-16">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Insights & downloads</h1>
        <p className="text-neutral-600 dark:text-neutral-300">
          Learn how enterprises deploy smart displays, kiosks, and video walls with measurable ROI.
        </p>
      </header>
      <section className="grid gap-6 md:grid-cols-3">
        {resources.map((resource) => (
          <article key={resource.slug} className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
            <div className="relative h-48 w-full">
              <Image src={resource.featuredImage} alt="" fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <span className="text-xs font-semibold uppercase tracking-wide text-brand">{resource.category}</span>
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">{resource.title}</h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">{resource.summary}</p>
              <p className="text-xs text-neutral-400">{new Date(resource.publishedAt).toLocaleDateString('en-IN')}</p>
              <Link href={resource.url} className="mt-auto text-sm font-semibold text-brand">
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section id="downloads" className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Downloads</h2>
        <ul className="mt-4 space-y-3 text-sm text-neutral-600 dark:text-neutral-300">
          <li>
            <a href="/resources/catalogue.pdf" className="text-brand">Product catalogue (PDF)</a>
          </li>
          <li>
            <a href="/resources/warranty-policy.pdf" className="text-brand">Warranty policy</a>
          </li>
          <li>
            <a href="/resources/installation-checklist.pdf" className="text-brand">Installation checklist</a>
          </li>
        </ul>
      </section>
    </div>
  );
}
