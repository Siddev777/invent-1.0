'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  company: z.string().min(2),
  message: z.string().min(10),
  honeypot: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm({ endpoint = '/api/contact', defaultValues }: { endpoint?: string; defaultValues?: Partial<ContactFormValues> }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const onSubmit = async (values: ContactFormValues) => {
    if (values.honeypot) return;
    setStatus('loading');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('success');
      reset();
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">Name</label>
          <input
            {...register('name')}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-brand focus:outline-none dark:border-neutral-800 dark:bg-neutral-900"
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">Email</label>
          <input
            {...register('email')}
            type="email"
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-brand focus:outline-none dark:border-neutral-800 dark:bg-neutral-900"
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">Phone</label>
          <input
            {...register('phone')}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-brand focus:outline-none dark:border-neutral-800 dark:bg-neutral-900"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">Company</label>
          <input
            {...register('company')}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-brand focus:outline-none dark:border-neutral-800 dark:bg-neutral-900"
          />
          {errors.company && <p className="mt-1 text-xs text-red-500">{errors.company.message}</p>}
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">How can we help?</label>
        <textarea
          {...register('message')}
          rows={4}
          className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-brand focus:outline-none dark:border-neutral-800 dark:bg-neutral-900"
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-neutral-400"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Submit enquiry'}
      </button>
      {status === 'success' && <p className="text-sm text-emerald-600">Thanks! We will reach out shortly.</p>}
      {status === 'error' && <p className="text-sm text-red-500">Something went wrong. Please try again.</p>}
    </form>
  );
}
