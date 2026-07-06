import { useState } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Stats from './components/Stats';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState('');

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    
    // Smooth scroll directly to the Booking Reservation Section
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleBookNowClick = () => {
    setSelectedServiceId(''); // Reset to default/signature service
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-dark-950 text-white selection:bg-gold-500 selection:text-black">
      {/* 1. Global Animated Intro Loader Screen */}
      <Loader />

      {/* 2. Sticky Glassmorphic Navbar */}
      <Navbar onBookNowClick={handleBookNowClick} />

      {/* 3. Hero Parallax Stage */}
      <Hero onBookNowClick={handleBookNowClick} />

      {/* 4. Heritage Storyteller About Section */}
      <About />

      {/* 5. Filterable Luxury Services Menu */}
      <Services onSelectService={handleSelectService} />

      {/* 6. Why Choose Us & Animated Count Statistics */}
      <Stats />

      {/* 7. Image Gallery with Filter & Full-Screen Lightbox */}
      <Gallery />

      {/* 8. Customer Testimonial Slider Carousel */}
      <Testimonials />

      {/* 9. Interactive Appointment Reservation Scheduler */}
      <Booking 
        selectedServiceId={selectedServiceId} 
        setSelectedServiceId={setSelectedServiceId} 
      />

      {/* 10. Contact Details & Special Inquiry Forms */}
      <Contact />

      {/* 11. Luxury Brand Footer and Links */}
      <Footer />

      {/* 12. Floating Actions: WhatsApp Consult & Back-to-Top Triggers */}
      <FloatingActions />
    </div>
  );
}
