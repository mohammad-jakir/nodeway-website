'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Section from './Section';
import { Stat } from './UI';
import ActiveAutomationCard from './ActiveAutomationCard';

export default function HeroSection() {
  return (
    <Section
      id="hero"
      className="border-b border-slate-100 bg-white"
      containerClassName="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-16"
    >
      {/* Left copy */}
      <motion.div
        className="max-w-xl space-y-6 text-center lg:text-left"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Eyebrow */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#335EEA]/80">
          nodeway
        </p>

        {/* Main heading */}
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
          Automate your way.
        </h1>

        {/* Subheading */}
        <p className="text-base font-medium text-slate-800 sm:text-lg">
          Build smart workflows with n8n, Make &amp; Zapier.
        </p>

        {/* Supporting copy */}
        <p className="text-sm sm:text-base leading-relaxed text-slate-600">
          We design and engineer automation systems that save time, cut cost, and
          scale your business — clean, simple, and fully optimized.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 lg:justify-start">
          {/* Primary CTA */}
          <Link
            href="#cta"
            className="inline-flex items-center justify-center rounded-full bg-[#335EEA] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#244bcc] hover:shadow-md"
          >
            Get started
          </Link>

          {/* Secondary CTA */}
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:text-slate-900 hover:shadow-md"
          >
            Book a free audit
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:mx-auto sm:max-w-sm lg:mx-0">
          <Stat label="Workflows delivered" value="100+" />
          <Stat label="Avg. manual hours saved" value="40–60%" />
        </div>
      </motion.div>

      {/* Right workflow card */}
      <motion.div
        className="w-full max-w-md lg:ml-auto"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
      >
        <ActiveAutomationCard />
      </motion.div>
    </Section>
  );
}
