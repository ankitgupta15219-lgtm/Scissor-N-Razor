import { motion } from 'motion/react';
import { Calendar, Phone, MapPin, Clock, ArrowDown } from 'lucide-react';

interface HeroProps {
  onBookNowClick: () => void;
}

export default function Hero({ onBookNowClick }: HeroProps) {
  // Handler to scroll to services
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = servicesSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center bg-dark-950 overflow-hidden pt-20"
    >
      {/* Background Hero Image with Zoom Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="w-full h-full bg-cover bg-center opacity-40 md:opacity-50"
          style={{
            backgroundImage: "url('/src/assets/images/barbershop_hero_1783340342039.jpg')",
          }}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 12, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
        {/* Dark radial gradients and golden overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_30%,rgba(17,17,17,0.95)_100%)]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 pb-12 flex flex-col items-center justify-center flex-grow">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/5 text-xs sm:text-sm text-gold-400 uppercase tracking-[0.25em]"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold-500 animate-ping" />
          Ranchi's Premier Luxury Grooming
        </motion.div>

        {/* Brand Display Header */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold text-white tracking-wide uppercase leading-none drop-shadow-2xl"
        >
          Scissor <span className="text-gold-500 text-shadow-gold">N</span> Razor
        </motion.h1>

        {/* Separator Accent Lines */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: '120px', opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="my-6 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent"
        />

        {/* Subtitle description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-2xl text-gray-300 font-sans text-base sm:text-lg lg:text-xl tracking-wide leading-relaxed"
        >
          Experience a unique blend of heritage craftsmanship, refined styling, and contemporary luxury. Our elite barbers offer unparalleled precision in the heart of Ranchi.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md sm:max-w-none"
        >
          <button
            onClick={onBookNowClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-black hover:brightness-110 font-sans text-xs tracking-widest uppercase font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-gold-500/20 active:scale-95 cursor-pointer"
          >
            <Calendar className="h-4.5 w-4.5" />
            Book Executive Reserve
          </button>

          <button
            onClick={scrollToServices}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 border border-white/25 bg-white/5 hover:bg-white/10 text-white hover:border-gold-500/50 font-sans text-xs tracking-widest uppercase font-bold px-8 py-4 rounded-full transition-all duration-300 cursor-pointer"
          >
            Explore Services Menu
          </button>
        </motion.div>
      </div>

      {/* Sticky Bottom Ribbon with Contact Details */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 mb-8 mt-4"
      >
        <div className="glass-card rounded-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold-500/10 p-5 shadow-2xl backdrop-blur-xl">
          {/* Quick Item 1: Phone */}
          <div className="flex items-center gap-4 py-3 md:py-1 px-4 justify-center md:justify-start">
            <div className="p-3 rounded-full bg-gold-500/10 text-gold-500">
              <Phone className="h-5 w-5 animate-pulse" />
            </div>
            <div className="text-left">
              <p className="text-gray-400 text-[10px] sm:text-xs uppercase tracking-wider font-medium">Call for Consultations</p>
              <a href="tel:09905887667" className="text-sm sm:text-base font-semibold text-white hover:text-gold-400 transition-colors">
                +91 99058 87667
              </a>
            </div>
          </div>

          {/* Quick Item 2: Address */}
          <div className="flex items-center gap-4 py-3 md:py-1 px-4 justify-center md:justify-start">
            <div className="p-3 rounded-full bg-gold-500/10 text-gold-500">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-gray-400 text-[10px] sm:text-xs uppercase tracking-wider font-medium">Premium Barbershop Location</p>
              <span className="text-sm sm:text-base font-semibold text-white">
                Ranchi, Jharkhand, India
              </span>
            </div>
          </div>

          {/* Quick Item 3: Hours */}
          <div className="flex items-center gap-4 py-3 md:py-1 px-4 justify-center md:justify-start">
            <div className="p-3 rounded-full bg-gold-500/10 text-gold-500">
              <Clock className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-gray-400 text-[10px] sm:text-xs uppercase tracking-wider font-medium">Business Operations</p>
              <span className="text-sm sm:text-base font-semibold text-white">
                Daily: 10:00 AM - 09:00 PM
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Decorative Slide Down Icon */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 cursor-pointer z-20 text-gold-500 hidden md:block"
        onClick={scrollToServices}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
}
