'use client';

import Navbar from './components/Navbar';
import HeroSection from '../components/home/HeroSection';
import AgentUniverse from '../components/home/AgentUniverse';
import JourneySection from '../components/home/JourneySection';
import HowItWorks from '../components/home/HowItWorks';
import AIIntelligence from '../components/home/AIIntelligence';
import InteractiveDemo from '../components/home/InteractiveDemo';
import TrustSection from '../components/home/TrustSection';
import FinalCTA from '../components/home/FinalCTA';
import Footer from '../components/home/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050914] text-[#F8FAFC] antialiased selection:bg-[#8B5CF6]/30 selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <AgentUniverse />
        <JourneySection />
        <HowItWorks />
        <AIIntelligence />
        <InteractiveDemo />
        <TrustSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}