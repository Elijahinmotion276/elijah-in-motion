import { Camera, Layers } from 'lucide-react';

interface PlaceholderImageProps {
  id: string;
  sourceString: string;
  className?: string;
  aspectRatioClass?: string;
}

export default function PlaceholderImage({
  id,
  sourceString,
  className = '',
  aspectRatioClass = 'aspect-square'
}: PlaceholderImageProps) {
  const isPlaceholder = sourceString.startsWith('placeholder:');

  // Parse label and dimension suggestions if they exist (e.g. "placeholder:Home Hero [2560x1440]")
  const cleanedString = sourceString.replace('placeholder:', '');
  const sizeMatch = cleanedString.match(/\[(.*?)\]/);
  const sizeText = sizeMatch ? sizeMatch[1] : '';
  const labelText = cleanedString.replace(/\[.*?\]/, '').trim();

  if (!isPlaceholder) {
    return (
      <div
        id={`image-container-${id}`}
        className={`relative overflow-hidden bg-luxury-gray border border-luxury-gray-light ${aspectRatioClass} ${className}`}
      >
        <img
          src={sourceString}
          alt={labelText || id}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      id={`image-placeholder-${id}`}
      className={`relative group overflow-hidden bg-gradient-to-br from-luxury-gray via-luxury-dark to-luxury-gray border border-luxury-gray-light flex flex-col justify-between p-6 transition-all duration-700 select-none ${aspectRatioClass} ${className}`}
    >
      {/* Cinematic grid lines overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:16px_16px]" />
      
      {/* Decorative focus reticle in center */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none">
        <div className="w-16 h-16 border border-luxury-accent/30 rounded-full flex items-center justify-center">
          <div className="w-8 h-8 border border-luxury-accent/30 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-luxury-accent/40 rounded-full" />
          </div>
        </div>
        {/* Reticle corner marks */}
        <div className="absolute top-8 left-8 w-4 h-4 border-t border-l border-luxury-accent/30" />
        <div className="absolute top-8 right-8 w-4 h-4 border-t border-r border-luxury-accent/30" />
        <div className="absolute bottom-8 left-8 w-4 h-4 border-b border-l border-luxury-accent/30" />
        <div className="absolute bottom-8 right-8 w-4 h-4 border-b border-r border-luxury-accent/30" />
      </div>

      {/* Decorative visual glow in the background */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-luxury-gray-light/10 group-hover:bg-luxury-gray-light/20 rounded-full blur-2xl transition-all duration-700 pointer-events-none" />

      {/* Top Meta Info */}
      <div className="relative z-10 flex justify-between items-start">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono tracking-wider bg-luxury-gray border border-luxury-gray-light text-luxury-accent/80 uppercase">
          <Layers className="w-3 h-3 text-luxury-muted" />
          {id}
        </span>
        {sizeText && (
          <span className="text-[10px] font-mono text-luxury-muted bg-luxury-dark px-2 py-0.5 rounded border border-luxury-gray-light">
            {sizeText}
          </span>
        )}
      </div>

      {/* Center Icon & Main Label */}
      <div className="relative z-10 my-auto py-8 flex flex-col items-center text-center gap-3">
        <div className="w-12 h-12 rounded-full bg-luxury-gray border border-luxury-gray-light flex items-center justify-center text-luxury-muted group-hover:scale-110 group-hover:text-luxury-accent transition-all duration-500 shadow-lg">
          <Camera className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <p className="font-serif text-sm tracking-wide text-luxury-accent/90 group-hover:text-luxury-accent transition-colors">
            {labelText}
          </p>
          <p className="text-[10px] font-mono text-luxury-muted tracking-widest uppercase">
            Click to expand • Lightroom Ready
          </p>
        </div>
      </div>

      {/* Bottom Technical Indicator bar */}
      <div className="relative z-10 flex justify-between items-center text-[9px] font-mono text-luxury-muted border-t border-luxury-gray-light pt-3">
        <span>ELIJAH IN MOTION</span>
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-luxury-accent font-semibold">
          REPLACE IN CONFIG.TS →
        </span>
      </div>
    </div>
  );
}
