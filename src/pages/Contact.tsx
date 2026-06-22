import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import type { ContactMessage } from '../types';

interface ContactProps {
  onSendMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt'>) => void;
}

export const Contact: React.FC<ContactProps> = ({ onSendMessage }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('General Inquiry');

  // States
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Please enter a valid email';
    }
    if (!phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{8,15}$/.test(phone)) {
      errs.phone = 'Please enter a valid phone number';
    }
    if (!message.trim()) errs.message = 'Please enter a message';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Call state callback
    onSendMessage({
      name,
      email,
      phone,
      message: `[Subject: ${subject}] ${message}`
    });

    // Clear and show success
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubject('General Inquiry');
    setErrors({});
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">

      {/* Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.25em] text-lux-pink-dark font-extrabold block">Connect With Us</span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800">Visit Our Sanctuary</h2>
        <p className="text-sm text-slate-500 font-light leading-relaxed">
          Have questions about our treatments or booking options? Reach out to our concierge desk, or drop us a note below.
        </p>
        <div className="w-16 h-[2px] bg-lux-gold mx-auto" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left Column: Form (7 cols) */}
        <div className="lg:col-span-7 bg-white/70 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-rose-100/40 shadow-sm space-y-6">
          <div className="border-b border-rose-100/50 pb-4">
            <h3 className="font-serif text-xl font-bold text-slate-800">Send an Inquiry</h3>
            <p className="text-xs text-slate-400 font-light mt-1">Our customer experience team responds within 2 business hours.</p>
          </div>

          {showSuccess && (
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-600 flex items-center gap-3 animate-fade-in text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Your message has been sent successfully! We will contact you soon.</span>
            </div>
          )}  

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1.5">Full Name *</label>
                <input
                  type="text"
                  placeholder="Enter your name "
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full bg-white border rounded-xl px-4 py-2.5 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark ${errors.name ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200'
                    }`}
                />
                {errors.name && <p className="text-xs text-rose-500 mt-1 font-medium">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1.5">Email Address *</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full bg-white border rounded-xl px-4 py-2.5 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark ${errors.email ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200'
                    }`}
                />
                {errors.email && <p className="text-xs text-rose-500 mt-1 font-medium">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Phone */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full bg-white border rounded-xl px-4 py-2.5 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark ${errors.phone ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200'
                    }`}
                />
                {errors.phone && <p className="text-xs text-rose-500 mt-1 font-medium">{errors.phone}</p>}
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs uppwiderercase tracking- text-slate-500 font-semibold mb-1.5">Reason for Inquiry</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark font-medium text-slate-700"
                >
                  <option>General Inquiry</option>
                  <option>Bridal packages</option>
                  <option>Group spa bookings</option>
                  <option>Product partnership</option>
                  <option>Work with R'Élégance</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1.5">Message / Special Requests *</label>
              <textarea
                rows={5}
                placeholder="Write your request here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`w-full bg-white border rounded-xl px-4 py-2.5 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark ${errors.message ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200'
                  }`}
              />
              {errors.message && <p className="text-xs text-rose-500 mt-1 font-medium">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto gold-gradient text-white px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-bold hover:shadow-lg hover:shadow-lux-gold/25 hover:scale-[1.02] active:scale-95 transition-all duration-300 border border-lux-gold-dark/20 flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" /> Send Message
            </button>
          </form>
        </div>

        {/* Right Column: Physical Details & Map (5 cols) */}
        <div className="lg:col-span-5 space-y-6">

          {/* Contacts Block */}
          <div className="bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-rose-100/40 shadow-sm space-y-5">
            <h4 className="font-serif text-lg font-bold text-slate-800 border-b border-rose-100 pb-2">Salon Concierge</h4>

            <div className="space-y-4 text-sm font-light text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-lux-pink-dark shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800 text-xs uppercase tracking-wider">Address</p>
                  <p className="mt-0.5">Karaikudi, Tamilnadu</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-lux-green-dark shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800 text-xs uppercase tracking-wider">Call Concierge</p>
                  <p className="mt-0.5">91+ 9876543210</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-lux-pink-dark shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800 text-xs uppercase tracking-wider">Email Inquiry</p>
                  <p className="mt-0.5">rufi@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
 {/* <div className="absolute inset-x-0 bottom-0 bg-slate-900/80 backdrop-blur-xs p-4 flex justify-between items-center text-xs text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
              <span className="font-light text-slate-300">Open in Navigation Maps</span>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="text-lux-pink font-semibold hover:underline flex items-center gap-0.5"
              >
                Directions →
              </a>
            </div> */}
          {/* Map Card */}
          <div className="bg-white/70 rounded-3xl border border-rose-100/40 overflow-hidden shadow-sm h-64 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31426.881726713556!2d78.76115450370953!3d10.069541862508782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b005d8b08de4f3b%3A0x1f24fc0ab84584f8!2sKaraikudi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1781247679286!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="R'Élégance Location Map"
            />
          </div>

        </div>

      </div>

    </div>
  );
};
