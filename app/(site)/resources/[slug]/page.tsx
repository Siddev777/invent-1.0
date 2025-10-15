import { allResources } from 'contentlayer/generated';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXContent } from '@/src/components/mdx/mdx-content';

interface ResourcePageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return allResources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({ params }: ResourcePageProps): Promise<Metadata> {
  const resource = allResources.find((entry) => entry.slug === params.slug);
  if (!resource) return {};
  return {
    title: resource.title,
    description: resource.summary,
  };
}

export default function ResourcePage({ params }: ResourcePageProps) {
  const resource = allResources.find((entry) => entry.slug === params.slug);
  if (!resource) {
    notFound();
  }
  const current = resource;

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-16">
      <span className="text-xs font-semibold uppercase tracking-wide text-brand">{current.category}</span>
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">{current.title}</h1>
      <p className="text-sm text-neutral-500">{new Date(current.publishedAt).toLocaleDateString('en-IN')}</p>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <MDXContent code={current.body.code} />
      </div>
    </div>
  );
}
