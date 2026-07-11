import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn, Info, MapPin, Sliders } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/config';
import { CategoryType } from '../types';
import PlaceholderImage from './PlaceholderImage';

const CATEGORIES: { value: CategoryType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Photos' },
  { value: 'sports', label: 'Sports Action' },
  { value: 'portraits', label: 'Portraits' },
  { value: 'nature', label: 'Nature & Landscape' }
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showMetadata, setShowMetadata] = useState<boolean>(true);

  // Generate a stable, category-interleaved mixed list for the 'all' view when component mounts
  const mixedAllItems = useMemo(() => {
    const baseItems = PORTFOLIO_ITEMS.map((item) => {
      return item;
    });

    const sports = baseItems.filter(item => item.category === 'sports');
    const portraits = baseItems.filter(item => item.category === 'portraits');
    const nature = baseItems.filter(item => item.category === 'nature');

    // Robust Fisher-Yates Shuffle helper
    const shuffleArray = <T,>(array: T[]): T[] => {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    const shuffledSports = shuffleArray(sports);
    const shuffledPortraits = shuffleArray(portraits);
    const shuffledNature = shuffleArray(nature);

    const mixed: typeof baseItems = [];
    const pools = [
      { category: 'sports', items: shuffledSports },
      { category: 'portraits', items: shuffledPortraits },
      { category: 'nature', items: shuffledNature }
    ];

    let lastCategory: string | null = null;
    const totalCount = baseItems.length;

    for (let i = 0; i < totalCount; i++) {
      const availablePools = pools.filter(p => p.items.length > 0);
      if (availablePools.length === 0) break;

      // Prioritize pools that are NOT the same as last category to prevent consecutive duplicates
      let candidatePools = availablePools.filter(p => p.category !== lastCategory);
      if (candidatePools.length === 0) {
        candidatePools = availablePools;
      }

      // Choose the pool with the most remaining items to keep the overall mix highly balanced
      let bestPool = candidatePools[0];
      for (let j = 1; j < candidatePools.length; j++) {
        if (candidatePools[j].items.length > bestPool.items.length) {
          bestPool = candidatePools[j];
        } else if (candidatePools[j].items.length === bestPool.items.length) {
          // Break ties randomly to increase visual variety
          if (Math.random() < 0.5) {
            bestPool = candidatePools[j];
          }
        }
      }

      const nextItem = bestPool.items.shift()!;
      mixed.push(nextItem);
      lastCategory = bestPool.category;
    }

    return mixed;
  }, []);

  // Filter items based on selected category. For 'all', use our stable mixed list.
  // For specific tabs, keep the pristine, original category order.
  const filteredItems = selectedCategory === 'all'
    ? mixedAllItems
    : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  // Handle keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowRight') handleNextPhoto();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  const handleOpenLightbox = (itemId: string) => {
    const globalIndex = filteredItems.findIndex((item) => item.id === itemId);
    if (globalIndex !== -1) {
      setLightboxIndex(globalIndex);
    }
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNextPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prevIndex) => (prevIndex! + 1) % filteredItems.length);
  };

  const handlePrevPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prevIndex) => (prevIndex! - 1 + filteredItems.length) % filteredItems.length);
  };

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-luxury-dark border-t border-b border-luxury-gray-light relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Heading & Subtext */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="text-xs font-mono tracking-[0.25em] text-luxury-muted uppercase mb-3 text-center md:text-left">
              CURATED ARCHIVES
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif tracking-tight text-luxury-accent text-center md:text-left">
              The Portfolio Grid
            </h2>
          </div>
          
          <p className="text-sm font-sans font-light text-luxury-muted max-w-sm text-center md:text-right leading-relaxed">
            Click any picture grid box to enter a high-end full-window cinematic image examiner. Use keyboard arrows to flip items.
          </p>
        </div>

        {/* Filter Navigation Menu Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                id={`portfolio-filter-${cat.value}`}
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-mono font-medium tracking-wider uppercase transition-all duration-300 ${
                  isSelected
                    ? 'bg-luxury-accent text-luxury-black font-semibold shadow-md'
                    : 'bg-luxury-gray border border-luxury-gray-light text-luxury-muted hover:bg-luxury-gray-light hover:text-luxury-accent'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance]">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                id={`portfolio-card-${item.id}`}
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                onClick={() => handleOpenLightbox(item.id)}
                className="break-inside-avoid inline-block w-full mb-6 relative group cursor-pointer overflow-hidden rounded-2xl bg-[#0b0b0b] border border-white/5 shadow-lg hover:shadow-2xl hover:border-white/10 transition-all duration-500"
              >
                
                {/* Labeled Dynamic Placeholder Graphic */}
                <PlaceholderImage
                  id={item.id}
                  sourceString={item.url}
                  aspectRatioClass={
                    item.aspectRatio === '3:4'
                      ? 'aspect-[3/4]'
                      : item.aspectRatio === '2:3'
                      ? 'aspect-[2/3]'
                      : item.aspectRatio === '3:2'
                      ? 'aspect-[3/2]'
                      : item.aspectRatio === '4:3'
                      ? 'aspect-[4/3]'
                      : item.aspectRatio === '16:9'
                      ? 'aspect-[16/9]'
                      : 'aspect-square'
                  }
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                 {/* Grid Overlay on hover - Clean and pristine without distracting text headers */}
                <div className="absolute inset-0 bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                  <div className="bg-luxury-black/75 border border-white/10 px-4 py-2.5 rounded-full flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-all duration-500 shadow-xl backdrop-blur-sm">
                    <ZoomIn className="w-3.5 h-3.5 text-luxury-accent animate-pulse" />
                    <span className="text-[10px] font-mono tracking-wider text-white uppercase">
                      View Full Screen
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state prompt */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-luxury-gray rounded-2xl border border-white/5">
            <p className="text-sm text-luxury-muted font-mono">
              No photo captures currently configured in this segment.
            </p>
          </div>
        )}

      </div>

      {/* FULLSCREEN LIGHTBOX PORTAL */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-luxury-black/98 backdrop-blur-md flex flex-col justify-between"
          >
            {/* Top Lightbox Utility Bar */}
            <div className="p-6 flex justify-between items-center border-b border-white/5">
              <div>
                <p className="text-xs font-mono text-white tracking-widest uppercase">
                  Photo {lightboxIndex! + 1} of {filteredItems.length}
                </p>
                <p className="text-[9px] font-mono text-luxury-muted uppercase tracking-wider mt-0.5">
                  Category: {currentItem.category}
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  id="lightbox-toggle-metadata"
                  onClick={() => setShowMetadata(!showMetadata)}
                  className={`p-2 rounded-full border transition-all ${
                    showMetadata ? 'bg-white text-luxury-black border-white' : 'border-white/10 text-white hover:bg-white/5'
                  }`}
                  title="Toggle Metadata Stats"
                >
                  <Info className="w-4 h-4" />
                </button>
                <button
                  id="lightbox-close"
                  onClick={handleCloseLightbox}
                  className="p-2 rounded-full bg-luxury-gray border border-white/10 text-white hover:text-white hover:bg-white/5 active:scale-95 transition-all"
                  title="Close Lightbox (ESC)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Middle Main Slider */}
            <div className="flex-1 flex items-center justify-between px-4 sm:px-10 relative">
              
              {/* Left Chevron */}
              <button
                id="lightbox-prev"
                onClick={handlePrevPhoto}
                className="p-3 sm:p-4 rounded-full bg-luxury-gray/50 border border-white/10 text-white/80 hover:text-white hover:bg-luxury-gray hover:border-white/20 active:scale-95 transition-all absolute left-4 sm:left-10 z-10"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Central Dynamic Lightbox Graphic Viewport */}
              <div className="w-full max-w-4xl mx-auto h-[55vh] sm:h-[65vh] flex items-center justify-center">
                <motion.div
                  key={currentItem.id}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full max-w-full max-h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                >
                  <PlaceholderImage
                    id={currentItem.id}
                    sourceString={currentItem.url}
                    aspectRatioClass="w-full h-full"
                  />
                </motion.div>
              </div>

              {/* Right Chevron */}
              <button
                id="lightbox-next"
                onClick={handleNextPhoto}
                className="p-3 sm:p-4 rounded-full bg-luxury-gray/50 border border-white/10 text-white/80 hover:text-white hover:bg-luxury-gray hover:border-white/20 active:scale-95 transition-all absolute right-4 sm:right-10 z-10"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            </div>

            {/* Bottom Info Block */}
            <AnimatePresence>
              {showMetadata && (
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 50, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-luxury-gray p-6 border-t border-white/5 grid grid-cols-1 gap-6 text-sm"
                >
                  <div>
                    <span className="text-[10px] font-mono text-luxury-muted uppercase tracking-widest block mb-1">
                      Camera Configuration Specs
                    </span>
                    <p className="text-white/95 flex items-center gap-1.5 font-mono text-xs">
                      <Sliders className="w-4 h-4 text-white" />
                      {currentItem.cameraSettings || 'Canon EOS R50 • f/5.6'}
                    </p>
                    <span className="text-[9px] text-luxury-muted font-mono block mt-1">
                      ID Tag: /src/data/config.ts [{currentItem.id}]
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
