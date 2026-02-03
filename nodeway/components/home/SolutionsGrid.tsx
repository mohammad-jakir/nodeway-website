'use client';

import { Bot, Code2, Network, Ruler } from 'lucide-react';

const solutions = [
  {
    icon: Bot,
    title: "Managed Agent Operations",
    description: "Scale without headcount. We oversee the deployment and daily performance of autonomous agents.",
    subcategories: [
      { name: "Outbound Growth", details: "LinkedIn, X, Email" },
      { name: "CX Automation", details: "WhatsApp, Messenger, Telegram" }
    ]
  },
  {
    icon: Code2,
    title: "Custom Agent Development",
    description: "Proprietary intelligence. We engineer custom logic layers and interfaces tailored to your specific needs.",
    subcategories: [
      { name: "Generative Web Systems", details: "Vibe Coding, Micro-SaaS" },
      { name: "Action Agents", details: "Slack, Discord, Teams" }
    ]
  },
  {
    icon: Network,
    title: "Intelligent Ecosystem Integration",
    description: "Unified data flow. Seamlessly connect your CRM, ERP, and internal tools into a synchronized ecosystem.",
    subcategories: [
      { name: "Data Sync", details: "Salesforce, HubSpot, Notion" },
      { name: "ERP Orchestration", details: "Stripe, Shopify, SQL" }
    ]
  },
  {
    icon: Ruler,
    title: "Agentic AI Strategy",
    description: "Blueprint for deployment. Feasibility audits, security guardrails, and architectural roadmaps.",
    subcategories: [
      { name: "Workflow Mapping", details: "Bottleneck Analysis" },
      { name: "Governance", details: "Security & Compliance" }
    ]
  }
];

export default function SolutionsGrid() {
  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-base font-semibold uppercase tracking-wide text-slate-500">System Capabilities</h2>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-[#0B1F33]">
            We structure engineering across four operational domains.
          </p>
        </div>

        <div className="grid gap-px bg-slate-200 overflow-hidden rounded-lg sm:grid-cols-2 lg:grid-cols-2 shadow-sm border border-slate-200">
          {solutions.map((item, idx) => (
            <div key={idx} className="group relative bg-white p-8 hover:bg-slate-50 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 mb-6 text-[#0B1F33]">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#0B1F33]">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
              
              <div className="mt-8 border-t border-slate-100 pt-6">
                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {item.subcategories.map((sub, sIdx) => (
                       <div key={sIdx}>
                          <p className="text-xs font-semibold text-[#0B1F33]">{sub.name}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{sub.details}</p>
                       </div>
                    ))}
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}