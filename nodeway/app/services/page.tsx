

import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import ServicesSection from '@/components/home/ServicesSection';
import CtaSection from '@/components/home/CtaSection';
import PageHero from '@/components/hero/PageHero';

/* -----------------------------------------
   🟦 SERVICES PAGE SEO METADATA
------------------------------------------ */
export const metadata = {
  title: "Automation Services | nodeway",
  description:
    "Automation engineering using n8n, Make.com, Zapier, HubSpot, Airtable and more. Clean workflows tailored to your exact business needs.",
  openGraph: {
    title: "Automation Services | nodeway",
    description:
      "Explore advanced workflow automation services powered by n8n, Make.com and Zapier.",
    url: "https://nodeway.io/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <PageHero
          eyebrow="SERVICES"
          title="Workflows we can build for you."
          description="From lead routing to reporting and onboarding — nodeway designs automation systems around your exact processes, tools, and team."
        />

        <ServicesSection showHeader={false} />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
