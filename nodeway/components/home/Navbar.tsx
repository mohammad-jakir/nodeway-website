'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

// ✅ Updated Nav Items - Methodology is now a full page
const navItems = [
  { href: '/solutions', label: 'Solutions' },
  { href: '/methodology', label: 'Methodology' }, // Updated Link
  { href: '/engagement', label: 'Engagement Models' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setOpen(false);

  // Helper to check active state for standard links
  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    return pathname === href;
  };

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`
        sticky top-0 z-50 backdrop-blur-md bg-white/90
        ${scrolled ? 'border-b border-slate-200/60' : 'border-b border-transparent'}
      `}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Brand Logo - Deep Navy Text + Engineering Blue Dot */}
        <Link
          href="/"
          className="font-sans text-xl font-bold tracking-tight text-[#0B1F33]"
        >
          nodeway<span className="text-[#335EEA]">.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors hover:text-[#335EEA] ${
                isActive(item.href) ? 'text-[#335EEA]' : 'text-[#0B1F33]/80'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/contact"
            className="rounded-md bg-[#0B1F33] px-4 py-2 text-xs font-medium text-white shadow-sm transition-all hover:bg-[#335EEA]"
          >
            Book Technical Audit
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex flex-col gap-1.5 p-2 md:hidden"
        >
          <span className={`block h-0.5 w-5 bg-[#0B1F33] transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-5 bg-[#0B1F33] transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-5 bg-[#0B1F33] transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-slate-100 bg-white overflow-hidden md:hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`text-sm font-medium ${
                    isActive(item.href) ? 'text-[#335EEA]' : 'text-[#0B1F33]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={handleNavClick}
                className="mt-2 inline-flex justify-center rounded-md bg-[#0B1F33] px-4 py-2.5 text-sm font-medium text-white"
              >
                Book Technical Audit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}