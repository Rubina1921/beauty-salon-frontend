import React from 'react';
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Heart, Award, Star } from 'lucide-react';
import type { Service, Review } from '../types';

interface HomeProps {
  featuredServices: Service[];
  reviews: Review[];
  onOpenBooking: (serviceId?: string) => void;
  onViewService: (serviceId: string) => void;
  onChangeTab: (tab: string) => void;
}

export const Home: React.FC<HomeProps> = ({
  featuredServices,
  reviews,
  onOpenBooking,
  onViewService,
  onChangeTab
}) => {
  return (
    <div className="space-y-20 pb-20 animate-fade-in">

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 overflow-hidden border-b border-rose-100/50">

        {/* Soft Decorative Ambient Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-lux-pink/20 rounded-full blur-[100px] animate-float" />
          <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-lux-green/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
        </div>

        {/* Content Container */}
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8 px-4 py-12">

          {/* Sparkle badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-amber-200/50 shadow-sm animate-fade-in-up">
            <Sparkles className="w-3.5 h-3.5 text-lux-gold-dark" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-lux-gold-dark">
              Voted Best Luxury Spa & Parlour
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-800 leading-tight">
              Revitalize Your Natural <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lux-pink-dark via-lux-gold-dark to-lux-green-dark">
                Aura & Elegance
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-500 font-light leading-relaxed">
              Step into R'Élégance, a serene sanctuary designed to indulge your senses. Experience elite skincare, bespoke hairstyling, and restorative body rituals tailored for you.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto gold-gradient text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold hover:shadow-xl hover:shadow-lux-gold/25 hover:scale-105 active:scale-95 transition-all duration-300 border border-lux-gold-dark/20 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Appointment
            </button>
            <button
              onClick={() => onChangeTab('services')}
              className="w-full sm:w-auto bg-white/95 backdrop-blur-md text-slate-700 border border-rose-100 hover:border-lux-pink px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-lux-pink-light/40 transition-all duration-200 flex items-center justify-center gap-1.5"
            >
              Explore Services <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-16 border-t border-rose-100/50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-lux-green-dark" />
              <span>Sterile & Safe</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Heart className="w-5 h-5 text-lux-pink-dark" />
              <span>Organic Elixirs</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Award className="w-5 h-5 text-lux-gold-dark" />
              <span>Expert Stylists</span>
            </div>
          </div>

        </div>
      </section>

      {/* The Pillars of R'Élégance */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-lux-pink-dark font-extrabold block">Our Philosophy</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800">The Standards of Pure Luxury</h2>
          <div className="w-16 h-[2px] bg-lux-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="glass-panel-pink p-8 rounded-2xl border border-rose-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-rose-200/50 flex items-center justify-center text-lux-pink-dark shadow-sm">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-800">Bespoke Treatment</h3>
            <p className="text-sm text-slate-500 font-light leading-relaxed">
              We reject one-size-fits-all beauty. Every facial and haircut is mapped to your precise scalp, dermal condition, and facial structure for customized balance.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-panel p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/50 flex items-center justify-center text-lux-gold-dark shadow-sm">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-800">Organic Potions</h3>
            <p className="text-sm text-slate-500 font-light leading-relaxed">
              We color, moisturize, and scrub using premium certified organic formulations. No harsh parabens, sulfates, or chemical fumes inside our salon.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-panel-green p-8 rounded-2xl border border-emerald-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-emerald-200/50 flex items-center justify-center text-lux-green-dark shadow-sm">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-800">Private Sanctum</h3>
            <p className="text-sm text-slate-500 font-light leading-relaxed">
              Recline in single-room treatment suites with soundproof boundaries, customized aromatherapy diffusers, and plush lounge fabrics.
            </p>
          </div>

        </div>
      </section>

      {/* Featured Treatments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-end gap-4 mb-12">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-lux-green-dark font-extrabold block">Signature Treatments</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800">Featured Experiences</h2>
          </div>
          <button
            onClick={() => onChangeTab('services')}
            className="text-xs uppercase tracking-widest font-bold text-lux-pink-dark hover:text-lux-green-dark transition-colors inline-flex items-center gap-1 hover:translate-x-1 transition-transform"
          >
            Browse All Treatments <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredServices.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-rose-100/40 shadow-sm overflow-hidden flex flex-col group hover:shadow-xl hover:border-lux-pink/40 transition-all duration-300"
            >
              {/* Image */}
              <div className="h-64 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-lux-pink-dark px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-rose-100">
                  {item.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-lux-pink-dark transition-colors">
                      {item.name}
                    </h3>
                    <span className="font-mono font-bold text-lux-gold-dark text-base shrink-0 ml-2">${item.price}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-light leading-relaxed line-clamp-2">{item.description}</p>
                </div>

                <div className="space-y-3 pt-2">
                  {/* Stats */}
                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-semibold tracking-wide border-t border-slate-50 pt-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" /> {item.duration} Mins
                    </span>
                    <span>•</span>
                    <span>Hydration & Polish</span>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onViewService(item.id)}
                      className="py-2.5 text-center text-xs font-semibold text-slate-600 hover:text-lux-pink-dark border border-slate-100 hover:border-lux-pink rounded-xl bg-slate-50/50 hover:bg-lux-pink-light/30 transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => onOpenBooking(item.id)}
                      className="py-2.5 text-center text-xs font-semibold text-white bg-lux-green-dark hover:bg-lux-green-dark/90 rounded-xl shadow-sm transition-colors"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guest Reviews Section */}
      <section className="bg-gradient-to-b from-transparent via-lux-pink-light/30 to-transparent py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-lux-pink-dark font-extrabold block">Guest Experiences</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800">Praise From Our Patrons</h2>
            <div className="w-16 h-[2px] bg-lux-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-rose-100/50 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  {/* Stars */}
                  <div className="flex gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 font-light italic leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="border-t border-rose-50/50 pt-3 flex justify-between items-center text-[10px]">
                  <span className="font-bold text-slate-700">{rev.customerName}</span>
                  <span className="text-slate-400 font-medium">Verified Guest</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-lux-gold/20">
          {/* Cover background */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80")',
              filter: 'brightness(0.35) contrast(1.05)'
            }}
          />

          {/* Card Overlay Grid */}
          <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-24 text-center max-w-3xl mx-auto space-y-6">
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
              Escape to Serenity. <br />
              Secure Your Luxury Suite Today.
            </h2>
            <p className="text-sm sm:text-base text-slate-200 font-light leading-relaxed">
              Appointments fill quickly weeks in advance. Treat yourself or surprise a loved one with the premium salon experience you deserve.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => onOpenBooking()}
                className="gold-gradient text-white px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-bold hover:shadow-lg hover:shadow-lux-gold/30 hover:scale-105 active:scale-95 transition-all duration-300 border border-lux-gold-dark/20 flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5" /> Book Your Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

// Simple helper ChevronRight icon since it's locally referenced
const ChevronRight = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

const Clock = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
