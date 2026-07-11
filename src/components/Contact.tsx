import { Phone, Mail, Instagram, MapPin, Navigation, MessageSquare, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, SCENIC_LOCATIONS } from '../data/config';

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-luxury-dark border-t border-luxury-gray-light relative overflow-hidden">
      
      {/* Background radial soft light glow */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-luxury-muted uppercase mb-3">
            COMMUNICATION PORTAL
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-tight text-luxury-accent mb-4">
            Connect With Elijah
          </h2>
          <p className="text-sm sm:text-base font-light text-luxury-muted max-w-lg mx-auto">
            Ready to capture moments? Get in touch directly via text, email, or social handle. Active shooting areas surround Tazewell, Virginia.
          </p>
        </div>

        {/* Bento Contact Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Direct Contact Methods (Span 1) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-bento p-8 flex flex-col justify-between group"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-luxury-gray border border-luxury-gray-light text-luxury-accent">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-luxury-muted uppercase">
                  DIRECT CHANNELS
                </span>
              </div>

              <div className="space-y-5">
                {/* Phone */}
                <a
                  id="contact-channel-phone"
                  href={`tel:${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-luxury-dark/35 border border-luxury-gray-light hover:bg-luxury-gray transition-all duration-300 block group/item cursor-pointer"
                >
                  <div className="p-2 bg-luxury-gray rounded-lg text-luxury-accent group-hover/item:scale-110 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-luxury-muted uppercase block">Phone / Text</span>
                    <span className="text-xs font-semibold text-luxury-accent font-mono">{BUSINESS_INFO.phone}</span>
                  </div>
                </a>

                {/* Email */}
                <a
                  id="contact-channel-email"
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-luxury-dark/35 border border-luxury-gray-light hover:bg-luxury-gray transition-all duration-300 block group/item cursor-pointer"
                >
                  <div className="p-2 bg-luxury-gray rounded-lg text-luxury-accent group-hover/item:scale-110 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-luxury-muted uppercase block">Email Box</span>
                    <span className="text-xs font-semibold text-luxury-accent font-mono break-all">{BUSINESS_INFO.email}</span>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  id="contact-channel-insta"
                  href="https://instagram.com/elijah.inmotion276"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-luxury-dark/35 border border-luxury-gray-light hover:bg-luxury-gray transition-all duration-300 block group/item cursor-pointer"
                >
                  <div className="p-2 bg-luxury-gray rounded-lg text-luxury-accent group-hover/item:scale-110 transition-transform">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-luxury-muted uppercase block">Instagram Handle</span>
                    <span className="text-xs font-semibold text-luxury-accent font-mono">{BUSINESS_INFO.socials.instagram}</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-luxury-gray-light text-[10px] font-mono text-luxury-muted flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-luxury-accent" />
              <span>Response Turnaround: Under 24 Hrs</span>
            </div>
          </motion.div>

          {/* Card 2 & 3 Combined: Appalachian Scenic Spotlight (Span 2 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 glass-bento p-8 flex flex-col justify-between group"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-luxury-gray border border-luxury-gray-light text-luxury-accent">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-luxury-muted uppercase">
                    LOCAL SPOTLIGHT & GEOGRAPHY
                  </span>
                </div>
                
                <span className="text-[10px] font-mono text-luxury-muted">
                  Tazewell County, VA
                </span>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl sm:text-2xl font-serif text-luxury-accent">
                  Signature Scenic Shooting Grounds
                </h3>
                <p className="text-xs sm:text-sm text-luxury-muted font-light leading-relaxed">
                  Elijah regularly captures stunning outdoor portrait sessions and nature landscapes at these iconic southern Appalachian landmarks. Coordinate a custom trip below.
                </p>

                {/* Highlighted Locations */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  {SCENIC_LOCATIONS.map((loc, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-luxury-dark border border-luxury-gray-light hover:bg-luxury-gray transition-all duration-300 space-y-1.5"
                    >
                      <div className="flex items-center gap-1 text-luxury-accent">
                        <MapPin className="w-3.5 h-3.5 text-luxury-accent" />
                        <span className="text-xs font-semibold tracking-wide">{loc.name}</span>
                      </div>
                      <p className="text-[10px] text-luxury-muted leading-relaxed font-light">{loc.description}</p>
                      <span className="block text-[9px] font-mono text-luxury-muted pt-1 border-t border-luxury-gray-light">
                        {loc.coordinates}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-luxury-gray-light flex flex-wrap justify-between items-center text-[10px] font-mono text-luxury-muted gap-4">
              <span>Traveling throughout Southwest Virginia • Clinch Valley</span>
              <span>Available for regional travel</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
