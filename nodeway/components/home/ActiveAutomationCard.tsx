'use client';

import { motion } from 'framer-motion';

/**
 * Single step in the automation timeline.
 */
type StepItem = {
  id: number;
  title: string;
  description: string;
  /**
   * Optional flag to highlight the primary / active step.
   */
  active?: boolean;
};

const STEPS: readonly StepItem[] = [
  {
    id: 1,
    title: 'Lead captured',
    description: 'Form, ad lead, or webhook hits n8n / Make.',
    active: true,
  },
  {
    id: 2,
    title: 'Enriched & scored',
    description: 'Enrichment, routing logic, and qualification rules run.',
  },
  {
    id: 3,
    title: 'CRM updated',
    description:
      'New contact + deal created in HubSpot / Pipedrive with owner.',
  },
  {
    id: 4,
    title: 'Follow-up triggered',
    description: 'Welcome sequence or task created for the sales team.',
  },
];

/**
 * Floating workflow preview card used on the home hero.
 */
export default function ActiveAutomationCard() {
  return (
    <motion.div
      className="relative rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_22px_60px_rgba(15,23,42,0.12)] backdrop-blur-sm sm:p-5"
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      animate={{ y: [0, -4, 0] }}
      transition={{
        duration: 6,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'mirror',
      }}
    >
      {/* subtle gradient glow behind card */}
      <div className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-[#335EEA]/14 via-slate-50 to-cyan-100/14 blur-2xl" />

      <div className="relative space-y-4">
        {/* Header row */}
        <div className="flex items-center justify-between gap-3">
          {/* Eyebrow pill */}
          <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/90 px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#335EEA]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Active automation flow
            </span>
          </div>

          {/* LIVE pill */}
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

        {/* Title + subtitle */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Example: lead routing + CRM sync
          </p>
          <p className="mt-2 text-sm font-medium text-slate-900">
            Leads moving from capture → CRM → follow-up, in real time.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-3 flex gap-3">
          {/* Vertical progress line */}
          <div className="relative flex flex-col items-center pt-1">
            <div className="h-full w-px bg-gradient-to-b from-[#335EEA] via-slate-200 to-slate-200" />
          </div>

          {/* Steps */}
          <div className="flex flex-1 flex-col gap-3">
            {STEPS.map((step) => (
              <TimelineStep key={step.id} step={step} />
            ))}
          </div>
        </div>

        {/* Bottom meta strip */}
        <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-slate-100 bg-slate-50/80 px-3 py-3 text-[11px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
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

          <p className="text-[11px] font-medium text-slate-400 sm:text-right">
            100% observable workflow
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Single timeline step row.
 */
function TimelineStep({ step }: { step: StepItem }) {
  const { id, title, description, active } = step;

  return (
    <div className="flex items-start gap-3">
      {/* Number dot */}
      <div className="mt-1 flex flex-col items-center">
        <div
          className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-semibold ${
            active
              ? 'border-[#335EEA] bg-[#335EEA]/10 text-[#335EEA]'
              : 'border-slate-200 bg-white text-slate-500'
          }`}
        >
          {id}
        </div>
      </div>

      {/* Step body */}
      <div className="flex-1 rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-sm">
        <p
          className={`text-[11px] font-medium ${
            active ? 'text-[#335EEA]' : 'text-slate-800'
          }`}
        >
          {title}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500">{description}</p>
      </div>
    </div>
  );
}
