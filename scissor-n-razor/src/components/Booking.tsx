import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, CheckCircle2, Scissors, Info, Trash2 } from 'lucide-react';
import { SERVICES, BARBERS, TIME_SLOTS } from '../data';
import { BookingDetails } from '../types';

interface BookingProps {
  selectedServiceId: string;
  setSelectedServiceId: (id: string) => void;
}

export default function Booking({ selectedServiceId, setSelectedServiceId }: BookingProps) {
  // Booking Form States
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(selectedServiceId || SERVICES[0].id);
  const [barberId, setBarberId] = useState(BARBERS[0].id);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  // UI Flow States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState<any | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [myReservations, setMyReservations] = useState<any[]>([]);

  // Sync selected service if changed from outside Services component
  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  // Load reservations from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('scissor_razor_bookings');
    if (saved) {
      try {
        setMyReservations(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved reservations');
      }
    }
  }, []);

  // Today's date as minimum date attribute
  const todayStr = new Date().toISOString().split('T')[0];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!phone.trim()) {
      newErrors.phone = 'Contact number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!date) newErrors.date = 'Please choose an appointment date';
    if (!time) newErrors.time = 'Please select a preferred time slot';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate premium scheduler verification delay
    setTimeout(() => {
      const chosenService = SERVICES.find((s) => s.id === serviceId);
      const chosenBarber = BARBERS.find((b) => b.id === barberId);
      const randomId = 'SR-' + Math.floor(100000 + Math.random() * 900000);

      const confirmationDetails = {
        id: randomId,
        name: name.trim(),
        phone: phone.trim(),
        serviceName: chosenService?.name || 'Haircut',
        price: chosenService?.price || '₹799',
        barberName: chosenBarber?.name || 'Stylist Specialist',
        date,
        time,
        notes: notes.trim(),
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      // Save to localStorage
      const updatedReservations = [confirmationDetails, ...myReservations];
      localStorage.setItem('scissor_razor_bookings', JSON.stringify(updatedReservations));
      setMyReservations(updatedReservations);

      setBookingConfirmed(confirmationDetails);
      setIsSubmitting(false);

      // Reset Form fields
      setName('');
      setPhone('');
      setTime('');
      setDate('');
      setNotes('');
      setSelectedServiceId('');
    }, 1500);
  };

  const handleDeleteBooking = (id: string) => {
    const filtered = myReservations.filter((res) => res.id !== id);
    localStorage.setItem('scissor_razor_bookings', JSON.stringify(filtered));
    setMyReservations(filtered);
  };

  return (
    <section id="booking" className="relative py-24 bg-dark-900 overflow-hidden">
      {/* Decorative side lights */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-gold-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold text-gold-500 uppercase tracking-[0.3em] mb-3">Reservations Department</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide uppercase">
              Schedule Your <span className="text-gold-500 text-shadow-gold">VIP Ritual</span>
            </h2>
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto my-6" />
            <p className="font-sans text-gray-400 text-sm sm:text-base leading-relaxed">
              Skip waitlists and secure priority chairs. Enter details below to schedule an appointment with Ranchi's absolute finest hair sculptors. No immediate pre-payment required.
            </p>
          </motion.div>
        </div>

        {/* Outer Split Layout: Booking Form vs Active Reservations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Booking Panel (Left side) */}
          <div className="lg:col-span-8 bg-dark-950/60 rounded-3xl border border-gold-500/10 p-6 sm:p-10 shadow-2xl relative">
            <AnimatePresence mode="wait">
              
              {/* STATUS: SUBMITTING PROCESSOR */}
              {isSubmitting && (
                <motion.div
                  key="submitting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 rounded-3xl bg-dark-950/95 flex flex-col items-center justify-center p-8 text-center"
                >
                  <div className="relative mb-6">
                    <motion.div
                      className="h-16 w-16 rounded-full border-2 border-gold-500 border-t-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    <Scissors className="h-6 w-6 text-gold-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white tracking-wider uppercase mb-2">
                    Securing Reservation Slot
                  </h3>
                  <p className="font-sans text-sm text-gray-400 max-w-sm">
                    Synchronizing coordinates with Master Barber logs in Ranchi. Please wait...
                  </p>
                </motion.div>
              )}

              {/* STATUS: SUCCESS CONFIRMATION PANEL */}
              {bookingConfirmed ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-8 flex flex-col items-center"
                >
                  <div className="h-16 w-16 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-500 flex items-center justify-center mb-6 animate-bounce">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-gold-500 uppercase tracking-wider mb-2">
                    Appointment Confirmed
                  </h3>
                  <p className="font-sans text-sm text-gray-300 max-w-md mx-auto mb-8">
                    Your chair is locked! An exclusive reservation slip has been generated and cached locally on this device.
                  </p>

                  {/* Elegant Golden Slip Receipt */}
                  <div className="w-full max-w-md bg-dark-900 border border-gold-500/20 rounded-2xl p-6 sm:p-8 text-left relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold-500 to-gold-400" />
                    
                    {/* Header receipt info */}
                    <div className="flex justify-between items-center border-b border-gold-500/10 pb-4 mb-5">
                      <div>
                        <p className="text-[10px] uppercase text-gray-500 tracking-wider">RESERVATION PASS</p>
                        <p className="text-base font-bold text-white tracking-wider font-mono">{bookingConfirmed.id}</p>
                      </div>
                      <span className="text-[11px] font-sans bg-gold-500/10 text-gold-400 border border-gold-500/25 px-3 py-1 rounded-full uppercase">
                        Active VIP
                      </span>
                    </div>

                    {/* Receipt Body items */}
                    <div className="space-y-4 text-xs sm:text-sm font-sans">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Guest Name:</span>
                        <span className="text-white font-bold">{bookingConfirmed.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Grooming Ritual:</span>
                        <span className="text-gold-500 font-bold uppercase">{bookingConfirmed.serviceName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Master Barber:</span>
                        <span className="text-white font-semibold">{bookingConfirmed.barberName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Date & Time:</span>
                        <span className="text-white font-semibold">{bookingConfirmed.date} • {bookingConfirmed.time}</span>
                      </div>
                      <div className="flex justify-between border-t border-gold-500/10 pt-4 font-serif">
                        <span className="text-gray-300 font-bold text-base">Service Charge:</span>
                        <span className="text-gold-500 font-black text-lg">{bookingConfirmed.price}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setBookingConfirmed(null)}
                    className="mt-8 bg-gold-500 text-black hover:bg-gold-400 font-sans text-xs tracking-widest uppercase font-black px-8 py-3.5 rounded-full transition-all duration-300 shadow-md"
                  >
                    Schedule Another Session
                  </button>
                </motion.div>
              ) : (
                
                /* STANDARD INTERACTIVE BOOKING FORM */
                <form key="booking-form" onSubmit={handleBookingSubmit} className="space-y-6 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="flex flex-col">
                      <label className="text-xs uppercase text-gray-400 font-bold tracking-widest mb-2.5 flex items-center gap-1.5">
                        <User className="h-4 w-4 text-gold-500" />
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rahul Sen"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`bg-dark-900 border ${
                          errors.name ? 'border-red-500/50' : 'border-gold-500/10 focus:border-gold-500'
                        } rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-gold-500/40 font-sans transition-colors`}
                      />
                      {errors.name && <span className="text-red-400 text-xs mt-1.5">{errors.name}</span>}
                    </div>

                    {/* Phone Input */}
                    <div className="flex flex-col">
                      <label className="text-xs uppercase text-gray-400 font-bold tracking-widest mb-2.5 flex items-center gap-1.5">
                        <Phone className="h-4 w-4 text-gold-500" />
                        Mobile Contact *
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 9905887667"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`bg-dark-900 border ${
                          errors.phone ? 'border-red-500/50' : 'border-gold-500/10 focus:border-gold-500'
                        } rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-gold-500/40 font-sans transition-colors`}
                      />
                      {errors.phone && <span className="text-red-400 text-xs mt-1.5">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Select Service */}
                    <div className="flex flex-col">
                      <label className="text-xs uppercase text-gray-400 font-bold tracking-widest mb-2.5 flex items-center gap-1.5">
                        <Scissors className="h-4 w-4 text-gold-500" />
                        Grooming Treatment *
                      </label>
                      <select
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                        className="bg-dark-900 border border-gold-500/10 focus:border-gold-500 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-gold-500/40 font-sans transition-all"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.id} className="bg-dark-950 text-white">
                            {s.name} ({s.price})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Select Barber */}
                    <div className="flex flex-col">
                      <label className="text-xs uppercase text-gray-400 font-bold tracking-widest mb-2.5 flex items-center gap-1.5">
                        <User className="h-4 w-4 text-gold-500" />
                        Master Barber Stylist
                      </label>
                      <select
                        value={barberId}
                        onChange={(e) => setBarberId(e.target.value)}
                        className="bg-dark-900 border border-gold-500/10 focus:border-gold-500 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-gold-500/40 font-sans transition-all"
                      >
                        {BARBERS.map((b) => (
                          <option key={b.id} value={b.id} className="bg-dark-950 text-white">
                            {b.name} ({b.experience})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Choose Appointment Date */}
                  <div className="flex flex-col">
                    <label className="text-xs uppercase text-gray-400 font-bold tracking-widest mb-2.5 flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-gold-500" />
                      Appointment Date *
                    </label>
                    <input
                      type="date"
                      min={todayStr}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={`bg-dark-900 border ${
                        errors.date ? 'border-red-500/50' : 'border-gold-500/10 focus:border-gold-500'
                      } rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-gold-500/40 font-sans transition-all`}
                    />
                    {errors.date && <span className="text-red-400 text-xs mt-1.5">{errors.date}</span>}
                  </div>

                  {/* Choose Time Slot Chips */}
                  <div className="flex flex-col">
                    <label className="text-xs uppercase text-gray-400 font-bold tracking-widest mb-3.5 flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-gold-500" />
                      Select Preferred Time *
                    </label>
                    
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const isSelected = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`py-2 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 border cursor-pointer text-center ${
                              isSelected
                                ? 'bg-gold-500 text-black border-gold-500 shadow-lg shadow-gold-500/10'
                                : 'bg-dark-900 text-gray-300 border-gold-500/5 hover:border-gold-500/25'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {errors.time && <span className="text-red-400 text-xs mt-2">{errors.time}</span>}
                  </div>

                  {/* Optional Custom Instructions / Notes */}
                  <div className="flex flex-col">
                    <label className="text-xs uppercase text-gray-400 font-bold tracking-widest mb-2.5">
                      Special requests & directions (Optional)
                    </label>
                    <textarea
                      placeholder="e.g. Extra hot towels requested, scalpmassage focus, styling requirements..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      className="bg-dark-900 border border-gold-500/10 focus:border-gold-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-gold-500/40 font-sans transition-colors resize-none"
                    />
                  </div>

                  {/* Notice Panel */}
                  <div className="p-4 rounded-xl bg-gold-500/5 border border-gold-500/10 flex items-start gap-3">
                    <Info className="h-4.5 w-4.5 text-gold-500 shrink-0 mt-0.5" />
                    <p className="font-sans text-[11px] text-gray-400 leading-normal">
                      We operate in strict adherence to reservations. Please attempt to arrive 10 minutes prior to your allocated slot for diagnostic scalp checks and complimentary gourmet brew service.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-black hover:brightness-110 font-sans text-xs tracking-widest uppercase font-black py-4.5 rounded-xl transition-all duration-300 shadow-xl shadow-gold-500/15 active:scale-[0.99] cursor-pointer"
                  >
                    Confirm Private Booking Slot
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Area: My Active Local Reservations (Right side) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-dark-950/60 rounded-3xl border border-gold-500/10 p-6 sm:p-8 shadow-2xl relative">
              <h3 className="font-serif text-lg font-bold text-white tracking-wider uppercase mb-1 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-gold-500" />
                My Reservations
              </h3>
              <p className="font-sans text-[11px] text-gray-500 tracking-wide uppercase mb-6">
                Live sessions on this browser
              </p>

              {myReservations.length === 0 ? (
                <div className="py-12 px-4 rounded-2xl border border-dashed border-gold-500/5 text-center flex flex-col items-center">
                  <Scissors className="h-8 w-8 text-gold-500/20 mb-3" />
                  <p className="font-sans text-sm text-gray-400 font-semibold mb-1">No appointments yet</p>
                  <p className="font-sans text-xs text-gray-500 max-w-[200px] leading-normal">
                    Secure your custom grooming slot using the planner.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                  {myReservations.map((res) => (
                    <div 
                      key={res.id}
                      className="p-4 rounded-2xl bg-dark-900 border border-gold-500/10 hover:border-gold-500/25 transition-all text-left relative overflow-hidden group"
                    >
                      {/* Left accent color band */}
                      <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-gold-500" />

                      {/* Header row with Delete */}
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <div>
                          <p className="text-[10px] font-bold text-gold-500 font-mono">{res.id}</p>
                          <h4 className="font-serif text-sm font-bold text-white uppercase mt-0.5">{res.serviceName}</h4>
                        </div>
                        <button
                          onClick={() => handleDeleteBooking(res.id)}
                          className="text-gray-500 hover:text-red-400 p-1 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                          aria-label="Cancel appointment"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Info lines */}
                      <div className="space-y-1 font-sans text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Stylist:</span>
                          <span className="text-gray-300 font-medium">{res.barberName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Scheduled:</span>
                          <span className="text-white font-semibold">{res.date} @ {res.time}</span>
                        </div>
                        <div className="flex justify-between border-t border-gold-500/5 pt-2 mt-2">
                          <span className="text-gray-400">Total:</span>
                          <span className="text-gold-500 font-bold">{res.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Contact Quick Card */}
            <div className="bg-gradient-to-br from-gold-500/10 to-transparent rounded-3xl border border-gold-500/10 p-6 shadow-2xl flex flex-col justify-between items-start text-left relative overflow-hidden">
              <div className="absolute -right-12 -bottom-12 h-32 w-32 rounded-full border border-gold-500/5 pointer-events-none" />
              
              <h4 className="font-serif text-md font-bold text-white tracking-wider uppercase mb-1">
                Direct Hotline Concierge
              </h4>
              <p className="font-sans text-xs text-gray-400 leading-normal mb-5">
                Have last-minute modifications or planning an entourage? Reach out instantly.
              </p>
              
              <a
                href="tel:09905887667"
                className="inline-flex items-center gap-2 text-xs font-bold font-sans uppercase tracking-widest text-gold-500 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 animate-bounce" />
                Call +91 99058 87667
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
