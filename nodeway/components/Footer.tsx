// components/Footer.tsx
'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigation = {
  main: [
    { name: 'Why nodeway', href: '/#why' },
    { name: 'Services', href: '/services' },
    { name: 'Workflows', href: '/workflows' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Contact', href: '/contact' },
  ],
};

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/nodeway-io',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" {...props}>
        <path d="M4.98 3.5C4.98 4.88 3.9 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.3 8.1H4.7V21H.3zM8.1 8.1h4.2v1.76h.06c.58-1.1 2-2.26 4.12-2.26 4.4 0 5.2 2.9 5.2 6.7V21h-4.4v-5.2c0-1.24-.02-2.83-1.72-2.83-1.72 0-1.98 1.35-1.98 2.74V21H8.1z" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    href: 'https://x.com/nodeway_io',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" {...props}>
        <path d="M4 3h4.2l3.1 4.6L14.8 3H20l-5.6 6.9L21 21h-4.2l-3.5-5.1L9 21H3.8l6.1-7.4L4 3z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/nodeway.io',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" {...props}>
        <path d="M13 3h4V0h-4c-3.3 0-6 2.7-6 6v3H4v4h3v11h4V13h3l1-4h-4V6c0-1.1.9-2 2-2z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/nodeway.io',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" {...props}>
        <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.3 2.4.5.6.2 1 .5 1.5 1 .5.5.8.9 1 1.5.2.5.4 1.2.5 2.4.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.9-.5 2.4-.2.6-.5 1-.9 1.5-.5.5-.9.8-1.5 1-.5.2-1.2.4-2.4.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.3-2.4-.5-.6-.2-1-.5-1.5-1-.5-.5-.8-.9-1-1.5-.2-.5-.4-1.2-.5-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.9.5-2.4.2-.6.5-1 .9-1.5.5-.5.9-.8 1.5-1 .5-.2 1.2-.4 2.4-.5C8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7 0.1 5.7 0.2 4.7 0.4 3.9 0.7 3 1 2.3 1.4 1.6 2.1 0.9 2.8 0.5 3.5 0.2 4.4 0 5.2-.2 6.2-.2 7.5-.3 8.8-.3 9.3-.3 12s0 3.2.1 4.5c.1 1.3.3 2.3.6 3.1.3.9.7 1.6 1.4 2.3.7.7 1.4 1.1 2.3 1.4.8.3 1.8.5 3.1.6 1.3.1 1.8.1 4.5.1s3.2 0 4.5-.1c1.3-.1 2.3-.3 3.1-.6.9-.3 1.6-.7 2.3-1.4.7-.7 1.1-1.4 1.4-2.3.3-.8.5-1.8.6-3.1.1-1.3.1-1.8.1-4.5s0-3.2-.1-4.5c-.1-1.3-.3-2.3-.6-3.1-.3-.9-.7-1.6-1.4-2.3-.7-.7-1.4-1.1-2.3-1.4C19.3 0.4 18.3 0.2 17 0.1 15.7 0 15.3 0 12 0zm0 5.8A6.2 6.2 0 1 0 18.2 12 6.2 6.2 0 0 0 12 5.8zm0 10.2A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm5.8-10.9a1.5 1.5 0 1 1-1.5-1.5 1.5 1.5 0 0 1 1.5 1.5z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  const isActive = (href: string) => {
    if (href === '/#why') {
      return pathname === '/' || pathname === '';
    }
    return pathname === href;
  };

  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* Top grid */}
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-start">
          
          {/* Brand / summary */}
          <div className="space-y-3 text-center md:text-left">
            <Link
              href="/"
              className="inline-flex items-center gap-0 text-xl font-extrabold tracking-tight text-slate-800/90 hover:text-slate-900 transition"
            >
              {/* logo text + dot with subtle intensity */}
              <span>nodeway</span>
              <span className="ml-[-1px] text-[#335EEA]/85">.</span>
            </Link>

            <p className="mx-auto max-w-sm text-sm text-slate-600 md:mx-0">
              Automation engineering for teams that want clean, reliable workflows — 
              not quick hacks that break every week.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:text-slate-900 hover:shadow-md"
            >
              Book a discovery call
            </Link>
          </div>

          {/* Navigation */}
          <div className="space-y-3 text-center md:text-left">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Navigation
            </h3>

            <nav className="grid gap-2 text-sm text-slate-500">
              {navigation.main.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative inline-flex items-center justify-center md:justify-start transition-colors ${
                      active
                        ? 'text-slate-900 font-medium'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {item.name}
                    {active && (
                      <span className="absolute -bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#335EEA] md:left-0 md:translate-x-0" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Contact + social */}
          <div className="space-y-3 text-center md:text-left">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Contact
            </h3>

            <div className="space-y-1 text-sm text-slate-600">
              <p>
                Email:{' '}
                <span className="font-medium text-slate-900">
                  contact@nodeway.io
                </span>
              </p>
              <p>
                Phone:{' '}
                <span className="font-medium text-slate-900">
                  +8801711207407
                </span>
              </p>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Follow
              </p>
              <div className="mt-2 flex items-center justify-center gap-3 md:justify-start">
                {socialLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#335EEA] hover:shadow-md"
                    aria-label={item.name}
                  >
                    <item.icon className="h-4 w-4 fill-slate-500" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-slate-100 pt-4 text-xs text-slate-400 sm:flex sm:items-center sm:justify-between">
          <p className="text-center sm:text-left">
            © {year} nodeway. All rights reserved.
          </p>

          <div className="mt-2 flex items-center justify-center gap-4 sm:mt-0 sm:justify-end">
            <Link
              href="/privacy-policy"
              className="transition hover:text-slate-700"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition hover:text-slate-700"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
