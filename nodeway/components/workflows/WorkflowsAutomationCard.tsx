// components/workflows/WorkflowsAutomationCard.tsx
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function WorkflowsAutomationCard() {
  return (
    <motion.div
      className="relative rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.10)] backdrop-blur-sm sm:p-5"
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      animate={{ y: [0, -4, 0] }}
      transition={{
        duration: 5,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'mirror',
      }}
    >
      {/* subtle gradient glow */}
      <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-[#335EEA]/8 via-slate-50 to-cyan-100/10 opacity-80" />

      <div className="relative space-y-4">
        {/* Header row */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#335EEA]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
              Workflow preview
            </span>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1">
            <span className="relative flex h-4 w-4 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Live
            </span>
          </div>
        </div>

        {/* Subtitle */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Example: lead routing + CRM sync
          </p>
          <p className="mt-1 text-sm font-medium text-slate-900">
            New leads automatically scored, routed, and synced to your CRM.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-2 flex gap-3">
          {/* vertical line */}
          <div className="relative flex flex-col items-center pt-1">
            <div className="h-full w-px bg-gradient-to-b from-[#335EEA] via-slate-200 to-slate-200" />
          </div>

          {/* steps */}
          <div className="flex flex-1 flex-col gap-3">
            <TimelineStep
              index={1}
              title="Lead captured"
              meta="Form, ad lead, or webhook hits n8n / Make."
              active
            />
            <TimelineStep
              index={2}
              title="Enriched & scored"
              meta="Enrichment, routing logic, and qualification rules run."
            />
            <TimelineStep
              index={3}
              title="CRM updated"
              meta="New contact + deal created in HubSpot / Pipedrive with owner."
            />
            <TimelineStep
              index={4}
              title="Follow-up triggered"
              meta="Welcome sequence or task created for the sales team."
            />
          </div>
        </div>

        {/* Bottom meta + CTA */}
        <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-3 py-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              <span className="font-medium text-slate-800">Stack:</span>{' '}
              n8n / Make / Zapier + HubSpot / Pipedrive
            </p>
            <p>
              <span className="font-medium text-slate-800">Use cases:</span>{' '}
              lead routing, CRM sync, onboarding.
            </p>
          </div>

          <div className="sm:text-right">
            <Link
  href="/contact"
  className="inline-flex items-center justify-center rounded-full bg-[#335EEA] px-3 py-1.5 text-[11px] font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#244bcc] hover:shadow-md whitespace-nowrap"
>
  Integrate Your Stack
</Link>

          </div>
        </div>
      </div>
    </motion.div>
  );
}

type TimelineStepProps = {
  index: number;
  title: string;
  meta: string;
  active?: boolean;
};

function TimelineStep({ index, title, meta, active = false }: TimelineStepProps) {
  return (
    <div className="flex items-start gap-3">
      {/* dot + index */}
      <div className="mt-1 flex flex-col items-center">
        <div
          className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-semibold ${
            active
              ? 'border-[#335EEA] bg-[#335EEA]/10 text-[#335EEA]'
              : 'border-slate-200 bg-white text-slate-500'
          }`}
        >
          {index}
        </div>
      </div>

      {/* text */}
      <div className="flex-1 rounded-xl border border-slate-100 bg-white/90 px-3 py-2 shadow-sm">
        <p
          className={`text-[11px] font-medium ${
            active ? 'text-[#335EEA]' : 'text-slate-800'
          }`}
        >
          {title}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500">{meta}</p>
      </div>
    </div>
  );
}
