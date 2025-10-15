'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Amit Sharma',
    title: 'Head of Retail, UrbanStyle',
    quote:
      'Nextrillion delivered a nationwide digital signage rollout in under six weeks. Their support team is responsive and proactive.',
  },
  {
    name: 'Priya Nair',
    title: 'Marketing Director, EduNext',
    quote: 'Interactive panels transformed our training centers. We love the remote management dashboard.',
  },
  {
    name: 'Rahul Khanna',
    title: 'IT Manager, Medilife Hospitals',
    quote: 'The kiosks are rugged, reliable, and easy to service. PAN-India onsite warranty is a game changer for us.',
  },
];

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setIndex((prev) => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-10 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
      <AnimatePresence mode="wait">
        <motion.figure
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 text-neutral-700 dark:text-neutral-200"
        >
          <blockquote className="text-lg leading-relaxed">“{testimonials[index].quote}”</blockquote>
          <figcaption className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
            {testimonials[index].name} · {testimonials[index].title}
          </figcaption>
        </motion.figure>
      </AnimatePresence>
      <div className="mt-6 flex gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 flex-1 rounded-full ${index === i ? 'bg-brand' : 'bg-neutral-200 dark:bg-neutral-700'}`}
            aria-label={`Show testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
