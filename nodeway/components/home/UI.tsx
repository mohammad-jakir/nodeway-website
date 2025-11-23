'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export function WorkflowRow({ label, tool }: { label: string; tool: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
      <div className="flex-1">
        <p className="text-xs font-medium text-slate-50">{label}</p>
        <p className="text-[11px] text-slate-400">{tool}</p>
      </div>
    </div>
  );
}

export function ValueCard({ title, body }: { title: string; body: string }) {
  return (
    <motion.div
      className="space-y-2 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
      whileHover={{ y: -6, boxShadow: '0 18px 40px rgba(15,23,42,0.08)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600">{body}</p>
    </motion.div>
  );
}

export function ServiceCard({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <motion.div
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
      whileHover={{ y: -6, boxShadow: '0 18px 40px rgba(15,23,42,0.08)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600">{body}</p>
      </div>
    </motion.div>
  );
}

export function StepCard({
  step,
  title,
  body,
}: {
  step: string;
  title: string;
  body: string;
}) {
  return (
    <motion.div
      className="space-y-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
      whileHover={{ y: -6, boxShadow: '0 18px 40px rgba(15,23,42,0.08)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <div className="text-xs font-medium tracking-[0.2em] text-slate-400">
        {step}
      </div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600">{body}</p>
    </motion.div>
  );
}

export function ToolPill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-600 shadow-sm">
      {children}
    </span>
  );
}

export function CaseCard({ title, body }: { title: string; body: string }) {
  return (
    <motion.div
      className="space-y-2 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
      whileHover={{ y: -6, boxShadow: '0 18px 40px rgba(15,23,42,0.08)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600">{body}</p>
    </motion.div>
  );
}

export function PriceCard({ label, body }: { label: string; body: string }) {
  return (
    <motion.div
      className="space-y-3 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
      whileHover={{ y: -6, boxShadow: '0 18px 40px rgba(15,23,42,0.08)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <h3 className="text-sm font-semibold text-slate-900">{label}</h3>
      <p className="text-sm text-slate-600">{body}</p>
    </motion.div>
  );
}

export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white/70 px-4 py-3 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
        {label}
      </div>
      <div className="text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}
