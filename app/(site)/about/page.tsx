import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About',
  description: 'Inside Nextrillion Retail Private Limited—our mission, leadership, and service coverage.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-16">
      <header className="grid gap-8 md:grid-cols-[2fr,1fr]">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Built for enterprises that demand reliability</h1>
          <p className="text-neutral-600 dark:text-neutral-300">
            Nextrillion Retail Private Limited delivers smart displays, kiosks, and interactive experiences backed by on-site warranty and a nationwide service network.
          </p>
        </div>
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">At a glance</h2>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600 dark:text-neutral-300">
            <li>Founded in 2017 in Bengaluru, India</li>
            <li>Service coverage across 200+ cities</li>
            <li>ISO 9001 & ISO 27001 certified service centers</li>
            <li>In-house R&D for custom enclosures and controllers</li>
          </ul>
        </div>
      </header>
      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Leadership</h2>
          <div className="space-y-4">
            <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Riya Malhotra</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">Founder & CEO</p>
              <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
                15+ years building experiential retail and signage networks across APAC.
              </p>
            </article>
            <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Arjun Patel</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">CTO</p>
              <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
                Leads firmware, IoT integrations, and analytics for proactive fleet monitoring.
              </p>
            </article>
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">PAN-India service map</h2>
          <div className="relative h-80 overflow-hidden rounded-3xl border border-neutral-200 bg-gradient-to-br from-blue-500/10 via-blue-400/5 to-blue-300/10 shadow-soft dark:border-neutral-800 dark:bg-neutral-900/60">
            <Image src="/images/resources/india-map.svg" alt="India map" fill className="object-contain p-8" />
          </div>
        </div>
      </section>
      <section className="rounded-3xl bg-neutral-50 p-10 dark:bg-neutral-900/50">
        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Values</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Reliability</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">24/7 monitoring, proactive replacements, and rigorous QA.</p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Innovation</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">Modular hardware, AI-powered content optimization, and custom enclosures.</p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Sustainability</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">Energy-efficient panels, responsible recycling, and minimal packaging.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
