import React from 'react';
import { ArrowLeft, Clock, Calendar, ShieldCheck, Heart, Check } from 'lucide-react';
import type { Service } from '../types';

interface ServiceDetailProps {
  serviceId: string;
  services: Service[];
  onBack: () => void;
  onOpenBooking: (serviceId: string) => void;
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({
  serviceId,
  services,
  onBack,
  onOpenBooking
}) => {
  const service = services.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-slate-500">Treatment details could not be found.</p>
        <button 
          onClick={onBack}
          className="text-xs uppercase tracking-widest font-bold text-lux-pink-dark flex items-center gap-1 mx-auto"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Services
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fade-in">
      
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="text-xs uppercase tracking-widest font-bold text-slate-500 hover:text-lux-pink-dark flex items-center gap-1.5 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" /> Back to Services
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Image and Key Booking Stats (4 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-rose-100/40 shadow-md h-96 relative">
            <img 
              src={service.image} 
              alt={service.name} 
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-lux-pink-dark px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-rose-100">
              {service.category} Treatment
            </span>
          </div>

          <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-rose-100/40 shadow-sm space-y-5">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Treatment Pricing</span>
              <span className="font-serif text-3xl font-extrabold text-lux-pink-dark">${service.price}</span>
            </div>
            
            <div className="space-y-3.5 text-sm text-slate-600 font-light">
              <div className="flex justify-between">
                <span className="flex items-center gap-1.5 font-medium"><Clock className="w-4.5 h-4.5 text-slate-400" /> Duration</span>
                <span className="font-semibold text-slate-800">{service.duration} Minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1.5 font-medium"><ShieldCheck className="w-4.5 h-4.5 text-slate-400" /> Protocol</span>
                <span className="font-semibold text-slate-800">100% Sterile Sanitized</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1.5 font-medium"><Heart className="w-4.5 h-4.5 text-slate-400" /> Materials</span>
                <span className="font-semibold text-lux-green-dark">Premium Organic Vegan</span>
              </div>
            </div>

            <button
              onClick={() => onOpenBooking(service.id)}
              className="w-full text-center py-4 bg-lux-green-dark text-white rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-lux-green-dark/95 shadow-md active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book This Treatment
            </button>
          </div>
        </div>

        {/* Right Column: Descriptions, Benefits, and Procedures (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Header */}
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-lux-pink-dark font-extrabold block">{service.category} Spa Ritual</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800 leading-tight">{service.name}</h1>
            <div className="w-16 h-[2px] bg-lux-gold" />
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-800">Treatment Overview</h3>
            <p className="text-sm text-slate-500 font-light leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-800">Key Benefits</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-500 font-light">
                  <div className="w-5 h-5 bg-lux-pink-light rounded-full border border-rose-100 flex items-center justify-center text-lux-pink-dark shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Procedure */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-800">What to Expect (Procedure Steps)</h3>
            <div className="space-y-3">
              {service.procedure.map((step, idx) => (
                <div key={idx} className="flex gap-4 p-3.5 rounded-xl border border-slate-100/50 bg-white/50 backdrop-blur-xs">
                  <div className="w-8 h-8 rounded-full bg-lux-green-light border border-emerald-100 flex items-center justify-center font-bold text-xs text-lux-green-dark shrink-0">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-800 leading-tight">
                      {step.split(':')[0]}
                    </p>
                    {step.split(':')[1] && (
                      <p className="text-xs text-slate-500 font-light leading-relaxed">
                        {step.split(':')[1].trim()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-800">Pre-Treatment & Post-Treatment Care</h3>
            <div className="p-4 bg-amber-50/20 rounded-xl border border-amber-200/20 text-xs text-slate-500 leading-relaxed font-light space-y-2">
              <p>
                <strong className="text-slate-700">Pre-Care:</strong> Please arrive 10 minutes before your scheduled appointment to enjoy a hot tea and relax in the lounge. Avoid strong retinoids or direct sun exposure for 48 hours prior to skincare facials.
              </p>
              <p>
                <strong className="text-slate-700">Post-Care:</strong> Keep skin hydrated and avoid immediate heavy sweating or makeup for 12 hours. Apply mineral SPF daily.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
