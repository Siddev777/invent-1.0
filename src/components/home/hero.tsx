"use client";

import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-blue-50/60 py-24 dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-900/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 text-center md:flex-row md:text-left">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="flex-1 space-y-6">
          <span className="inline-flex items-center rounded-full border border-brand/30 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand shadow-soft">
            {siteConfig.tagline}
          </span>
          <h1 className="text-4xl font-bold leading-tight text-neutral-900 md:text-5xl dark:text-white">
            Smart Displays that Grow Your Business.
          </h1>
          <p className="max-w-2xl text-lg text-neutral-600 dark:text-neutral-300">
            Kiosks, smart TVs, and digital signage with on-site warranty and PAN-India installation. Deploy immersive experiences across retail, education, hospitality, and more.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark"
            >
              Get Quote
            </Link>
            <Link
              href="/resources/catalogue.pdf"
              className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:border-brand hover:text-brand dark:border-neutral-800 dark:text-neutral-100"
            >
              Download Catalogue
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <ul className="flex flex-wrap items-center gap-4 text-sm text-neutral-600 dark:text-neutral-300">
            <li>2-Year On-Site Warranty</li>
            <li>•</li>
            <li>PAN-India Service</li>
            <li>•</li>
            <li>Custom Sizes & Branding</li>
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }} className="flex flex-1 justify-center md:justify-end">
          <div className="relative aspect-[4/3] w-full max-w-lg overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-500/20 via-blue-400/10 to-blue-300/30 shadow-soft dark:border-neutral-800 dark:from-blue-400/10 dark:via-blue-500/5 dark:to-blue-500/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0B5FFF33,transparent_55%)]" />
            <div className="absolute inset-6 rounded-2xl bg-white/80 backdrop-blur-xl shadow-2xl dark:bg-neutral-900/80" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 8 }} className="rounded-2xl bg-neutral-900/90 px-6 py-4 text-left text-white shadow-soft">
                <p className="text-xs uppercase tracking-wide text-blue-200">Live demo</p>
                <p className="mt-1 text-lg font-semibold">Interactive product catalogue</p>
                <p className="mt-2 text-sm text-blue-100/80">Update content remotely, schedule playlists, and monitor uptime.</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
