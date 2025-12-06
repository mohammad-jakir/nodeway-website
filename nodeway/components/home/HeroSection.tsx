'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Workflow, Zap, Database, Mail, Sparkles } from 'lucide-react';
import Section from './Section';
import { Stat } from './UI';

const BRAND_COLOR = '#335EEA';

const FLOW_NODES = [
  {
    id: 'trigger',
    label: 'Trigger',
    sublabel: 'n8n / Make / Zapier',
    icon: Sparkles,
  },
  {
    id: 'process',
    label: 'Process',
    sublabel: 'Nodeway logic engine',
    icon: Workflow,
  },
  {
    id: 'sync',
    label: 'Sync',
    sublabel: 'CRMs, sheets & apps',
    icon: Database,
  },
  {
    id: 'notify',
    label: 'Notify',
    sublabel: 'Email, Slack & more',
    icon: Mail,
  },
];

const PARTICLES = Array.from({ length: 6 }).map((_, index) => ({
  id: index,
  delay: index * 0.4,
}));

function MobileAutomationStrip() {
  return (
    <motion.div
      className="mt-5 w-full rounded-2xl border border-slate-200 bg-white/90 px-3 py-3 text-xs text-slate-900 shadow-md shadow-slate-200/80 md:hidden"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Top label */}
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
          <span
            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white"
            style={{ boxShadow: `0 0 0 1px ${BRAND_COLOR}33` }}
          >
            <Workflow className="h-3 w-3" style={{ color: BRAND_COLOR }} />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
            Live automation lane
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full"
              style={{ backgroundColor: `${BRAND_COLOR}55` }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ backgroundColor: BRAND_COLOR }}
            />
          </span>
          Realtime
        </span>
      </div>

      {/* Horizontal rail + nodes */}
      <div className="relative flex items-center gap-2 overflow-hidden">
        {/* Rail */}
        <div className="relative h-[2px] flex-1 rounded-full bg-slate-200">
          <motion.div
            className="absolute top-[-3px] h-[10px] w-8 rounded-full"
            style={{ backgroundColor: BRAND_COLOR }}
            initial={{ x: '-10%' }}
            animate={{ x: '115%' }}
            transition={{
              duration: 2.1,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Node pills */}
        <motion.div
          className="flex flex-none items-center gap-2"
          initial={{ x: 0 }}
          animate={{ x: [-6, 6, -6] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {FLOW_NODES.map(({ id, label, icon: Icon }) => (
            <div
              key={id}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-50">
                <Icon className="h-3 w-3" style={{ color: BRAND_COLOR }} />
              </span>
              <span className="text-[11px] font-medium text-slate-800">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

function DesktopAutomationCard() {
  return (
    <motion.div
      className="relative hidden w-full max-w-md rounded-3xl border border-slate-200 bg-white/95 p-5 text-slate-900 shadow-xl shadow-slate-200/80 md:block lg:max-w-lg lg:p-6"
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Subtle glass / gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{
          background:
            'linear-gradient(135deg, rgba(51,94,234,0.06), transparent 55%)',
        }}
      />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white shadow-sm"
            style={{ boxShadow: `0 0 0 1px ${BRAND_COLOR}26` }}
          >
            <Workflow className="h-4 w-4" style={{ color: BRAND_COLOR }} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-900">
              Interactive automation flow
            </p>
            <p className="text-[11px] text-slate-500">
              Triggers, processes, and actions mapped into one live system.
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] text-slate-600 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full"
              style={{ backgroundColor: `${BRAND_COLOR}50` }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ backgroundColor: BRAND_COLOR }}
            />
          </span>
          Flow healthy
        </div>
      </div>

      {/* Main grid */}
      <div className="relative z-10 mt-6 grid grid-cols-[1.05fr_1.25fr] gap-4 lg:gap-5">
        {/* Left: vertical node stack */}
        <div className="relative">
          {/* Vertical rail */}
          <div
            className="absolute left-4 top-2 bottom-3 w-px"
            style={{
              backgroundImage: `linear-gradient(to bottom, ${BRAND_COLOR}, rgba(148,163,184,1), rgba(226,232,240,1))`,
            }}
          />

          {/* Moving pulse */}
          <motion.div
            className="absolute left-[10px] h-4 w-4 rounded-full"
            style={{
              backgroundColor: `${BRAND_COLOR}`,
              boxShadow: `0 0 18px ${BRAND_COLOR}`,
              border: `1px solid ${BRAND_COLOR}`,
            }}
            initial={{ y: 4 }}
            animate={{ y: ['4px', '72%', '4px'] }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="space-y-3.5">
            {FLOW_NODES.map(({ id, label, sublabel, icon: Icon }, index) => (
              <motion.div
                key={id}
                className="relative flex items-start gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm"
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.25,
                  ease: 'easeOut',
                  delay: 0.06 * index,
                }}
              >
                <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-xl bg-slate-50">
                  <Icon className="h-3.5 w-3.5" style={{ color: BRAND_COLOR }} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-900">
                    {label}
                  </p>
                  <p className="text-[11px] text-slate-500">{sublabel}</p>
                </div>
                {id === 'process' && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      backgroundColor: `${BRAND_COLOR}0F`,
                      color: BRAND_COLOR,
                    }}
                  >
                    <Zap className="h-3 w-3" />
                    6.2h saved / wk
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: orbit / particles */}
        <div className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm">
          <div className="relative flex flex-1 items-center justify-center">
            {/* Core node */}
            <div
              className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white"
              style={{
                boxShadow: `
                  0 0 0 1px rgba(148,163,184,0.7),
                  0 0 36px ${BRAND_COLOR}33
                `,
              }}
            >
              <div
                className="absolute inset-1 rounded-full"
                style={{
                  backgroundImage: `conic-gradient(from 140deg, ${BRAND_COLOR}10, ${BRAND_COLOR}60, ${BRAND_COLOR}30, ${BRAND_COLOR}10)`,
                }}
              />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white">
                <Workflow className="h-5 w-5" style={{ color: BRAND_COLOR }} />
              </div>
            </div>

            {/* Orbit ring */}
            <motion.div
              className="absolute h-28 w-28 rounded-full border border-dashed border-slate-300"
              animate={{ rotate: 360 }}
              transition={{
                duration: 26,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Data particles */}
            {PARTICLES.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute h-2 w-2 rounded-full"
                style={{
                  backgroundColor: BRAND_COLOR,
                  boxShadow: `0 0 12px ${BRAND_COLOR}`,
                  top: '50%',
                  left: '50%',
                }}
                initial={{ x: 26, y: -26, opacity: 0 }}
                animate={{
                  x: [26, 48, 26, 6, 26],
                  y: [-26, -8, 10, 26, -26],
                  opacity: [0, 1, 1, 1, 0],
                }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: particle.delay,
                }}
              />
            ))}
          </div>

          {/* Small inline stats inside card */}
          <div className="mt-4 grid grid-cols-2 gap-3 text-[11px] text-slate-500">
            <div className="rounded-xl bg-slate-50 px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Reliability
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-900">
                99.9% uptime
              </p>
              <p className="text-[10px] text-slate-500">
                Monitored and auto-healed flows.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                CONNECTED
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-900">
                60+ tools
              </p>
              <p className="text-[10px] text-slate-500">
                n8n, Make, Zapier &amp; custom APIs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <Section
      id="hero"
      className="border-b border-slate-100 bg-white"
      containerClassName="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-16"
    >
      {/* Left: copy + CTAs */}
      <div className="w-full max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          {/* Badge / Pill: NODEWAY */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF3FF] px-3 py-1 text-[11px] font-medium text-[#1D3BB8] shadow-sm ring-1 ring-[#335EEA1A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#335EEA]" />
            <span className="tracking-[0.18em] uppercase">NODEWAY</span>
          </div>

          {/* Headline */}
          <h1 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Automate your way.
          </h1>

          {/* Featured sub-headline (separate + stronger emphasis) */}
          <p className="mt-3 text-base font-medium text-slate-900 sm:text-lg">
            Build smart workflows with n8n, Make, Zapier & Google Workspace Studio.
          </p>

          {/* Body paragraph */}
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            We design and engineer automation systems that save time, cut costs,
            and scale your business — clean, simple, and fully optimized.
          </p>

          {/* Mobile: compact animation between text & buttons */}
          <MobileAutomationStrip />

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {/* Primary button: solid brand blue */}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#335EEA] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#2848BA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#335EEA]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
            >
              Get started
            </Link>

            {/* Secondary button: white / outline */}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/5 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
            >
              Book a free audit
            </Link>
          </div>

          {/* Stats block (updated content) */}
          <div className="mt-8 grid w-full max-w-sm grid-cols-1 gap-3 sm:grid-cols-2">
            <Stat label="WORKFLOWS DELIVERED" value="100+" />
            <Stat label="AVG. MANUAL HOURS SAVED" value="40–60%" />
          </div>
        </motion.div>
      </div>

      {/* Right: desktop animation card (light & integrated) */}
      <div className="hidden w-full md:block lg:ml-auto">
        <DesktopAutomationCard />
      </div>
    </Section>
  );
}
