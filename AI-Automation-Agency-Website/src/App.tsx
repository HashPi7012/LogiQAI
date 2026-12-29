import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhoIsFor from './components/WhoIsFor';
import WhatWeAutomate from './components/WhatWeAutomate';
import ROICalculator from './components/ROICalculator';
import HowItWorks from './components/HowItWorks';
import CredibilitySignals from './components/CredibilitySignals';
import Testimonials from './components/Testimonials';
import AutomationAudit from './components/AutomationAudit';
import WhatHappensNext from './components/WhatHappensNext';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen selection:bg-indigo-500/30">
      <Navbar onCTA={() => setModalOpen(true)} />
      
      {/* Global Noise Overlay */}
      <div className="fixed inset-0 noise-bg z-[100]" />
      
      <div className="relative z-10">
        <Hero onCTA={() => setModalOpen(true)} />
        <WhoIsFor />
        <WhatWeAutomate />
        <ROICalculator onCTA={() => setModalOpen(true)} />
        <HowItWorks />
        <CredibilitySignals />
        <Testimonials />
        <AutomationAudit onCTA={() => setModalOpen(true)} />
        <WhatHappensNext />
        <FinalCTA onCTA={() => setModalOpen(true)} />
        <Footer />
        <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </main>
  );
}
