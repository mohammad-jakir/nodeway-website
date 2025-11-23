// lib/services.ts

export type Service = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  pillar: string;
  outcomes: string[];
  idealFor: string[];
};

export const SERVICES: Service[] = [
  {
    id: 'n8n-automation',
    slug: 'n8n-automation',
    name: 'n8n automation architecture',
    tagline:
      'Clean, stable n8n workflows engineered for your exact systems — built for scale, zero breakage, and complete operational clarity.',
    pillar: 'AUTOMATION',
    outcomes: [
      'Fewer failed runs and production incidents.',
      'Workflows that are easy to extend, not fragile to touch.',
      'Clear documentation so anyone on the team can understand the flow.',
    ],
    idealFor: [
      'Agencies running multi-client automations',
      'Product teams with complex backends',
    ],
  },
  {
    id: 'make-zapier',
    slug: 'make-zapier',
    name: 'Make & Zapier automation',
    tagline:
      'Fast, visual automations your whole team can trust — with predictable logic, clear routing, and durable error-handling across tools.',
    pillar: 'NO-CODE',
    outcomes: [
      'Clear routing, retry, and error-handling across tools.',
      'Lower engineering dependency for everyday automations.',
      'Auditable, well-structured scenarios instead of tangled zaps.',
    ],
    idealFor: ['Lean ops teams', 'Founders validating processes quickly'],
  },
  {
    id: 'crm-routing',
    slug: 'crm-routing',
    name: 'CRM & lead routing',
    tagline:
      'High-quality contact and deal flows in HubSpot, Pipedrive, or GoHighLevel — so reps always know who to call next, without messy data.',
    pillar: 'REVENUE',
    outcomes: [
      'Leads routed to the right owner in seconds, not hours.',
      'Clean, trustworthy CRM data across lifecycle stages.',
      'Sales never has to guess who to follow up with next.',
    ],
    idealFor: ['Sales-led teams', 'Agencies and B2B services'],
  },
  {
    id: 'sheets-reporting',
    slug: 'sheets-reporting',
    name: 'Sheets & reporting automations',
    tagline:
      'Live reporting, syncs, and dashboards that remove manual CSV uploads — giving revenue, ops, and leadership one reliable source of truth.',
    pillar: 'DATA',
    outcomes: [
      'A single source of truth for performance and operations.',
      'Automated syncs into Sheets and BI tools.',
      'Less time chasing numbers, more time deciding what to do.',
    ],
    idealFor: ['Marketing teams', 'Ops & leadership needing live metrics'],
  },
  {
    id: 'onboarding',
    slug: 'onboarding',
    name: 'Onboarding & lifecycle flows',
    tagline:
      'Automated onboarding, renewals, and success flows that run quietly in the background — reducing manual work while improving customer experience.',
    pillar: 'CUSTOMER',
    outcomes: [
      'Consistent onboarding without manual follow-ups.',
      'Proactive renewals and upsell triggers.',
      'Happier customers with less internal busywork.',
    ],
    idealFor: ['SaaS teams', 'Service businesses with recurring clients'],
  },
  {
    id: 'ai-vibe-coding',
    slug: 'ai-vibe-coding',
    name: 'AI agents & vibe coding (experiments)',
    tagline:
      'Rapid AI experiments, micro-automations, and prototype agents — so you can test ideas fast before committing serious engineering time.',
    pillar: 'AI',
    outcomes: [
      'Low-risk AI pilots before full investments.',
      'Micro-automations that remove small but painful tasks.',
      'Faster feedback loops on product and process ideas.',
    ],
    idealFor: ['Teams exploring AI safely', 'Founders testing new concepts'],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
