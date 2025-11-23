

import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import ContactSection from '@/components/home/ContactSection';
import PageHero from '@/components/hero/PageHero';

/* -----------------------------------------
   🟦 CONTACT PAGE SEO METADATA
------------------------------------------ */
export const metadata = {
  title: "Contact Us | nodeway",
  description:
    "Get in touch to discuss your workflows, tools, and automation needs. nodeway helps teams eliminate manual work using n8n, Make.com, Zapier, Airtable, HubSpot and more.",
  openGraph: {
    title: "Contact Us | nodeway",
    description:
      "Tell us about your current workflows and we’ll show you where automation can unlock time, revenue, and clarity.",
    url: "https://nodeway.io/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <PageHero
          eyebrow="CONTACT"
          title="Tell us about your workflows."
          description="Share how your team works today and where things feel slow, manual, or messy — we’ll map out where automation can help first."
        />

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
