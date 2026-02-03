'use client';

const steps = [
  { id: "01", title: "Discovery & Audit", desc: "We analyze your data infrastructure and manual workflows. We do not guess; we map." },
  { id: "02", title: "System Design", desc: "We architect the agent logic, define API integrations, and select the LLM models." },
  { id: "03", title: "Controlled Deployment", desc: "Systems are deployed in sandboxed environments for adversarial testing." },
  { id: "04", title: "Managed Governance", desc: "Continuous monitoring of latency and accuracy to ensure scaling." }
];

export default function Methodology() {
  return (
    <section id="methodology" className="py-24 border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight text-[#0B1F33] mb-12">
          From Architecture to Autonomy.
        </h2>
        
        <div className="grid gap-12 md:grid-cols-4">
           {steps.map((step) => (
             <div key={step.id} className="relative">
                <div className="text-4xl font-bold text-slate-100 mb-4 select-none">{step.id}</div>
                <h3 className="text-lg font-semibold text-[#0B1F33] mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}