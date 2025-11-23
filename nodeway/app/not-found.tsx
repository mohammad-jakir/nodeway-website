// app/not-found.tsx

import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="flex items-center justify-center px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-md text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Error 404
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Page not found.
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Choose where you
            want to go next.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-[#335EEA] px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#244bcc] hover:shadow-md sm:text-sm"
            >
              Go to homepage
            </Link>
            <Link
              href="/workflows"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:text-slate-900 hover:shadow-md sm:text-sm"
            >
              Browse workflows
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
