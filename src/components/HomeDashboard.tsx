import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Compass, 
  Clock, 
  Sliders, 
  ChevronRight, 
  Sparkles, 
  Award, 
  Activity, 
  Flame, 
  Image, 
  FolderHeart, 
  HelpCircle, 
  Calendar, 
  Check, 
  ChevronDown,
  Lock,
  ExternalLink
} from 'lucide-react';
import PlaceholderImage from './PlaceholderImage';
import { PageType } from '../types';

interface HomeDashboardProps {
  onPageChange: (page: PageType) => void;
}

export default function HomeDashboard({ onPageChange }: HomeDashboardProps) {
  // Current coordinates for Elijah's shutter headquarters in Tazewell VA
  const liveCoordinates = "37.1664° N, 81.5034° W";

  // State for interactive FAQs
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Toggle FAQ item
  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // 1. Shutter Telemetry Feeds
  const dashboardFeeds = [
    {
      id: "feed-sports",
      title: "VARSITY BREAKAWAY",
      category: "Sports Action",
      settings: "1/1250s • f/6.3 • ISO 1600",
      imgUrl: "https://lh3.googleusercontent.com/d/1vkAMvHxIvrD_bF8Mi5ZetijzpnkDR5ti",
      desc: "Instantaneous motion capture at the critical apex of athletic action."
    },
    {
      id: "feed-portrait",
      title: "APPALACHIAN PORTRAIT",
      category: "Portraits",
      settings: "1/320s • f/2.0 • ISO 160",
      imgUrl: "https://lh3.googleusercontent.com/d/17iHOJ7o_idF7feA2Ih4Y6BooySKZoFzS",
      desc: "Delicate golden backlight casting an organic, rich frame."
    },
    {
      id: "feed-landscape",
      title: "APPALACHIAN RIDGE",
      category: "Nature & Vistas",
      settings: "1/125s • f/8.0 • ISO 100",
      imgUrl: "https://lh3.googleusercontent.com/d/1n225s4SWFa8dyIYu_wohcpw58Ck0nnz5",
      desc: "Pristine ridge shadow contrast in the late afternoon Clinch mist."
    }
  ];

  // 2. High-contrast value propositions
  const highlights = [
    {
      icon: <Sparkles className="w-5 h-5 text-luxury-accent" />,
      title: "Custom Adobe Color Profiles",
      desc: "Every photograph is meticulously developed in Lightroom Classic using custom presets built to capture true Appalachian color tones."
    },
    {
      icon: <Flame className="w-5 h-5 text-luxury-accent" />,
      title: "Elite Shutter Precision",
      desc: "Action events are tracked with high-speed focus algorithms up to 1/4000s, turning rapid athletic breaks into crisp, razor-sharp history."
    },
    {
      icon: <FolderHeart className="w-5 h-5 text-luxury-accent" />,
      title: "Seamless Digital Vaults",
      desc: "Clients receive clean, secured online delivery folders (via Dropbox/Drive) containing full-resolution uncompressed digital files."
    },
    {
      icon: <Compass className="w-5 h-5 text-luxury-accent" />,
      title: "Local Tazewell Expertise",
      desc: "Born and raised in Southwest Virginia, I know the exact coordinates, seasonal fog patterns, and golden hours for perfect backdrops."
    }
  ];

  // 3. Featured Sports captures
  const sportsGallery = [
    {
      id: "sports-1",
      title: "Defensive Strategy Huddle",
      settings: "Canon EOS R50 • 1/1000s • f/5.6 • ISO 3200",
      imgUrl: "https://lh3.googleusercontent.com/d/1_LA_mw7Y4Gh4Y2SQvoSkCEnR1zduzbdg",
    },
    {
      id: "sports-2",
      title: "Dynamic Breakaway Cut",
      settings: "Canon EOS R50 • 135mm • 1/1250s • f/6.3 • ISO 1600",
      imgUrl: "https://lh3.googleusercontent.com/d/1vkAMvHxIvrD_bF8Mi5ZetijzpnkDR5ti",
    },
    {
      id: "sports-3",
      title: "Pre-Snap Tension Line",
      settings: "Canon EOS R50 • 1/2000s • f/4.5 • ISO 1600",
      imgUrl: "https://lh3.googleusercontent.com/d/1lU65AFy1Euk92Ad03Ks4T-hC39g3zqq9",
    }
  ];

  // 4. Portrait Series Highlights
  const portraitGallery = [
    {
      id: "port-1",
      title: "Golden Hour Smile",
      settings: "Canon EOS R50 • 50mm • f/1.8 • ISO 100",
      imgUrl: "https://lh3.googleusercontent.com/d/1bJ7touUO9hAaEu_XheNi5kLHmhJj-mmL",
    },
    {
      id: "port-2",
      title: "Appalachian Horizon Frame",
      settings: "Canon EOS R50 • 85mm • f/2.0 • ISO 160",
      imgUrl: "https://lh3.googleusercontent.com/d/17iHOJ7o_idF7feA2Ih4Y6BooySKZoFzS",
    },
    {
      id: "port-3",
      title: "Meadow Sunset Glow",
      settings: "Canon EOS R50 • 50mm • f/1.8 • ISO 100",
      imgUrl: "https://lh3.googleusercontent.com/d/1wBdQ9WgpUBCgcrjwGo1d9-F6MPUQN0j5",
    }
  ];

  // 5. Frequently Asked Questions List
  const faqs = [
    {
      q: "What camera equipment do you use for shoots?",
      a: "I shoot primarily with a Canon EOS R50 mirrorless body. I pair it with high-caliber, sharp focal lens elements (like the Canon RF 50mm f/1.8 and dynamic telephoto lenses) to capture crisp details, deep contrast, and natural background bokeh."
    },
    {
      q: "How fast are the completed digital photos delivered?",
      a: "For sports action sessions and portraits, I deliver your fully edited digital files within 48 to 72 hours. Everything is sorted and uploaded to a secure online Dropbox or Google Drive folder, ready for download."
    },
    {
      q: "What does the post-processing involve?",
      a: "Every photograph is imported into Adobe Lightroom Classic. I manually balance exposure, tweak highlights, adjust shadows, and apply high-end color grading. I never use flat automatic filters; every single shot is hand-developed for organic beauty."
    },
    {
      q: "Can we hire you for events outside Tazewell County?",
      a: "Absolutely! While I am based in Tazewell, VA, I am happy to travel throughout Southwest Virginia (including Bluefield, Wytheville, and Abingdon) to capture sports tournaments, senior portraits, or custom commissions."
    },
    {
      q: "How do I secure a booking with you?",
      a: "Booking is incredibly easy. Just click any 'Book a Session' button and submit a brief booking inquiry. I will get in touch with you immediately to coordinate locations, times, and dates!"
    }
  ];

  return (
    <div className="relative py-12 bg-[#080808] text-white overflow-hidden border-t border-white/5">
      
      {/* Dynamic Grid Background Overlay */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-[0.03]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808] z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808] z-10" />
        <div className="w-full h-full scale-105">
          <div className="absolute inset-0 cyber-grid" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-24 sm:space-y-32 relative z-20">
        
        {/* 1. INTERACTIVE TELEMETRY HUB */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            
            <div className="text-left space-y-2 lg:col-span-2">
              <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-extrabold flex items-center gap-2">
                <Camera className="w-3.5 h-3.5" />
                LATEST TELEMETRY FEED
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif tracking-tight text-white leading-none">
                Interactive Capture <span className="italic font-normal text-luxury-muted">Command Hub</span>
              </h2>
              <p className="text-xs sm:text-sm font-light text-luxury-muted max-w-xl">
                Real-time mirrorless parameters and meticulous Adobe Lightroom development settings. Each card shows the exact technical properties behind the lens.
              </p>
            </div>

            <div className="glass-bento px-6 py-4 flex items-center justify-between gap-4 border-white/5 bg-[#121212]/50 backdrop-blur-md rounded-2xl">
              <div className="space-y-1 text-left">
                <span className="text-[9px] font-mono text-luxury-muted uppercase tracking-widest block">TAZEWELL GRID</span>
                <span className="text-xs font-mono text-luxury-accent font-semibold block">{liveCoordinates}</span>
              </div>
              <div className="text-right space-y-0.5">
                <span className="inline-flex items-center gap-1 text-[9px] font-mono bg-[#1E1C1A] text-luxury-accent border border-white/10 px-2 py-0.5 rounded-full uppercase">
                  <Clock className="w-2.5 h-2.5" />
                  Live
                </span>
                <span className="text-[9px] font-mono text-luxury-muted block">Elijah In Motion</span>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboardFeeds.map((feed, idx) => (
              <motion.div
                key={feed.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass-bento p-5 flex flex-col justify-between group cursor-pointer border border-white/5 bg-[#0f0f0f]/80 hover:border-white/15 hover:bg-[#121212] transition-all duration-300 rounded-2xl"
                onClick={() => onPageChange('portfolio')}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[9px] font-mono text-luxury-muted">
                    <span className="text-luxury-accent uppercase font-bold">{feed.category}</span>
                    <span className="opacity-60">CAM-FEED-0{idx + 1}</span>
                  </div>

                  {/* Picture Container */}
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-[#141414] shadow-inner">
                    <PlaceholderImage
                      id={feed.id}
                      sourceString={feed.imgUrl}
                      aspectRatioClass="aspect-[4/3]"
                      className="group-hover:scale-[1.04] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Camera Reticle corners */}
                    <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-white/20" />
                    <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-white/20" />
                    <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/20" />
                    <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/20" />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <h4 className="text-sm font-semibold text-white tracking-wider font-mono">{feed.title}</h4>
                    <p className="text-xs text-luxury-muted leading-relaxed font-light">{feed.desc}</p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-luxury-muted">
                  <span className="flex items-center gap-1 text-luxury-accent">
                    <Sliders className="w-3.5 h-3.5" />
                    {feed.settings}
                  </span>
                  <span className="text-[9px] font-bold text-[#625F5A] group-hover:text-luxury-accent transition-colors">COLOR GRADED</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. FEATURED WORK */}
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-6">
            <div className="max-w-xl text-left">
              <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block mb-2">
                ★ SIGNATURE MASTERPIECES
              </span>
              <h3 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
                Featured Masterpieces
              </h3>
              <p className="text-xs sm:text-sm font-light text-luxury-muted mt-3">
                A highly curated collection of my absolute finest shots. Hover or tap to review technical capture specifications.
              </p>
            </div>
            <button
              id="view-full-portfolio-btn"
              onClick={() => onPageChange('portfolio')}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-luxury-accent hover:opacity-80 transition-opacity uppercase cursor-pointer self-start md:self-end"
            >
              <span>Explore Portfolio</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                id: "feat-work-1",
                title: "Burkes Garden Mist",
                category: "Nature & Landscape",
                description: "Low dawn mist clinging to the beautiful historic bowl valley of Burkes Garden, Southwest Virginia.",
                imgUrl: "https://lh3.googleusercontent.com/d/1hBVhLXyxqszvOXCpjf-bHY9lB4oulXof",
                settings: "Canon EOS R50 • 34mm • 1/160s • f/8.0 • ISO 100",
                date: "May 2026"
              },
              {
                id: "feat-work-2",
                title: "Varsity Action Football",
                category: "Sports Action",
                description: "Freezing rapid athletic motion under stadium lights, capturing raw varsity sports action.",
                imgUrl: "https://lh3.googleusercontent.com/d/1vkAMvHxIvrD_bF8Mi5ZetijzpnkDR5ti",
                settings: "Canon EOS R50 • 135mm • 1/1250s • f/4.0 • ISO 1600",
                date: "October 2025"
              },
              {
                id: "feat-work-3",
                title: "Appalachian Graduate Silhouette",
                category: "Portraits",
                description: "Delicate graduation silhouette backlit by Southwest Virginia's deep orange sunset gradient.",
                imgUrl: "https://lh3.googleusercontent.com/d/17iHOJ7o_idF7feA2Ih4Y6BooySKZoFzS",
                settings: "Canon EOS R50 • 50mm • 1/320s • f/1.8 • ISO 100",
                date: "October 2025"
              },
              {
                id: "feat-work-4",
                title: "Clinch River Mirror",
                category: "Nature & Vistas",
                description: "A flawless mirror reflection on the Clinch River during a peaceful afternoon mountain clearing.",
                imgUrl: "https://lh3.googleusercontent.com/d/1n225s4SWFa8dyIYu_wohcpw58Ck0nnz5",
                settings: "Canon EOS R50 • 18mm • 1/250s • f/9.0 • ISO 125",
                date: "July 2025"
              }
            ].map((feat, idx) => (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group relative rounded-2xl overflow-hidden border border-white/5 bg-[#0e0e0e] shadow-2xl flex flex-col justify-end aspect-[16/10] sm:aspect-[16/11]"
              >
                {/* Background Photo */}
                <div className="absolute inset-0 z-0">
                  <PlaceholderImage
                    id={feat.id}
                    sourceString={feat.imgUrl}
                    aspectRatioClass="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />
                </div>

                {/* Categories Badge overlay */}
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[9px] font-mono uppercase bg-black/75 text-luxury-accent border border-white/5">
                    {feat.category}
                  </span>
                </div>

                {/* Details layout */}
                <div className="relative z-10 p-6 sm:p-8 space-y-3 text-left">
                  <div className="space-y-1">
                    <h4 className="text-xl font-serif text-white tracking-wide">{feat.title}</h4>
                    <p className="text-xs text-luxury-muted font-light leading-relaxed">{feat.description}</p>
                  </div>

                  <div className="pt-3.5 border-t border-white/5 flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center text-[10px] font-mono text-luxury-muted">
                    <span className="flex items-center gap-1">
                      <Sliders className="w-3.5 h-3.5 text-luxury-accent shrink-0" />
                      {feat.settings}
                    </span>
                    <span className="text-[9px] uppercase tracking-widest text-luxury-accent group-hover:translate-x-1.5 transition-transform duration-300">
                      View Details →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. MY STORY (BIOGRAPHY SPOTLIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#0d0d0d] border border-white/5 p-8 sm:p-12 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-accent/5 rounded-full blur-3xl pointer-events-none" />
          
          {/* Biography Story */}
          <div className="lg:col-span-12 text-center lg:text-left space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block">
                ★ THE MAN BEHIND THE SHUTTER
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif text-white tracking-tight">
                My Story & Creative Vision
              </h3>
              <p className="text-xs font-mono text-luxury-muted uppercase tracking-widest">
                Age 14 • Professional Color Specialist • Tazewell, VA
              </p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm font-light text-luxury-muted leading-relaxed">
              <p>
                Welcome! I am a 14-year-old sports, landscape, and portrait photographer based in the rolling mountains of Southwest Virginia. What started as a fascination with freezing rapid moments has grown into a professional pursuit of capturing absolute perfection.
              </p>
              <p>
                Using my <span className="text-white font-medium">Canon EOS R50</span>, I hunt for dramatic shadows, raw athletic power, and beautiful natural backdrops. Every single capture on this site is hand-developed in Adobe Lightroom Classic, ensuring professional-grade contrast, authentic colors, and eye-catching depth.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 text-left border-t border-white/5 pt-6">
              <div>
                <span className="block text-[9px] font-mono text-luxury-muted uppercase tracking-widest mb-1">PRIMARY GEAR</span>
                <span className="text-[11px] sm:text-xs text-luxury-accent font-semibold font-mono">Canon EOS R50</span>
              </div>
              <div>
                <span className="block text-[9px] font-mono text-luxury-muted uppercase tracking-widest mb-1">DEVELOP SOFTWARE</span>
                <span className="text-[11px] sm:text-xs text-luxury-accent font-semibold font-mono">Lightroom Pro</span>
              </div>
              <div>
                <span className="block text-[9px] font-mono text-luxury-muted uppercase tracking-widest mb-1">LOCAL SENSING</span>
                <span className="text-[11px] sm:text-xs text-luxury-accent font-semibold font-mono">Tazewell Co.</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <button 
                id="story-learn-more"
                onClick={() => onPageChange('about')}
                className="px-5 py-2.5 rounded-full text-[10px] font-mono tracking-widest uppercase bg-white text-black font-bold hover:bg-white/90 active:scale-95 transition-all cursor-pointer"
              >
                Read Biography Timeline
              </button>
            </div>
          </div>
        </div>

        {/* 4. WHY CHOOSE ELIJAH IN MOTION */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block">
              ★ ELEVATED ADVANTAGES
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-white tracking-tight">
              Why Choose Elijah In Motion
            </h3>
            <p className="text-xs sm:text-sm font-light text-luxury-muted leading-relaxed">
              We focus on premium visual craftsmanship, local Tazewell expertise, and rapid digital turnaround times.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((hl, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass-bento p-6 text-left border border-white/5 bg-[#0f0f0f]/50 rounded-2xl relative group hover:border-white/10 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-luxury-accent/30 transition-all duration-300">
                  {hl.icon}
                </div>
                <h4 className="text-sm font-serif text-white tracking-wide mb-2.5">{hl.title}</h4>
                <p className="text-xs text-luxury-muted leading-relaxed font-light">{hl.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 5. FEATURED SPORTS ACTION GALLERY */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6 text-left">
            <div>
              <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block mb-1">
                ★ 1/2000S AT ATHLETIC APEX
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif text-white tracking-tight">
                Featured Sports Showcase
              </h3>
            </div>
            <p className="text-xs text-luxury-muted font-light max-w-sm">
              Freezing split-second game-day breaks under heavy athletic lights. Developed with deep contrasts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {sportsGallery.map((sport, idx) => (
              <motion.div
                key={sport.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative rounded-xl overflow-hidden border border-white/5 bg-[#121212] aspect-[4/3]"
              >
                <PlaceholderImage
                  id={sport.id}
                  sourceString={sport.imgUrl}
                  aspectRatioClass="aspect-[4/3]"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90" />
                
                <div className="absolute bottom-4 left-4 right-4 text-left space-y-1">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-luxury-accent">{sport.title}</h4>
                  <p className="text-[10px] font-mono text-luxury-muted">{sport.settings}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 6. FEATURED PORTRAIT GALLERY */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6 text-left">
            <div>
              <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block mb-1">
                ★ NATURAL BACKGROUND BOKEH
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif text-white tracking-tight">
                Featured Portrait Collection
              </h3>
            </div>
            <p className="text-xs text-luxury-muted font-light max-w-sm">
              Seniors, family, and headshots framed beautifully inside natural organic light and dynamic background dropouts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {portraitGallery.map((port, idx) => (
              <motion.div
                key={port.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative rounded-xl overflow-hidden border border-white/5 bg-[#121212] aspect-[3/4]"
              >
                <PlaceholderImage
                  id={port.id}
                  sourceString={port.imgUrl}
                  aspectRatioClass="aspect-[3/4]"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90" />
                
                <div className="absolute bottom-4 left-4 right-4 text-left space-y-1">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-luxury-accent">{port.title}</h4>
                  <p className="text-[10px] font-mono text-luxury-muted">{port.settings}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 7. NATURE SHOWCASE / LANDSCAPE PANORAMA */}
        <div className="relative rounded-3xl overflow-hidden border border-white/5 py-20 px-8 text-center bg-[#0d0d0d] shadow-2xl group">
          {/* Panoramic Backdrop */}
          <div className="absolute inset-0 z-0 opacity-40">
            <img 
              src="https://lh3.googleusercontent.com/d/1n225s4SWFa8dyIYu_wohcpw58Ck0nnz5" 
              alt="Nature Panorama" 
              className="w-full h-full object-cover filter brightness-[0.4] scale-105 group-hover:scale-100 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block">
              ★ APPALACHIAN RIDGE VISTAS
            </span>
            <h3 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
              Appalachian Nature Showcase
            </h3>
            <p className="text-xs sm:text-sm font-light text-luxury-muted max-w-lg mx-auto leading-relaxed">
              "The rolling ridges of Tazewell County hold some of the most magical light in the world. I track seasons, morning frost fog, and perfect shadows to bring these landscapes into your hands."
            </p>

            <div className="h-[1px] w-24 bg-luxury-accent/30 mx-auto my-6" />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto text-center">
              <div className="space-y-0.5">
                <span className="block text-xl font-serif text-luxury-accent">3,000+</span>
                <span className="block text-[9px] font-mono text-luxury-muted uppercase tracking-wider">FT. ELEVATION VISTAS</span>
              </div>
              <div className="space-y-0.5">
                <span className="block text-xl font-serif text-luxury-accent">100%</span>
                <span className="block text-[9px] font-mono text-luxury-muted uppercase tracking-wider">APPALACHIAN AUTHENTIC</span>
              </div>
              <div className="space-y-0.5">
                <span className="block text-xl font-serif text-luxury-accent">Canon RF</span>
                <span className="block text-[9px] font-mono text-luxury-muted uppercase tracking-wider">SHARP GLASS CORE</span>
              </div>
              <div className="space-y-0.5">
                <span className="block text-xl font-serif text-luxury-accent">Adobe SRGB</span>
                <span className="block text-[9px] font-mono text-luxury-muted uppercase tracking-wider">LIGHTROOM TUNED</span>
              </div>
            </div>
          </div>
        </div>

        {/* 8. INTERACTIVE FREQUENTLY ASKED QUESTIONS */}
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block">
              ★ ANSWERS & SPECIFICATIONS
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-white tracking-tight">
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-luxury-muted font-light leading-relaxed">
              Important details regarding sessions, Canon camera gear, post-processing filters, and travel coordinates.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="border-b border-white/5 pb-4 text-left"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-4 flex justify-between items-center text-left text-white hover:text-luxury-accent transition-colors duration-200 gap-4"
                  >
                    <span className="text-sm sm:text-base font-serif tracking-wide">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-luxury-muted shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-luxury-accent' : ''}`} />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs sm:text-sm font-light text-luxury-muted leading-relaxed pb-4 pt-1">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* 11. CINEMATIC CALL-TO-ACTION */}
        <div className="relative rounded-3xl overflow-hidden border border-white/5 py-16 sm:py-24 px-6 text-center bg-[#0d0d0d] shadow-2xl group">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-luxury-accent/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block">
                ★ SECURE YOUR SHUTTER SLOT
              </span>
              <h3 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
                Ready to Lock In Your Shutter Slot?
              </h3>
              <p className="text-xs sm:text-sm font-light text-luxury-muted leading-relaxed max-w-lg mx-auto">
                Secure your slot for school sports tournaments, graduation portraits, and Southwest Virginia memories. Let's make it unforgettable.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center items-center">
              <button
                id="cta-explore-works"
                onClick={() => onPageChange('portfolio')}
                className="px-6 py-3 rounded-xl text-[10px] font-mono tracking-widest uppercase border border-white/10 text-white hover:bg-white/5 active:scale-95 transition-all cursor-pointer"
              >
                EXPLORE ALBUMS
              </button>
              <button
                id="cta-book-session"
                onClick={() => onPageChange('booking')}
                className="px-6 py-3 rounded-xl text-[10px] font-mono tracking-widest uppercase bg-luxury-accent text-luxury-black font-extrabold hover:opacity-95 active:scale-95 transition-all flex items-center gap-1 shadow-md border border-white/5 cursor-pointer"
              >
                <span>BOOK A SESSION</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
