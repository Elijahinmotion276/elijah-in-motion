import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Instagram, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO } from '../data/config';
import { PageType } from '../types';
import Logo from './Logo';

interface NavItem {
  label: string;
  page: PageType;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Portfolio', page: 'portfolio' },
  { label: 'Booking', page: 'booking' },
  { label: 'Contact', page: 'contact' }
];

interface NavbarProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Scroll handler for translucent styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: PageType) => {
    setIsMobileMenuOpen(false);
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-4 sm:px-6 lg:px-8 ${
          isScrolled ? 'pt-4 bg-luxury-black/90 backdrop-blur-md border-b border-luxury-gray-light' : 'pt-6'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Custom SVG Logo instead of text/colored E */}
          <Logo 
            className="text-luxury-accent group" 
            showText={true} 
            onPageChange={onPageChange} 
          />

          {/* Desktop Navigation Glass Pill */}
          <nav className="hidden lg:flex items-center gap-1 px-2 py-1.5 bg-luxury-dark/90 backdrop-blur-md rounded-full border border-luxury-gray-light shadow-lg">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  id={`nav-link-${item.page}`}
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`relative px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer focus:outline-none ${
                    isActive ? 'text-luxury-accent font-semibold' : 'text-luxury-muted hover:text-luxury-accent'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-luxury-gray rounded-full border border-luxury-gray-light -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Call To Action Buttons (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              id="nav-insta-cta"
              href="https://instagram.com/elijah.inmotion276"
              target="_blank"
              rel="noopener noreferrer"
              className="text-luxury-muted hover:text-luxury-accent hover:scale-110 transition-all duration-300"
              title="Instagram Profile"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              id="nav-booking-cta"
              onClick={() => handleNavClick('booking')}
              className="px-5 py-2 rounded-full text-xs font-mono font-medium tracking-widest bg-luxury-accent text-luxury-black hover:opacity-90 active:scale-95 flex items-center gap-1.5 transition-all duration-300 shadow-md border border-luxury-gray-light"
            >
              <span>BOOK SESSION</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              id="mobile-nav-booking-shortcut"
              onClick={() => handleNavClick('booking')}
              className="p-2.5 rounded-full bg-luxury-accent text-luxury-black hover:opacity-90 flex items-center justify-center transition-all shadow-md cursor-pointer"
              title="Book Session"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-full bg-luxury-dark border border-luxury-gray-light text-luxury-accent hover:opacity-80 active:scale-95 transition-all cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </motion.header>

      {/* Mobile Drawer Overlay Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-0 pt-24 pb-8 px-6 bg-luxury-black/98 backdrop-blur-2xl border-b border-luxury-gray-light z-40 flex flex-col gap-6 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, index) => {
                const isActive = currentPage === item.page;
                return (
                  <motion.button
                    id={`nav-mobile-link-${item.page}`}
                    key={item.page}
                    onClick={() => handleNavClick(item.page)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className={`text-sm font-mono uppercase tracking-widest font-medium py-2.5 px-4 rounded-xl flex justify-between items-center text-left ${
                      isActive ? 'text-luxury-accent bg-luxury-gray border border-luxury-gray-light' : 'text-luxury-muted'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 bg-luxury-accent rounded-full" />}
                  </motion.button>
                );
              })}
            </div>

            <div className="h-[1px] bg-luxury-gray-light opacity-50 my-1" />

            <div className="flex justify-between items-center px-2">
              <span className="text-xs font-mono text-luxury-muted flex items-center gap-1.5">
                {BUSINESS_INFO.email}
              </span>
              <div className="flex gap-4">
                <a
                  id="mobile-nav-insta-link"
                  href="https://instagram.com/elijah.inmotion276"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-luxury-muted hover:text-luxury-accent transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              id="mobile-nav-booking-drawer"
              onClick={() => handleNavClick('booking')}
              className="w-full py-3.5 bg-luxury-accent text-luxury-black font-mono font-bold rounded-xl text-center text-xs tracking-wider flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-md"
            >
              <span>RESERVE A PORTRAIT SESSION</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
