import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const solutions = [
  {
    title: 'Retail & QSR',
    description: 'Dynamic menu boards, promo walls, and queue management for omnichannel retail and quick-service restaurants.',
    image: '/images/resources/retail-solution.svg',
  },
  {
    title: 'Education & Training',
    description: 'Interactive panels and hybrid classrooms with digital whiteboarding and cloud lesson recording.',
    image: '/images/resources/education-solution.svg',
  },
  {
    title: 'Corporate & Reception',
    description: 'Wayfinding kiosks, visitor management, and executive briefing room displays for modern workplaces.',
    image: '/images/resources/corporate-solution.svg',
  },
  {
    title: 'Healthcare & Government',
    description: 'Service kiosks, triage displays, and emergency alerts with accessibility features and 24/7 monitoring.',
    image: '/images/resources/health-solution.svg',
  },
];

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Industry-specific digital signage and kiosk solutions engineered by Nextrillion.',
};

export default function SolutionsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-16">
      <header className="max-w-2xl space-y-4">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Solutions tailored to your environment</h1>
        <p className="text-neutral-600 dark:text-neutral-300">
          Deployment blueprints for education, retail, hospitality, corporate, healthcare, and government programs.
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-2">
        {solutions.map((solution) => (
          <article key={solution.title} className="flex flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
            <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500/20 via-blue-400/10 to-blue-200/20">
              <Image src={solution.image} alt="" fill className="object-contain p-6" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">{solution.title}</h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">{solution.description}</p>
            </div>
            <Link href="/contact" className="mt-auto inline-flex items-center text-sm font-semibold text-brand">
              Book a strategy call →
            </Link>
          </article>
        ))}
      </div>
      <section className="rounded-3xl bg-neutral-50 p-10 dark:bg-neutral-900/50">
        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Case studies</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand">Retail</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">15% uplift in add-on sales after interactive kiosk rollout across 120 stores.</p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand">Education</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">20 campuses digitized with hybrid learning studios and cloud recording.</p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand">Corporate</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">Executive lobby transformed into immersive briefing center with 4K video wall.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
