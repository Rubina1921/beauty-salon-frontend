import React, { useState } from 'react';
import {
  TrendingUp, Calendar, CheckCircle2, AlertCircle, Edit, Trash,
  Search, Filter, PlusCircle, Check, X, ShieldAlert, Sparkles, Clock
} from 'lucide-react';
import type { Service, Appointment, Stylist } from '../types';

interface AdminDashboardProps {
  services: Service[];
  appointments: Appointment[];
  stylists: Stylist[];
  onUpdateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  onDeleteAppointment: (id: string) => void;
  onAddService: (service: Omit<Service, 'id'>) => void;
  onUpdateService: (id: string, service: Partial<Service>) => void;
  onDeleteService: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  services,
  appointments,
  stylists,
  onUpdateAppointmentStatus,
  onDeleteAppointment,
  onAddService,
  onUpdateService,
  onDeleteService
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'stats' | 'bookings' | 'services'>('stats');

  // Bookings list search and filters
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingFilterStatus, setBookingFilterStatus] = useState<string>('All');

  // Services catalog management states
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

  // Form states for adding/editing service
  const [srvName, setSrvName] = useState('');
  const [srvCategory, setSrvCategory] = useState<Service['category']>('Skin');
  const [srvPrice, setSrvPrice] = useState(100);
  const [srvDuration, setSrvDuration] = useState(60);
  const [srvDescription, setSrvDescription] = useState('');
  const [srvImage, setSrvImage] = useState('');
  const [srvBenefitsText, setSrvBenefitsText] = useState('');
  const [srvProcedureText, setSrvProcedureText] = useState('');

  // 1. Calculate Analytics Metrics
  const totalBookings = appointments.length;
  const pendingBookings = appointments.filter(a => a.status === 'Pending').length;
  const confirmedBookings = appointments.filter(a => a.status === 'Confirmed').length;
  const completedBookings = appointments.filter(a => a.status === 'Completed').length;

  // Revenue calculates based on Confirmed or Completed appointments
  const totalRevenue = appointments
    .filter(a => a.status === 'Confirmed' || a.status === 'Completed')
    .reduce((sum, appt) => {
      const srv = services.find(s => s.id === appt.serviceId);
      return sum + (srv?.price || 0);
    }, 0);

  // Average ticket price
  const activeBookingsCount = appointments.filter(a => a.status !== 'Cancelled').length;
  const averageTicket = activeBookingsCount > 0 ? Math.round(totalRevenue / activeBookingsCount) : 0;

  // Filtered Appointments list
  const filteredAppointments = appointments.filter(appt => {
    const srv = services.find(s => s.id === appt.serviceId);
    const matchesSearch = appt.customerName.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      appt.phone.includes(bookingSearch) ||
      (srv?.name || '').toLowerCase().includes(bookingSearch.toLowerCase());
    const matchesStatus = bookingFilterStatus === 'All' || appt.status === bookingFilterStatus;
    return matchesSearch && matchesStatus;
  });

  // 2. Services Modal Actions
  const handleOpenAddService = () => {
    setEditingServiceId(null);
    setSrvName('');
    setSrvCategory('Skin');
    setSrvPrice(100);
    setSrvDuration(60);
    setSrvDescription('');
    setSrvImage('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80');
    setSrvBenefitsText('Immediate glowing skin\nDeep pore extraction\nRelaxing massage');
    setSrvProcedureText('Steam Cleansing: Exfoliating facial peel\nExtraction: Warm vortex impurity suction\nNutrition: Antioxidant infusion');
    setIsServiceModalOpen(true);
  };

  const handleOpenEditService = (srv: Service) => {
    setEditingServiceId(srv.id);
    setSrvName(srv.name);
    setSrvCategory(srv.category);
    setSrvPrice(srv.price);
    setSrvDuration(srv.duration);
    setSrvDescription(srv.description);
    setSrvImage(srv.image);
    setSrvBenefitsText(srv.benefits.join('\n'));
    setSrvProcedureText(srv.procedure.join('\n'));
    setIsServiceModalOpen(true);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!srvName.trim() || !srvDescription.trim()) return;

    const benefits = srvBenefitsText.split('\n').map(b => b.trim()).filter(Boolean);
    const procedure = srvProcedureText.split('\n').map(p => p.trim()).filter(Boolean);

    const serviceData = {
      name: srvName,
      category: srvCategory,
      price: Number(srvPrice),
      duration: Number(srvDuration),
      description: srvDescription,
      image: srvImage || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
      benefits,
      procedure
    };

    if (editingServiceId) {
      onUpdateService(editingServiceId, serviceData);
    } else {
      onAddService(serviceData);
    }

    setIsServiceModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fade-in">

      {/* Console Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-rose-100/50 pb-6">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-800 flex items-center gap-2">
            <ShieldAlert className="w-8 h-8 text-lux-pink-dark" />
            R'Élégance Admin Console
          </h2>
          <p className="text-xs text-slate-500 font-light mt-1">Manage guest list appointments, financial records, and service portfolios.</p>
        </div>

        {/* Dashboard Nav Tabs */}
        <div className="flex gap-2 bg-white/70 backdrop-blur-md p-1.5 rounded-xl border border-rose-100/30 shadow-inner">
          <button
            onClick={() => setActiveSubTab('stats')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${activeSubTab === 'stats'
                ? 'bg-lux-pink-dark text-white font-bold'
                : 'text-slate-500 hover:text-lux-pink-dark'
              }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveSubTab('bookings')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${activeSubTab === 'bookings'
                ? 'bg-lux-pink-dark text-white font-bold'
                : 'text-slate-500 hover:text-lux-pink-dark'
              }`}
          >
            Bookings Queue ({appointments.filter(a => a.status === 'Pending').length})
          </button>
          <button
            onClick={() => setActiveSubTab('services')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${activeSubTab === 'services'
                ? 'bg-lux-pink-dark text-white font-bold'
                : 'text-slate-500 hover:text-lux-pink-dark'
              }`}
          >
            Services Catalog
          </button>
        </div>
      </div>

      {/* 3. Sub-Tab Content rendering */}
      {activeSubTab === 'stats' && (
        /* ================= OVERVIEW METRICS TAB ================= */
        <div className="space-y-8 animate-fade-in">
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Metric 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
              <div>
                <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">Total Bookings</span>
                <span className="text-3xl font-serif font-bold text-slate-800 mt-1 block">{totalBookings}</span>
                <span className="text-[10px] text-slate-400 font-light block mt-1">Life-time schedule</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-lux-pink-light flex items-center justify-center text-lux-pink-dark border border-rose-100">
                <Calendar className="w-6 h-6" />
              </div>
            </div>

            {/* Metric 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
              <div>
                <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">Est. Revenue</span>
                <span className="text-3xl font-serif font-extrabold text-lux-green-dark mt-1 block">${totalRevenue}</span>
                <span className="text-[10px] text-lux-green-dark font-medium block mt-1">Confirmed + Completed</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-lux-green-light flex items-center justify-center text-lux-green-dark border border-emerald-100">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            {/* Metric 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
              <div>
                <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">Awaiting Action</span>
                <span className="text-3xl font-serif font-bold text-amber-600 mt-1 block">{pendingBookings}</span>
                <span className="text-[10px] text-amber-600 font-semibold block mt-1">Pending approval</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 border border-amber-100">
                <AlertCircle className="w-6 h-6" />
              </div>
            </div>

            {/* Metric 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
              <div>
                <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">Avg. Ticket Cost</span>
                <span className="text-3xl font-serif font-bold text-lux-gold-dark mt-1 block">${averageTicket}</span>
                <span className="text-[10px] text-slate-400 font-light block mt-1">Per active treatment</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-50/20 flex items-center justify-center text-lux-gold border border-lux-gold/25">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>

          </div>

          {/* Charts Display */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* SVG Chart A: Revenue Flow */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div>
                <h4 className="font-serif font-bold text-slate-800 text-base">Annual Revenue Trend</h4>
                <p className="text-[10px] text-slate-400 font-light">Simulated performance tracking across quarters</p>
              </div>

              <div className="h-48 w-full border-b border-slate-100 relative">
                <svg className="w-full h-full" viewBox="0 0 400 120">
                  {/* Grid Lines */}
                  <line x1="0" y1="90" x2="400" y2="90" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1="60" x2="400" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1="30" x2="400" y2="30" stroke="#f1f5f9" strokeWidth="1" />

                  {/* Trend Area Gradient */}
                  <defs>
                    <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-lux-pink)" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="var(--color-lux-pink)" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M 0 110 Q 70 85 110 95 T 210 50 T 320 20 T 400 30 L 400 120 L 0 120 Z"
                    fill="url(#chart-grad)"
                  />

                  <path
                    d="M 0 110 Q 70 85 110 95 T 210 50 T 320 20 T 400 30"
                    fill="none"
                    stroke="var(--color-lux-pink-dark)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Points */}
                  <circle cx="110" cy="95" r="4.5" fill="white" stroke="var(--color-lux-pink-dark)" strokeWidth="2" />
                  <circle cx="210" cy="50" r="4.5" fill="white" stroke="var(--color-lux-pink-dark)" strokeWidth="2" />
                  <circle cx="320" cy="20" r="4.5" fill="white" stroke="var(--color-lux-pink-dark)" strokeWidth="2" />
                </svg>

                {/* Labels */}
                <div className="absolute inset-x-0 bottom-0 flex justify-between px-2 text-[9px] text-slate-400 font-bold uppercase tracking-widest pt-2">
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>Q4</span>
                </div>
              </div>
            </div>

            {/* SVG Chart B: Booking Distributions */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div>
                <h4 className="font-serif font-bold text-slate-800 text-base">Booking Status Proportions</h4>
                <p className="text-[10px] text-slate-400 font-light">Distribution of appointment completions</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">

                {/* Pie Chart SVG representation */}
                <div className="relative w-28 h-28">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    {/* Background Circle */}
                    <circle cx="18" cy="18" r="15.91" fill="none" stroke="#f1f5f9" strokeWidth="3.5" />

                    {/* Green portion - Confirmed & Completed */}
                    <circle
                      cx="18" cy="18" r="15.91"
                      fill="none"
                      stroke="var(--color-lux-green)"
                      strokeWidth="3.5"
                      strokeDasharray={`${(completedBookings + confirmedBookings) / (totalBookings || 1) * 100} ${100 - (completedBookings + confirmedBookings) / (totalBookings || 1) * 100}`}
                      strokeDashoffset="0"
                    />

                    {/* Pink portion - Pending */}
                    <circle
                      cx="18" cy="18" r="15.91"
                      fill="none"
                      stroke="var(--color-lux-pink-dark)"
                      strokeWidth="3.5"
                      strokeDasharray={`${pendingBookings / (totalBookings || 1) * 100} ${100 - pendingBookings / (totalBookings || 1) * 100}`}
                      strokeDashoffset={`${-(completedBookings + confirmedBookings) / (totalBookings || 1) * 100}`}
                    />
                  </svg>

                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-base font-bold text-slate-700">{totalBookings}</span>
                    <span className="text-[8px] uppercase text-slate-400 font-bold">Total</span>
                  </div>
                </div>

                {/* Pie Chart Legend */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-lux-green shrink-0" />
                    <span className="text-slate-600 font-light">Confirmed / Done ({confirmedBookings + completedBookings})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-lux-pink-dark shrink-0" />
                    <span className="text-slate-600 font-light">Pending ({pendingBookings})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-slate-200 shrink-0" />
                    <span className="text-slate-600 font-light">Cancelled ({appointments.filter(a => a.status === 'Cancelled').length})</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {activeSubTab === 'bookings' && (
        /* ================= BOOKINGS QUEUE MANAGER TAB ================= */
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden space-y-4 p-6 animate-fade-in">

          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pb-4 border-b border-slate-100">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                placeholder="Search guest name or service..."
                value={bookingSearch}
                onChange={(e) => setBookingSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-9 pr-4 py-2 text-xs focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mr-1 inline-flex items-center gap-1">
                <Filter className="w-3 h-3" /> Status:
              </span>
              {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map((st) => (
                <button
                  key={st}
                  onClick={() => setBookingFilterStatus(st)}
                  className={`py-1 px-3 text-[10px] font-semibold uppercase tracking-wider rounded-lg border transition-all ${bookingFilterStatus === st
                      ? 'bg-slate-800 text-white border-slate-800'
                      : 'bg-white border-slate-100 text-slate-500 hover:border-lux-pink'
                    }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Bookings Table */}
          {filteredAppointments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                    <th className="py-3.5 px-4">Guest Info</th>
                    <th className="py-3.5 px-4">Treatment</th>
                    <th className="py-3.5 px-4">Specialist</th>
                    <th className="py-3.5 px-4">Schedule</th>
                    <th className="py-3.5 px-4 text-center">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAppointments.map((appt) => {
                    const srv = services.find(s => s.id === appt.serviceId);
                    const stylist = stylists.find(s => s.id === appt.stylistId);

                    return (
                      <tr key={appt.id} className="hover:bg-slate-50/50 transition-colors">
                        {/* Guest details */}
                        <td className="py-4 px-4">
                          <p className="font-bold text-slate-800">{appt.customerName}</p>
                          <p className="text-[10px] text-slate-400 font-light mt-0.5">{appt.phone}</p>
                          <p className="text-[10px] text-slate-400 font-light">{appt.email}</p>
                          {appt.notes && (
                            <p className="text-[10px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md inline-block mt-1 font-light italic">
                              "{appt.notes}"
                            </p>
                          )}
                        </td>

                        {/* Service detail */}
                        <td className="py-4 px-4">
                          <p className="font-semibold text-slate-700">{srv?.name || 'Unknown'}</p>
                          <p className="text-[10px] text-lux-pink-dark font-bold font-mono mt-0.5">${srv?.price}</p>
                        </td>

                        {/* Stylist */}
                        <td className="py-4 px-4 font-medium text-slate-700">
                          {stylist?.name || 'General Artist'}
                          <p className="text-[9px] text-slate-400 font-light mt-0.5">{stylist?.role}</p>
                        </td>

                        {/* Date/Time */}
                        <td className="py-4 px-4">
                          <p className="font-medium text-slate-700">
                            {new Date(appt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </p>
                          <p className="text-[10px] text-slate-400 font-medium mt-0.5 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {appt.time}
                          </p>
                        </td>

                        {/* Status Label */}
                        <td className="py-4 px-4 text-center">
                          <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider inline-block ${appt.status === 'Pending' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
                              appt.status === 'Confirmed' ? 'bg-indigo-50 text-indigo-600 border border-indigo-200' :
                                appt.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' :
                                  'bg-slate-100 text-slate-400'
                            }`}>
                            {appt.status}
                          </span>
                        </td>

                        {/* Action Buttons */}
                        <td className="py-4 px-4 text-right space-x-1.5 shrink-0">
                          {appt.status === 'Pending' && (
                            <button
                              onClick={() => onUpdateAppointmentStatus(appt.id, 'Confirmed')}
                              className="p-1 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors"
                              title="Confirm Appointment"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}

                          {appt.status === 'Confirmed' && (
                            <button
                              onClick={() => onUpdateAppointmentStatus(appt.id, 'Completed')}
                              className="p-1 bg-indigo-50 text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors"
                              title="Mark as Completed"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          )}

                          {appt.status !== 'Cancelled' && appt.status !== 'Completed' && (
                            <button
                              onClick={() => onUpdateAppointmentStatus(appt.id, 'Cancelled')}
                              className="p-1 bg-rose-50 text-rose-600 border border-rose-200 rounded-lg hover:bg-rose-100 transition-colors"
                              title="Cancel Appointment"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}

                          <button
                            onClick={() => onDeleteAppointment(appt.id)}
                            className="p-1 bg-slate-50 text-slate-500 border border-slate-200 rounded-lg hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-all"
                            title="Delete Record"
                          >
                            <Trash className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 font-light">
              No appointments matching filters could be found in the queue.
            </div>
          )}

        </div>
      )}

      {activeSubTab === 'services' && (
        /* ================= SERVICES CRUD CATALOG TAB ================= */
        <div className="space-y-6 animate-fade-in">

          {/* Header Actions */}
          <div className="flex justify-between items-center bg-white/70 p-4 rounded-2xl border border-rose-100/30 shadow-sm">
            <div>
              <h4 className="font-serif font-bold text-slate-800 text-base">Services Catalog Admin</h4>
              <p className="text-[10px] text-slate-400 font-light">Add, edit, or remove treatment offerings from the catalog.</p>
            </div>
            <button
              onClick={handleOpenAddService}
              className="gold-gradient text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold hover:shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4.5 h-4.5" /> Add Treatment
            </button>
          </div>

          {/* Catalog Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item) => (
              <div
                key={item.id}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow relative"
              >
                {/* Upper card info */}
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div>
                    <h5 className="font-serif font-bold text-slate-800 text-sm line-clamp-1">{item.name}</h5>
                    <p className="text-[10px] uppercase text-lux-green-dark font-semibold mt-0.5">{item.category} Treatment</p>
                    <p className="text-[10px] text-slate-400 font-light mt-1 font-mono">{item.duration} Min | ${item.price}</p>
                  </div>
                </div>

                {/* Description snippet */}
                <p className="text-xs text-slate-400 font-light line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                {/* Edit & Delete Actions */}
                <div className="border-t border-slate-50 pt-3 flex justify-end gap-2 text-xs">
                  <button
                    onClick={() => handleOpenEditService(item)}
                    className="flex items-center gap-1 py-1.5 px-3 rounded-lg border border-slate-100 hover:border-lux-pink hover:bg-lux-pink-light/30 text-slate-600 hover:text-lux-pink-dark transition-colors font-semibold"
                  >
                    <Edit className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => onDeleteService(item.id)}
                    className="flex items-center gap-1 py-1.5 px-3 rounded-lg border border-slate-100 hover:border-rose-200 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors font-semibold"
                  >
                    <Trash className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ================= EDIT / ADD SERVICE DIALOG MODAL ================= */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-rose-100 overflow-hidden animate-scale-up max-h-[90vh] flex flex-col">

            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center shrink-0">
              <h3 className="font-serif text-lg font-bold text-slate-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-lux-gold" />
                {editingServiceId ? 'Edit Treatment details' : 'Add New Parlour Treatment'}
              </h3>
              <button
                onClick={() => setIsServiceModalOpen(false)}
                className="text-slate-400 hover:text-rose-500 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Form body */}
            <form onSubmit={handleSaveService} className="p-6 overflow-y-auto flex-grow space-y-4">

              {/* Service Name */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">Treatment Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Signature Gold Infused HydraFacial"
                  value={srvName}
                  onChange={(e) => setSrvName(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">Category *</label>
                  <select
                    value={srvCategory}
                    onChange={(e) => setSrvCategory(e.target.value as Service['category'])}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark font-medium text-slate-700"
                  >
                    <option>Hair</option>
                    <option>Skin</option>
                    <option>Nails</option>
                    <option>Makeup</option>
                    <option>Spa</option>
                  </select>
                </div>

                {/* Price */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">Price ($) *</label>
                  <input
                    type="number"
                    required
                    min={5}
                    value={srvPrice}
                    onChange={(e) => setSrvPrice(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">Duration (Min) *</label>
                  <input
                    type="number"
                    required
                    min={5}
                    value={srvDuration}
                    onChange={(e) => setSrvDuration(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">Short Description *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Summarize the luxury benefits of this salon service..."
                  value={srvDescription}
                  onChange={(e) => setSrvDescription(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
                />
              </div>

              {/* Cover Image URL */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">Image URL (Unsplash or direct URL) *</label>
                <input
                  type="text"
                  required
                  value={srvImage}
                  onChange={(e) => setSrvImage(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
                />
              </div>

              {/* Benefits (split by newlines) */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">Benefits list (one per line) *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Deep moisturization&#10;Glows for 3 weeks&#10;Cruelty free organic"
                  value={srvBenefitsText}
                  onChange={(e) => setSrvBenefitsText(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
                />
              </div>

              {/* Procedure Steps (split by newlines) */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">Procedure Steps (Format - Title: Description, one per line) *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Prep: Exfoliate skin surface&#10;Ritual: Hydrating massage&#10;Cure: Seal with luxury gel polish"
                  value={srvProcedureText}
                  onChange={(e) => setSrvProcedureText(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs focus:border-lux-pink-dark focus:ring-1 focus:ring-lux-pink-dark"
                />
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsServiceModalOpen(false)}
                  className="py-2.5 px-5 bg-slate-100 text-slate-600 rounded-xl text-xs uppercase tracking-wider font-semibold hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gold-gradient text-white py-2.5 px-6 rounded-xl text-xs uppercase tracking-wider font-bold hover:shadow-md transition-shadow"
                >
                  {editingServiceId ? 'Save Changes' : 'Create Treatment'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
