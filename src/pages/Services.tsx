import React, { useState } from 'react';
import { Search, Clock, Sparkles } from 'lucide-react';
import type { Service } from '../types';

interface ServicesProps {
  services: Service[];
  onOpenBooking: (serviceId?: string) => void;
  onViewService: (serviceId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({
  services,
  onOpenBooking,
  onViewService
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Hair' | 'Skin' | 'Nails' | 'Makeup' | 'Spa'>('All');

  const categories: ('All' | 'Hair' | 'Skin' | 'Nails' | 'Makeup' | 'Spa')[] = [
    'All', 'Hair', 'Skin', 'Nails', 'Makeup', 'Spa'
  ];

  // Filter logic
  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fade-in">
      
      {/* Intro Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.25em] text-lux-pink-dark font-extrabold block">Our Treatment Catalog</span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800">Indulge in Premium Care</h2>
        <p className="text-sm text-slate-500 font-light leading-relaxed">
          From revitalizing chemical peels to organic hair coloring, explore our bespoke treatments designed to bring out your inner radiance.
        </p>
        <div className="w-16 h-[2px] bg-lux-gold mx-auto" />
      </div>

      {/* Filter and Search Bar Container */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-rose-100/40 shadow-sm">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 order-2 md:order-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-lux-green-dark text-white shadow-sm font-bold'
                  : 'bg-slate-50/50 hover:bg-lux-pink-light/50 border border-slate-100 text-slate-600'
              }`}
            >
              {category === 'All' ? 'All Treatments' : `${category} Care`}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-80 order-1 md:order-2">
          <input 
            type="text"
            placeholder="Search treatments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-100 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark shadow-inner"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        </div>

      </div>

      {/* Services Grid */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl border border-rose-100/40 shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-xl hover:border-lux-pink/40 transition-all duration-300"
            >
              {/* Image */}
              <div className="h-56 overflow-hidden relative">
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
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {item.duration} Mins
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5">
                      <Sparkles className="w-3 h-3 text-lux-gold" /> Premium Organic
                    </span>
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
      ) : (
        /* Empty search state */
        <div className="text-center py-16 bg-white/55 backdrop-blur-md rounded-3xl border border-rose-100/50 max-w-md mx-auto space-y-4">
          <p className="text-slate-400 text-sm">No treatments matching your query could be found.</p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="text-xs uppercase tracking-wider font-bold text-lux-pink-dark hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}

    </div>
  );
};
