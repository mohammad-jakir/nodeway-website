// components/home/HomePage.tsx
'use client';

import Navbar from './Navbar';
import Footer from '@/components/Footer';
import HeroSection from './HeroSection';
import WhySection from './WhySection';
import ServicesSection from './ServicesSection';
import ProcessSection from './ProcessSection';
import ToolsSection from './ToolsSection';
import CaseStudiesSection from './CaseStudiesSection';
import PricingSection from './PricingSection';
import CtaSection from './CtaSection';
import ContactSection from './ContactSection';
import WorkflowsSection from '@/components/workflows/WorkflowsSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <HeroSection />
        <WhySection />
        <ServicesSection />

        {/* Workflows preview — সব ৬টা workflow card দেখাবে */}
        <WorkflowsSection />

        <ProcessSection />
        <ToolsSection />
        <CaseStudiesSection />
        <PricingSection />
        <CtaSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
