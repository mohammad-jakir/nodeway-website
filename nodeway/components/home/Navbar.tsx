'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { href: '/#why', label: 'Why nodeway' },
  { href: '/services', label: 'Services' },
  { href: '/workflows', label: 'Workflows' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Scroll logic — shadow ONLY after scrollY > 8
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active link detection
  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === '/#why') return pathname === '/';
    if (pathname === href) return true;
    if (pathname.startsWith(`${href}/`)) return true;
    return false;
  };

  const handleNavClick = () => setOpen(false);

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`
        sticky top-0 z-40 backdrop-blur bg-white/80
        ${scrolled
          ? 'border-b border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
          : 'border-b border-transparent shadow-none'
        }
      `}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="font-sans text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl"
        >
          nodeway<span className="text-[#335EEA]">.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  relative inline-flex items-center transition-colors
                  ${active ? 'text-slate-900 font-medium' : 'text-slate-500 hover:text-slate-900'}
                `}
              >
                {item.label}

                {/* Active underline — FIXED */}
                {active && (
                  <span className="
                    absolute -bottom-1 left-0 h-[2px] w-full rounded-full 
                    bg-[#335EEA]
                  " />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="
              inline-flex items-center justify-center rounded-full 
              border border-slate-200 bg-white px-4 py-2 text-xs 
              font-medium text-slate-900 shadow-sm transition
              hover:border-[#335EEA] hover:shadow-md
            "
          >
            Book a call
          </Link>

          <Link
            href="/contact"
            className="
              inline-flex items-center justify-center rounded-full 
              bg-[#335EEA] px-4 py-2 text-xs font-medium text-white 
              shadow-sm transition hover:bg-[#244bcc] hover:shadow-md
            "
          >
            Get started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="
            inline-flex items-center justify-center rounded-full 
            border border-slate-200 bg-white p-2 text-slate-700 
            shadow-sm transition hover:bg-slate-50 md:hidden
          "
        >
          <div className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-4 rounded bg-slate-900" />
            <span className="block h-0.5 w-4 rounded bg-slate-900" />
          </div>
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="border-t border-slate-100 bg-white md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6 lg:px-8">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`
                      rounded-lg px-2 py-2 text-sm transition-colors
                      ${active ? 'bg-slate-50 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}
                    `}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-2 flex items-center gap-2 pt-2">
                <Link
                  href="/contact"
                  onClick={handleNavClick}
                  className="
                    flex-1 rounded-full border border-slate-200 bg-white 
                    px-4 py-2 text-center text-xs font-medium text-slate-900 
                    shadow-sm transition hover:border-[#335EEA]
                  "
                >
                  Book a call
                </Link>

                <Link
                  href="/contact"
                  onClick={handleNavClick}
                  className="
                    flex-1 rounded-full bg-[#335EEA] px-4 py-2 text-center 
                    text-xs font-medium text-white shadow-sm transition 
                    hover:bg-[#244bcc]
                  "
                >
                  Get started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
