import { motion } from 'motion/react';
import { ShieldCheck, Award, Users, CupSoda } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Award className="h-6 w-6 text-gold-500" />,
      title: 'Elite Craftsmanship',
      description: 'Our hand-picked stylists have completed rigorous certifications and possess years of master styling training.',
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-gold-500" />,
      title: 'Uncompromising Hygiene',
      description: 'Every tool is sterilized via grade-A autoclave systems after each single grooming session. Fresh capes always.',
    },
    {
      icon: <CupSoda className="h-6 w-6 text-gold-500" />,
      title: 'Complimentary Bar Brews',
      description: 'Sip on a rich french-press coffee, custom-brewed tea, or a chilled sparkling mocktail during your premium ritual.',
    },
    {
      icon: <Users className="h-6 w-6 text-gold-500" />,
      title: 'Tailored Bespoke Styling',
      description: 'We do not rush. We analyze your scalp, hair geometry, and growth patterns to craft the absolute perfect outline.',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-dark-900 overflow-hidden">
      {/* Decorative ambient gold glow on background */}
      <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-gold-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 h-96 w-96 rounded-full bg-gold-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Storytelling / Text */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold text-gold-500 uppercase tracking-[0.3em] mb-3">Our Heritage & Legacy</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide leading-tight uppercase">
                The Standard Of <br className="hidden sm:inline" />
                <span className="text-gold-500 text-shadow-gold">Modern Gentlemen</span>
              </h2>
              <div className="h-[2px] w-20 bg-gold-500 my-6" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans text-gray-300 text-base sm:text-lg leading-relaxed mb-6"
            >
              Established in Ranchi, <strong>Scissor N Razor</strong> was founded with a singular, uncompromising vision: to resurrect the classic artistry of traditional male grooming and elevate it to a standard of absolute luxury. 
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-gray-400 text-sm sm:text-md leading-relaxed mb-8"
            >
              We believe a haircut shouldn't be a chore—it is a sacred, therapeutic ritual. Our sanctuary combines state-of-the-art ergonomic leather chairs, custom acoustics, warm aromatherapy steams, and razor precision. Every cut concludes with our exclusive herbal hot oil massage to keep you sharp, refined, and completely re-energized.
            </motion.p>

            {/* Interactive Grid of Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {values.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="p-2.5 rounded-lg bg-gold-500/10 border border-gold-500/20 text-gold-500 shrink-0">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-md font-semibold text-white tracking-wide mb-1 uppercase">
                      {val.title}
                    </h4>
                    <p className="font-sans text-gray-400 text-xs leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Premium Visual Collage / Bento Block */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Background glowing geometry */}
            <div className="absolute inset-4 rounded-3xl border border-gold-500/20 transform -rotate-3 -z-10" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden rounded-3xl border border-gold-500/30 p-2 bg-dark-950 shadow-2xl"
            >
              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=600&auto=format&fit=crop"
                alt="Luxury Scissor N Razor Barbershop Interior"
                className="rounded-2xl object-cover w-full h-[450px] opacity-85 hover:opacity-100 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Floating Quality Badge Overlay */}
              <div className="absolute bottom-6 right-6 glass-card p-4 rounded-xl border border-gold-500/30 text-center flex flex-col justify-center items-center backdrop-blur-md">
                <span className="font-serif text-3xl font-extrabold text-gold-500 text-shadow-gold tracking-tight">100%</span>
                <span className="font-sans text-[10px] uppercase text-gray-300 tracking-[0.2em] mt-1 font-bold">Gentlemen Approved</span>
              </div>

              {/* Top Floating Badge */}
              <div className="absolute top-6 left-6 glass-card px-4 py-2 rounded-full border border-gold-500/30 backdrop-blur-md">
                <span className="font-sans text-[10px] font-semibold uppercase text-gold-400 tracking-widest">
                  Est. 2012 • Ranchi
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
