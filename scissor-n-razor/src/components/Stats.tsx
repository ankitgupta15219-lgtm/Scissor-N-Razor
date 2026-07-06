import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ShieldCheck, Award, ThumbsUp, Calendar } from 'lucide-react';

interface CountUpProps {
  end: number;
  suffix?: string;
  duration?: number;
}

const CountUpNumber = ({ end, suffix = '', duration = 1500 }: CountUpProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration, isInView]);

  return (
    <span ref={ref} className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-gold-500 text-shadow-gold">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

export default function Stats() {
  const features = [
    {
      title: 'Certified Master Barbers',
      desc: 'Our specialists possess deep mastery of classic shear cuts, traditional straight razors, and advanced scalp treatments.',
      icon: <Award className="h-6 w-6 text-gold-400" />
    },
    {
      title: 'Triple-Cycle Sterilization',
      desc: 'All tools undergo autoclaving, UV disinfection, and liquid antiseptic baths to maintain hospital-grade sanitation.',
      icon: <ShieldCheck className="h-6 w-6 text-gold-400" />
    },
    {
      title: 'Top Tier Premium Styling',
      desc: 'We strictly source premium luxury hair pomades, beard elixirs, and organic facial formulas imported internationally.',
      icon: <ThumbsUp className="h-6 w-6 text-gold-400" />
    }
  ];

  const statItems = [
    { end: 14, suffix: '+', label: 'Years Of Luxury Style' },
    { end: 6, suffix: '', label: 'Master Stylists' },
    { end: 15400, suffix: '+', label: 'Satisfied Guests' },
    { end: 8900, suffix: '+', label: 'Coffee Brews Served' }
  ];

  return (
    <section id="why-us" className="relative py-24 bg-dark-900 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gold-500/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Why Choose Us Content */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold text-gold-500 uppercase tracking-[0.3em] mb-3">Why Scissor N Razor</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide uppercase leading-tight">
                Crafted Beyond <br />
                <span className="text-gold-500 text-shadow-gold">Grooming Standards</span>
              </h2>
              <div className="h-[2px] w-20 bg-gold-500 my-6" />
              <p className="font-sans text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
                In a world that rushes, we provide an oasis of premium calmness. Every detail at Scissor N Razor is thoughtfully engineered to deliver absolute precision, relaxation, and unmatched style.
              </p>
            </motion.div>

            {/* Feature Cards list */}
            <div className="space-y-6 w-full">
              {features.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex gap-5 p-5 rounded-2xl border border-gold-500/5 bg-dark-950/40 hover:border-gold-500/20 transition-all duration-300"
                >
                  <div className="p-3 rounded-xl bg-gold-500/10 text-gold-500 shrink-0 h-12 w-12 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-white tracking-wide uppercase mb-1">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Dynamic Stats Bento Grid */}
          <div className="lg:col-span-6 w-full">
            <div className="grid grid-cols-2 gap-4">
              {statItems.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-center items-center text-center border border-gold-500/10 relative group hover:border-gold-500/30 transition-all"
                >
                  {/* Subtle Background Icon Ornament */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-500/2 to-transparent rounded-2xl pointer-events-none" />

                  {/* Animated Incrementing counter */}
                  <CountUpNumber end={stat.end} suffix={stat.suffix} />

                  <p className="mt-3 font-sans text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-400 group-hover:text-gold-400 transition-colors">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Decorative Bar Quote Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 p-6 rounded-2xl border border-dashed border-gold-500/20 bg-dark-950/20 text-center"
            >
              <p className="font-serif italic text-sm text-gold-500/80">
                "Grooming is not an option. It is an act of personal reverence."
              </p>
              <p className="mt-2 font-sans text-[10px] uppercase tracking-widest text-gray-500">
                — SCISSOR N RAZOR PHILOSOPHY
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
