'use client';

import Section from './Section';
import { ToolPill } from './UI';

export default function ToolsSection() {
  return (
    <Section
      id="tools"
      className="bg-white"
      containerClassName="max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6 sm:space-y-8"
    >
      {/* Heading block */}
      <div className="max-w-3xl text-left">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Stack
        </p>

        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Tools we work with.
        </h2>

        <p className="mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
          We combine the right platforms for a clean, maintainable automation stack — so you’re not
          locked into one tool or a fragile setup.
        </p>
      </div>

      {/* Tools row */}
      <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-500">
        <ToolPill>n8n</ToolPill>
        <ToolPill>Make.com</ToolPill>
        <ToolPill>Zapier</ToolPill>
        <ToolPill>Airtable</ToolPill>
        <ToolPill>HubSpot</ToolPill>
        <ToolPill>Google Sheets</ToolPill>
      </div>
    </Section>
  );
}
