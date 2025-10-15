import { Metadata } from 'next';
import { FAQAccordion } from '@/src/components/common/faq-accordion';
import { ContactForm } from '@/src/components/forms/contact-form';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Warranty coverage, service request form, and installation FAQs for Nextrillion customers.',
};

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-16">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Support & service</h1>
        <p className="text-neutral-600 dark:text-neutral-300">
          Submit warranty claims, request onsite support, and explore installation best practices.
        </p>
      </header>
      <section id="warranty" className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Warranty coverage</h2>
        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
          Most displays include 24 months of onsite warranty covering parts, labour, and travel. Extended warranty and AMC plans are available for mission-critical deployments.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-600 dark:text-neutral-300">
          <li>Response time within 24 hours for metro cities, 48 hours for other regions.</li>
          <li>Remote diagnostics to reduce truck rolls.</li>
          <li>Replacement units for escalated downtime incidents.</li>
        </ul>
      </section>
      <section id="service" className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Service request</h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-300">
            Fill in the details, and we will dispatch engineers based on your SLA tier.
          </p>
          <ContactForm endpoint="/api/support" />
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white" id="faq">
            Installation FAQs
          </h2>
          <FAQAccordion items={siteConfig.faq} />
        </div>
      </section>
    </div>
  );
}
