import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomeDashboard from './components/HomeDashboard';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PageType } from './types';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './components/Logo';

export default function App() {
  // Cinematic initial preloading state
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadingStatus, setLoadingStatus] = useState<string>('Initializing shutter matrix...');

  // Current page view state (Multi-page implementation)
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  
  // State to hold selected package string for automatic transfer to Booking dropdown
  const [selectedPackage, setSelectedPackage] = useState<string>('');

  // Handle fake status steps for immersive, high-end preloader feel
  useEffect(() => {
    const statuses = [
      'Calibrating Canon RF focal plane sensor...',
      'Mapping Southwest Virginia geographic zones...',
      'Retrieving Lightroom Classic color profiles...',
      'Launching Elijah In Motion Shutter Terminal...'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < statuses.length) {
        setLoadingStatus(statuses[currentStep]);
        currentStep++;
      }
    }, 450);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  const handleSelectPackage = (packageName: string) => {
    setSelectedPackage(packageName);
    setCurrentPage('booking'); // Route automatically to booking tab
  };

  const handleClearSelectedPackage = () => {
    setSelectedPackage('');
  };

  // Render active page container with custom visual background pictures and futuristic telemetry
  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home-page"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-0"
          >
            <Hero onPageChange={setCurrentPage} />
            <HomeDashboard onPageChange={setCurrentPage} />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about-page"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="pt-20"
          >
            <About />
          </motion.div>
        );
      case 'portfolio':
        return (
          <motion.div
            key="portfolio-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="pt-20"
          >
            {/* Cinematic Backdrop Visual */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,163,115,0.03)_0%,transparent_50%)] pointer-events-none" />
            <Portfolio />
          </motion.div>
        );
      case 'booking':
        return (
          <motion.div
            key="booking-page"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="pt-20"
          >
            <Booking
              selectedPackage={selectedPackage}
              onClearSelectedPackage={handleClearSelectedPackage}
            />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact-page"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.4 }}
            className="pt-20"
          >
            <Contact />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div id="photography-app-root" className="min-h-screen bg-luxury-black text-luxury-accent relative font-sans overflow-x-hidden selection:bg-luxury-accent selection:text-luxury-black">
      
      {/* Cinematic Agency-Grade Loader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              y: -30,
              transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
            }}
            className="fixed inset-0 bg-[#0B0B0B] z-[9999] flex flex-col items-center justify-center text-white"
          >
            {/* Cinematic Camera Reticle background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute inset-0 cyber-grid" />
              <div className="absolute top-12 left-12 w-8 h-8 border-t border-l border-white" />
              <div className="absolute top-12 right-12 w-8 h-8 border-t border-r border-white" />
              <div className="absolute bottom-12 left-12 w-8 h-8 border-b border-l border-white" />
              <div className="absolute bottom-12 right-12 w-8 h-8 border-b border-r border-white" />
            </div>

            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-6 max-w-sm px-6 text-center relative z-10"
            >
              {/* Spinning Camera Shutter ring */}
              <div className="relative flex items-center justify-center w-28 h-28 rounded-full border border-white/10 shadow-2xl">
                {/* Micro outer rotating dash indicator */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border border-dashed border-[#D5CDBF]/30"
                />
                
                {/* Glowing lens core */}
                <div className="absolute w-20 h-20 rounded-full bg-[#1C1917]/80 flex items-center justify-center border border-[#D5CDBF]/20">
                  <Logo className="text-[#D5CDBF]" imgClassName="h-12" showText={false} />
                </div>
              </div>

              <div className="space-y-2 mt-4">
                <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-[#D5CDBF] font-bold">
                  Elijah Hicks
                </h2>
                <div className="h-[1px] w-24 bg-[#D5CDBF]/30 mx-auto" />
                <p className="text-[10px] font-mono tracking-widest text-[#625F5A] uppercase animate-pulse">
                  {loadingStatus}
                </p>
              </div>

              {/* Slender single pixel cinematic progress tracker */}
              <div className="w-48 h-[1px] bg-white/10 rounded-full overflow-hidden mt-2">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.9, ease: 'easeInOut' }}
                  className="h-full bg-[#D5CDBF]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Translucent Sticky Glassmorphic Header */}
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* 2. Clean Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 opacity-0" />

      {/* 3. Multi-page Interactive Viewport Container */}
      <main className="min-h-[80vh] relative">
        <AnimatePresence mode="wait">
          {!isLoading && renderActivePage()}
        </AnimatePresence>
      </main>

      {/* 4. Site Coordinates & Copyright Footer */}
      <Footer onPageChange={setCurrentPage} />

    </div>
  );
}
