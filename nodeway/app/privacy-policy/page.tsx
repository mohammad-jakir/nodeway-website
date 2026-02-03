import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy | nodeway',
  description:
    'Privacy Policy for nodeway, an automation architecture and workflow engineering studio. Learn how we handle data when we design workflows using n8n, Make, Zapier and related tools.',
};

const CURRENT_YEAR = new Date().getFullYear();

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main>
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            {/* Top heading / hero */}
            <header className="mb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Legal
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Privacy Policy
              </h1>
              <p className="mt-3 text-sm text-slate-600">
                Last updated: {CURRENT_YEAR}
              </p>
            </header>

            {/* Content card */}
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-8 shadow-sm sm:px-8 sm:py-10">
              <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-slate-800">
                <p>
                  This Privacy Policy explains how <strong>nodeway</strong> (“we”, “us”, or “our”)
                  collects, uses, and protects personal data in connection with our automation
                  strategy, implementation, and maintenance services. We primarily work with tools
                  such as <strong>n8n</strong>, <strong>Make</strong>, <strong>Zapier</strong>,{' '}
                  <strong>HubSpot</strong>, <strong>Airtable</strong>, and similar platforms to
                  connect and automate systems on behalf of our clients.
                </p>

                <p>
                  This Policy is informational only and does not replace any specific contract or
                  data processing agreement you may have with us. Where there is any conflict,
                  the terms of the relevant contract or data processing addendum will prevail.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  1. Who we work with
                </h2>
                <p>
                  In most cases, we act as a <strong>service provider / processor</strong> to our
                  clients, who are the controllers of the personal data they collect via their own
                  websites, CRMs, and tools. In some cases, such as our own website analytics or
                  email list, we may act as an independent controller.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  2. Data we may process
                </h2>
                <p>
                  The exact categories of data we work with depend on your systems and the
                  workflows we build for you. Examples include:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    <strong>Contact &amp; lead data</strong> – names, email addresses, phone
                    numbers, company details, job titles, CRM record IDs.
                  </li>
                  <li>
                    <strong>Interaction data</strong> – form submissions, campaign metadata,
                    subscription status, automation logs, opt-in status.
                  </li>
                  <li>
                    <strong>Account &amp; configuration data</strong> – API keys, webhook URLs,
                    connection settings, environment variables and credentials required to connect
                    the tools you use.
                  </li>
                  <li>
                    <strong>Usage &amp; diagnostic data</strong> – high-level metrics or logs that
                    help us understand how reliably workflows are running.
                  </li>
                </ul>
                <p>
                  We do <strong>not</strong> intentionally request or target sensitive categories of
                  personal data (such as health, biometric, or payment card data) unless this is
                  expressly scoped and agreed in writing.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  3. How we use personal data
                </h2>
                <p>We use personal data only as necessary to:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Design, implement, and maintain the workflows you ask us to build.</li>
                  <li>
                    Test and troubleshoot automations, including investigating errors and improving
                    reliability.
                  </li>
                  <li>
                    Communicate with you and your team about active projects, support, and
                    performance.
                  </li>
                  <li>
                    Operate our own business (for example, invoicing, basic analytics, and
                    improving our services).
                  </li>
                </ul>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  4. Tools and sub-processors
                </h2>
                <p>
                  To deliver our services, we may use third-party platforms such as n8n, Make,
                  Zapier, HubSpot, Airtable, Google Workspace, project management tools, monitoring,
                  and logging providers.
                </p>
                <p>
                  Where we act as a processor, we only use such providers under appropriate
                  agreements and only for purposes compatible with the services we provide to you.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  5. Data retention
                </h2>
                <p>We keep configuration data, logs, and related records only for as long as necessary to:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Operate and secure the automations we deploy for you.</li>
                  <li>Comply with legal, tax, and accounting obligations.</li>
                  <li>Maintain evidence of work performed, where required by contract.</li>
                </ul>
                <p>
                  You may request deletion or anonymisation of certain data, subject to any legal
                  obligations that require longer retention.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  6. Security
                </h2>
                <p>
                  We apply reasonable technical and organisational measures designed to keep
                  configuration data, credentials, and workflow-related information secure. In
                  practice, this includes restricted access, use of encrypted channels, and
                  separation of environments where appropriate.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  7. Your rights
                </h2>
                <p>
                  Where we act as a processor, we support our clients in responding to data-subject
                  requests (for example, access, correction, or deletion). If you contact us
                  directly and we are not the controller, we may forward your request to the
                  relevant client or advise you who to contact.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  8. International transfers
                </h2>
                <p>
                  Depending on your stack and the tools used, data may be transferred or accessed
                  from outside your country or region. Where required, we rely on appropriate
                  transfer mechanisms offered by the relevant tools or include contractual
                  protections in our agreements.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  9. Website cookies &amp; analytics
                </h2>
                <p>
                  Our website may use basic analytics or cookies to understand aggregate traffic and
                  improve our content. We do not use this data to build individual profiles beyond
                  what is necessary for our own marketing or sales efforts. Where required by law,
                  we will present consent tools or banners to manage these settings.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  10. Updates to this Policy
                </h2>
                <p>
                  We may update this Privacy Policy from time to time, for example when we add new
                  services, tools, or legal requirements. When we make material changes, we will
                  update the “Last updated” date above and, where appropriate, provide additional
                  notice.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  11. Contact us
                </h2>
                <p>
                  If you have any questions about this Privacy Policy, or about how we handle data
                  in connection with your automations, you can contact us at:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    Email: <strong>contact@nodeway.io</strong>
                  </li>
                </ul>
                <p className="mt-2 text-sm text-slate-600">
                  For formal requests, please email us. We do not accept privacy requests over phone.
                </p>

                <p className="mt-6 text-xs text-slate-500">
                  This Privacy Policy is provided for general informational purposes and does not
                  constitute legal advice. You should consult with a qualified legal professional to
                  adapt this Policy to your specific business, jurisdiction, and data-processing
                  activities.
                </p>

                <p className="text-xs text-slate-500">
                  For related terms, please also review our{' '}
                  <Link href="/terms" className="text-[#335EEA] hover:underline">
                    Terms of Service
                  </Link>
                  .
                </p>
              </div>

              {/* Subtle bottom CTA row */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <Link
                  href="/"
                  className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:text-slate-900 hover:shadow-md"
                >
                  ← Back to home
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md"
                >
                  Contact us about privacy
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}