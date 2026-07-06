import React from 'react';
import { Scissors, MapPin, Phone, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-dark-950 border-t border-gold-500/10 text-gray-400 py-16 font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 flex items-center justify-center rounded-full border border-gold-500/20 bg-dark-900">
                <Scissors className="h-4 w-4 text-gold-500" />
              </div>
              <span className="font-serif text-lg font-bold tracking-wider text-white uppercase">
                Scissor <span className="text-gold-500">N</span> Razor
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Ranchi's preeminent luxury grooming sanctuary for the modern gentleman. We merge ancestral barbershop craftsmanship with unparalleled premium hospitality.
            </p>
            <div className="flex gap-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="p-2 rounded-full bg-dark-900 border border-gold-500/5 hover:border-gold-500/30 text-gray-400 hover:text-gold-500 transition-all"
                aria-label="Instagram Link"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="p-2 rounded-full bg-dark-900 border border-gold-500/5 hover:border-gold-500/30 text-gray-400 hover:text-gold-500 transition-all"
                aria-label="Facebook Link"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-widest mb-6">
              Navigation
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              {[
                { name: 'Home Chamber', href: '#home' },
                { name: 'Our Heritage', href: '#about' },
                { name: 'Grooming Menu', href: '#services' },
                { name: 'Why Choose Us', href: '#why-us' },
                { name: 'Precision Gallery', href: '#gallery' },
              ].map((lnk) => (
                <li key={lnk.name}>
                  <a
                    href={lnk.href}
                    onClick={(e) => handleLinkClick(e, lnk.href)}
                    className="hover:text-gold-500 transition-colors"
                  >
                    {lnk.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Treatment menu categories */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-widest mb-6">
              Treatments
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li>
                <span className="text-gray-400">Signature Shear Haircuts</span>
              </li>
              <li>
                <span className="text-gray-400">Royal Beard Sculpting</span>
              </li>
              <li>
                <span className="text-gray-400">Straight Razor Charcoal Shaves</span>
              </li>
              <li>
                <span className="text-gray-400">Deep Skin Detoxing Facials</span>
              </li>
              <li>
                <span className="text-gray-400">Executive Organic Coloring</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-widest mb-6">
              Contact Concierge
            </h4>
            <div className="flex gap-3 text-xs sm:text-sm">
              <MapPin className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
              <p className="text-gray-300 leading-normal">
                Lalpur Shopping Arcade,<br />
                Ranchi, Jharkhand 834001, India
              </p>
            </div>
            <div className="flex gap-3 text-xs sm:text-sm">
              <Phone className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
              <a href="tel:09905887667" className="text-white hover:text-gold-400 font-semibold transition-colors">
                +91 99058 87667
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright details */}
        <div className="border-t border-gold-500/10 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-gray-500 text-center sm:text-left">
            &copy; {currentYear} Scissor N Razor. All rights reserved. Crafted for Excellence.
          </p>
          <p className="text-gray-600 text-center sm:text-right">
            Lalpur, Ranchi, India • Established 2012
          </p>
        </div>
      </div>
    </footer>
  );
}
