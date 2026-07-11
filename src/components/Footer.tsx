import { MouseEvent } from 'react';
import { ArrowUp, Instagram, Play } from 'lucide-react';
import { BUSINESS_INFO } from '../data/config';
import Logo from './Logo';
import { PageType } from '../types';

interface FooterProps {
  onPageChange?: (page: PageType) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const handleScrollTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string, pageKey: PageType) => {
    e.preventDefault();
    if (onPageChange) {
      onPageChange(pageKey);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[#080808] border-t border-white/5 py-16 text-luxury-muted">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Logo className="text-luxury-accent" showText={true} />
            <p className="text-xs font-light leading-relaxed max-w-sm text-luxury-muted/70">
              Capturing moments. Creating memories. Providing high-contrast, professional, and affordable sports action, portrait, and landscape photography throughout Southwest Virginia.
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono tracking-widest text-luxury-accent uppercase block font-semibold">
              Quick Links
            </span>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Home', href: '#home', page: 'home' as const },
                { label: 'Biography', href: '#about', page: 'about' as const },
                { label: 'Photo Portfolio', href: '#portfolio', page: 'portfolio' as const },
                { label: 'Booking Inquiry', href: '#booking', page: 'booking' as const }
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    id={`footer-nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.page)}
                    className="hover:text-luxury-accent transition-colors cursor-pointer text-luxury-muted/80 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Coordinates Col */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono tracking-widest text-luxury-accent uppercase block font-semibold">
              Social Handles
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  id="footer-insta-link"
                  href="https://instagram.com/elijah.inmotion276"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-luxury-accent transition-colors cursor-pointer"
                >
                  <Instagram className="w-3.5 h-3.5 text-luxury-accent" />
                  <span>Instagram: {BUSINESS_INFO.socials.instagram}</span>
                </a>
              </li>
              <li>
                <a
                  id="footer-tiktok-link"
                  href="https://tiktok.com/@elijah.inmotion276"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-luxury-accent transition-colors font-mono cursor-pointer"
                >
                  {/* Subtle TikTok style play button icon */}
                  <Play className="w-3.5 h-3.5 text-luxury-accent" />
                  <span>TikTok: {BUSINESS_INFO.socials.tiktok}</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider line */}
        <div className="h-[1px] bg-luxury-gray-light" />

        {/* Bottom copyright alignment */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] font-mono tracking-wider">
          <div className="space-y-1 text-center sm:text-left">
            <span>
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved.
            </span>
            <span className="block text-[9px] text-luxury-muted uppercase">
              All Captured Images developed in Adobe Lightroom Classic
            </span>
          </div>

          <a
            id="footer-back-to-top"
            href="#home"
            onClick={handleScrollTop}
            className="flex items-center gap-2 text-luxury-accent hover:opacity-80 transition-opacity py-2 px-3 border border-luxury-gray-light rounded-lg bg-luxury-dark hover:bg-luxury-gray cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
