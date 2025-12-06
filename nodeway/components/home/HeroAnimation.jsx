'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Workflow,
  Database,
  Mail,
  Cloud,
  Sparkles,
} from 'lucide-react';

const desktopParticles = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  delay: i * 0.4,
}));

const nodes = [
  {
    id: 'trigger',
    label: 'Trigger',
    sublabel: 'Form submit',
    icon: Sparkles,
  },
  {
    id: 'process',
    label: 'Process',
    sublabel: 'Nodeway workflow',
    icon: Workflow,
  },
  {
    id: 'database',
    label: 'Sync',
    sublabel: 'CRM & Sheets',
    icon: Database,
  },
  {
    id: 'notify',
    label: 'Notify',
    sublabel: 'Email & Slack',
    icon: Mail,
  },
];

function MobileFlow() {
  return (
    <motion.div
      className="mt-5 w-full rounded-2xl border border-slate-200 bg-slate-900/95 px-3 py-3 text-xs text-slate-50 shadow-lg shadow-slate-900/40 md:hidden"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Top row */}
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-800/80 px-2.5 py-1">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15">
            <Workflow className="h-3 w-3 text-emerald-400" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-200">
            Live automation lane
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Realtime
        </span>
      </div>

      {/* Horizontal rail + nodes */}
      <div className="relative flex items-center gap-2 overflow-hidden">
        {/* Rail */}
        <div className="relative h-[2px] flex-1 rounded-full bg-slate-700/80">
          <motion.div
            className="absolute left-0 top-[-3px] h-[10px] w-8 rounded-full bg-emerald-400/80 blur-[1px]"
            initial={{ x: '-10%' }}
            animate={{ x: '115%' }}
            transition={{
              duration: 2.3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Node pills (scrolling slightly) */}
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
          {nodes.map(({ id, label, icon: Icon }) => (
            <div
              key={id}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-800">
                <Icon className="h-3 w-3 text-emerald-400" />
              </span>
              <span className="text-[11px] font-medium text-slate-100">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

function DesktopFlow() {
  return (
    <motion.div
      className="relative hidden w-full max-w-md rounded-3xl border border-slate-200/80 bg-slate-950/95 p-5 text-slate-50 shadow-[0_24px_80px_rgba(15,23,42,0.8)] md:block lg:max-w-lg lg:p-6"
      initial={{ opacity: 0, y: 32, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {/* Glow background */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.22),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(59,130,246,0.18),_transparent_58%)]" />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-900/80 ring-2 ring-emerald-400/40">
            <Cloud className="h-4 w-4 text-emerald-300" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-100">
              Nodeway automation canvas
            </p>
            <p className="text-[11px] text-slate-400">
              Every integration as a live, observable node.
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-2.5 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[10px] font-medium text-emerald-200">
            Flow healthy
          </span>
        </div>
      </div>

      {/* Main grid / nodes */}
      <div className="relative z-10 mt-6 grid grid-cols-[1.1fr_1.3fr] gap-4 lg:gap-5">
        {/* Left column: nodes stacked vertically */}
        <div className="relative">
          {/* Vertical backbone */}
          <div className="absolute left-4 top-2 bottom-3 w-px bg-gradient-to-b from-emerald-400/80 via-slate-600/80 to-slate-700/90" />

          {/* Moving particle on backbone */}
          <motion.div
            className="absolute left-[10px] h-4 w-4 rounded-full border border-emerald-400/40 bg-emerald-400/40 shadow-[0_0_26px_rgba(45,212,191,0.8)]"
            initial={{ y: 4 }}
            animate={{ y: ['4px', '72%', '4px'] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="space-y-3.5">
            {nodes.map(({ id, label, sublabel, icon: Icon }, index) => (
              <motion.div
                key={id}
                className="relative flex items-start gap-3 rounded-2xl border border-slate-800/80 bg-slate-950/70 px-4 py-3"
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.3,
                  ease: 'easeOut',
                  delay: 0.08 * index,
                }}
              >
                <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-xl bg-slate-900">
                  <Icon className="h-3.5 w-3.5 text-emerald-300" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-50">
                    {label}
                  </p>
                  <p className="text-[11px] text-slate-400">{sublabel}</p>
                </div>
                {id === 'process' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-200">
                    <Zap className="h-3 w-3" />
                    6.2h saved
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right column: orbit / data lane */}
        <div className="relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4">
          {/* Orbit style animation */}
          <div className="relative flex flex-1 items-center justify-center">
            {/* Core */}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 shadow-[0_0_0_1px_rgba(148,163,184,0.6),0_0_40px_rgba(56,189,248,0.4)]">
              <div className="absolute inset-1 rounded-full bg-[conic-gradient(from_140deg,_rgba(45,212,191,0.2),_rgba(56,189,248,0.55),_rgba(129,140,248,0.5),_rgba(45,212,191,0.2))]" />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-950">
                <Workflow className="h-5 w-5 text-emerald-300" />
              </div>
            </div>

            {/* Orbit ring */}
            <motion.div
              className="absolute h-28 w-28 rounded-full border border-dashed border-slate-700/70"
              animate={{ rotate: 360 }}
              transition={{
                duration: 26,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Data particles on orbit */}
            {desktopParticles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(45,212,191,0.9)]"
                style={{
                  top: '50%',
                  left: '50%',
                }}
                initial={{ x: 32, y: -32, opacity: 0 }}
                animate={{
                  x: [32, 52, 32, 12, 32],
                  y: [-32, -12, 12, 32, -32],
                  opacity: [0, 1, 1, 1, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: particle.delay,
                }}
              />
            ))}
          </div>

          {/* Bottom stats strip */}
          <div className="mt-4 grid grid-cols-2 gap-3 text-[11px] text-slate-300">
            <div className="rounded-xl bg-slate-900/80 px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Average latency
              </p>
              <p className="mt-1 text-xs font-semibold text-emerald-200">
                420 ms
              </p>
              <p className="text-[10px] text-slate-500">
                Across all connected tools.
              </p>
            </div>
            <div className="rounded-xl bg-slate-900/80 px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Manual work reduced
              </p>
              <p className="mt-1 text-xs font-semibold text-sky-200">
                −73%
              </p>
              <p className="text-[10px] text-slate-500">
                Per teammate, per week.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * HeroAnimation
 *
 * - Desktop (md+): full glassmorphism workflow card with nodes + particles
 * - Mobile (<md): compact horizontal rail that fits neatly between headline & CTAs
 *
 * Usage:
 *   <HeroAnimation />
 */
export default function HeroAnimation() {
  return (
    <div className="w-full">
      {/* Mobile compact lane (shown between headline & buttons ideally) */}
      <MobileFlow />

      {/* Desktop / larger: full animation card */}
      <DesktopFlow />
    </div>
  );
}
