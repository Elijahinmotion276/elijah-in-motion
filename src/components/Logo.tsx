import { useState } from 'react';
import { Camera } from 'lucide-react';
import { PageType } from '../types';

interface LogoProps {
  className?: string;
  imgClassName?: string;
  showText?: boolean;
  onPageChange?: (page: PageType) => void;
}

export default function Logo({ className = "w-auto h-12", imgClassName = "h-9", showText = true, onPageChange }: LogoProps) {
  const [hasError, setHasError] = useState(false);

  const handleClick = () => {
    if (onPageChange) {
      onPageChange('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div 
      className={`flex items-center gap-3 select-none ${onPageChange ? 'cursor-pointer hover:opacity-90' : ''} ${className}`}
      onClick={handleClick}
    >
      {!hasError ? (
        <img 
          src="/assets/logo.png"
          alt="Elijah in Motion"
          className={`${imgClassName} w-auto object-contain filter brightness-100 contrast-100 transition-all duration-300`}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
        />
      ) : (
        // Gorgeous Luxe Camera Emblem Fallback
        <div className={`flex items-center justify-center ${imgClassName.includes('h-') ? imgClassName : 'w-9 h-9'} rounded-full bg-luxury-gray border border-luxury-accent/40 text-luxury-accent shadow-md relative group/logo transition-all duration-300 hover:border-luxury-accent`}>
          <Camera className={imgClassName.includes('h-2') || imgClassName.includes('h-3') || imgClassName.includes('h-4') ? "w-10 h-10" : "w-4 h-4"} />
          <div className="absolute inset-0 rounded-full border border-luxury-accent/10 scale-110 group-hover/logo:scale-125 transition-all duration-300" />
        </div>
      )}
      {showText && (
        <div className="flex flex-col select-none">
          <span className="font-serif text-sm sm:text-base tracking-widest font-bold uppercase text-current">
            elijah in motion
          </span>
          <span className="text-[8px] font-mono tracking-[0.25em] text-current opacity-60 uppercase">
            By Elijah Hicks
          </span>
        </div>
      )}
    </div>
  );
}
