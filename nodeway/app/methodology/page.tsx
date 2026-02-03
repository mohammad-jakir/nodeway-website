'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';

// TOC Data
const toc = [
  { id: 'overview', label: 'Overview' },
  { id: 'why-methodology', label: 'Why Methodology Matters' },
  { id: 'first-principles', label: 'Architectural First Principles' },
  { id: 'system-boundaries', label: 'System Boundaries & Guardrails' },
  { id: 'execution-phases', label: 'Execution Phases' },
  { id: 'risk-management', label: 'Risk & Failure Management' },
  { id: 'ownership-handoff', label: 'Ownership & Handoff' },
  { id: 'continuous-evolution', label: 'Continuous Evolution' },
  { id: 'methodology-summary', label: 'Methodology Summary' },
];

export default function MethodologyPage() {
  const [activeSection, setActiveSection] = useState('overview');

  // Native Scroll Spy (Matches Solutions Page Logic)
  useEffect(() => {
    const handleScroll = () => {
      const sections = toc.map(t => document.getElementById(t.id));
      // 150px buffer matches the visual offset created by scroll-mt-32 + navbar height
      const scrollPos = window.scrollY + 150;

      for (const section of sections) {
        if (section && section.offsetTop <= scrollPos && (section.offsetTop + section.offsetHeight) > scrollPos) {
          setActiveSection(section.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // 1. Root wrapper: Removed overflow-x-hidden to match the working Solutions page.
    // This ensures sticky sidebar works relative to the viewport.
    <div className="min-h-screen bg-white text-[#0B1F33] font-sans selection:bg-[#335EEA] selection:text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 lg:px-8 pb-24 pt-16 sm:pb-32 sm:pt-24">
        
        {/* Page Hero */}
        {/* FIX: Removed 'id="overview"' so the browser jumps to the section below, not here. */}
        <div className="max-w-3xl mb-20">
          <h1 className="text-4xl font-bold tracking-tight text-[#0B1F33] sm:text-5xl mb-6">
            Methodology
          </h1>
          <p className="text-xl text-[#0B1F33]/80 font-medium leading-relaxed mb-6">
            How we design, deploy, and operate autonomous systems with architectural discipline.
          </p>
          <p className="text-lg text-[#0B1F33]/70 leading-relaxed border-l-2 border-[#335EEA] pl-6">
            Our methodology exists to reduce uncertainty before automation is introduced. Every system we build follows a structured sequence that prioritizes clarity, control, and long‑term operability.
          </p>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden mb-16 border-b border-slate-100 pb-8">
          <span className="block text-xs font-bold uppercase tracking-wider text-[#0B1F33] mb-4">Contents</span>
          <nav className="grid gap-3">
            {toc.map((item) => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className="text-sm font-medium text-[#0B1F33]/80 hover:text-[#335EEA]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-16">
          
          {/* Sticky TOC */}
          <aside className="hidden lg:block">
            <nav className="sticky top-28">
              <ul className="space-y-3">
                {toc.map((item) => (
                  <li key={item.id}>
                    {/* Native Anchor Link */}
                    <a
                      href={`#${item.id}`}
                      className={`block text-sm font-medium transition-colors border-l-2 pl-4 py-1 ${
                        activeSection === item.id
                          ? 'border-[#335EEA] text-[#335EEA]'
                          : 'border-slate-100 text-[#0B1F33]/60 hover:text-[#0B1F33] hover:border-[#0B1F33]/30'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="space-y-24">
            
            {/* Overview */}
            {/* This is the unique target for id="overview" */}
            <section id="overview" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Overview</h2>
              <div className="text-lg text-[#0B1F33]/80 leading-relaxed space-y-4">
                <p>
                  Nodeway applies a disciplined engineering methodology to autonomous systems.
                </p>
                <p>
                  Automation is treated as production infrastructure, not experimentation. Every decision is evaluated through architectural feasibility, operational risk, and long‑term maintainability.
                </p>
              </div>
            </section>

            {/* Why Methodology Matters */}
            <section id="why-methodology" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Why Methodology Matters</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-4">
                Most automation failures are not caused by AI limitations. They are caused by:
              </p>
              <ul className="list-disc list-inside text-lg text-[#0B1F33]/80 space-y-2 marker:text-[#335EEA]">
                <li>Undefined system boundaries</li>
                <li>Poor escalation logic</li>
                <li>Hidden operational dependencies</li>
                <li>Unclear ownership</li>
              </ul>
              <p className="mt-4 text-lg text-[#0B1F33]/80 leading-relaxed">
                Our methodology exists to eliminate these failure modes before deployment.
              </p>
            </section>

            {/* Architectural First Principles */}
            <section id="first-principles" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Architectural First Principles</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-4">
                Every system is designed around a fixed set of principles:
              </p>
              <ul className="list-disc list-inside text-lg text-[#0B1F33]/80 space-y-2 marker:text-[#335EEA]">
                <li>Architecture before implementation</li>
                <li>Deterministic behavior over novelty</li>
                <li>Explicit decision boundaries</li>
                <li>Human override paths</li>
                <li>Security by default</li>
              </ul>
              <p className="mt-4 text-lg text-[#0B1F33]/80 leading-relaxed">
                These principles remain unchanged regardless of tools, models, or platforms.
              </p>
            </section>

            {/* System Boundaries & Guardrails */}
            <section id="system-boundaries" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">System Boundaries & Guardrails</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-6">
                Autonomous systems must know where they stop. We explicitly define:
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg">
                  <span className="block text-sm font-bold text-[#0B1F33] uppercase mb-1">Decisions</span>
                  <span className="text-base text-[#0B1F33]/70">What the system can decide</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg">
                  <span className="block text-sm font-bold text-[#335EEA] uppercase mb-1">Escalation</span>
                  <span className="text-base text-[#0B1F33]/70">What requires human escalation</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg">
                  <span className="block text-sm font-bold text-[#0B1F33] uppercase mb-1">Access</span>
                  <span className="text-base text-[#0B1F33]/70">What data can be accessed</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg">
                  <span className="block text-sm font-bold text-[#335EEA] uppercase mb-1">Prohibitions</span>
                  <span className="text-base text-[#0B1F33]/70">What actions are prohibited</span>
                </div>
              </div>
              <p className="mt-6 text-lg text-[#0B1F33]/80 leading-relaxed">
                This prevents silent failures and uncontrolled automation drift.
              </p>
            </section>

            {/* Execution Phases */}
            <section id="execution-phases" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Execution Phases</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-6">
                Every engagement follows a controlled execution sequence:
              </p>
              <div className="space-y-4">
                <div className="flex gap-4 items-baseline">
                   <span className="text-[#335EEA] font-mono font-bold text-sm uppercase shrink-0 w-24">Blueprinting</span>
                   <span className="text-lg text-[#0B1F33]/80">Architectural clarity and feasibility validation</span>
                </div>
                <div className="flex gap-4 items-baseline">
                   <span className="text-[#335EEA] font-mono font-bold text-sm uppercase shrink-0 w-24">Construction</span>
                   <span className="text-lg text-[#0B1F33]/80">Deterministic system implementation</span>
                </div>
                <div className="flex gap-4 items-baseline">
                   <span className="text-[#335EEA] font-mono font-bold text-sm uppercase shrink-0 w-24">Integration</span>
                   <span className="text-lg text-[#0B1F33]/80">Secure connection to existing ecosystems</span>
                </div>
                <div className="flex gap-4 items-baseline">
                   <span className="text-[#335EEA] font-mono font-bold text-sm uppercase shrink-0 w-24">Operation</span>
                   <span className="text-lg text-[#0B1F33]/80">Monitored execution with escalation rules</span>
                </div>
              </div>
              <p className="mt-6 text-lg text-[#0B1F33]/80 leading-relaxed font-medium">
                Phases are never skipped or merged.
              </p>
            </section>

            {/* Risk & Failure Management */}
            <section id="risk-management" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Risk & Failure Management</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-4">
                We assume systems will encounter edge cases. Our methodology accounts for failure through:
              </p>
              <ul className="list-disc list-inside text-lg text-[#0B1F33]/80 space-y-2 marker:text-[#335EEA]">
                <li>Predefined exception paths</li>
                <li>Fallback logic</li>
                <li>Monitoring and alerting</li>
                <li>Manual override mechanisms</li>
              </ul>
              <p className="mt-4 text-lg text-[#0B1F33]/80 leading-relaxed">
                Failure handling is designed before deployment, not after incidents.
              </p>
            </section>

            {/* Ownership & Handoff */}
            <section id="ownership-handoff" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Ownership & Handoff</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-4">
                Clients retain full ownership of:
              </p>
              <ul className="list-disc list-inside text-lg text-[#0B1F33]/80 space-y-2 marker:text-[#335EEA]">
                <li>Source code</li>
                <li>System logic</li>
                <li>Credentials and integrations</li>
                <li>Documentation and architecture diagrams</li>
              </ul>
              <p className="mt-4 text-lg text-[#0B1F33]/80 leading-relaxed font-medium">
                There are no black‑box dependencies.
              </p>
            </section>

            {/* Continuous Evolution */}
            <section id="continuous-evolution" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Continuous Evolution</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-4">
                Systems are expected to evolve. Changes are introduced through:
              </p>
              <ul className="list-disc list-inside text-lg text-[#0B1F33]/80 space-y-2 marker:text-[#335EEA]">
                <li>Controlled architectural review</li>
                <li>Backward‑compatible extensions</li>
                <li>Risk‑assessed deployment cycles</li>
              </ul>
              <p className="mt-4 text-lg text-[#0B1F33]/80 leading-relaxed">
                This prevents uncontrolled feature creep.
              </p>
            </section>

            {/* Methodology Summary */}
            <section id="methodology-summary" className="scroll-mt-32 bg-[#0B1F33]/5 p-8 rounded-xl border border-[#0B1F33]/10">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Methodology Summary</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-4">
                Our methodology prioritizes:
              </p>
              <ul className="list-disc list-inside text-lg text-[#0B1F33]/80 space-y-2 marker:text-[#335EEA] mb-6">
                <li>Predictable execution</li>
                <li>Operational safety</li>
                <li>Clear accountability</li>
                <li>Long‑term system integrity</li>
              </ul>
              <p className="text-lg font-medium text-[#335EEA]">
                Autonomy is introduced deliberately — never impulsively.
              </p>
            </section>

            {/* Final CTA */}
            <section id="start-with-blueprint" className="mt-24 pt-12 border-t border-slate-100">
              <div className="bg-[#0B1F33] rounded-2xl p-8 sm:p-12 text-center">
                <h3 className="text-2xl font-bold text-white">Start with a blueprint.</h3>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-white px-8 py-3 text-sm font-semibold text-[#0B1F33] hover:bg-slate-100 transition-colors"
                  >
                    Book a Technical Audit
                  </Link>
                </div>
              </div>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}