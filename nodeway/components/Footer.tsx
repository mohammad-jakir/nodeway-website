'use client';

import Link from 'next/link';

// ✅ Updated Footer Links - Methodology is now a full page
const navigation = {
  main: [
    { name: 'Solutions', href: '/solutions' },
    { name: 'Methodology', href: '/methodology' }, // Updated Link
    { name: 'Engagement Models', href: '/engagement' },
    { name: 'Contact', href: '/contact' },
  ],
};

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/nodeway-io' },
  { name: 'Twitter', href: 'https://x.com/nodeway_io' },
  { name: 'Facebook', href: 'https://www.facebook.com/nodeway.io' },
  { name: 'Instagram', href: 'https://www.instagram.com/nodeway.io' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-4">
          
          <div className="lg:col-span-2">
            <Link href="/" className="text-xl font-bold tracking-tight text-[#0B1F33]">
              nodeway<span className="text-[#335EEA]">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-[#0B1F33]/80 leading-relaxed">
              AI Engineering Firm. Engineered in Dhaka. Deployed Globally.
              <br />
              We build the infrastructure that powers your automation.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1F33]">Company</h3>
            <ul className="mt-4 space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-[#0B1F33]/70 hover:text-[#335EEA] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1F33]">Connect</h3>
            <ul className="mt-4 space-y-3">
              {socialLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} target="_blank" className="text-sm text-[#0B1F33]/70 hover:text-[#335EEA] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Ventures Section - Added with updated descriptor */}
            <h3 className="mt-8 text-xs font-semibold uppercase tracking-wider text-[#0B1F33]">Ventures</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a 
                  href="https://leads.bd" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block group"
                >
                  <span className="text-sm text-[#0B1F33]/70 group-hover:text-[#335EEA] transition-colors">
                    leads.bd
                  </span>
                  <p className="mt-1 text-xs text-[#0B1F33]/60 leading-relaxed max-w-[240px]">
                    A system-driven revenue venture operated by Nodeway.
                  </p>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-100 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#0B1F33]/60">
          <p>© {year} nodeway. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-[#0B1F33]">Privacy</Link>
            <Link href="/terms" className="hover:text-[#0B1F33]">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}