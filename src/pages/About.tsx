import React from 'react';
import { Star, ShieldCheck, Heart, Sparkles, Award } from 'lucide-react';
import type { Stylist } from '../types';

interface AboutProps {
  stylists: Stylist[];
}

export const About: React.FC<AboutProps> = ({ stylists }) => {
  return (
    <div className="space-y-20 pb-20 animate-fade-in">

      {/* Brand Introduction Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left: Brand Description (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.25em] text-lux-pink-dark font-extrabold block">Our Heritage</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-800 leading-tight">Welcome to R'Élégance Parlour</h2>
              <div className="w-16 h-[2px] bg-lux-gold mt-2" />
            </div>

            <div className="space-y-4 text-sm text-slate-500 font-light leading-relaxed">
              <p>
                Founded in 2018 in the heart of Beverly Hills, R'Élégance was born out of a desire to create a holistic beauty sanctuary. We believed that personal grooming shouldn't be a rushed chore, but a deeply therapeutic ritual.
              </p>
              <p>
                Over the years, we have handpicked elite aesthetic practitioners, colorists, and nail designers from across Europe and the Americas. By combining their specialized techniques with premium organic, chemical-free solutions, we deliver high-performance treatments that prioritize your long-term cellular health.
              </p>
              <p>
                Every detail, from the ambient soft-pink acoustics to the hand-carved salt stones and fresh botanical teas, is curated to dissolve the stress of modern living the moment you walk through our doors.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-rose-100/50">
              <div>
                <span className="font-serif text-3xl font-black text-lux-pink-dark block">8,000+</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Happy Patrons Served</span>
              </div>
              <div>
                <span className="font-serif text-3xl font-black text-lux-green-dark block">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Cruelty-Free Organic Products</span>
              </div>
            </div>
          </div>

          {/* Right: Elegant Image Layout (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-lux-gold rounded-2xl z-0" />
            <div className="rounded-2xl overflow-hidden shadow-xl relative z-10 h-[450px]">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"
                alt="Luxury salon interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-gradient-to-b from-transparent via-lux-green-light/45 to-transparent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-lux-green-dark font-extrabold block">Our Values</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800">The Pillars of R'Élégance</h2>
            <div className="w-16 h-[2px] bg-lux-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Value 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
              <ShieldCheck className="w-8 h-8 text-lux-green-dark" />
              <h4 className="font-serif font-bold text-slate-800">Safe Care</h4>
              <p className="text-xs text-slate-500 font-light leading-relaxed">
                Hospital-grade autoclave sterilizations on all equipment. We guarantee clean, hygienic, and safe practices across all grooming.
              </p>
            </div>
            {/* Value 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
              <Heart className="w-8 h-8 text-lux-pink-dark" />
              <h4 className="font-serif font-bold text-slate-800">Botanical Power</h4>
              <p className="text-xs text-slate-500 font-light leading-relaxed">
                We select premium biological, mineral-rich compounds. Zero toxic formaldehyde in nails, zero ammonia in hair dyes.
              </p>
            </div>
            {/* Value 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
              <Sparkles className="w-8 h-8 text-lux-gold-dark" />
              <h4 className="font-serif font-bold text-slate-800">Artisan Finish</h4>
              <p className="text-xs text-slate-500 font-light leading-relaxed">
                Bespoke designs customized for you. We take the time to map treatments to your facial symmetry and structure.
              </p>
            </div>
            {/* Value 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
              <Award className="w-8 h-8 text-lux-green-dark" />
              <h4 className="font-serif font-bold text-slate-800">Elite Experts</h4>
              <p className="text-xs text-slate-500 font-light leading-relaxed">
                Our specialists undergo continuous elite training in Rome and Paris to keep abreast of advanced care methods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Profiles Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-lux-pink-dark font-extrabold block">Meet the Artists</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800">Our Master Specialists</h2>
          <p className="text-sm text-slate-500 font-light max-w-xl mx-auto leading-relaxed mt-2">
            Highly trained specialists with international experience, dedicated to bringing your unique aesthetic visions to life.
          </p>
          <div className="w-16 h-[2px] bg-lux-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stylists.map((stylist) => (
            <div
              key={stylist.id}
              className="bg-white rounded-2xl border border-rose-100/40 shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-lg hover:border-lux-pink/30 transition-all duration-300"
            >
              {/* Image */}
              <div className="h-72 overflow-hidden relative">
                <img
                  src={stylist.image}
                  alt={stylist.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-amber-500 border border-rose-50 flex items-center gap-0.5 shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {stylist.rating} Rating
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-slate-800 group-hover:text-lux-pink-dark transition-colors">{stylist.name}</h3>
                  <p className="text-xs text-lux-green-dark uppercase font-semibold tracking-wider">{stylist.role}</p>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">{stylist.bio}</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-50">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Specialties:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {stylist.specialties.map((spec, idx) => (
                      <span
                        key={idx}
                        className="bg-lux-pink-light text-lux-pink-dark text-[9px] px-2 py-0.5 rounded-full font-semibold"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
