'use client';

import { Terminal } from 'lucide-react';

export default function GenerativeSystems() {
  return (
    <section className="py-24 border-y border-slate-100 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 mb-6">
               <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#335EEA] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#335EEA]"></span>
                </span>
               Engineering Focus
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#0B1F33]">
              Generative Web Systems.
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Move beyond traditional development cycles. We utilize <strong>Vibe Coding</strong> methodologies to generate, iterate, and deploy frontend systems and internal tools at the speed of thought.
            </p>
            
            <dl className="mt-10 space-y-8">
              <div>
                <dt className="text-sm font-semibold text-[#0B1F33]">Ephemeral UI Generation</dt>
                <dd className="mt-1 text-sm text-slate-600">Rapidly deploy dynamic landing pages and micro-apps for A/B testing without burdening core engineering teams.</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#0B1F33]">Internal Tooling</dt>
                <dd className="mt-1 text-sm text-slate-600">Disposable, single-purpose admin dashboards generated via natural language prompts to solve immediate operational blockers.</dd>
              </div>
            </dl>
          </div>

          {/* Visual: Code Block Representation (Dark Mode UI - Using Deep Navy) */}
          <div className="relative rounded-xl bg-[#0B1F33] p-6 shadow-xl ring-1 ring-slate-900/5">
             <div className="flex items-center justify-between border-b border-[#335EEA]/30 pb-4 mb-4">
                <span className="text-xs text-slate-400 font-mono">deploy_agent.tsx</span>
                <Terminal className="h-4 w-4 text-slate-500" />
             </div>
             <pre className="font-mono text-xs leading-relaxed text-slate-300 overflow-x-auto">
{`// Configuring Generative Interface
const agentInterface = new GenerativeSystem({
  model: "gpt-4-turbo",
  context: "financial_dashboard",
  constraints: {
    auth: "strict",
    api_access: ["stripe_readonly", "sheets_write"]
  }
});

await agentInterface.deploy({
  target: "internal_ops_v2",
  optimization: "latency"
});

> System deployed in 4.2s`}
             </pre>
             <div className="mt-4 inline-flex items-center gap-2 text-[10px] text-[#335EEA] font-mono bg-[#335EEA]/10 px-2 py-1 rounded">
                ✓ Build Successful
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}