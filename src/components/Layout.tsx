import React, { useState } from 'react';
import { Menu, X, Phone, Calendar, Clock, MapPin, Sparkles, Heart, Mail } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },

  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    window.location.hash = `#/${tabId}`;
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Notification Bar */}
      <div className="bg-lux-green-dark text-white text-xs py-2 px-4 text-center font-medium tracking-wider flex justify-center items-center gap-6">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3 h-3" /> Mon - Sat: 9:00 AM - 8:00 PM | Sun: 10:00 AM - 6:00 PM
        </span>
        <span className="hidden md:flex items-center gap-1.5">
          <Phone className="w-3 h-3" /> Call Us: +91 98765 43210
        </span>
        <span className="hidden lg:flex items-center gap-1.5">
          <MapPin className="w-3 h-3" /> Karaikudi, Tamilnadu
        </span>
      </div>

      {/* Main Glass Header */}
      <header className="sticky top-0 z-40 glass-panel shadow-sm border-b border-rose-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => handleNavClick('home')}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-lux-pink via-white to-lux-green flex items-center justify-center border border-amber-300/40 shadow-inner group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-5 h-5 text-lux-gold" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold tracking-wide text-slate-800 leading-none group-hover:text-lux-pink-dark transition-colors duration-300">
                  R'Élégance
                </h1>
                <p className="text-[9px] uppercase tracking-[0.25em] text-lux-green-dark font-semibold">
                  Luxury Parlour & Spa
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 lg:space-x-10 items-center">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 relative py-2 ${activeTab === item.id
                      ? 'text-lux-pink-dark font-semibold'
                      : 'text-slate-600 hover:text-lux-green-dark'
                    }`}
                >
                  {item.label}
                  {activeTab === item.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-lux-pink-dark rounded-full animate-scale-up" />
                  )}
                </button>
              ))}
            </nav>

            {/* CTA Book Button */}
            <div className="hidden md:flex items-center">
              <button
                onClick={onOpenBooking}
                className="gold-gradient text-white px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:shadow-lg hover:shadow-lux-gold/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 border border-lux-gold-dark/20"
              >
                <Calendar className="w-3.5 h-3.5" /> Book Appointment
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-lux-pink-dark focus:outline-none p-2 rounded-lg"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-rose-100 shadow-xl py-6 px-4 animate-fade-in z-50">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-base font-medium py-2 px-3 rounded-lg transition-colors duration-200 ${activeTab === item.id
                      ? 'bg-lux-pink-light text-lux-pink-dark font-bold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-lux-green-dark'
                    }`}
                >
                  {item.label}
                </button>
              ))}
              <hr className="border-rose-100" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="gold-gradient text-white text-center py-3 rounded-xl text-sm uppercase tracking-wider font-semibold shadow-md active:scale-95 transition-transform"
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Body */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t-2 border-lux-gold/20 pt-16 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

            {/* Salon Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-lux-pink to-lux-green flex items-center justify-center border border-lux-gold">
                  <Sparkles className="w-4 h-4 text-lux-gold-dark" />
                </div>
                <span className="font-serif text-xl font-bold tracking-wider text-white">R'Élégance</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                Indulge in a world of luxury and elegance. Our expert beauticians and state-of-the-art treatments are designed to revive your natural radiance and soothe your mind.
              </p>
              <div className="flex items-center gap-2 pt-2">
                <Heart className="w-4 h-4 text-lux-pink-dark animate-pulse" />
                <span className="text-xs tracking-wider uppercase text-lux-pink-dark font-semibold">Your luxury haven</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-6 font-serif">Quick Navigation</h3>
              <ul className="space-y-3.5 text-sm">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className="hover:text-lux-pink transition-colors duration-200 text-slate-400 hover:translate-x-1 transition-transform inline-flex items-center gap-1.5"
                    >
                      <span>•</span> {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Operating Hours */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-6 font-serif">Hours of Operation</h3>
              <ul className="space-y-3 text-sm text-slate-400 font-light">
                <li className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span>Monday - Friday</span>
                  <span className="text-white font-medium">9:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span>Saturday</span>
                  <span className="text-white font-medium">9:00 AM - 7:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span>Sunday</span>
                  <span className="text-white font-medium">10:00 AM - 6:00 PM</span>
                </li>
                {/* <li className="flex justify-between text-lux-pink-dark font-medium pt-1">
                  <span>Holidays</span>
                  <span>Closed</span>
                </li> */}
              </ul>
            </div>

            {/* Contact details */}
            <div className="space-y-4 text-sm text-slate-400 font-light">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-2 font-serif">Get in Touch</h3>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-lux-gold shrink-0 mt-0.5" />
                <span>Karaikudi</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-lux-gold shrink-0" />
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className='w-4 h-4 text-lux-gold '/>
                <span className=" hover:underline hover:text-lux-pink cursor-pointer">rufi@gmail.com</span>
              </p>
            </div>

          </div>

          <hr className="border-slate-800 my-8" />

          {/* Bottom Footer */}
          <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
            <p>© {new Date().getFullYear()} R'Élégance Parlour. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-lux-pink transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-lux-pink transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-lux-pink transition-colors">Safety Protocols</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
