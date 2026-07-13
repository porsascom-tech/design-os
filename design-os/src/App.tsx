import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Blueprint from "./components/Blueprint";
import CaseStudies from "./components/CaseStudies";
import Services from "./components/Services";
import Process from "./components/Process";
import Manifesto from "./components/Manifesto";
import Footer from "./components/Footer";
import { ConsultModal, DownloadModal } from "./components/Modals";

export default function App() {
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);

  return (
    <div className="bg-background text-on-surface font-sans antialiased min-h-screen selection:bg-neutral-800 selection:text-white">
      {/* Navigation */}
      <Header onContactClick={() => setIsConsultOpen(true)} />

      {/* Main Content Areas */}
      <main className="overflow-x-hidden">
        {/* Hero Banner Section */}
        <Hero 
          onConsultClick={() => setIsConsultOpen(true)} 
          onDownloadClick={() => setIsDownloadOpen(true)} 
        />

        {/* Vision & Blueprint Pillars Interactive Hub */}
        <Blueprint />

        {/* Multi-Industry Case Showcase (Manufacturing & others) */}
        <CaseStudies />

        {/* Offered Services with Interactive Deliverables Accordions */}
        <Services />

        {/* Implementation Pipeline (01 to 05 Step-by-Step detail) */}
        <Process />

        {/* Philosophy Manifesto & Call-To-Action Board */}
        <Manifesto 
          onConsultClick={() => setIsConsultOpen(true)} 
          onDownloadClick={() => setIsDownloadOpen(true)} 
        />
      </main>

      {/* Structured Site Directory & Copyright Footer */}
      <Footer />

      {/* Dynamic Interaction Dialogs / Forms */}
      <ConsultModal 
        isOpen={isConsultOpen} 
        onClose={() => setIsConsultOpen(false)} 
      />
      <DownloadModal 
        isOpen={isDownloadOpen} 
        onClose={() => setIsDownloadOpen(false)} 
      />
    </div>
  );
}

