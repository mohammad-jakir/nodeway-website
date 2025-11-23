// app/workflows/page.tsx

import type { Metadata } from "next";

import Navbar from "@/components/home/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/home/CtaSection";
import PageHero from "@/components/hero/PageHero";
import WorkflowsSection from "@/components/workflows/WorkflowsSection";

export const metadata: Metadata = {
  title: "Automation Workflows | nodeway",
  description:
    "Explore high-quality, real-world automation workflows for agencies, SaaS, real estate, and service businesses — all designed using n8n, Make.com, and Zapier.",
};

export default function WorkflowsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <PageHero
          eyebrow="WORKFLOWS"
          title="Real-world automation examples."
          description="Explore sample workflows for agencies, SaaS, real estate, and service businesses — then adapt them to your stack."
        />

        {/* Workflows Grid */}
        <WorkflowsSection showHeader={false} />

        {/* CTA */}
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
