'use client';

import { useState, type FormEvent } from 'react';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';

export default function AuditIntakePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    // Collect form data
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      whatsapp: formData.get('whatsapp'),
      company: formData.get('company'),
      role: formData.get('role'),
      goal: formData.get('goal'),
      state: formData.get('state'),
      channel: formData.getAll('channel'), // Gets all checked boxes
      risk: formData.get('risk'),
      timeline: formData.get('timeline'),
      budget: formData.get('budget'),
    };

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
    } catch (error) {
      setErrorMessage('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1F33] font-sans selection:bg-[#335EEA] selection:text-white">
      <Navbar />

      <main className="mx-auto max-w-3xl px-6 lg:px-8 pb-24 pt-16 sm:pb-32 sm:pt-24">
        
        {/* 2️⃣ Page Hero */}
        <div className="mb-20">
          <h1 className="text-4xl font-bold tracking-tight text-[#0B1F33] sm:text-5xl mb-6">
            Technical Audit
          </h1>
          <p className="text-xl text-[#0B1F33]/80 font-medium leading-relaxed mb-6">
            Architectural clarity before autonomous systems are deployed.
          </p>
          <p className="text-lg text-[#0B1F33]/70 leading-relaxed border-l-2 border-[#335EEA] pl-6">
            A Technical Audit is a fixed‑scope engineering engagement. We evaluate feasibility, risk, and system boundaries before any automation is built or operated.
          </p>
        </div>

        <div className="space-y-20">

          {/* 4️⃣ What This Audit Is */}
          <section>
            <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">What This Audit Is</h2>
            <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-4">
              A Technical Audit is a structured assessment of:
            </p>
            <ul className="list-disc list-inside text-lg text-[#0B1F33]/80 space-y-2 marker:text-[#335EEA] mb-6">
              <li>Existing workflows and operational logic</li>
              <li>Data sources and system integrations</li>
              <li>Automation feasibility and constraints</li>
              <li>Risk, security, and compliance considerations</li>
            </ul>
            <p className="text-lg font-medium text-[#0B1F33]">
              The outcome is a decision‑grade blueprint — not a proposal.
            </p>
          </section>

          {/* 5️⃣ What This Audit Is Not */}
          <section className="bg-[#0B1F33]/5 p-8 rounded-xl border border-[#0B1F33]/10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">What This Audit Is Not</h2>
            <ul className="list-disc list-inside text-base text-[#0B1F33]/80 space-y-2 marker:text-[#335EEA]">
              <li>A free consultation</li>
              <li>A brainstorming call</li>
              <li>A sales discovery session</li>
              <li>An automation demo</li>
            </ul>
            <p className="mt-4 text-sm text-[#0B1F33]/60 italic">
              This framing protects both parties.
            </p>
          </section>

          {/* 6️⃣ What We Evaluate */}
          <section>
            <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">What We Evaluate</h2>
            <p className="text-lg text-[#0B1F33]/80 leading-relaxed mb-4">
              During the audit, we evaluate:
            </p>
            <div className="space-y-4">
              <div className="flex gap-4 items-baseline">
                <span className="text-[#335EEA] font-mono font-bold text-sm uppercase shrink-0 w-32">System Intent</span>
                <span className="text-lg text-[#0B1F33]/80">What the system must achieve</span>
              </div>
              <div className="flex gap-4 items-baseline">
                <span className="text-[#335EEA] font-mono font-bold text-sm uppercase shrink-0 w-32">Boundaries</span>
                <span className="text-lg text-[#0B1F33]/80">What can and cannot be automated</span>
              </div>
              <div className="flex gap-4 items-baseline">
                <span className="text-[#335EEA] font-mono font-bold text-sm uppercase shrink-0 w-32">Failure Paths</span>
                <span className="text-lg text-[#0B1F33]/80">How the system behaves under exceptions</span>
              </div>
              <div className="flex gap-4 items-baseline">
                <span className="text-[#335EEA] font-mono font-bold text-sm uppercase shrink-0 w-32">Integration</span>
                <span className="text-lg text-[#0B1F33]/80">APIs, tools, and data flows involved</span>
              </div>
              <div className="flex gap-4 items-baseline">
                <span className="text-[#335EEA] font-mono font-bold text-sm uppercase shrink-0 w-32">Ownership</span>
                <span className="text-lg text-[#0B1F33]/80">Who operates and maintains what</span>
              </div>
            </div>
          </section>

          {/* 7️⃣ Audit Intake Form */}
          <section id="intake-form" className="scroll-mt-32">
            <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">Request Audit Availability</h2>
            
            {/* Alternative Contact Block */}
            <div className="mb-8 bg-slate-50 p-6 rounded-lg border border-slate-100">
              <h3 className="text-sm font-bold text-[#0B1F33] uppercase mb-2">Alternative contact</h3>
              <p className="text-sm text-[#0B1F33]/80">
                If you are unable to complete the audit form, email <a href="mailto:contact@nodeway.io" className="text-[#335EEA] hover:underline font-medium">contact@nodeway.io</a> with a brief system overview.
              </p>
            </div>
            
            {isSuccess ? (
              <div className="bg-[#335EEA]/10 border border-[#335EEA]/20 rounded-xl p-8 text-center animate-in fade-in zoom-in duration-300">
                <h3 className="text-xl font-bold text-[#0B1F33] mb-2">Request Received</h3>
                <p className="text-[#0B1F33]/80 mb-6">
                  We are reviewing your submission. If your requirements align with our engineering capacity, we will contact you shortly to define the audit scope.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="text-sm font-semibold text-[#335EEA] hover:text-[#2848BA]"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* 1. Full Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#0B1F33] mb-2">Full Name</label>
                  <input type="text" id="name" name="name" required 
                    className="w-full rounded-md border-slate-200 bg-slate-50 px-4 py-3 text-[#0B1F33] focus:border-[#335EEA] focus:ring-[#335EEA] focus:bg-white transition-colors"
                  />
                </div>

                {/* 2. Work Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#0B1F33] mb-2">Work Email</label>
                  <input type="email" id="email" name="email" required 
                    className="w-full rounded-md border-slate-200 bg-slate-50 px-4 py-3 text-[#0B1F33] focus:border-[#335EEA] focus:ring-[#335EEA] focus:bg-white transition-colors"
                  />
                </div>

                {/* 3. WhatsApp (Optional) */}
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-semibold text-[#0B1F33] mb-2">WhatsApp <span className="text-[#0B1F33]/40 font-normal">(Optional)</span></label>
                  <input type="tel" id="whatsapp" name="whatsapp"
                    className="w-full rounded-md border-slate-200 bg-slate-50 px-4 py-3 text-[#0B1F33] focus:border-[#335EEA] focus:ring-[#335EEA] focus:bg-white transition-colors"
                  />
                </div>

                {/* 4. Company */}
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-[#0B1F33] mb-2">Company / Organization</label>
                  <input type="text" id="company" name="company" required 
                    className="w-full rounded-md border-slate-200 bg-slate-50 px-4 py-3 text-[#0B1F33] focus:border-[#335EEA] focus:ring-[#335EEA] focus:bg-white transition-colors"
                  />
                </div>

                {/* 5. Role */}
                <div>
                  <label htmlFor="role" className="block text-sm font-semibold text-[#0B1F33] mb-2">Role / Responsibility</label>
                  <input type="text" id="role" name="role" required 
                    className="w-full rounded-md border-slate-200 bg-slate-50 px-4 py-3 text-[#0B1F33] focus:border-[#335EEA] focus:ring-[#335EEA] focus:bg-white transition-colors"
                  />
                </div>

                {/* 6. Primary System Goal */}
                <div>
                  <label htmlFor="goal" className="block text-sm font-semibold text-[#0B1F33] mb-2">Primary System Goal</label>
                  <textarea id="goal" name="goal" rows={3} required 
                    className="w-full rounded-md border-slate-200 bg-slate-50 px-4 py-3 text-[#0B1F33] focus:border-[#335EEA] focus:ring-[#335EEA] focus:bg-white transition-colors"
                    placeholder="Briefly describe what the system must achieve..."
                  />
                </div>

                {/* 7. Current State */}
                <div>
                  <label className="block text-sm font-semibold text-[#0B1F33] mb-3">Current State</label>
                  <div className="space-y-2">
                    {['No automation yet', 'Partial automation', 'Existing autonomous system'].map((opt) => (
                      <label key={opt} className="flex items-center gap-3 p-3 border border-slate-100 rounded-md hover:bg-slate-50 cursor-pointer">
                        <input type="radio" name="state" value={opt} className="text-[#335EEA] focus:ring-[#335EEA]" required />
                        <span className="text-sm text-[#0B1F33]/80">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 8. Primary Channel / System Type */}
                <div>
                  <label className="block text-sm font-semibold text-[#0B1F33] mb-3">Primary Channel / System Type</label>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {['Web systems', 'Internal tools', 'Messaging platforms', 'Voice systems', 'Data / reporting pipelines'].map((opt) => (
                      <label key={opt} className="flex items-center gap-3 p-3 border border-slate-100 rounded-md hover:bg-slate-50 cursor-pointer">
                        <input type="checkbox" name="channel" value={opt} className="text-[#335EEA] rounded focus:ring-[#335EEA]" />
                        <span className="text-sm text-[#0B1F33]/80">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 9. Biggest Risk */}
                <div>
                  <label htmlFor="risk" className="block text-sm font-semibold text-[#0B1F33] mb-2">Biggest Risk or Concern</label>
                  <input type="text" id="risk" name="risk" required 
                    className="w-full rounded-md border-slate-200 bg-slate-50 px-4 py-3 text-[#0B1F33] focus:border-[#335EEA] focus:ring-[#335EEA] focus:bg-white transition-colors"
                    placeholder="e.g. Compliance, Data Privacy, Uptime..."
                  />
                </div>

                {/* 10. Timeline Expectation */}
                <div>
                  <label className="block text-sm font-semibold text-[#0B1F33] mb-3">Timeline Expectation</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    {['Exploring', 'Next 1–3 months', 'Immediate priority'].map((opt) => (
                      <label key={opt} className="flex-1 flex items-center justify-center gap-2 p-3 border border-slate-100 rounded-md hover:bg-slate-50 cursor-pointer text-center">
                        <input type="radio" name="timeline" value={opt} className="text-[#335EEA] focus:ring-[#335EEA]" required />
                        <span className="text-sm text-[#0B1F33]/80">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 11. Budget Awareness */}
                <div>
                  <label className="block text-sm font-semibold text-[#0B1F33] mb-3">Budget Awareness</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 p-3 border border-slate-100 rounded-md hover:bg-slate-50 cursor-pointer">
                      <input type="radio" name="budget" value="aware" className="text-[#335EEA] focus:ring-[#335EEA]" required />
                      <span className="text-sm text-[#0B1F33]/80">Aware of engineering‑level investment</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-slate-100 rounded-md hover:bg-slate-50 cursor-pointer">
                      <input type="radio" name="budget" value="guidance" className="text-[#335EEA] focus:ring-[#335EEA]" required />
                      <span className="text-sm text-[#0B1F33]/80">Need guidance after audit</span>
                    </label>
                  </div>
                </div>

                {/* Error Message */}
                {errorMessage && (
                  <div className="text-red-600 text-sm font-medium">
                    {errorMessage}
                  </div>
                )}

                {/* Submit */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-md bg-[#0B1F33] px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-[#335EEA] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Processing...' : 'Request Technical Audit'}
                  </button>
                </div>

              </form>
            )}
          </section>

          {/* 9️⃣ What Happens After Submission */}
          <section className="border-t border-slate-100 pt-12">
            <h2 className="text-2xl font-bold text-[#0B1F33] mb-6">What Happens After Submission</h2>
            <div className="space-y-4">
              <div className="flex gap-4 items-center">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#335EEA]/10 text-[#335EEA] font-bold text-sm">1</span>
                <span className="text-lg text-[#0B1F33]/80">We review your request internally</span>
              </div>
              <div className="flex gap-4 items-center">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#335EEA]/10 text-[#335EEA] font-bold text-sm">2</span>
                <span className="text-lg text-[#0B1F33]/80">If the audit is a fit, we respond with next steps</span>
              </div>
              <div className="flex gap-4 items-center">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#335EEA]/10 text-[#335EEA] font-bold text-sm">3</span>
                <span className="text-lg text-[#0B1F33]/80">Audit scope and commercial terms are defined</span>
              </div>
              <div className="flex gap-4 items-center">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#335EEA]/10 text-[#335EEA] font-bold text-sm">4</span>
                <span className="text-lg text-[#0B1F33]/80">Audit engagement begins</span>
              </div>
            </div>
            <p className="mt-8 text-base text-[#0B1F33]/60 italic">
              Not every request proceeds to an audit. This ensures focus and quality.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}