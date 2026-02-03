'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-white pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-8 items-center">
          
          {/* Left: Locked Copy */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* H1: Deep Navy */}
            <h1 className="text-4xl font-semibold tracking-tight text-[#0B1F33] sm:text-5xl md:text-6xl text-balance">
              The Future of Autonomous Business Operations
            </h1>
            
            {/* Sub-headline: Deep Navy */}
            <p className="mt-6 text-lg font-medium text-[#0B1F33]">
              Powered by nodeway’s SaaA (Service as an Agent) Framework
            </p>
            
            {/* Body: Deep Navy with slight opacity or slate-600 for readability, 
                but keeping strictly to navy tones as requested. 
                Using slate-600 provides better reading contrast while maintaining serious tone. */}
            <p className="mt-4 max-w-xl text-base text-slate-600 leading-relaxed text-balance">
              nodeway is an AI Engineering Firm — we design and build automated business systems capable of executing complex workflows without daily micromanagement.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {/* Primary CTA: Engineering Blue */}
              <Link
                href="/#solutions"
                className="inline-flex items-center justify-center rounded-md bg-[#335EEA] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#2848BA]"
              >
                View Solutions
              </Link>
              {/* Secondary CTA: White with border */}
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-[#0B1F33] transition hover:bg-slate-50"
              >
                Book Technical Audit
              </Link>
            </div>
          </motion.div>

          {/* Right: Technical Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
             <div className="relative rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-4 mb-4">
                  <div className="h-3 w-3 rounded-full bg-slate-300" />
                  <div className="h-3 w-3 rounded-full bg-slate-300" />
                  <div className="ml-2 text-xs font-mono text-slate-400">system_config.yaml</div>
                </div>
                <div className="space-y-3 font-mono text-xs text-slate-600">
                  <div className="flex gap-4">
                    <span className="text-[#335EEA]">agent_protocol:</span>
                    <span className="text-[#0B1F33]">"autonomous_negotiation"</span>
                  </div>
                  <div className="flex gap-4">
                     <span className="text-[#335EEA]">permissions:</span>
                     <span>[read, write, execute]</span>
                  </div>
                  <div className="pl-4 border-l-2 border-slate-200 space-y-2 mt-2">
                    <div className="flex justify-between">
                       <span>→ monitor_inbound_leads()</span>
                       <span className="text-green-600">active</span>
                    </div>
                    <div className="flex justify-between">
                       <span>→ qualify_intent(context)</span>
                       <span className="text-green-600">98% accuracy</span>
                    </div>
                    <div className="flex justify-between">
                       <span>→ sync_crm(hubspot)</span>
                       <span className="text-[#335EEA]">synced</span>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 rounded-lg bg-white border border-slate-200 p-4 shadow-lg">
                   <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#335EEA]/10">
                        <Terminal className="h-4 w-4 text-[#335EEA]" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#0B1F33]">System Stable</div>
                        <div className="text-[10px] text-slate-500">Latency: 42ms</div>
                      </div>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}