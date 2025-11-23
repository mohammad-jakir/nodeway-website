// components/home/PricingSection.tsx
"use client";

import Link from "next/link";
import Section from "./Section";

const PRICING = [
  {
    id: "project",
    label: "Pay-per-project",
    description: "Scoped automation builds with clear outcomes and timelines.",
  },
  {
    id: "hourly",
    label: "Hourly consulting",
    description: "Architecture, audits, and troubleshooting on-demand.",
  },
  {
    id: "retainer",
    label: "Monthly retainers",
    description: "Ongoing improvements, monitoring, and new workflow builds.",
  },
];

type PricingSectionProps = {
  /** Home পেজে true (heading + CTA), Pricing পেজে false (শুধু কার্ড) */
  showHeader?: boolean;
};

export default function PricingSection({ showHeader = true }: PricingSectionProps) {
  return (
    <Section
      id="pricing"
      className="border-b border-slate-100 bg-white"
      containerClassName="space-y-10"
    >
      {showHeader && (
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* Left: heading */}
          <div className="max-w-2xl space-y-3 text-center md:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Pricing
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Flexible pricing that fits your workflow.
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Start small, validate quickly, and scale into retainer-based support — without
              getting locked into the wrong model.
            </p>
          </div>

          {/* Right: CTA link – exactly same style as other "View details" links */}
          <Link
            href="/pricing"
            className="inline-flex items-center text-xs font-medium text-[#335EEA] hover:underline"
          >
            View all workflows<span className="ml-0.5">→</span>
          </Link>
        </div>
      )}

      {/* Pricing cards – same card style as ServicesSection */}
      <div className="mt-2 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PRICING.map((tier) => (
          <PricingCard key={tier.id} tier={tier} />
        ))}
      </div>
    </Section>
  );
}

type PricingTier = (typeof PRICING)[number];

function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:shadow-md">
      <h3 className="text-sm font-semibold text-slate-900">{tier.label}</h3>
      <p className="mt-2 text-sm text-slate-600">{tier.description}</p>
    </div>
  );
}
