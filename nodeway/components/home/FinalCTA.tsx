'use client';

import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-[#0B1F33] text-white text-center">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Ready to engineer your operations?
        </h2>
        <p className="mt-4 text-lg text-slate-300">
          Move from manual processes to autonomous systems.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-md bg-white px-8 py-3 text-sm font-semibold text-[#0B1F33] hover:bg-slate-100 transition-colors"
          >
            Book Technical Audit
          </Link>
        </div>
        
        <div className="mt-12 flex justify-center gap-8 text-xs font-mono text-slate-400 uppercase tracking-widest">
           <span>Enterprise Uptime</span>
           <span>Strict Data Isolation</span>
           <span>Transparent Logic</span>
        </div>
      </div>
    </section>
  );
}