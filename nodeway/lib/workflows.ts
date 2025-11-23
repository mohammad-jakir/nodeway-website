// lib/workflows.ts

export type Workflow = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  tools: string;
  result: string;
  steps: string[];
};

export const WORKFLOWS: Workflow[] = [
  {
    slug: 'lead-routing-service-agency',
    category: 'AGENCY',
    title: 'Lead routing system for agencies',
    summary:
      'Distribute inbound leads to the right owners in seconds, with clean routing rules and alerts.',
    tools: 'n8n · HubSpot · Webhooks',
    result: 'Faster response times, fewer missed leads, and clear ownership.',
    steps: [
      'Capture leads from forms, ads, and landing pages.',
      'Validate and enrich lead data before routing.',
      'Apply routing rules based on service, geography, and workload.',
      'Assign owner in the CRM and notify via email/Slack.',
      'Log every step for audit and later optimisation.',
    ],
  },
  {
    slug: 'crm-cleanup-normalisation',
    category: 'CRM',
    title: 'CRM cleanup & normalisation flow',
    summary:
      'Keep your CRM free from duplicates, broken fields, and inconsistent lifecycle stages.',
    tools: 'Make · HubSpot / Pipedrive',
    result: 'A CRM your team can trust for reporting and day-to-day work.',
    steps: [
      'Scan contacts and deals on a schedule.',
      'Detect duplicates based on email, phone, and company.',
      'Merge or flag duplicates according to your rules.',
      'Normalise key fields (lifecycle, status, owner).',
      'Push a clean dataset to reporting and dashboards.',
    ],
  },
  {
    slug: 'marketing-source-attribution',
    category: 'ATTRIBUTION',
    title: 'Marketing source attribution workflow',
    summary:
      'Capture UTM and channel data end-to-end so every opportunity has a clear origin.',
    tools: 'n8n · GA4 · HubSpot',
    result: 'Consistent, reliable source and campaign reporting.',
    steps: [
      'Capture UTM and session data at first touch.',
      'Store tracking data in a central store or CRM properties.',
      'Attach source data to new contacts, deals, and opportunities.',
      'Sync clean attribution fields into BI or Sheets.',
      'Alert when traffic spikes or source mix changes.',
    ],
  },
  {
    slug: 'ecommerce-order-ops-automation',
    category: 'E-COMMERCE',
    title: 'E-commerce order ops automation',
    summary:
      'Automate post-purchase operations, tagging, and notifications after every order.',
    tools: 'Make · Shopify / Woo · Slack',
    result: 'Less manual admin and fewer fulfilment mistakes.',
    steps: [
      'Listen for new paid orders from the storefront.',
      'Enrich order data (customer segment, region, tags).',
      'Create or update records in the CRM / back-office tools.',
      'Trigger fulfilment / warehouse notifications when needed.',
      'Update reporting sheets and daily sales dashboards.',
    ],
  },
  {
    slug: 'founder-daily-metrics-digest',
    category: 'REPORTING',
    title: 'Founder daily metrics digest',
    summary:
      'One daily message with the 5–10 numbers that actually matter for your business.',
    tools: 'Make · Sheets · Slack / Email',
    result: 'Clear, repeatable visibility without logging into 5 tools.',
    steps: [
      'Pull key metrics from ads, CRM, and product tools.',
      'Aggregate into a simple summary model.',
      'Compare to yesterday / last 7 days for context.',
      'Format into a clean, human-readable daily digest.',
      'Send to Slack, email, or both at a fixed time.',
    ],
  },
  {
    slug: 'trial-signup-onboarding-nurture',
    category: 'SAAS',
    title: 'Trial signup → onboarding nurture',
    summary:
      'Turn new trial signups into activated users with behaviour-based nurture flows.',
    tools: 'Make · Stripe · Intercom / Customer.io',
    result: 'Higher trial-to-paid conversion with less manual chasing.',
    steps: [
      'Capture new trials from billing and product events.',
      'Segment users based on plan, use-case, and size.',
      'Trigger multi-step onboarding sequences and nudges.',
      'Alert success / sales when high-intent behaviour appears.',
      'Log engagement back into the CRM and product analytics.',
    ],
  },
];

export function getWorkflow(slug: string): Workflow | undefined {
  return WORKFLOWS.find((wf) => wf.slug === slug);
}
