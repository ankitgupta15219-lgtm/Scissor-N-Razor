import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'hair' | 'beard' | 'grooming'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterTabs = [
    { id: 'all', name: 'All Work' },
    { id: 'hair', name: 'Haircuts & fades' },
    { id: 'beard', name: 'Beard Artistry' },
    { id: 'grooming', name: 'Therapies & Shaves' },
  ] as const;

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter
  );

  // Esc key closes Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => 
      prev === 0 ? filteredItems.length - 1 : prev! - 1
    );
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => 
      prev === filteredItems.length - 1 ? 0 : prev! + 1
    );
  };

  return (
    <section id="gallery" className="relative py-24 bg-dark-950">
      <div className="absolute top-0 right-1/4 h-80 w-80 rounded-full bg-gold-500/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold text-gold-500 uppercase tracking-[0.3em] mb-3">Masterpiece Showcases</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide uppercase">
              The Gallery Of <span className="text-gold-500 text-shadow-gold">Precision</span>
            </h2>
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto my-6" />
            <p className="font-sans text-gray-400 text-sm sm:text-base leading-relaxed">
              Real haircuts, real clients, authentic styling. Browse the elite transformations executed by Ranchi's master artisans in our pristine chambers.
            </p>
          </motion.div>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                filter === tab.id
                  ? 'bg-gold-500 text-black border-gold-500 shadow-md shadow-gold-500/10'
                  : 'bg-dark-900 text-gray-400 border-gold-500/5 hover:border-gold-500/30'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Media Wall / Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(index)}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] border border-gold-500/10 bg-dark-900 cursor-pointer shadow-lg"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Dark & Gold Gradient Hover Cover */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6" />

                {/* Hover Visual elements */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  {/* Top Expansion Icon */}
                  <div className="self-end translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 p-2.5 rounded-full bg-gold-500 text-black">
                    <Maximize2 className="h-4.5 w-4.5" />
                  </div>

                  {/* Bottom title text */}
                  <div className="translate-y-[20px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 text-left">
                    <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-gold-400 bg-gold-500/10 border border-gold-500/20 px-2.5 py-0.5 rounded-full">
                      {item.category === 'hair' ? 'Hair Design' : item.category === 'beard' ? 'Beard Groom' : 'Special Spa'}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-white tracking-wide uppercase mt-2.5">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* LIGHTBOX MODAL */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-9999 flex items-center justify-center bg-black/95 p-4 sm:p-8 backdrop-blur-sm"
              onClick={() => setLightboxIndex(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 text-white/70 hover:text-white hover:bg-white/10 p-2.5 rounded-full z-10 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Prev Navigation Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-4 sm:left-8 text-white/70 hover:text-gold-500 hover:bg-white/10 p-3 rounded-full z-10 transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>

              {/* Next Navigation Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 sm:right-8 text-white/70 hover:text-gold-500 hover:bg-white/10 p-3 rounded-full z-10 transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="h-7 w-7" />
              </button>

              {/* Central Expanded Card Container */}
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-5xl max-h-[85vh] flex flex-col items-center bg-dark-900 border border-gold-500/20 rounded-2xl overflow-hidden p-2 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-lg"
                  referrerPolicy="no-referrer"
                />

                {/* Footnotes details */}
                <div className="w-full text-left p-4 sm:p-5">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-gold-500 font-bold">
                    {filteredItems[lightboxIndex].category.toUpperCase()} WORK
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white uppercase tracking-wider mt-1">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
