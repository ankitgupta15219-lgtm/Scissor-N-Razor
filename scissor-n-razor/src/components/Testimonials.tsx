import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const handlePrev = () => {
    setDirection('left');
    setCurrentIndex((prev) => 
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setDirection('right');
    setCurrentIndex((prev) => 
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  // Variants for slide animation
  const slideVariants = {
    initial: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? 100 : -100,
      opacity: 0
    }),
    active: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: 'easeOut' }
    },
    exit: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? -100 : 100,
      opacity: 0,
      transition: { duration: 0.3, ease: 'easeIn' }
    })
  };

  const activeTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="relative py-24 bg-dark-900 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute right-10 bottom-0 h-96 w-96 rounded-full bg-gold-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold text-gold-500 uppercase tracking-[0.3em] mb-3">Client Appreciations</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide uppercase">
              The Gentleman's <span className="text-gold-500 text-shadow-gold">Verdict</span>
            </h2>
            <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto my-5" />
          </motion.div>
        </div>

        {/* Carousel stage with Quote background */}
        <div className="relative glass-card rounded-3xl p-8 sm:p-12 md:p-16 border border-gold-500/10 shadow-2xl min-h-[350px] flex flex-col justify-center items-center">
          
          {/* Absolute decorative quotation mark */}
          <Quote className="absolute top-6 left-8 h-12 w-12 text-gold-500/10 pointer-events-none" />
          
          <div className="w-full overflow-hidden relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="initial"
                animate="active"
                exit="exit"
                className="flex flex-col items-center"
              >
                {/* Five Star rating row */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 text-gold-500 fill-gold-500" />
                  ))}
                </div>

                {/* Review Message */}
                <blockquote className="font-serif italic text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed mb-8 max-w-2xl">
                  "{activeTestimonial.text}"
                </blockquote>

                {/* Client Bio Details */}
                <div className="flex items-center gap-4">
                  <img
                    src={activeTestimonial.image}
                    alt={activeTestimonial.name}
                    className="h-14 w-14 rounded-full object-cover border-2 border-gold-500/40 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left">
                    <cite className="not-italic font-serif text-md font-bold text-white tracking-wider uppercase block">
                      {activeTestimonial.name}
                    </cite>
                    <span className="font-sans text-xs text-gray-400">
                      {activeTestimonial.role}
                    </span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls inside Card */}
          <div className="flex items-center justify-between w-full absolute bottom-6 left-0 px-6 sm:px-12 pointer-events-none">
            
            {/* Prev Trigger */}
            <button
              onClick={handlePrev}
              className="text-gray-400 hover:text-gold-500 bg-dark-900 border border-gold-500/5 hover:border-gold-500/30 p-2 rounded-full transition-all pointer-events-auto cursor-pointer active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Slider Dots */}
            <div className="flex gap-2 pointer-events-auto">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 'right' : 'left');
                    setCurrentIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-6 bg-gold-500' : 'w-2 bg-dark-700 hover:bg-gold-500/40'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            {/* Next Trigger */}
            <button
              onClick={handleNext}
              className="text-gray-400 hover:text-gold-500 bg-dark-900 border border-gold-500/5 hover:border-gold-500/30 p-2 rounded-full transition-all pointer-events-auto cursor-pointer active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
