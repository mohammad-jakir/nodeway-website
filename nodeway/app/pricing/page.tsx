

import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import PricingSection from '@/components/home/PricingSection';
import CtaSection from '@/components/home/CtaSection';
import PageHero from '@/components/hero/PageHero';

/* -----------------------------------------
   🟦 PRICING PAGE SEO METADATA
------------------------------------------ */
export const metadata = {
  title: "Pricing & Plans | nodeway",
  description:
    "Choose from project-based builds, hourly consulting, or monthly automation retainers. nodeway offers flexible plans for automation engineering using n8n, Make.com, Zapier, Airtable, and HubSpot.",
  openGraph: {
    title: "Pricing & Plans | nodeway",
    description:
      "Flexible automation pricing: project builds, consulting, or monthly support. Designed for agencies, SaaS, real estate, and service businesses.",
    url: "https://nodeway.io/pricing",
  },
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <PageHero
          eyebrow="PRICING"
          title="Flexible plans that fit your workflow."
          description="Start with a focused build, add consulting when needed, and grow into ongoing automation support as your systems scale."
        />

        <PricingSection showHeader={false} />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
