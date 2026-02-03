'use client';

import Navbar from './Navbar';
// 👇 FIX: Footer is in the parent components folder, NOT in home
import Footer from '@/components/Footer'; 
import HeroSection from './HeroSection';
import SolutionsGrid from './SolutionsGrid';
import GenerativeSystems from './GenerativeSystems';
import Ecosystem from './Ecosystem';
import Methodology from './Methodology';
import FinalCTA from './FinalCTA';

export default function HomePage() {
  return (
    // 1. Removed 'overflow-x-hidden' from root div to fix sticky navbar
    <div className="min-h-screen bg-white text-[#0B1F33] font-sans selection:bg-[#335EEA] selection:text-white">
      <Navbar />
      
      {/* 2. Added Inner Wrapper for content overflow safety */}
      <div className="overflow-x-hidden">
        <main>
          <HeroSection />
          <SolutionsGrid />
          <GenerativeSystems />
          <Ecosystem />
          <Methodology />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}