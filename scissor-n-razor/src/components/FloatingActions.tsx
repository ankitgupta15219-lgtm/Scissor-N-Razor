import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageSquareMore } from 'lucide-react';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div id="floating-actions" className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5">
      
      {/* Floating WhatsApp Action Button */}
      <motion.a
        href="https://wa.me/919905887667?text=Hello%20Scissor%20N%20Razor%20Ranchi!%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20grooming%20session."
        target="_blank"
        rel="noreferrer"
        className="h-12 w-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-950/40 border border-emerald-400/20 cursor-pointer relative group transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Chat on WhatsApp"
      >
        {/* Subtle glowing halo ring */}
        <span className="absolute -inset-1.5 rounded-full border border-emerald-500/20 animate-ping pointer-events-none" />
        <MessageSquareMore className="h-5.5 w-5.5" />
        
        {/* Text tooltip on hover */}
        <span className="absolute right-14 bg-dark-900 border border-gold-500/10 text-gold-400 font-sans text-[10px] tracking-widest uppercase font-bold py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          WhatsApp Consult
        </span>
      </motion.a>

      {/* Back to Top scroll trigger button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.25 }}
            className="h-12 w-12 rounded-full bg-dark-900 border border-gold-500/30 text-gold-500 hover:bg-gold-500 hover:text-black flex items-center justify-center shadow-lg shadow-black/80 cursor-pointer active:scale-95 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5.5 w-5.5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
