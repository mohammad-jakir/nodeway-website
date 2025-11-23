import Link from "next/link";
import type { Service } from "@/lib/services";

import { CheckCircle2, Users, Clock, ArrowRight } from "lucide-react";

export default function ServiceDetail({ service }: { service: Service }) {
  return (
    <main className="bg-white">
      {/* TOP BANNER + HEADER */}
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
              href="/services"
              className="underline-offset-4 hover:text-slate-900 hover:underline"
            >
              Services
            </Link>
            <span className="text-slate-400">/</span>
            <span className="truncate text-slate-600">{service.name}</span>
          </nav>

          {/* Header copy */}
          <header className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              SERVICES · {service.pillar}
            </p>
            <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              {service.name}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {service.tagline}
            </p>
          </header>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12 lg:pt-10">
          {/* LEFT: WHAT THIS UNLOCKS */}
          <section aria-labelledby="unlocks-heading">
            <p
              id="unlocks-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400"
            >
              What this unlocks
            </p>

            <div className="mt-5 space-y-4">
              {service.outcomes?.map((item, idx) => (
                <article
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm ring-1 ring-slate-100/60 transition hover:-translate-y-0.5 hover:bg-slate-50"
                >
                  <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#335EEA]/6">
                    <CheckCircle2 className="h-4 w-4 text-[#335EEA]" />
                  </div>
                  <p className="text-[15px] leading-relaxed text-slate-700">
                    {item}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-7 lg:space-y-8">
            {/* IDEAL FOR + TYPICAL ENGAGEMENT CARD */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Ideal for
              </p>

              <ul className="mt-3 space-y-1.5 text-[13px] text-slate-600">
                {service.idealFor?.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 leading-relaxed"
                  >
                    <Users className="h-4 w-4 flex-shrink-0 text-slate-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                  Typical engagement
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Usually delivered as a focused build over a few weeks, with a
                  clear scope, async check-ins, and the option to extend into a
                  light retainer for optimisation.
                </p>
                <div className="mt-2 inline-flex items-center gap-1 text-[12px] text-slate-500">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Scoped, low-drag collaboration</span>
                </div>
              </div>
            </section>

            {/* NEXT STEP CTA CARD — BRAND BLUE VARIANT */}
            <section className="rounded-2xl border border-[#335EEA] bg-[#335EEA] px-6 py-7 text-white shadow-md sm:px-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-100/90">
                Next step
              </p>
              <p className="mt-3 text-sm leading-relaxed text-blue-50">
                Share your current tools, recent edge cases, and where
                you&apos;re trying to get to — we’ll map the ideal workflow and
                recommend a clear, low-risk starting point.
              </p>

              <div className="mt-5 space-y-2.5">
                {/* Primary CTA — সাদা বাটন, নীল টেক্সট → খুব হাই কনট্রাস্ট */}
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-[#335EEA] shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md"
                >
                  Start your automation project
                  <ArrowRight className="h-4 w-4" />
                </Link>

                {/* Secondary CTA — Ghost style, সাদা বর্ডার/টেক্সট */}
                <Link
                  href="/workflows"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-blue-100/80 bg-transparent px-4 py-2.5 text-sm font-medium text-blue-50 transition hover:bg-blue-500/20"
                >
                  See example workflows
                </Link>
              </div>

              <p className="mt-3 text-[11px] text-blue-100/90">
                No spam, no pressure — just a clear view of what this could
                unlock.
              </p>
            </section>

            {/* BACK LINK */}
            <div className="pt-1">
              <Link
                href="/services"
                className="text-xs text-slate-500 underline-offset-4 hover:text-slate-900 hover:underline"
              >
                ← Back to all services
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
