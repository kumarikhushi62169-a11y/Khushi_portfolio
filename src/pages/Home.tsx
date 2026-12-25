import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import LoadingScreen from '../components/LoadingScreen';
import ScrollProgress from '../components/ScrollProgress';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Certificates from '../components/Certificates';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ResumeModal from '../components/ResumeModal';
import { FloatingWhatsAppButton } from '../components/WhatsAppIcon';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');

  const handleHireService = (service: string) => {
    setSelectedService(service);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {!isLoading && (
        <div className="min-h-screen w-full flex flex-col bg-light dark:bg-dark relative overflow-x-clip">
          {/* Global Background Orbs */}
          <div className="fixed top-[-100px] left-[-100px] w-72 h-72 sm:w-96 sm:h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
          <div className="fixed bottom-[-50px] right-[10%] w-64 h-64 sm:w-80 sm:h-80 bg-secondary/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
          
          <ScrollProgress />
          <Navbar onOpenResume={() => setIsResumeOpen(true)} />
          
          <main className="flex-grow">
            <Hero onOpenResume={() => setIsResumeOpen(true)} />
            <About />
            <Skills />
            <Projects onHireService={handleHireService} />
            <Experience />
            <Education />
            <Certificates />
            <Services onHireService={handleHireService} />
            <Testimonials />
            <Contact selectedService={selectedService} />
          </main>
          
          <Footer />
          <FloatingWhatsAppButton />
        </div>
      )}
    </>
  );
}
