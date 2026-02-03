'use client';

const integrations = [
  { category: "Communication", tools: ["WhatsApp", "Slack", "Discord", "Teams"] },
  { category: "CRM & Sales", tools: ["Salesforce", "HubSpot", "Pipedrive"] },
  { category: "Commerce", tools: ["Stripe", "Shopify", "WooCommerce"] },
  { category: "Data & Ops", tools: ["Airtable", "Notion", "PostgreSQL", "Google Sheets"] },
];

export default function Ecosystem() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-[#0B1F33]">
          Unified Data Flow
        </h2>
        <p className="mt-4 text-base text-slate-600 max-w-2xl mx-auto">
          Your tools should not operate in silos. We engineer the wiring that connects your autonomous agents to your existing enterprise infrastructure.
        </p>

        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
           {integrations.map((group, idx) => (
             <div key={idx} className="flex flex-col items-center">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-6">{group.category}</h3>
                <ul className="space-y-3">
                   {group.tools.map((tool) => (
                      <li key={tool} className="text-sm font-medium text-[#0B1F33] bg-slate-50 px-3 py-1.5 rounded border border-slate-100 w-full">
                        {tool}
                      </li>
                   ))}
                </ul>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}