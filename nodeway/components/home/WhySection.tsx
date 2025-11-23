'use client';

import Section from './Section';

const FEATURES = [
  {
    id: 'architecture-first',
    label: 'Approach',
    title: 'Architecture-first',
    description:
      'We design clean, high-quality workflows — no messy, fragile automations that break every other week.',
  },
  {
    id: 'tool-agnostic',
    label: 'Stack',
    title: 'Tool-agnostic',
    description:
      'We pick the right tools for your use case: n8n, Make, Zapier, Sheets, CRM — not just one platform.',
  },
  {
    id: 'scalable-efficient',
    label: 'Outcomes',
    title: 'Scalable & efficient',
    description:
      'Automations that grow with your business, stay maintainable, and are easy for your team to understand.',
  },
] as const;

type Feature = (typeof FEATURES)[number];

export default function WhySection() {
  return (
    <Section
      id="why"
      className="bg-white"
      containerClassName="max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      {/* Heading block */}
      <div className="max-w-3xl text-left">
        
        {/* Eyebrow */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Why nodeway
        </p>

        {/* Main title */}
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          A clean, modern approach to automation.
        </h2>

        <p className="mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
          We architect workflows that are stable, scalable, and data-accurate — so your team can
          focus on work, not fixing broken zaps.
        </p>
      </div>

      {/* Feature cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-3">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </Section>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:shadow-md">
      {/* Eyebrow */}
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
        {feature.label}
      </p>

      {/* Title */}
      <h3 className="mt-2 text-sm font-semibold text-slate-900">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="mt-2 text-sm text-slate-600">
        {feature.description}
      </p>
    </div>
  );
}
