'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';

// TOC Data
const toc = [
  { id: 'overview', label: 'Overview' },
  { id: 'why-engagement-models', label: 'Why Engagement Models' },
  { id: 'engagement-overview', label: 'Engagement Overview' },
  { id: 'technical-audit', label: 'Technical Audit' },
  { id: 'system-build', label: 'System Build' },
  { id: 'managed-operations', label: 'Managed Operations' },
  { id: 'engineering-retainers', label: 'Engineering Retainers' },
  { id: 'model-flow', label: 'Connection Flow' },
  { id: 'commercial-philosophy', label: 'Commercial Philosophy' },
];

export default function EngagementPage() {
  const [activeSection, setActiveSection] = useState('overview');

  // Native Scroll Spy (Matching the working Methodology Page)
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
    // 1. Root wrapper: No overflow-x-hidden. Ensures sticky elements work relative to viewport.
    <div className="min-h-screen bg-white text-[#0B1F33] font-sans selection:bg-[#335EEA] selection:text-white">
      <Navbar />

      {/* 2. REMOVED the inner 'overflow-x-hidden' wrapper entirely.
          This was the root cause of the sticky TOC breaking. */}
      
      <main className="mx-auto max-w-7xl px-6 lg:px-8 pb-24 pt-16 sm:pb-32 sm:pt-24">
        
        {/* Page Hero */}
        {/* Kept id="overview" here because unlike Methodology, there is no separate Overview section below. 
            This serves as the target for the first TOC link. */}
        <div id="overview" className="max-w-3xl mb-20 scroll-mt-32">
          <h1 className="text-4xl font-bold tracking-tight text-[#0B1F33] sm:text-5xl mb-6">
            Engagement Models
          </h1>
          <p className="text-xl text-[#0B1F33]/80 font-medium leading-relaxed">
            Structured collaboration models for building, deploying, and operating autonomous systems.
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
                    {/* Native Anchor Link: No JS override, just pure browser navigation */}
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
            
            {/* Why Engagement Models */}
            <section id="why-engagement-models" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Why Engagement Models</h2>
              <div className="text-lg text-[#0B1F33]/80 leading-relaxed space-y-4">
                <p>
                  We do not sell hours; we sell operational outcomes. Traditional agency models often incentivize inefficiency by billing for time rather than results.
                </p>
                <p>
                  Our engagement structures are strictly defined to align engineering velocity with operational reality. This ensures that every line of code deployed serves a clear, pre-defined business function without scope creep.
                </p>
              </div>
            </section>

            {/* Engagement Overview */}
            <section id="engagement-overview" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Engagement Overview</h2>
              <ol className="space-y-4 list-decimal list-inside text-lg text-[#0B1F33]/80 marker:text-[#335EEA] marker:font-bold">
                <li className="pl-2"><strong>Technical Audit:</strong> The Blueprint.</li>
                <li className="pl-2"><strong>System Build:</strong> The Execution.</li>
                <li className="pl-2"><strong>Managed Operations:</strong> The Governance.</li>
                <li className="pl-2"><strong>Engineering Retainers:</strong> The Evolution.</li>
              </ol>
            </section>

            {/* Technical Audit */}
            <section id="technical-audit" className="scroll-mt-32 border-l-4 border-[#335EEA] pl-6 py-2 bg-[#335EEA]/5">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Technical Audit</h2>
              <p className="text-[#335EEA] font-bold text-sm uppercase tracking-wide mb-4">Mandatory Entry Point</p>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-6">
                We do not guess. Before any engineering begins, we map your current infrastructure, define the architectural requirements, and validate feasibility. This is a fixed-scope engagement to define the critical path and de-risk the investment.
              </p>
              <Link href="/contact" className="text-[#335EEA] font-semibold hover:underline decoration-2 underline-offset-4">
                Start with a Technical Audit →
              </Link>
            </section>

            {/* System Build */}
            <section id="system-build" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">System Build</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-8">
                Project-based execution. We deploy the architected system as a fixed-outcome engagement. We ship code, configure infrastructure, and transfer full ownership to your team or transition to managed operations.
              </p>
              
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                <h3 className="text-sm font-bold text-[#0B1F33] uppercase tracking-wide mb-3">What we do NOT do</h3>
                <p className="text-sm text-[#0B1F33]/70">
                  We do not engage in vague "hourly" builds with undefined endpoints. We execute the blueprint defined during the Audit.
                </p>
              </div>
            </section>

            {/* Managed Operations */}
            <section id="managed-operations" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Managed Operations</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed">
                For high-volume autonomous agents (WhatsApp, Support, Outreach), we provide the operational infrastructure. This is not "support"; this is managed reliability with strict SLAs. We ensure uptime, handle edge cases, and maintain compliance with platform policies.
              </p>
            </section>

            {/* Engineering Retainers */}
            <section id="engineering-retainers" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Engineering Retainers</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed">
                Systems evolve. Our retainers are structured for ongoing architectural improvements and feature expansion, not ad-hoc bug fixing. We maintain the infrastructure's integrity as your business scales.
              </p>
            </section>

            {/* Connection Flow */}
            <section id="model-flow" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">How These Models Connect</h2>
              <p className="text-xl font-mono text-[#335EEA] tracking-tight">
                Audit &nbsp;→&nbsp; Build &nbsp;→&nbsp; Operate &nbsp;→&nbsp; Evolve
              </p>
            </section>

            {/* Commercial Philosophy */}
            <section id="commercial-philosophy" className="scroll-mt-32">
              <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Commercial Philosophy</h2>
              <p className="text-lg text-[#0B1F33]/80 leading-relaxed">
                Price follows scope. We provide fixed-fee proposals only <strong>after</strong> the Technical Audit is complete. We do not provide "ballpark" estimates for complex adaptive systems. Uncertainty is expensive; we eliminate it first.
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