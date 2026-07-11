import { ArrowRight, ChevronDown, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO } from '../data/config';
import { PageType } from '../types';
import Logo from './Logo';

interface HeroProps {
  onPageChange: (page: PageType) => void;
}

export default function Hero({ onPageChange }: HeroProps) {
  return (
    <section
      id="home-hero"
      className="relative min-h-[90vh] sm:h-screen w-full flex items-center justify-center overflow-hidden bg-luxury-black pt-16"
    >
      {/* Elegant Animated Grid */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      {/* Cinematic Soft Background Overlay */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <div className="w-full h-full bg-[#070707] flex items-center justify-center relative overflow-hidden">
          {/* Real high-quality background picture overlay with beautiful grading */}
          <div className="absolute inset-0 opacity-60">
            <img 
              src="https://lh3.googleusercontent.com/d/1hBVhLXyxqszvOXCpjf-bHY9lB4oulXof" 
              alt="Burkes Garden Mist Background" 
              className="w-full h-full object-cover filter brightness-[0.6] contrast-[1.1] scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Subtle concentric rings imitating professional camera lenses */}
          <div className="w-[85vw] h-[85vw] max-w-[900px] max-h-[900px] rounded-full border border-white/5 absolute animate-pulse" />
          <div className="w-[55vw] h-[55vw] max-w-[600px] max-h-[600px] rounded-full border border-white/5 absolute" />
          <div className="w-[35vw] h-[35vw] max-w-[400px] max-h-[400px] rounded-full border border-white/10 absolute" />
        </div>
      </motion.div>

      {/* Extreme Deep Vignette & Lighting Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/35 to-luxury-black/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/75 via-transparent to-luxury-black/75 pointer-events-none" />

      {/* Main Hero Typography & Call-to-actions */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center py-12">
        
        {/* Modern Minimalist Logo Display instead of cyber badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center gap-4 mb-8"
        >
          <Logo className="text-luxury-accent" imgClassName="h-24 sm:h-36 md:h-44 lg:h-48" showText={false} />
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-luxury-muted uppercase font-bold">
            Elijah In Motion • Shutter Terminal
          </span>
        </motion.div>

        {/* Cinematic Serif Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif tracking-tight text-luxury-accent mb-6 leading-[1.08] max-w-4xl"
        >
          Capturing Moments.<br />
          <span className="italic font-normal text-luxury-muted">Creating Memories.</span>
        </motion.h1>

        {/* Elegant Supporting Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-sm sm:text-base md:text-lg text-luxury-muted font-sans font-light tracking-wide max-w-2xl mb-10 leading-relaxed"
        >
          Preserving split-second athletic speed, intimate celebrations, and the dramatic beauty of Tazewell, Virginia in high-precision Adobe Lightroom color palettes.
        </motion.p>

        {/* Refined Coordinates Tag */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="hidden md:flex items-center gap-2 text-xs font-mono text-luxury-muted mb-10 tracking-widest"
        >
          <span>TAZEWELL, VIRGINIA</span>
          <span>•</span>
          <span>37.1664° N, 81.5034° W</span>
        </motion.div>

        {/* Buttons and Interaction block */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            id="hero-portfolio-btn"
            onClick={() => onPageChange('portfolio')}
            className="w-full sm:w-auto px-8 py-4 rounded-full text-xs font-mono tracking-widest uppercase bg-luxury-accent text-luxury-black font-extrabold hover:opacity-95 transition-all duration-300 flex items-center justify-center gap-2 shadow-md cursor-pointer border border-luxury-gray-light"
          >
            <span>VIEW PORTFOLIO</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            id="hero-booking-btn"
            onClick={() => onPageChange('booking')}
            className="w-full sm:w-auto px-8 py-4 rounded-full text-xs font-mono tracking-widest uppercase bg-transparent text-luxury-accent border border-luxury-gray-light hover:bg-luxury-gray transition-all duration-300 flex items-center justify-center cursor-pointer"
          >
            BOOK A SESSION
          </button>
        </motion.div>
      </div>

      {/* Decorative Slide Down Anchor */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:block">
        <button
          id="hero-scroll-down-anchor"
          onClick={() => onPageChange('about')}
          className="flex flex-col items-center gap-2 text-luxury-muted hover:text-cyber-cyan transition-colors duration-300 select-none group focus:outline-none cursor-pointer"
        >
          <span className="text-[9px] font-mono tracking-[0.25em] uppercase">ACCESS BIOGRAPHY</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4 text-luxury-muted group-hover:text-cyber-cyan" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
