import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service | nodeway',
  description:
    'Terms of Service for nodeway, an automation architecture and workflow engineering studio helping teams design, build, and maintain reliable automations.',
};

const CURRENT_YEAR = new Date().getFullYear();

export default function TermsPage() {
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
                Terms of Service
              </h1>
              <p className="mt-3 text-sm text-slate-600">
                Last updated: {CURRENT_YEAR}
              </p>
            </header>

            {/* Content card */}
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-8 shadow-sm sm:px-8 sm:py-10">
              <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-slate-800">
                <p>
                  These Terms of Service (the &quot;Terms&quot;) govern your access to and use of
                  the services provided by <strong>nodeway</strong> (&quot;we&quot;, &quot;us&quot;, or
                  &quot;our&quot;), including automation architecture, workflow design, implementation,
                  consulting, and related support (collectively, the &quot;Services&quot;).
                </p>
                <p>
                  By engaging us, signing a proposal, or otherwise using our Services, you agree to
                  be bound by these Terms, in addition to any specific order form, proposal, or
                  statement of work (each, an &quot;SOW&quot;) that we mutually agree in writing.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  1. Scope of services
                </h2>
                <p>
                  We provide automation strategy, architecture, and implementation primarily around
                  tools such as <strong>n8n</strong>, <strong>Make</strong>, <strong>Zapier</strong>,{' '}
                  <strong>HubSpot</strong>, <strong>Airtable</strong>, <strong>Google Sheets</strong>,
                  and related platforms. The exact scope, deliverables, and timelines are defined in
                  the relevant SOW, proposal, or written agreement between us.
                </p>
                <p>
                  Unless explicitly stated, our Services do not include legal, tax, financial, or
                  other regulated professional advice.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  2. Your responsibilities
                </h2>
                <p>
                  To enable us to deliver the Services effectively, you agree to:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    Provide accurate and complete information about your systems, tools, and
                    processes.
                  </li>
                  <li>
                    Grant timely access to the accounts, environments, and data necessary to design,
                    build, and test automations.
                  </li>
                  <li>
                    Designate a point-of-contact who can review outputs, provide feedback, and make
                    decisions as needed.
                  </li>
                  <li>
                    Use the resulting automations in compliance with applicable laws and with the
                    terms of any third-party platforms you rely on.
                  </li>
                </ul>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  3. Fees, billing, and payment
                </h2>
                <p>
                  Fees for our Services may be structured as project-based, hourly, or retainer
                  engagements, as described in the applicable SOW or pricing agreement.
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Invoices are typically due within the payment terms specified on the invoice.</li>
                  <li>
                    We may pause or delay work if invoices are overdue, after providing reasonable
                    notice.
                  </li>
                  <li>
                    Any third-party platform fees (for example, n8n hosting, Make or Zapier usage,
                    CRM licenses) are your responsibility, unless explicitly included in our
                    agreement.
                  </li>
                </ul>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  4. Intellectual property
                </h2>
                <p>
                  Unless otherwise agreed in writing:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    You retain ownership of your existing data, brands, and systems that we integrate
                    with.
                  </li>
                  <li>
                    We retain ownership of our underlying methods, templates, and know-how used to
                    design and implement automations.
                  </li>
                  <li>
                    To the extent we build custom workflows, configurations, or assets specifically
                    for you, you receive a license (or rights) to use them for your internal business
                    purposes, subject to payment of applicable fees.
                  </li>
                </ul>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  5. Confidentiality
                </h2>
                <p>
                  Both parties agree to keep confidential any non-public information disclosed by the
                  other party in connection with the Services and to use such information only for
                  purposes of performing or receiving the Services.
                </p>
                <p>
                  Confidentiality obligations do not apply to information that is or becomes public
                  through no breach, was already known to the receiving party, was independently
                  developed, or was received from a third party without restriction.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  6. Data &amp; privacy
                </h2>
                <p>
                  Our handling of personal data in connection with the Services is described in our{' '}
                  <Link href="/privacy-policy" className="text-[#335EEA] hover:underline">
                    Privacy Policy
                  </Link>{' '}
                  and any applicable data processing agreement (DPA) or addendum. Where we act as a
                  processor, we will process personal data only on your instructions and as
                  necessary to deliver the Services.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  7. Warranties and disclaimers
                </h2>
                <p>
                  We will use reasonable care and skill in providing the Services. However, complex
                  automation stacks depend on many third-party tools, APIs, and external systems
                  that we do not control.
                </p>
                <p>
                  To the maximum extent permitted by law, the Services are provided on an &quot;as
                  is&quot; and &quot;as available&quot; basis, and we do not guarantee that any
                  automation or integration will be error-free, uninterrupted, or suitable for every
                  possible use case.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  8. Limitation of liability
                </h2>
                <p>
                  To the maximum extent permitted by law, neither party will be liable for any
                  indirect, incidental, special, consequential, or punitive damages, or for any loss
                  of profits, revenue, or data arising out of or in connection with the Services.
                </p>
                <p>
                  Our total aggregate liability arising out of or relating to the Services is limited
                  to the fees you have paid to us for the Services giving rise to the claim during
                  the twelve (12) months preceding the event giving rise to such liability, unless a
                  different cap is agreed in writing.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  9. Term, suspension, and termination
                </h2>
                <p>
                  These Terms apply for as long as you receive Services from us. Either party may
                  terminate a project or ongoing engagement as described in the applicable SOW or
                  agreement (for example, with a specified notice period).
                </p>
                <p>
                  We may suspend or limit the Services if you fail to pay fees when due, misuse the
                  automations in a way that breaches laws or platform rules, or otherwise materially
                  breach these Terms, after providing reasonable notice where practicable.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  10. Third-party platforms
                </h2>
                <p>
                  Many automations depend on third-party tools and APIs (such as n8n, Make, Zapier,
                  CRMs, analytics platforms, or communication tools). Your use of these tools is
                  governed by their own terms of service, which you are responsible for reviewing
                  and complying with.
                </p>
                <p>
                  We are not responsible for outages, changes, or limitations imposed by third-party
                  platforms, although we will make reasonable efforts to adjust automations where
                  possible if such changes occur.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  11. Governing law
                </h2>
                <p>
                  These Terms, and any dispute arising out of or relating to them or to the Services,
                  will be governed by and construed in accordance with the laws applicable in your
                  main contracting jurisdiction with us (to be specified in the relevant proposal,
                  SOW, or agreement), without regard to conflict-of-laws principles.
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  12. Changes to these Terms
                </h2>
                <p>
                  We may update these Terms from time to time, for example when we add new
                  services, tools, or legal requirements. When we make material changes, we will
                  update the &quot;Last updated&quot; date above and, where appropriate, provide
                  additional notice (for example, via email or on our website).
                </p>

                <h2 className="mt-8 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                  13. Contact
                </h2>
                <p>
                  If you have any questions about these Terms or how they apply to a specific
                  engagement, you can contact us at:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    Email: <strong>contact@nodeway.io</strong>
                  </li>
                </ul>
                <p className="mt-2 text-sm text-slate-600">
                  For formal requests, please email us. We do not accept terms-related requests over phone.
                </p>

                <p className="mt-6 text-xs text-slate-500">
                  These Terms are provided for general informational purposes and does not constitute
                  legal advice. You should consult with a qualified legal professional to adapt
                  these Terms to your specific business, jurisdiction, and risk profile.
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
                  Contact us about terms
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