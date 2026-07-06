import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { Service } from '../types';
import { SERVICES } from '../data';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

// Safe dynamic icon loader helper
const ServiceIcon = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case 'Scissors':
      return <Icons.Scissors className={className} />;
    case 'Sparkles':
      return <Icons.Sparkles className={className} />;
    case 'Layers':
      return <Icons.Layers className={className} />;
    case 'Palette':
      return <Icons.Palette className={className} />;
    case 'Activity':
      return <Icons.Activity className={className} />;
    case 'Crown':
      return <Icons.Crown className={className} />;
    default:
      return <Icons.Scissors className={className} />;
  }
};

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'hair' | 'beard' | 'grooming' | 'combo'>('all');

  const tabs = [
    { id: 'all', name: 'All Treatments' },
    { id: 'hair', name: 'Hair Design' },
    { id: 'beard', name: 'Beard & Razor' },
    { id: 'grooming', name: 'Luxury Spa' },
    { id: 'combo', name: 'Signature Combos' },
  ] as const;

  const filteredServices = SERVICES.filter(
    (service) => activeTab === 'all' || service.category === activeTab
  );

  return (
    <section id="services" className="relative py-24 bg-dark-950">
      {/* Background visual detail */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold text-gold-500 uppercase tracking-[0.3em] mb-3">Our Specialized Menu</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide uppercase">
              Luxury Grooming <span className="text-gold-500 text-shadow-gold">Rituals</span>
            </h2>
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto my-6" />
            <p className="font-sans text-gray-400 text-sm sm:text-base leading-relaxed">
              We offer bespoke, tailored experiences of high distinction. Each ritual incorporates customized styling consults, premium organic products, aromatherapy scalp treatments, and professional hot lathering.
            </p>
          </motion.div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gold-500 text-black border-gold-500 shadow-lg shadow-gold-500/10'
                  : 'bg-dark-900 text-gray-400 border-gold-500/10 hover:border-gold-500/45 hover:text-white'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Dynamic Services Grid Layout with AnimatePresence */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full relative group"
              >
                {/* Decorative Golden Corner Accents */}
                <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-gold-500/20 group-hover:bg-gold-500 transition-colors" />

                <div>
                  {/* Icon & Timing */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-xl bg-gold-500/10 text-gold-500 border border-gold-500/10 group-hover:bg-gold-500 group-hover:text-black transition-all duration-500">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <span className="text-gray-400 font-sans text-xs tracking-wider flex items-center gap-1.5 bg-dark-900 px-3 py-1 rounded-full border border-gold-500/5">
                      <Icons.Clock className="h-3.5 w-3.5 text-gold-500/75" />
                      {service.duration}
                    </span>
                  </div>

                  {/* Service Title */}
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white tracking-wide uppercase mb-3 group-hover:text-gold-500 transition-colors">
                    {service.name}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Bottom interactive row */}
                <div className="border-t border-gold-500/10 pt-5 mt-auto flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase text-gray-500 tracking-widest mb-0.5">Investment</p>
                    <p className="font-serif text-2xl font-black text-gold-500 text-shadow-gold">{service.price}</p>
                  </div>
                  
                  <button
                    onClick={() => onSelectService(service.id)}
                    className="flex items-center gap-1.5 bg-dark-900 border border-gold-500/30 text-gold-400 hover:bg-gold-500 hover:text-black hover:border-gold-500 font-sans text-[11px] tracking-widest uppercase font-bold px-4 py-2 rounded-full transition-all duration-300 cursor-pointer active:scale-95"
                  >
                    Reserve Now
                    <Icons.ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Custom Outro Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 glass-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between border-l-4 border-l-gold-500 shadow-xl"
        >
          <div className="text-left mb-6 md:mb-0 md:max-w-2xl">
            <h4 className="font-serif text-lg font-bold text-white tracking-wide uppercase mb-1">Looking for a tailored wedding or group groom package?</h4>
            <p className="font-sans text-xs sm:text-sm text-gray-400">
              We create personalized bespoke styling packages for groom entourages, corporate VIPs, and custom styling events in Ranchi. Complete with a private lounge.
            </p>
          </div>
          <a
            href="tel:09905887667"
            className="shrink-0 bg-gold-500 text-black hover:bg-gold-400 font-sans text-xs tracking-widest uppercase font-black px-6 py-3.5 rounded-full transition-all duration-300 shadow-md shadow-gold-500/10 active:scale-95 flex items-center gap-2"
          >
            <Icons.Phone className="h-4 w-4" />
            +91 99058 87667
          </a>
        </motion.div>

      </div>
    </section>
  );
}
