import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSuccess(true);
      setEmail('');
      setMessage('');
      setTimeout(() => setSuccess(false), 4000);
    }, 1200);
  };

  const businessHours = [
    { day: 'Monday', hours: '10:00 AM - 09:00 PM', status: 'Open' },
    { day: 'Tuesday', hours: '10:00 AM - 09:00 PM', status: 'Open' },
    { day: 'Wednesday', hours: '10:00 AM - 09:00 PM', status: 'Open' },
    { day: 'Thursday', hours: '10:00 AM - 09:00 PM', status: 'Open' },
    { day: 'Friday', hours: '10:00 AM - 09:00 PM', status: 'Open' },
    { day: 'Saturday', hours: '10:00 AM - 09:00 PM', status: 'Open' },
    { day: 'Sunday', hours: '10:00 AM - 09:00 PM', status: 'Open' },
  ];

  const contactDetails = [
    {
      icon: <Phone className="h-5 w-5 text-gold-500" />,
      label: 'Phone Hotline',
      value: '+91 99058 87667',
      href: 'tel:09905887667',
    },
    {
      icon: <Mail className="h-5 w-5 text-gold-500" />,
      label: 'Email Concierge',
      value: 'care@scissorrazor.com',
      href: 'mailto:care@scissorrazor.com',
    },
    {
      icon: <MapPin className="h-5 w-5 text-gold-500" />,
      label: 'Address Sanctuary',
      value: 'Lalpur, Ranchi, Jharkhand 834001, India',
      href: 'https://maps.google.com/?q=Scissor+N+Razor+Ranchi',
    },
  ];

  return (
    <section id="contact" className="relative py-24 bg-dark-950 overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-gold-500/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold text-gold-500 uppercase tracking-[0.3em] mb-3">Hotline & Inquiries</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide uppercase">
              Connect With the <span className="text-gold-500 text-shadow-gold">Sanctuary</span>
            </h2>
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto my-6" />
          </motion.div>
        </div>

        {/* Triple Column grid: Details vs Hours vs Inquiry */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Column 1: Contact Methods */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-gold-500/10 flex flex-col justify-between text-left">
            <div>
              <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider mb-2">
                Salon Details
              </h3>
              <p className="font-sans text-xs text-gray-400 mb-6 leading-relaxed">
                Reach out for priority reservations, group custom events, styled groom packages, or custom consulting.
              </p>

              <div className="space-y-6">
                {contactDetails.map((det) => (
                  <div key={det.label} className="flex gap-4">
                    <div className="p-3 rounded-xl bg-gold-500/10 border border-gold-500/10 shrink-0 h-11 w-11 flex items-center justify-center">
                      {det.icon}
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] uppercase text-gray-500 tracking-widest mb-1">{det.label}</p>
                      <a 
                        href={det.href} 
                        target={det.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="text-sm font-semibold text-white hover:text-gold-400 transition-colors block"
                      >
                        {det.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle credit detail */}
            <div className="border-t border-gold-500/5 pt-5 mt-6 font-sans text-[11px] text-gray-500 leading-normal">
              Located in the heart of Lalpur commercial sector, with ample luxury valet car parking facilities.
            </div>
          </div>

          {/* Column 2: Elegant Business Hours */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-gold-500/10 text-left">
            <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider mb-2">
              Chamber Hours
            </h3>
            <p className="font-sans text-xs text-gray-400 mb-6 leading-relaxed">
              We operate seven days a week. Appointments are strictly prioritized to respect your scheduled time.
            </p>

            <div className="space-y-3.5">
              {businessHours.map((bh) => (
                <div 
                  key={bh.day} 
                  className="flex justify-between items-center py-1 border-b border-gold-500/5 text-xs sm:text-sm"
                >
                  <span className="text-gray-300 font-medium">{bh.day}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-white font-mono text-xs">{bh.hours}</span>
                    <span className="bg-gold-500/10 text-gold-400 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold">
                      {bh.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Contact Inquiry Message Form */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-gold-500/10 text-left relative flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider mb-2">
                Special Inquiries
              </h3>
              <p className="font-sans text-xs text-gray-400 mb-6 leading-relaxed">
                Submit an inquiry or leave feedback. Our concierge responses typically arrive within 2 hours.
              </p>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                {/* Email input */}
                <div className="flex flex-col">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-dark-900 border border-gold-500/10 focus:border-gold-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-gold-500/40 font-sans transition-colors"
                  />
                </div>

                {/* Message text */}
                <div className="flex flex-col">
                  <textarea
                    required
                    placeholder="Describe your request..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="bg-dark-900 border border-gold-500/10 focus:border-gold-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-gold-500/40 font-sans transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={sending || success}
                  className="w-full flex items-center justify-center gap-2 bg-gold-500 disabled:bg-gold-500/30 text-black hover:bg-gold-400 font-sans text-xs tracking-widest uppercase font-bold py-3.5 rounded-xl transition-all duration-300 shadow-md cursor-pointer active:scale-95"
                >
                  {sending ? (
                    'Transmitting...'
                  ) : success ? (
                    <span className="flex items-center gap-1">
                      <Check className="h-4 w-4" /> Message Sent
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      Transmit Inquiry <Send className="h-3.5 w-3.5" />
                    </span>
                  )}
                </button>
              </form>
            </div>

            {/* Success notification popup overlay */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-gold-500/10 border border-gold-500/30 text-center text-xs text-gold-400 font-sans font-medium"
                >
                  Inquiry sent successfully! Our concierge team is on it.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
