'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
// 👇 FIX: Correct import path for Footer
import Footer from '@/components/Footer';

// TOC Data
const toc = [
  { id: 'plan', label: '01. Strategy & Architecture' },
  { id: 'build', label: '02. Custom Agent Development' },
  { id: 'connect', label: '03. Ecosystem Integration' },
  { id: 'run', label: '04. Managed Operations' },
];

export default function SolutionsPage() {
  const [activeSection, setActiveSection] = useState('plan');

  useEffect(() => {
    const handleScroll = () => {
      const sections = toc.map(t => document.getElementById(t.id));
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
    <div className="min-h-screen bg-white text-[#0B1F33] font-sans selection:bg-[#335EEA] selection:text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 lg:px-8 pb-24 pt-16 sm:pb-32 sm:pt-24">
        
        {/* Page Hero */}
        <div className="max-w-3xl mb-20">
          <h1 className="text-4xl font-bold tracking-tight text-[#0B1F33] sm:text-5xl mb-6">
            Operational Architecture
          </h1>
          <p className="text-xl text-[#0B1F33]/80 mb-4 font-medium">
            A holistic framework for autonomous enterprise systems. From architectural blueprint to managed execution.
          </p>
          <p className="text-base text-[#335EEA] font-semibold border-l-2 border-[#335EEA] pl-4">
            Where architectural vision becomes operational reality.
          </p>
        </div>

        {/* Mobile Navigation (Technical Fix) */}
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
          
          {/* Sticky TOC (Desktop) */}
          <aside className="hidden lg:block">
            <nav className="sticky top-28">
              <ul className="space-y-3">
                {toc.map((item) => (
                  <li key={item.id}>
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
              <div className="mt-10">
                <Link
                  href="/contact"
                  className="block rounded-md bg-[#0B1F33] px-4 py-2.5 text-xs font-medium text-white text-center shadow-sm hover:bg-[#335EEA] transition-colors"
                >
                  Book Technical Audit
                </Link>
              </div>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="space-y-24">
            
            {/* 01. PLAN */}
            <section id="plan" className="scroll-mt-32">
              <span className="text-[#335EEA] font-mono text-sm font-bold tracking-wider uppercase">Plan</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1F33]">
                01. Strategy & Architecture
              </h2>
              <p className="mt-4 text-lg text-[#0B1F33]/80 leading-relaxed">
                Defining the critical path before writing code.
              </p>
              <p className="mt-4 text-base text-[#0B1F33]/70 leading-relaxed">
                Our approach prioritizes a feasibility-first methodology, ensuring that every deployed agent operates within defined security and operational boundaries. We assess the data infrastructure and operational readiness before any engineering begins.
              </p>

              <div className="mt-8 space-y-8">
                {/* Content Blocks (Audit, Risk, Security) */}
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">Workflow Audit & Mapping</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Process Decomposition:</strong> Breaking down complex SOPs into atomic, automatable logic blocks.</li>
                    <li><strong className="text-[#0B1F33]">Bottleneck Analysis:</strong> Identifying where human latency slows down revenue realization.</li>
                    <li><strong className="text-[#0B1F33]">ROI Modeling:</strong> Calculating precise engineering hours vs. operational savings.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">Risk & Feasibility Analysis</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Hallucination Risk Assessment:</strong> Evaluating data sensitivity and required accuracy levels.</li>
                    <li><strong className="text-[#0B1F33]">Fallibility Testing:</strong> Stress-testing logic against edge cases before architecture approval.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">Security & Compliance Guardrails</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Data Isolation:</strong> Ensuring agents only access the specific datasets required for their task.</li>
                    <li><strong className="text-[#0B1F33]">PII Redaction:</strong> Automated masking of sensitive customer data before LLM processing.</li>
                    <li><strong className="text-[#0B1F33]">Audit Logging:</strong> Immutable logs of every decision made by the autonomous system.</li>
                  </ul>
                </div>
              </div>

              {/* Cross-Link to Engagement Models */}
              <div className="mt-8">
                <Link href="/engagement" className="text-sm font-medium text-[#335EEA] hover:underline decoration-2 underline-offset-4">
                  See how we structure strategy engagements →
                </Link>
              </div>
            </section>

            {/* 02. BUILD */}
            <section id="build" className="scroll-mt-32">
              <span className="text-[#335EEA] font-mono text-sm font-bold tracking-wider uppercase">Build</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1F33]">
                02. Custom Agent Development
              </h2>
              <p className="mt-4 text-lg text-[#0B1F33]/80 leading-relaxed">
                Engineering proprietary intelligence.
              </p>
              <p className="mt-4 text-base text-[#0B1F33]/70 leading-relaxed">
                This is the core build phase. We design, code, and deploy custom logic layers tailored to specific business requirements. We focus on four distinct engineering disciplines.
              </p>

              <div className="mt-8 space-y-10">
                {/* Vibe Coding */}
                <div className="bg-[#0B1F33]/5 p-6 rounded-lg border border-[#0B1F33]/10">
                  <h3 className="text-lg font-bold text-[#0B1F33]">A) Generative Web Systems (Vibe Coding)</h3>
                  <p className="mt-2 text-sm font-medium text-[#335EEA]">
                    This is a core engineering discipline at nodeway, not an experimental add‑on.
                  </p>
                  <p className="mt-2 text-sm text-[#0B1F33]/70">
                    <strong className="text-[#0B1F33]">Discipline:</strong> Prompt-Driven Frontend Engineering.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Ephemeral UIs:</strong> Generating temporary landing pages for specific A/B tests or campaigns, deployed instantly.</li>
                    <li><strong className="text-[#0B1F33]">Internal Tools:</strong> Rapidly spinning up admin dashboards or data visualization tools for internal ops teams without consuming core engineering cycles.</li>
                    <li><strong className="text-[#0B1F33]">Rapid Prototyping:</strong> Validating complex SaaS features in days rather than months.</li>
                  </ul>
                </div>

                {/* Omnichannel */}
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">B) Omnichannel Action Agents</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Platforms:</strong> Slack, Discord, Microsoft Teams.</li>
                    <li><strong className="text-[#0B1F33]">DevOps Automation:</strong> Agents that trigger deployments, rollback updates, or query server status directly from Slack.</li>
                    <li><strong className="text-[#0B1F33]">Operational Command:</strong> Creating JIRA tickets, updating Notion boards, or generating reports via natural language commands in Teams.</li>
                  </ul>
                </div>

                {/* Voice Agents */}
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">C) Conversational Voice Agents</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Inbound Routing:</strong> Intelligent receptionists that understand intent, qualify urgency, and route calls to specific departments.</li>
                    <li><strong className="text-[#0B1F33]">Appointment Logic:</strong> Autonomous scheduling agents that negotiate times and sync directly with clinic or office calendars.</li>
                    <li><strong className="text-[#0B1F33]">API:</strong> Twilio / Vapi integration for sub-second response times.</li>
                  </ul>
                </div>

                {/* RAG */}
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">D) Internal Knowledge Engines (RAG)</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Deterministic Retrieval:</strong> Agents that cite the specific policy PDF or technical manual page when answering queries.</li>
                    <li><strong className="text-[#0B1F33]">Zero-Hallucination Config:</strong> Strict temperature controls ensuring the agent admits uncertainty rather than inventing facts.</li>
                    <li><strong className="text-[#0B1F33]">Use Cases:</strong> HR Policy Assistants, Technical Documentation Search, Legal Contract Review.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 03. CONNECT */}
            <section id="connect" className="scroll-mt-32">
              <span className="text-[#335EEA] font-mono text-sm font-bold tracking-wider uppercase">Connect</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1F33]">
                03. Intelligent Ecosystem Integration
              </h2>
              <p className="mt-4 text-lg text-[#0B1F33]/80 leading-relaxed">
                The wiring of the modern enterprise.
              </p>
              <p className="mt-4 text-base text-[#0B1F33]/70 leading-relaxed">
                Autonomous systems require robust access to be effective. We engineer the API orchestration layer that allows your autonomous systems to read from and write to your core infrastructure securely.
              </p>

              <div className="mt-8 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">API Orchestration & Webhooks</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Cross-Platform Sync:</strong> Real-time data consistency between disparate systems (e.g., Shopify Inventory ↔ Salesforce CRM).</li>
                    <li><strong className="text-[#0B1F33]">Event-Driven Triggers:</strong> Initiating complex workflows based on specific database changes or payment events.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">Legacy System Modernization</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Database Connectors:</strong> SQL / PostgreSQL integration for agents to query live business data safely.</li>
                    <li><strong className="text-[#0B1F33]">ERP Bridging:</strong> Connecting modern AI logic to legacy ERP systems via secure middleware.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">Financial & Logic Flows</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Payment Automation:</strong> Stripe/PayPal webhooks triggering invoice generation and license provisioning.</li>
                    <li><strong className="text-[#0B1F33]">Inventory Logic:</strong> Automated reordering triggers based on predictive stock analysis.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 04. RUN */}
            <section id="run" className="scroll-mt-32">
              <span className="text-[#335EEA] font-mono text-sm font-bold tracking-wider uppercase">Run</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1F33]">
                04. Managed Agent Operations
              </h2>
              <p className="mt-4 text-lg text-[#0B1F33]/80 leading-relaxed">
                Governance, scaling, and human-in-the-loop oversight.
              </p>
              <p className="mt-4 text-base text-[#0B1F33]/70 leading-relaxed">
                Deployment marks the beginning of the operational lifecycle. We manage the uptime, accuracy, and performance of high-volume customer-facing agents.
              </p>

              <div className="mt-8 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">High-Volume Channel Management</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Platforms:</strong> WhatsApp, Messenger, Instagram, Telegram.</li>
                    <li><strong className="text-[#0B1F33]">Customer Support Automation:</strong> Tier-1 support resolution (Order tracking, FAQ, Returns) handled autonomously.</li>
                    <li><strong className="text-[#0B1F33]">Escalation Protocol:</strong> Seamless handoff to human agents when sentiment analysis detects frustration.</li>
                    <li><strong className="text-[#0B1F33]">Context Retention:</strong> Ensuring the agent remembers customer history across different sessions.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1F33]">Operational Governance</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0B1F33]/70 list-disc list-inside marker:text-[#335EEA]">
                    <li><strong className="text-[#0B1F33]">Performance Monitoring:</strong> Real-time dashboards tracking resolution rates and latency.</li>
                    <li><strong className="text-[#0B1F33]">Model Tuning:</strong> Regular updates to system prompts and logic based on conversational analytics.</li>
                    <li><strong className="text-[#0B1F33]">Compliance Audits:</strong> Monthly reviews to ensure all customer interactions adhere to platform policies.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Final CTA */}
            <section className="mt-24 pt-12 border-t border-slate-100">
              <div className="bg-[#0B1F33] rounded-2xl p-8 sm:p-12 text-center">
                <h3 className="text-2xl font-bold text-white">Start with a blueprint.</h3>
                <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
                  We commence engagements with a defined architecture. Book a technical audit to map your current infrastructure and identify the highest-impact implementation path.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    href="/engagement"
                    className="inline-flex items-center justify-center rounded-md bg-[#335EEA] px-8 py-3 text-sm font-semibold text-white hover:bg-[#2848BA] transition-colors"
                  >
                    Explore Engagement Models
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-white px-8 py-3 text-sm font-semibold text-[#0B1F33] hover:bg-slate-100 transition-colors"
                  >
                    Book Technical Audit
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