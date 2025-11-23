// components/workflows/WorkflowDetail.tsx

import Link from "next/link";
import type { Workflow } from "@/lib/workflows";

export default function WorkflowDetail({ workflow }: { workflow: Workflow }) {
  const toolTags = workflow.tools
    .split("·")
    .flatMap((part) => part.split("/"))
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <main className="bg-white">
      {/* TOP BAND + HEADER */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-5xl px-4 pt-20 pb-14 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-1 text-xs text-slate-500 sm:text-sm">
            <Link
              href="/"
              className="underline-offset-4 hover:text-slate-900 hover:underline"
            >
              Home
            </Link>
            <span className="text-slate-400">/</span>
            <Link
              href="/workflows"
              className="underline-offset-4 hover:text-slate-900 hover:underline"
            >
              Workflows
            </Link>
            <span className="text-slate-400">/</span>
            <span className="truncate text-slate-600">{workflow.title}</span>
          </nav>

          {/* Header */}
          <header className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              WORKFLOW · {workflow.category}
            </p>
            <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              {workflow.title}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {workflow.summary}
            </p>
          </header>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12 lg:pt-10">
          {/* LEFT: HOW THE WORKFLOW RUNS */}
          <section aria-labelledby="steps-heading">
            <p
              id="steps-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400"
            >
              How the workflow runs
            </p>

            <ol className="mt-5 space-y-3 sm:space-y-4">
              {workflow.steps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 shadow-sm ring-1 ring-slate-100/70 transition hover:-translate-y-0.5 hover:bg-slate-50"
                >
                  <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#335EEA]/10 text-[11px] font-semibold text-[#335EEA]">
                    {index + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-slate-700">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-7 lg:space-y-8">
            {/* TOOLS CARD */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Tools in this build
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {toolTags.map((tool, idx) => (
                  <span
                    key={`${tool}-${idx}`}
                    className="inline-flex items-center rounded-full border border-[#335EEA]/20 bg-[#335EEA]/5 px-3 py-1 text-xs font-medium text-[#335EEA]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </section>

            {/* OUTCOME CARD */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Outcome
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-slate-700">
                {workflow.result}
              </p>
            </section>

            {/* CTA CARD — BRAND BLUE (MATCHING SERVICES PAGE) */}
            <section className="rounded-2xl border border-[#335EEA] bg-[#335EEA] px-6 py-7 text-white shadow-md sm:px-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-100/90">
                Ready to implement?
              </p>
              <p className="mt-3 text-sm leading-relaxed text-blue-50">
                Share your stack, volume, and edge cases — we’ll map this
                workflow onto your tools and recommend a low-risk first
                version to ship.
              </p>

              <div className="mt-5 space-y-2.5">
                {/* Primary CTA — সাদা বাটন, নীল টেক্সট */}
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-[#335EEA] shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md"
                >
                  Use this workflow in your stack
                </Link>

                {/* Secondary CTA — Ghost style */}
                <Link
                  href="/workflows"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-blue-100/80 bg-transparent px-4 py-2.5 text-sm font-medium text-blue-50 transition hover:bg-blue-500/20"
                >
                  Browse more workflows
                </Link>
              </div>

              <p className="mt-3 text-[11px] text-blue-100/90">
                No pressure, no spam — just a clear path to implementation.
              </p>
            </section>

            {/* BACK LINK */}
            <div className="pt-1">
              <Link
                href="/workflows"
                className="text-xs text-slate-500 underline-offset-4 hover:text-slate-900 hover:underline"
              >
                ← Back to all workflows
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
