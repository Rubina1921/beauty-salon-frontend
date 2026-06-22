import React, { useState } from 'react';
import { X, Calendar, Clock, User, CheckCircle2, ChevronRight, ChevronLeft, ShieldCheck, Tag, Sparkles } from 'lucide-react';
import type { Service, Stylist, Appointment } from '../types';

interface BookingWizardProps {
  services: Service[];
  stylists: Stylist[];
  onClose: () => void;
  onBookAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => Appointment;
  initialServiceId?: string;
}

export const BookingWizard: React.FC<BookingWizardProps> = ({
  services,
  stylists,
  onClose,
  onBookAppointment,
  initialServiceId
}) => {
  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId || services[0]?.id || '');
  const [selectedStylistId, setSelectedStylistId] = useState(stylists[0]?.id || '');
  const [date, setDate] = useState(() => {
    // default to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('10:30 AM');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  
  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  // Successful Booking state
  const [successBooking, setSuccessBooking] = useState<Appointment | null>(null);

  const selectedService = services.find(s => s.id === selectedServiceId);
  const selectedStylist = stylists.find(s => s.id === selectedStylistId);

  const timeSlots = [
    '09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'
  ];

  const handleNext = () => {
    if (step === 3) {
      // Validate customer details before going to summary
      const errs: { [key: string]: string } = {};
      if (!name.trim()) errs.name = 'Full name is required';
      if (!email.trim()) {
        errs.email = 'Email address is required';
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        errs.email = 'Invalid email address';
      }
      if (!phone.trim()) {
        errs.phone = 'Mobile number is required';
      } else if (!/^\+?[\d\s-]{8,15}$/.test(phone)) {
        errs.phone = 'Please enter a valid phone number';
      }
      
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        return;
      } else {
        setErrors({});
      }
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleConfirmBooking = () => {
    if (!selectedServiceId || !selectedStylistId) return;
    
    const bookedAppt = onBookAppointment({
      customerName: name,
      email,
      phone,
      serviceId: selectedServiceId,
      stylistId: selectedStylistId,
      date,
      time: timeSlot,
      notes: notes.trim() ? notes : undefined
    });
    
    setSuccessBooking(bookedAppt);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300">
      {/* Modal Card container */}
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-rose-100 overflow-hidden animate-scale-up glass-panel-pink max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-lux-pink/40 to-lux-green/30 border-b border-rose-100 flex justify-between items-center shrink-0">
          <div>
            <h2 className="font-serif text-xl font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-lux-gold" />
              {successBooking ? 'Booking Confirmed!' : 'Schedule Luxury Session'}
            </h2>
            {!successBooking && (
              <p className="text-xs text-slate-500 font-light mt-0.5">Step {step} of 4: Fill in your details</p>
            )}
          </div>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-lux-pink-dark hover:bg-white/60 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5.5 h-5.5" />
          </button>
        </div>

        {/* Steps Progress Tracker */}
        {!successBooking && (
          <div className="bg-white/40 px-6 py-3 border-b border-rose-100/50 flex justify-between text-xs font-semibold tracking-wider text-slate-400 shrink-0">
            <span className={step >= 1 ? 'text-lux-pink-dark font-bold' : ''}>1. Treatment</span>
            <span className={step >= 2 ? 'text-lux-pink-dark font-bold' : ''}>2. Stylist & Time</span>
            <span className={step >= 3 ? 'text-lux-pink-dark font-bold' : ''}>3. Personal Details</span>
            <span className={step >= 4 ? 'text-lux-pink-dark font-bold' : ''}>4. Confirm</span>
          </div>
        )}

        {/* Scrollable Body Content */}
        <div className="p-6 overflow-y-auto flex-grow">
          {successBooking ? (
            /* Booking Confirmation Card */
            <div className="text-center py-6 space-y-5 animate-fade-in">
              <div className="w-16 h-16 bg-emerald-50 rounded-full border border-emerald-200 flex items-center justify-center mx-auto text-emerald-500 shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-800">Your appointment is scheduled!</h3>
                <p className="text-sm text-slate-500 font-light mt-1">We've sent a luxury invitation card to your email address.</p>
              </div>
              
              <div className="max-w-md mx-auto bg-white/75 rounded-xl border border-rose-100 p-5 shadow-sm space-y-4 text-left">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <span className="text-xs text-slate-400 uppercase tracking-widest">Booking Code</span>
                  <span className="text-sm font-mono font-bold text-lux-gold-dark">{successBooking.id}</span>
                </div>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Guest Name:</span>
                    <span className="font-semibold text-slate-800">{successBooking.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Service:</span>
                    <span className="font-semibold text-slate-800">{selectedService?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Stylist:</span>
                    <span className="font-semibold text-slate-800">{selectedStylist?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Date:</span>
                    <span className="font-semibold text-slate-800">
                      {new Date(successBooking.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Time:</span>
                    <span className="font-semibold text-slate-800">{successBooking.time}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-2 font-serif text-base">
                    <span className="text-slate-700 font-bold">Total Price:</span>
                    <span className="font-extrabold text-lux-pink-dark">${selectedService?.price}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 max-w-sm mx-auto flex items-center justify-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-lux-green-dark" />
                <span>Reschedule or cancel up to 24 hours prior without fee.</span>
              </div>
            </div>
          ) : (
            /* Multi-step scheduler form */
            <div className="space-y-4">
              {step === 1 && (
                /* Step 1: Select Service */
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-2 border-b border-rose-100 pb-2">
                    <Tag className="w-5 h-5 text-lux-green-dark" />
                    <h3 className="font-serif text-lg font-bold text-slate-800">Select Treatment Type</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3.5">
                    {services.map((item) => (
                      <label 
                        key={item.id} 
                        className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer hover:border-lux-pink transition-all duration-200 ${
                          selectedServiceId === item.id 
                            ? 'bg-lux-pink-light/50 border-lux-pink ring-1 ring-lux-pink-dark/20' 
                            : 'bg-white/80 border-slate-100'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name="service" 
                          value={item.id}
                          checked={selectedServiceId === item.id}
                          onChange={() => setSelectedServiceId(item.id)}
                          className="mt-1 h-4.5 w-4.5 text-lux-pink-dark border-slate-300 focus:ring-lux-pink-dark"
                        />
                        <div className="flex-grow">
                          <div className="flex justify-between items-center">
                            <span className="font-serif font-bold text-slate-800 text-base">{item.name}</span>
                            <span className="font-bold text-lux-pink-dark font-mono">${item.price}</span>
                          </div>
                          <p className="text-xs text-slate-500 font-light mt-1 line-clamp-1">{item.description}</p>
                          <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-400 font-semibold tracking-wide">
                            <span className="bg-lux-green-light text-lux-green-dark px-2 py-0.5 rounded-full uppercase">{item.category}</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" /> {item.duration} Min
                            </span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                /* Step 2: Stylist & Schedule */
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Select Stylist */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 border-b border-rose-100 pb-2">
                      <User className="w-5 h-5 text-lux-green-dark" />
                      <h3 className="font-serif text-lg font-bold text-slate-800">Choose Specialist</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {stylists.map((stylist) => (
                        <label 
                          key={stylist.id}
                          className={`flex items-center gap-3.5 p-3 rounded-xl border cursor-pointer hover:border-lux-green transition-all duration-200 ${
                            selectedStylistId === stylist.id 
                              ? 'bg-lux-green-light/40 border-lux-green ring-1 ring-lux-green-dark/20' 
                              : 'bg-white/80 border-slate-100'
                          }`}
                        >
                          <input 
                            type="radio" 
                            name="stylist" 
                            value={stylist.id}
                            checked={selectedStylistId === stylist.id}
                            onChange={() => setSelectedStylistId(stylist.id)}
                            className="sr-only"
                          />
                          <img 
                            src={stylist.image} 
                            alt={stylist.name} 
                            className="w-12 h-12 rounded-full object-cover border border-slate-200"
                          />
                          <div>
                            <p className="text-sm font-bold text-slate-800 leading-tight">{stylist.name}</p>
                            <p className="text-[10px] text-slate-400 font-light leading-snug">{stylist.role}</p>
                            <p className="text-[10px] text-amber-500 font-semibold mt-0.5">★ {stylist.rating}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Pick Date and Time */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-rose-100 pb-2">
                      <Calendar className="w-5 h-5 text-lux-green-dark" />
                      <h3 className="font-serif text-lg font-bold text-slate-800">Select Date & Time</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Datepicker */}
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Select Date</label>
                        <input 
                          type="date"
                          value={date}
                          min={new Date(Date.now() + 86400000).toISOString().split('T')[0]} // from tomorrow
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
                        />
                      </div>
                      
                      {/* Time Slots Grid */}
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Available Slots</label>
                        <div className="grid grid-cols-3 gap-2">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTimeSlot(slot)}
                              className={`py-2 text-xs rounded-xl font-medium border text-center transition-all ${
                                timeSlot === slot 
                                  ? 'bg-lux-pink-dark text-white border-lux-pink-dark font-semibold shadow-sm' 
                                  : 'bg-white border-slate-100 text-slate-600 hover:border-lux-pink hover:bg-lux-pink-light/30'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {step === 3 && (
                /* Step 3: Contact Info Form */
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-2 border-b border-rose-100 pb-2">
                    <User className="w-5 h-5 text-lux-green-dark" />
                    <h3 className="font-serif text-lg font-bold text-slate-800">Your Contact Details</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4.5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1.5">Full Name *</label>
                      <input 
                        type="text"
                        placeholder="Charlotte Sterling"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full bg-white border rounded-xl px-4 py-3 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark ${
                          errors.name ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-rose-500 mt-1 font-medium">{errors.name}</p>}
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1.5">Email Address *</label>
                        <input 
                          type="email"
                          placeholder="charlotte@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={`w-full bg-white border rounded-xl px-4 py-3 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark ${
                            errors.email ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200'
                          }`}
                        />
                        {errors.email && <p className="text-xs text-rose-500 mt-1 font-medium">{errors.email}</p>}
                      </div>
                      
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1.5">Mobile Number *</label>
                        <input 
                          type="tel"
                          placeholder="(555) 019-2834"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={`w-full bg-white border rounded-xl px-4 py-3 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark ${
                            errors.phone ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200'
                          }`}
                        />
                        {errors.phone && <p className="text-xs text-rose-500 mt-1 font-medium">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1.5">Special Requests / Notes (Optional)</label>
                      <textarea 
                        rows={3}
                        placeholder="Please note any allergies or specific styling preferences here..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                /* Step 4: Summary Confirm */
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-2 border-b border-rose-100 pb-2">
                    <ShieldCheck className="w-5 h-5 text-lux-green-dark" />
                    <h3 className="font-serif text-lg font-bold text-slate-800">Verify & Schedule Session</h3>
                  </div>

                  <div className="bg-lux-pink-light/40 rounded-xl p-5 border border-rose-100 space-y-4">
                    <h4 className="font-serif font-bold text-slate-800 border-b border-rose-100 pb-2 text-base">Appointment Breakdown</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">Selected Service</span>
                        <span className="font-semibold text-slate-800">{selectedService?.name}</span>
                        <span className="block text-xs text-slate-500 font-light mt-0.5">{selectedService?.duration} Min treatment</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">Service Category</span>
                        <span className="font-semibold text-lux-green-dark uppercase text-xs">{selectedService?.category} Care</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">Specialist</span>
                        <span className="font-semibold text-slate-800">{selectedStylist?.name}</span>
                        <span className="block text-xs text-slate-500 font-light mt-0.5">{selectedStylist?.role}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">Scheduled Time</span>
                        <span className="font-semibold text-slate-800">
                          {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at {timeSlot}
                        </span>
                      </div>
                    </div>
                    
                    <div className="border-t border-rose-100 pt-3 flex justify-between items-center">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">Price Due on Service</span>
                        <span className="text-xs text-slate-400 font-light">Taxes & tips are calculated at parlor.</span>
                      </div>
                      <span className="font-serif text-2xl font-black text-lux-pink-dark">${selectedService?.price}</span>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-xl border border-slate-100 p-4 space-y-2.5 text-xs text-slate-500">
                    <p className="font-bold text-slate-700">Guest Information:</p>
                    <p>Name: <span className="font-semibold text-slate-800">{name}</span></p>
                    <p>Contact: <span className="font-semibold text-slate-800">{phone} | {email}</span></p>
                    {notes && <p className="italic">Note: "{notes}"</p>}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center shrink-0">
          {successBooking ? (
            <button
              onClick={onClose}
              className="w-full text-center py-3 bg-slate-800 text-white rounded-xl text-xs uppercase tracking-widest font-semibold hover:bg-slate-900 transition-colors"
            >
              Back to Browsing
            </button>
          ) : (
            <>
              {step > 1 ? (
                <button
                  onClick={handleBack}
                  className="flex items-center gap-1 text-slate-500 hover:text-lux-pink-dark font-medium text-sm py-2 px-3 hover:bg-slate-100/60 rounded-xl transition-colors"
                >
                  <ChevronLeft className="w-4.5 h-4.5" /> Back
                </button>
              ) : (
                <div />
              )}
              
              {step < 4 ? (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-1 bg-lux-green-dark text-white rounded-xl text-xs uppercase tracking-widest font-semibold py-2.5 px-6 hover:bg-lux-green-dark/95 shadow-md hover:shadow-lux-green/20 transition-all duration-300"
                >
                  Continue <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleConfirmBooking}
                  className="gold-gradient text-white rounded-xl text-xs uppercase tracking-widest font-bold py-3 px-8 hover:shadow-lg hover:shadow-lux-gold/20 hover:scale-105 active:scale-95 transition-all duration-300 border border-lux-gold-dark/20"
                >
                  Confirm Reservation
                </button>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  );
};
