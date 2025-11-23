// components/workflows/WorkflowsSection.tsx
'use client';

import Link from 'next/link';
import { WORKFLOWS, type Workflow } from '@/lib/workflows';

type WorkflowsSectionProps = {
  /** Home page এ true, Workflows page এ false (ওখানে PageHero থাকে) */
  showHeader?: boolean;
};

export default function WorkflowsSection({ showHeader = true }: WorkflowsSectionProps) {
  const items: Workflow[] = WORKFLOWS; // সবসময় সব workflow দেখাবে

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* Optional heading – Home এ দেখাবে, Workflows page এ নয় */}
        {showHeader && (
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Workflows
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Plug-and-play automation examples.
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Reference workflows we&apos;ve architected for modern teams — adapted to your tools,
              stack, and processes.
            </p>
          </div>
        )}

        {/* MAIN GRID: শুধু ৬টা workflow কার্ড, পরিষ্কার 3x2 লেআউট */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:mt-10">
          {items.map((workflow) => (
            <WorkflowCard key={workflow.slug} workflow={workflow} />
          ))}
        </div>
      </div>
    </section>
  );
}

type WorkflowCardProps = {
  workflow: Workflow;
};

function WorkflowCard({ workflow }: WorkflowCardProps) {
  const { slug, title, category, tools, result, summary } = workflow;

  return (
    <Link href={`/workflows/${slug}`} className="group block h-full">
      <article className="flex h-full flex-col rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:shadow-md sm:p-5">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
          <span>Workflow</span>
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          <span className="text-slate-500">{category}</span>
        </div>

        {/* Title — Services card title এর সাথে ম্যাচ */}
        <h3 className="mt-2 text-sm font-semibold text-slate-900">
          {title}
        </h3>

        {/* Summary */}
        <p className="mt-2 text-sm text-slate-600">
          {summary}
        </p>

        {/* Tools + Result */}
        <div className="mt-3 space-y-1.5 text-xs text-slate-500">
          <p>
            <span className="font-medium text-slate-700">Tools:</span> {tools}
          </p>
          <p>
            <span className="font-medium text-slate-700">Result:</span> {result}
          </p>
        </div>

        {/* CTA text */}
        <div className="mt-3 inline-flex items-center text-xs font-medium text-[#335EEA]">
          <span>View details</span>
          <span className="ml-0.5">→</span>
        </div>
      </article>
    </Link>
  );
}
