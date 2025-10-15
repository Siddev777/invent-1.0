import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy practices for Nextrillion Retail Private Limited.',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16">
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Privacy Policy</h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-300">
        This is a sample privacy policy. Replace with your legal team’s approved copy prior to launch.
      </p>
      <section className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300">
        <p>We collect contact information submitted through enquiry forms solely to respond to business requests.</p>
        <p>Analytics are aggregated and anonymized. No personally identifiable information is sold or shared.</p>
        <p>To opt out or request data deletion, email privacy@nextrillion.example.</p>
      </section>
    </div>
  );
}
