import { Metadata } from 'next';
import { ContactForm } from '@/src/components/forms/contact-form';
import { siteConfig } from '@/config/site';
import { WhatsAppButton } from '@/src/components/common/whatsapp-button';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Connect with Nextrillion Retail Private Limited for product demos, proposals, or partnerships.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-16">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Let’s design your next experience</h1>
        <p className="text-neutral-600 dark:text-neutral-300">
          Share your requirements and we will schedule a tailored walkthrough of relevant solutions.
        </p>
      </header>
      <section className="grid gap-10 md:grid-cols-[1.3fr,1fr]">
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
          <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">General enquiry</h2>
          <ContactForm />
        </div>
        <aside className="space-y-6">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Contact details</h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
              <li>
                <strong className="block text-neutral-900 dark:text-white">Phone</strong>
                <a href={`tel:${siteConfig.phone}`} className="text-brand">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <strong className="block text-neutral-900 dark:text-white">Email</strong>
                <a href={`mailto:${siteConfig.email}`} className="text-brand">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <strong className="block text-neutral-900 dark:text-white">Address</strong>
                <span>{siteConfig.address}</span>
              </li>
              <li>
                <strong className="block text-neutral-900 dark:text-white">Hours</strong>
                <span>{siteConfig.businessHours}</span>
              </li>
            </ul>
            <WhatsAppButton className="mt-6 w-full justify-center" />
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Visit us</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">
              Schedule a demo at our Bengaluru experience center. Please book in advance for guided tours.
            </p>
            <a href={siteConfig.mapLink} className="mt-4 inline-flex items-center text-sm font-semibold text-brand">
              View on Google Maps →
            </a>
          </div>
        </aside>
      </section>
    </div>
  );
}
