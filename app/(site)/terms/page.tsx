import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms governing use of Nextrillion Retail Private Limited digital properties.',
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16">
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Terms of Use</h1>
      <section className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300">
        <p>Use of this website constitutes acceptance of these terms. Content is provided for informational purposes only.</p>
        <p>Nextrillion reserves the right to update pricing, specifications, and availability without notice.</p>
        <p>For contractual agreements, refer to signed Master Service Agreements or Statements of Work.</p>
      </section>
    </div>
  );
}
