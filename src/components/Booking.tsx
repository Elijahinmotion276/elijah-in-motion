import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Calendar, User, Phone, Mail, FileText, CheckCircle, Database, Eye, Trash2, ShieldCheck, MailWarning } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BookingSubmission } from '../types';
import { BUSINESS_INFO } from '../data/config';

interface BookingProps {
  selectedPackage: string;
  onClearSelectedPackage: () => void;
}

export default function Booking({ selectedPackage, onClearSelectedPackage }: BookingProps) {
  // Form values state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    sessionType: '',
    preferredDate: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [localBookings, setLocalBookings] = useState<BookingSubmission[]>([]);
  const [showInquiryManager, setShowInquiryManager] = useState<boolean>(false);

  // Auto-fill form if package was selected from Pricing CTA
  useEffect(() => {
    if (selectedPackage) {
      setFormData((prev) => ({ ...prev, sessionType: selectedPackage }));
    }
  }, [selectedPackage]);

  // Load inquiries from localStorage for Elijah to review
  useEffect(() => {
    const loaded = localStorage.getItem('elijah_in_motion_bookings');
    if (loaded) {
      try {
        setLocalBookings(JSON.parse(loaded));
      } catch (err) {
        console.error('Failed to parse inquiries database', err);
      }
    }
  }, []);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Full name is required.';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required.';
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formData.phone.replace(/\s+/g, ''))) {
      errors.phone = 'Format suggestion: (276) 385-4456';
    }
    if (!formData.sessionType) errors.sessionType = 'Select a session type.';
    if (!formData.preferredDate) errors.preferredDate = 'Select a preferred shooting date.';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error dynamically
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate luxury transmission signal delay (800ms)
    setTimeout(() => {
      const newSubmission: BookingSubmission = {
        id: `booking-${Date.now().toString().slice(-6)}`,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        sessionType: formData.sessionType,
        preferredDate: formData.preferredDate,
        message: formData.message,
        status: 'Unread',
        submittedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      // Save to localStorage
      const updatedBookings = [newSubmission, ...localBookings];
      localStorage.setItem('elijah_in_motion_bookings', JSON.stringify(updatedBookings));
      setLocalBookings(updatedBookings);

      setIsSubmitting(false);
      setIsSubmitted(true);
      onClearSelectedPackage();
    }, 800);
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      sessionType: '',
      preferredDate: '',
      message: ''
    });
    setIsSubmitted(false);
  };

  // Owner Portal Controls
  const handleDeleteInquiry = (id: string) => {
    const updated = localBookings.filter(b => b.id !== id);
    localStorage.setItem('elijah_in_motion_bookings', JSON.stringify(updated));
    setLocalBookings(updated);
  };

  const handleMarkReviewed = (id: string) => {
    const updated = localBookings.map(b => {
      if (b.id === id) {
        return { ...b, status: b.status === 'Reviewed' ? 'Unread' : ('Reviewed' as const) };
      }
      return b;
    });
    localStorage.setItem('elijah_in_motion_bookings', JSON.stringify(updated));
    setLocalBookings(updated);
  };

  return (
    <section id="booking" className="py-24 sm:py-32 bg-luxury-black relative overflow-hidden">
      
      {/* Background Visual Ring */}
      <div className="absolute top-1/3 left-0 -ml-40 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono tracking-[0.25em] text-luxury-muted uppercase mb-3">
            RESERVE A DATE
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-tight text-luxury-accent mb-4">
            Book a Photography Session
          </h2>
          <p className="text-xs sm:text-sm font-light text-luxury-muted max-w-md mx-auto leading-relaxed">
            Fill out this secure inquiry schedule sheet. Elijah Hicks will review your preferred date, configure Lightroom settings, and reach out within 24 hours.
          </p>
        </div>

        {/* Outer Form Bento container */}
        <div className="glass-bento p-8 relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-luxury-muted uppercase tracking-wider block">
                      Your Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-luxury-muted absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        id="booking-input-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="E.g., Sarah Carter"
                        className={`w-full pl-11 pr-4 py-3 bg-luxury-dark/70 border rounded-xl text-xs font-mono text-luxury-accent placeholder:text-luxury-muted/70 focus:outline-none focus:ring-1 transition-all ${
                          formErrors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-luxury-gray-light focus:border-luxury-accent focus:ring-luxury-accent'
                        }`}
                      />
                    </div>
                    {formErrors.name && (
                      <span className="text-[10px] font-mono text-red-500 block font-semibold">{formErrors.name}</span>
                    )}
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-luxury-muted uppercase tracking-wider block">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-luxury-muted absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        id="booking-input-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="E.g., (276) 385-4456"
                        className={`w-full pl-11 pr-4 py-3 bg-luxury-dark/70 border rounded-xl text-xs font-mono text-luxury-accent placeholder:text-luxury-muted/70 focus:outline-none focus:ring-1 transition-all ${
                          formErrors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-luxury-gray-light focus:border-luxury-accent focus:ring-luxury-accent'
                        }`}
                      />
                    </div>
                    {formErrors.phone && (
                      <span className="text-[10px] font-mono text-red-500 block font-semibold">{formErrors.phone}</span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-luxury-muted uppercase tracking-wider block">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-luxury-muted absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        id="booking-input-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="E.g., client@example.com"
                        className={`w-full pl-11 pr-4 py-3 bg-luxury-dark/70 border rounded-xl text-xs font-mono text-luxury-accent placeholder:text-luxury-muted/70 focus:outline-none focus:ring-1 transition-all ${
                          formErrors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-luxury-gray-light focus:border-luxury-accent focus:ring-luxury-accent'
                        }`}
                      />
                    </div>
                    {formErrors.email && (
                      <span className="text-[10px] font-mono text-red-500 block font-semibold">{formErrors.email}</span>
                    )}
                  </div>

                  {/* Session Type field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-luxury-muted uppercase tracking-wider block">
                      Session Type
                    </label>
                    <div className="relative">
                      <FileText className="w-4 h-4 text-luxury-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="booking-select-session"
                        name="sessionType"
                        value={formData.sessionType}
                        onChange={handleInputChange}
                        className={`w-full pl-11 pr-4 py-3 bg-luxury-dark/70 border rounded-xl text-xs font-mono text-luxury-accent placeholder:text-luxury-muted/70 focus:outline-none focus:ring-1 transition-all appearance-none ${
                          formErrors.sessionType ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-luxury-gray-light focus:border-luxury-accent focus:ring-luxury-accent'
                        }`}
                      >
                        <option value="" disabled className="bg-luxury-dark">-- Select Session Type --</option>
                        <option value="Sports - Varsity & Athlete Profiles" className="bg-luxury-dark">Sports - Varsity & Athlete Profiles</option>
                        <option value="Portraits - Senior & Graduation Sessions" className="bg-luxury-dark">Portraits - Senior & Graduation Sessions</option>
                        <option value="Portraits - Family & Individual Sessions" className="bg-luxury-dark">Portraits - Family & Individual Sessions</option>
                        <option value="Wedding - Ceremony & Events" className="bg-luxury-dark">Wedding - Ceremony & Events</option>
                        <option value="Nature - Custom Landscape Print Order" className="bg-luxury-dark">Nature - Custom Landscape Print Order</option>
                      </select>
                    </div>
                    {formErrors.sessionType && (
                      <span className="text-[10px] font-mono text-red-500 block font-semibold">{formErrors.sessionType}</span>
                    )}
                  </div>

                </div>

                {/* Preferred Date field */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-luxury-muted uppercase tracking-wider block">
                    Preferred Shooting Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-luxury-muted absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      id="booking-input-date"
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      className={`w-full pl-11 pr-4 py-3 bg-luxury-dark/70 border rounded-xl text-xs font-mono text-luxury-accent focus:outline-none focus:ring-1 transition-all ${
                        formErrors.preferredDate ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-luxury-gray-light focus:border-luxury-accent focus:ring-luxury-accent'
                      }`}
                    />
                  </div>
                  {formErrors.preferredDate && (
                    <span className="text-[10px] font-mono text-red-500 block font-semibold">{formErrors.preferredDate}</span>
                  )}
                </div>

                {/* Custom Note field */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-luxury-muted uppercase tracking-wider block">
                    Special Session Details or Requests
                  </label>
                  <textarea
                    id="booking-input-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell Elijah about your location ideas, number of athletes, outfits, or general vision..."
                    className="w-full px-4 py-3 bg-luxury-dark/70 border border-luxury-gray-light rounded-xl text-xs font-mono text-luxury-accent placeholder:text-luxury-muted/70 focus:outline-none focus:border-luxury-accent focus:ring-1 focus:ring-luxury-accent transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  id="booking-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-luxury-accent text-luxury-black hover:opacity-90 active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer border border-luxury-gray-light"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                      <span>TRANSMITTING INQUIRY SIGNAL...</span>
                    </>
                  ) : (
                    <span>TRANSMIT SECURE BOOKING REQUEST</span>
                  )}
                </button>

              </motion.form>
            ) : (
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-6 flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-luxury-gray border border-luxury-gray-light flex items-center justify-center text-luxury-accent mb-2">
                  <CheckCircle className="w-8 h-8" />
                </div>
                
                <div className="space-y-2 max-w-md">
                  <h3 className="font-serif text-2xl text-luxury-accent">Inquiry Signal Transmitted!</h3>
                  <p className="text-xs font-mono text-luxury-muted leading-relaxed">
                    Thank you! Your photography request has been logged successfully. Elijah Hicks will analyze your preferred date and contact you soon via email or phone.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-luxury-dark border border-luxury-gray-light text-[10px] font-mono text-luxury-muted text-left max-w-sm space-y-1">
                  <span className="text-luxury-accent block font-medium uppercase tracking-wider">SUMMARY OF TRANSMISSION</span>
                  <div>• Client: {formData.name}</div>
                  <div>• Session: {formData.sessionType}</div>
                  <div>• Proposed Date: {formData.preferredDate}</div>
                </div>

                <div className="flex gap-4">
                  <button
                    id="booking-new-request-btn"
                    onClick={handleResetForm}
                    className="px-5 py-2.5 rounded-lg border border-luxury-gray-light text-[10px] font-mono font-medium uppercase tracking-wider text-luxury-accent hover:bg-luxury-gray active:scale-95 transition-all cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* OWNER PORTAL INQUIRY MANAGER (For Elijah's Admin Use) */}
        <div className="mt-12 text-center">
          <button
            id="owner-portal-toggle"
            onClick={() => setShowInquiryManager(!showInquiryManager)}
            className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase text-luxury-muted hover:text-luxury-accent transition-colors py-2 px-4 rounded-full border border-luxury-gray-light bg-luxury-dark hover:bg-luxury-gray cursor-pointer"
          >
            <Database className="w-3.5 h-3.5" />
            <span>{showInquiryManager ? 'Hide' : 'Show'} Elijah's Admin Portal ({localBookings.length})</span>
          </button>

          <AnimatePresence>
            {showInquiryManager && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="mt-6 text-left p-6 rounded-2xl bg-luxury-gray border border-luxury-gray-light space-y-6"
              >
                <div className="flex justify-between items-center border-b border-luxury-gray-light pb-4">
                  <div>
                    <h4 className="font-serif text-base text-luxury-accent">Elijah's Inquiry Inbox</h4>
                    <p className="text-[10px] font-mono text-luxury-muted uppercase tracking-wider">Review customer bookings stored locally in this browser sandbox</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[9px] font-mono text-luxury-accent bg-luxury-dark px-2 py-1 rounded-md border border-luxury-gray-light">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                    LOCAL DB ONLY
                  </span>
                </div>

                {localBookings.length === 0 ? (
                  <div className="text-center py-10">
                    <MailWarning className="w-8 h-8 text-luxury-muted mx-auto mb-3" />
                    <p className="text-xs font-mono text-luxury-muted">No client reservation signals captured in this database yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                    {localBookings.map((bk) => (
                      <div
                        key={bk.id}
                        className={`p-4 rounded-xl border flex flex-col md:flex-row justify-between md:items-center gap-4 transition-all ${
                          bk.status === 'Reviewed' ? 'bg-luxury-dark/30 border-luxury-gray-light opacity-70' : 'bg-white/80 border-luxury-gray-light'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-luxury-accent">{bk.name}</span>
                            <span className="text-[9px] font-mono text-luxury-muted">[{bk.submittedAt}]</span>
                            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                              bk.status === 'Reviewed' ? 'bg-luxury-gray text-luxury-muted' : 'bg-luxury-accent text-luxury-black font-semibold'
                            }`}>
                              {bk.status}
                            </span>
                          </div>
                          
                          <div className="text-xs space-y-0.5 text-luxury-muted font-mono">
                            <div>• <span className="text-luxury-accent">Email:</span> {bk.email}</div>
                            <div>• <span className="text-luxury-accent">Phone:</span> {bk.phone}</div>
                            <div>• <span className="text-luxury-accent">Requested:</span> {bk.sessionType}</div>
                            <div>• <span className="text-luxury-accent">Target Date:</span> {bk.preferredDate}</div>
                            {bk.message && (
                              <div className="mt-2 text-[11px] font-sans bg-luxury-dark p-2 rounded text-luxury-accent">
                                "{bk.message}"
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex gap-2 shrink-0 self-end md:self-auto">
                          <button
                            id={`admin-review-btn-${bk.id}`}
                            onClick={() => handleMarkReviewed(bk.id)}
                            className="p-2 rounded bg-luxury-dark border border-luxury-gray-light text-luxury-accent hover:bg-luxury-gray transition-all cursor-pointer"
                            title="Toggle Reviewed Status"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            id={`admin-delete-btn-${bk.id}`}
                            onClick={() => handleDeleteInquiry(bk.id)}
                            className="p-2 rounded bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500/20 transition-all cursor-pointer"
                            title="Delete Inquiry"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
