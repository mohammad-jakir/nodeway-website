'use client';

import Section from './Section';
import { StepCard } from './UI';

export default function ProcessSection() {
  return (
    <Section
      id="process"
      className="border-b border-slate-100 bg-white"
      containerClassName="space-y-8 sm:space-y-10"
    >
      {/* Heading block */}
      <div className="max-w-3xl text-left">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Process
        </p>

        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          A simple process. Zero complexity.
        </h2>

        <p className="mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
          From first discovery to live automation, we keep every step structured, transparent,
          and easy for your team to follow.
        </p>
      </div>

      {/* Steps grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StepCard
          step="01"
          title="Discover"
          body="We map your operations and identify high-impact automation opportunities."
        />
        <StepCard
          step="02"
          title="Architect"
          body="We design clean workflows with the right tools, logic, and safeguards."
        />
        <StepCard
          step="03"
          title="Build"
          body="We implement, test, and refine automations in short, focused sprints."
        />
        <StepCard
          step="04"
          title="Scale"
          body="We monitor, optimize, and extend your systems as your business grows."
        />
      </div>
    </Section>
  );
}
