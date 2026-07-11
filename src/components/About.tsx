import { Compass, Target, Cpu, Layers, ShieldCheck, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, EQUIPMENT } from '../data/config';

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-luxury-black relative overflow-hidden">
      
      {/* Background Visual Ring */}
      <div className="absolute top-1/4 right-0 -mr-40 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 max-w-2xl">
          <p className="text-xs font-mono tracking-[0.25em] text-luxury-muted uppercase mb-3">
            MY STORY & BIOGRAPHY
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-tight text-luxury-accent">
            Meet the eye behind <span className="italic font-normal text-luxury-muted">Elijah In Motion</span>.
          </h2>
        </div>

        {/* Brand New Command Profile Spotlight Card (Elijah's Portrait out there) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 glass-bento p-6 sm:p-10 relative overflow-hidden group"
        >
          {/* Subtle details inside panel */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-luxury-gray-light/10 rounded-full blur-3xl pointer-events-none group-hover:bg-luxury-gray-light/20 transition-all duration-700" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-luxury-gray-light/10 rounded-full blur-3xl pointer-events-none group-hover:bg-luxury-gray-light/20 transition-all duration-700" />
          
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 items-center">
            
            {/* Profile Bio Details */}
            <div className="space-y-6 flex-1 text-center lg:text-left">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-mono tracking-widest bg-luxury-gray text-luxury-accent border border-luxury-gray-light uppercase font-bold">
                  ⚡ Lead Visionary & Editor
                </span>
                <h3 className="text-3xl sm:text-4xl font-serif text-luxury-accent tracking-wide">
                  Elijah Hicks
                </h3>
                <p className="text-xs font-mono text-luxury-muted uppercase tracking-[0.15em]">
                  Age 14 • Professional Color Specialist • Tazewell, VA
                </p>
              </div>

              <p className="text-sm text-luxury-muted leading-relaxed font-light">
                Welcome! I am a 14-year-old sports, landscape, and portrait photographer specializing in preserving crisp memories with cinematic flair. 
                Using my <span className="text-luxury-accent font-medium">Canon EOS R50</span>, I hunt for perfect shadows and high-octane action bursts across Southwest Virginia. 
                I hand-edit every single capture inside Adobe Lightroom Classic, ensuring professional-grade contrast, clarity, and gorgeous local coloring.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-left border-t border-luxury-gray-light pt-6">
                <div>
                  <span className="block text-[10px] font-mono text-luxury-muted uppercase tracking-wider mb-0.5">PRIMARY TOOL</span>
                  <span className="text-xs text-luxury-accent font-semibold">Canon EOS R50</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-luxury-muted uppercase tracking-wider mb-0.5">POST SOFTWARE</span>
                  <span className="text-xs text-luxury-accent font-semibold">Lightroom Pro</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-luxury-muted uppercase tracking-wider mb-0.5">LOCATION SENSING</span>
                  <span className="text-xs text-luxury-accent font-semibold">Tazewell County</span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Bento Card 1: Main Story (Double Column Span) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="md:col-span-2 glass-bento p-8 flex flex-col justify-between h-full relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 -mr-24 -mt-24 w-64 h-64 bg-white/[0.01] rounded-full blur-2xl group-hover:bg-white/[0.03] transition-all duration-700 pointer-events-none" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-luxury-gray border border-luxury-gray-light text-luxury-accent">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-luxury-muted uppercase">
                  OWNER & FOUNDER
                </span>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-serif text-luxury-accent tracking-wide">
                  Elijah Hicks
                </h3>
                <p className="text-sm text-luxury-muted leading-relaxed font-light">
                  I am a 14-year-old passionate photographer based out of the rolling hills of <span className="text-luxury-accent font-medium">{BUSINESS_INFO.location}</span>. 
                  My mission is to capture organic memories that people will cherish for a lifetime, all while providing premium, accessible photography services.
                </p>
                <p className="text-sm text-luxury-muted leading-relaxed font-light">
                  Every image I capture is meticulously developed in Adobe Lightroom, balancing high contrast, shadows, and true-to-life tones. 
                  Whether it is capturing high-intensity athletic bursts, intimate weddings, or quiet Appalachian landscapes, I put absolute dedication behind the shutter.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-luxury-gray-light flex flex-wrap gap-x-8 gap-y-4 text-xs font-mono text-luxury-muted">
              <div>
                <span className="block text-luxury-accent font-medium text-[11px] uppercase tracking-wider mb-1">Based In</span>
                <span>Tazewell County, VA</span>
              </div>
              <div>
                <span className="block text-luxury-accent font-medium text-[11px] uppercase tracking-wider mb-1">Age</span>
                <span>14 Years Old</span>
              </div>
              <div>
                <span className="block text-luxury-accent font-medium text-[11px] uppercase tracking-wider mb-1">Post-Processing</span>
                <span>Lightroom Color Grading</span>
              </div>
            </div>
          </motion.div>

          {/* Bento Card 2: Core Philosophy (Single Column) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="glass-bento p-8 flex flex-col justify-between h-full group"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-luxury-gray border border-luxury-gray-light text-luxury-accent">
                  <Target className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-luxury-muted uppercase">
                  VISION & PROMISE
                </span>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-serif text-luxury-accent tracking-wide">
                  Memories That Last
                </h3>
                <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed font-light">
                  "My absolute commitment is to deliver photos that encapsulate raw emotion, split-second speed, and gorgeous natural lighting. High-end photography shouldn't be out of reach."
                </p>
                <p className="text-xs font-mono text-luxury-accent italic">
                  — Elijah Hicks, Photographer
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-luxury-gray-light flex items-center gap-2 text-xs text-luxury-muted">
              <ShieldCheck className="w-4 h-4 text-luxury-accent" />
              <span>100% Quality Satisfaction</span>
            </div>
          </motion.div>

          {/* Bento Card 3: Camera, Workspace & Workflow Engine (Single Column) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-bento p-8 flex flex-col justify-between h-full group"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-luxury-gray border border-luxury-gray-light text-luxury-accent">
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-luxury-muted uppercase">
                  WORKFLOW ENGINE
                </span>
              </div>

              <div className="space-y-5">
                <h3 className="text-xl font-serif text-luxury-accent tracking-wide">
                  Gear & Editing Lab
                </h3>
                
                {/* Equipment Narrative */}
                <p className="text-[11px] text-luxury-muted leading-relaxed font-light italic bg-white/[0.02] border border-white/5 p-3.5 rounded-xl">
                  "{EQUIPMENT.narrative}"
                </p>

                {/* Primary Camera */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-luxury-muted uppercase tracking-wider block">
                    Primary Body
                  </span>
                  <div className="px-3 py-2 rounded-lg bg-luxury-dark border border-luxury-gray-light text-xs font-semibold text-luxury-accent">
                    {EQUIPMENT.camera}
                  </div>
                </div>

                {/* Precision Glass Lenses */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-luxury-muted uppercase tracking-wider block">
                    Precision Lenses
                  </span>
                  <div className="space-y-1.5">
                    {EQUIPMENT.lenses.map((lens, idx) => (
                      <div key={idx} className="px-3 py-1.5 rounded-lg bg-luxury-dark border border-luxury-gray-light text-[10px] text-luxury-muted font-light">
                        {lens}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Production Workstations */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-luxury-muted uppercase tracking-wider block">
                    Production Lab
                  </span>
                  <div className="space-y-1.5">
                    {EQUIPMENT.workstations?.map((ws, idx) => (
                      <div key={idx} className="px-3 py-1.5 rounded-lg bg-luxury-dark border border-luxury-gray-light text-[10px] text-luxury-muted font-light">
                        {ws}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-luxury-gray-light text-[10px] font-mono text-luxury-muted flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span>Full Creative Stack Verified</span>
            </div>
          </motion.div>

          {/* Bento Card 4: Specialized Disciplines (Double Column Span) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-2 glass-bento p-8 flex flex-col justify-between h-full group"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-luxury-gray border border-luxury-gray-light text-luxury-accent">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-luxury-muted uppercase">
                  PHOTOGRAPHY SPECIALTIES
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                
                {[
                  { name: "Sports", icon: "⚡", desc: "Action & movement" },
                  { name: "Portraits", icon: "👤", desc: "Golden hour glows" },
                  { name: "Engagements", icon: "💍", desc: "Scenic mountain couple" },
                  { name: "Weddings", icon: "⛪", desc: "Full ceremony stories" },
                  { name: "Senior Photos", icon: "🎓", desc: "Milestone captures" },
                  { name: "Nature", icon: "🏔️", desc: "Appalachian landscapes" }
                ].map((spec, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-luxury-dark border border-luxury-gray-light hover:bg-luxury-gray transition-all duration-300"
                  >
                    <div className="text-xl mb-1.5">{spec.icon}</div>
                    <div className="text-xs font-semibold text-luxury-accent tracking-wide">{spec.name}</div>
                    <div className="text-[10px] text-luxury-muted font-mono mt-0.5">{spec.desc}</div>
                  </div>
                ))}

              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-luxury-gray-light flex justify-between items-center text-[10px] font-mono text-luxury-muted">
              <span>Meticulous post-processing in Adobe Lightroom Classic</span>
              <span>Lightroom Certified Edits</span>
            </div>
          </motion.div>

        </div>

        {/* ==================== THE CREATIVE JOURNEY TIMELINE ==================== */}
        <div className="mt-24 sm:mt-32 space-y-16">
          <div className="text-center md:text-left border-b border-white/5 pb-6">
            <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block mb-2">
              ★ TIME & RESOLUTION
            </span>
            <h3 className="text-2xl sm:text-4xl font-serif text-white tracking-tight">
              The Shutter Journey
            </h3>
            <p className="text-xs sm:text-sm font-light text-luxury-muted mt-2">
              How a young photographer based in Southwest Virginia launched a professional creative matrix.
            </p>
          </div>

          <div className="relative border-l border-white/5 pl-6 sm:pl-8 ml-3 space-y-12">
            {[
              {
                year: "2023",
                title: "Early Visual Sparks",
                desc: "Picked up a camera for the very first time and felt an instant connection to capturing static moments. Spent this initial period learning the absolute basics of manual configuration—mastering the delicate balance of ISO, aperture settings, and shutter speed while experimenting with indoor setups and finding light sources."
              },
              {
                year: "2024",
                title: "Developing the Eye",
                desc: "Began to venture outward with the lens, taking daily landscape snapshots and studying how natural light changes from early dawn to sunset in Southwest Virginia. Focused heavily on understanding composition, framing, and learning the foundations of editing software to understand how color profiles bring stories to life."
              },
              {
                year: "2025",
                title: "Backyard Discovery & Sports Introduction",
                desc: "Began capturing details of the immediate world, spending months photographing birds, wildlife, plants, and various items right in the backyard. This period of deep observation trained a quick eye for micro-movements, which naturally blossomed into an intense curiosity for high-speed action, leading to the very first experiments with capturing local athletic matches and freezing rapid motion."
              },
              {
                year: "2026",
                title: "Sports Mastery & Elijah In Motion Launch",
                desc: "Fully committed to sports photography, taking the camera directly to local varsity football fields, basketball courts, and athletic meets throughout Southwest Virginia. Mastered high-shutter speed sports tracking and low-light field dynamics while simultaneously launching Elijah In Motion as a professional creative business. This marked the official transition into delivering premium action shots and portraits to the local community."
              }
            ].map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative space-y-2 text-left"
              >
                {/* Timeline Marker Bullet */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#080808] border-2 border-luxury-accent flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-mono text-luxury-accent font-bold tracking-widest">{milestone.year}</span>
                  <div className="h-[1px] w-8 bg-white/10" />
                  <h4 className="text-base sm:text-lg font-serif text-white tracking-wide">{milestone.title}</h4>
                </div>
                <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed font-light max-w-2xl pl-0 sm:pl-16">
                  {milestone.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ==================== GEOGRAPHIC ROOTS & LOCATION MAP ==================== */}
        <div className="mt-24 sm:mt-32 rounded-3xl bg-[#0b0b0b] border border-white/5 p-8 sm:p-12 relative overflow-hidden text-left group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-luxury-accent/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-accent uppercase font-bold block">
                ★ COORD: 37.1664° N, 81.5034° W
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif text-white tracking-tight leading-none">
                Deep Roots in Southwest Virginia
              </h3>
              <p className="text-xs sm:text-sm font-light text-luxury-muted leading-relaxed">
                As a local Tazewell County photographer, I have spent years mapping the mountains, tracing perfect light reflections on the Clinch River, and identifying exactly when Burkes Garden valley fog clears for pristine landscape backdrops. 
              </p>
              <p className="text-xs sm:text-sm font-light text-luxury-muted leading-relaxed">
                Whether you need senior milestone graduation silhouetting or high-octane coverage of high school tournaments, you get a photographer who is fully native to this terrain.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {["Tazewell Co.", "Clinch River", "Burkes Garden", "Wytheville", "Abingdon", "Bluefield"].map((loc, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-luxury-muted rounded-full text-[10px] font-mono uppercase tracking-wider">
                    📌 {loc}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 bg-[#121212] flex items-center justify-center">
              <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none" />
              
              <img 
                src="https://lh3.googleusercontent.com/d/1hBVhLXyxqszvOXCpjf-bHY9lB4oulXof" 
                alt="Burkes Garden Mountain Range" 
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.5] contrast-[1.05] group-hover:scale-105 transition-transform duration-[1200ms]"
                referrerPolicy="no-referrer"
              />

              <div className="relative z-10 text-center space-y-2 p-6 bg-black/60 border border-white/10 backdrop-blur-sm rounded-xl max-w-xs mx-auto">
                <span className="text-[9px] font-mono text-luxury-accent uppercase tracking-widest block font-bold">★ SIGNATURE VIEWPOINT</span>
                <h4 className="text-base font-serif text-white">Burkes Garden Bowl</h4>
                <p className="text-[10px] text-luxury-muted leading-relaxed font-light">The historic high-altitude emerald bowl of Tazewell County, Virginia.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
