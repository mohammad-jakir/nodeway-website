// components/home/ContactSection.tsx
"use client";

import { FormEvent, useState } from "react";
import Section from "./Section";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; message: string };

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const isSubmitting = status.state === "submitting";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // quick front-end guard
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ state: "error", message: "Please fill in all fields." });
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string }
        | null;

      if (!res.ok || !data?.ok) {
        const msg =
          data?.error ||
          "We couldn’t send your message. Please try again in a moment.";
        setStatus({ state: "error", message: msg });
        return;
      }

      // success
      setStatus({ state: "success" });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus({
        state: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  return (
    <Section
      id="contact"
      className="bg-white"
      containerClassName="grid gap-10 border-t border-slate-100 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
    >
      {/* Left copy */}
      <div className="max-w-xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Contact
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Let&apos;s talk about your workflows.
        </h2>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          Tell us how you work today, and we&apos;ll show you what automation can
          look like tomorrow — across your stack, processes, and team.
        </p>

        <div className="mt-6 space-y-1 text-sm text-slate-600">
          <p>
            <span className="font-medium text-slate-900">Email:</span>{" "}
            <a
              href="mailto:contact@nodeway.io"
              className="text-[#335EEA] hover:underline"
            >
              contact@nodeway.io
            </a>
          </p>
          <p>
            <span className="font-medium text-slate-900">Phone:</span>{" "}
            <a
              href="tel:+8801711207407"
              className="text-slate-700 hover:underline"
            >
              +8801711207407
            </a>
          </p>
          <p>
            <span className="font-medium text-slate-900">Location:</span> Dhaka,
            Bangladesh
          </p>
        </div>
      </div>

      {/* Right form */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 shadow-sm sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="text-xs font-medium text-slate-700"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
              className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-[#335EEA] focus:ring-1 focus:ring-[#335EEA]/60 disabled:bg-slate-50"
              placeholder="Your name"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="text-xs font-medium text-slate-700"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-[#335EEA] focus:ring-1 focus:ring-[#335EEA]/60 disabled:bg-slate-50"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="message"
              className="text-xs font-medium text-slate-700"
            >
              What do you want to automate?
            </label>
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isSubmitting}
              className="block w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-[#335EEA] focus:ring-1 focus:ring-[#335EEA]/60 disabled:bg-slate-50"
              placeholder="Tell us about your current tools, workflows, and goals."
            />
          </div>

          {/* Status message */}
          {status.state === "error" && (
            <p className="text-xs font-medium text-rose-600">
              {status.message}
            </p>
          )}
          {status.state === "success" && (
            <p className="text-xs font-medium text-emerald-600">
              Thanks — your message has been sent. We&apos;ll get back to you
              shortly.
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#335EEA] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2446c2] disabled:cursor-not-allowed disabled:bg-[#8095ff]"
          >
            {isSubmitting ? "Sending…" : "Submit"}
          </button>
        </form>
      </div>
    </Section>
  );
}
