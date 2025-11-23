'use client';

import Link from 'next/link';
import Section from './Section';
import { CaseCard } from './UI';

export default function CaseStudiesSection() {
  return (
    <Section
      id="case-studies"
      className="border-b border-slate-100 bg-white"
      containerClassName="max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8 sm:space-y-10"
    >
      {/* Heading + CTA */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Results
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Automation success stories.
          </h2>

          <p className="mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            A few examples of the kinds of outcomes we engineer — clearer pipelines, faster
            handoffs, and less manual busywork for your team.
          </p>
        </div>

        {/* Small CTA to workflows page */}
        <div className="md:text-right">
          <Link
            href="/workflows"
            className="inline-flex items-center text-xs font-medium text-[#335EEA] hover:underline"
          >
            View all workflows<span className="ml-1">→</span>
          </Link>
        </div>
      </div>

      {/* Case cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <CaseCard
          title="Lead routing for a real estate team"
          body="Reduced manual work by 70% and added 4 new automated touchpoints."
        />
        <CaseCard
          title="Pipeline visibility for an agency"
          body="Synced CRM, Sheets, and reporting into a single automated view."
        />
        <CaseCard
          title="Onboarding automation"
          body="Turned a 12-step onboarding process into a single automated workflow."
        />
      </div>
    </Section>
  );
}
