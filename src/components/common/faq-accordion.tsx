'use client';

import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

type FAQItem = {
  question: string;
  answer: string;
};

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <Accordion.Root type="multiple" className="space-y-3">
      {items.map((item, index) => (
        <Accordion.Item key={item.question} value={`item-${index}`} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition dark:border-neutral-800 dark:bg-neutral-900">
          <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-neutral-800 transition hover:text-brand dark:text-neutral-100">
            {item.question}
            <ChevronDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
          </Accordion.Trigger>
          <Accordion.Content className="px-6 pb-6 text-sm text-neutral-600 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down dark:text-neutral-300">
            {item.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
