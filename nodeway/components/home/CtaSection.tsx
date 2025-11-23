'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Section from './Section';

export default function CtaSection() {
  return (
    <Section
      id="cta"
      className="border-b border-slate-100 bg-white"
      containerClassName="max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center"
    >
      <motion.div
        className="space-y-5"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Eyebrow */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Ready
        </p>

        {/* Heading */}
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Ready to automate your way?
        </h2>

        {/* Description */}
        <p className="mx-auto max-w-xl text-sm text-slate-600 sm:text-base">
          Share your stack, workflows, and goals — we’ll map out where automation can unlock time,
          revenue, and focus for your team.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {/* Primary CTA */}
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#335EEA] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#244bcc] hover:shadow-md"
          >
            Get started
          </Link>

          {/* Secondary CTA */}
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:text-slate-900 hover:shadow-md"
          >
            Book a discovery call
          </Link>
        </div>
      </motion.div>
    </Section>
  );
}
