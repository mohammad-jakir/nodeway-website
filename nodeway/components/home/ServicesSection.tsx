// components/home/ServicesSection.tsx
'use client';

import Link from 'next/link';
import { SERVICES, type Service } from '@/lib/services';

type ServicesSectionProps = {
  showHeader?: boolean;
};

export default function ServicesSection({ showHeader = true }: ServicesSectionProps) {
  const items: Service[] = SERVICES;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

        {/* Header (Only on Home) */}
        {showHeader && (
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              What we automate
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Systems we turn into clean workflows.
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              From first touchpoint to reporting — we design automation that actually works inside
              your stack, not against it.
            </p>
          </div>
        )}

        {/* GRID */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="group block h-full">
      <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:shadow-md">

        {/* BADGE Row – restored to original Nodeway design */}
        <div className="flex items-center gap-2">
          <div className="rounded-md bg-slate-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#335EEA]">
            {service.pillar.split(' ')[0]}
          </div>

          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
            Service
          </span>
        </div>

        {/* Title + tagline */}
        <h3 className="mt-3 text-sm font-semibold text-slate-900 leading-snug">
          {service.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {service.tagline}
        </p>

        {/* CTA */}
        <div className="mt-4 inline-flex items-center text-xs font-medium text-[#335EEA]">
          <span>View details</span>
          <span className="ml-0.5">→</span>
        </div>
      </article>
    </Link>
  );
}
