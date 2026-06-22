import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { BookingWizard } from './components/BookingWizard';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { ServiceDetail } from './pages/ServiceDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { AdminDashboard } from './pages/AdminDashboard';
import { INITIAL_SERVICES, INITIAL_STYLISTS, INITIAL_REVIEWS } from './data/initialData';
import type { Service, Appointment, Stylist, ContactMessage } from './types';

function App() {
  // --- STATE INITIALIZATION ---
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPreselectedId, setBookingPreselectedId] = useState<string | undefined>(undefined);

  // Load Services from localStorage or seed defaults
  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('lelegance_services');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing services', e);
      }
    }
    return INITIAL_SERVICES;
  });

  // Load Stylists
  const [stylists] = useState<Stylist[]>(INITIAL_STYLISTS);

  // Load Reviews
  const [reviews] = useState<typeof INITIAL_REVIEWS>(INITIAL_REVIEWS);

  // Load/Seed Appointments from localStorage
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('lelegance_appointments');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing appointments', e);
      }
    }
    
    // Default seed appointments if empty
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split('T')[0];
    
    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);
    const dateStr2 = dayAfter.toISOString().split('T')[0];

    const seed: Appointment[] = [
      {
        id: 'BKG-4821',
        customerName: 'Charlotte Sterling',
        email: 'charlotte@example.com',
        phone: '(555) 019-2834',
        serviceId: 'srv-1', // HydraFacial
        stylistId: 'sty-1', // Victoria
        date: dateStr,
        time: '10:30 AM',
        status: 'Confirmed',
        notes: 'Has sensitive skin on forehead area.',
        createdAt: new Date().toISOString()
      },
      {
        id: 'BKG-9842',
        customerName: 'Aria Montgomery',
        email: 'aria@example.com',
        phone: '(555) 304-2834',
        serviceId: 'srv-2', // Balayage
        stylistId: 'sty-2', // Dominic
        date: dateStr2,
        time: '01:30 PM',
        status: 'Pending',
        notes: 'Wants gold-blonde tone gradient.',
        createdAt: new Date().toISOString()
      },
      {
        id: 'BKG-1045',
        customerName: 'Gemma Ward',
        email: 'gemma@example.com',
        phone: '(555) 793-2948',
        serviceId: 'srv-3', // Manicure
        stylistId: 'sty-3', // Mia
        date: dateStr,
        time: '04:30 PM',
        status: 'Completed',
        notes: 'Prefers matte finish.',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      }
    ];
    return seed;
  });

  // Load Contact messages
  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('lelegance_messages');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  // --- LOCALSTORAGE SYNCHRONIZERS ---
  useEffect(() => {
    localStorage.setItem('lelegance_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('lelegance_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('lelegance_messages', JSON.stringify(messages));
  }, [messages]);

  // --- ROUTING ENGINE ---
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#/' || hash === '#/home') {
        setActiveTab('home');
        setSelectedServiceId(null);
      } else if (hash.startsWith('#/services')) {
        setActiveTab('services');
        const parts = hash.split('/');
        if (parts.length > 2) {
          setSelectedServiceId(parts[2]);
        } else {
          setSelectedServiceId(null);
        }
      } else if (hash === '#/about') {
        setActiveTab('about');
        setSelectedServiceId(null);
      } else if (hash === '#/contact') {
        setActiveTab('contact');
        setSelectedServiceId(null);
      } else if (hash === '#/admin') {
        setActiveTab('admin');
        setSelectedServiceId(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Trigger on mount
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Helper to change URL Hash from inside views
  const handleNavigate = (tabId: string, serviceId?: string) => {
    if (serviceId) {
      window.location.hash = `#/${tabId}/${serviceId}`;
    } else {
      window.location.hash = `#/${tabId}`;
    }
  };

  // --- ACTION HANDLERS ---
  const handleOpenBookingModal = (serviceId?: string) => {
    setBookingPreselectedId(serviceId);
    setIsBookingOpen(true);
  };

  const handleBookAppointment = (apptData: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => {
    const newAppointment: Appointment = {
      ...apptData,
      id: `BKG-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    
    setAppointments(prev => [newAppointment, ...prev]);
    return newAppointment;
  };

  const handleUpdateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(appt => 
      appt.id === id ? { ...appt, status } : appt
    ));
  };

  const handleDeleteAppointment = (id: string) => {
    if (window.confirm('Are you sure you want to delete this appointment record?')) {
      setAppointments(prev => prev.filter(appt => appt.id !== id));
    }
  };

  const handleAddService = (srvData: Omit<Service, 'id'>) => {
    const newService: Service = {
      ...srvData,
      id: `srv-${Date.now()}`
    };
    setServices(prev => [...prev, newService]);
  };

  const handleUpdateService = (id: string, updatedData: Partial<Service>) => {
    setServices(prev => prev.map(srv => 
      srv.id === id ? { ...srv, ...updatedData } : srv
    ));
  };

  const handleDeleteService = (id: string) => {
    if (window.confirm('Are you sure you want to delete this treatment from the catalog?')) {
      setServices(prev => prev.filter(srv => srv.id !== id));
    }
  };

  const handleSendMessage = (msgData: Omit<ContactMessage, 'id' | 'createdAt'>) => {
    const newMsg: ContactMessage = {
      ...msgData,
      id: `MSG-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setMessages(prev => [newMsg, ...prev]);
  };

  // --- RENDER VIEW SWITCHER ---
  const renderView = () => {
    if (activeTab === 'services' && selectedServiceId) {
      return (
        <ServiceDetail
          serviceId={selectedServiceId}
          services={services}
          onBack={() => handleNavigate('services')}
          onOpenBooking={handleOpenBookingModal}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <Home
            featuredServices={services}
            reviews={reviews}
            onOpenBooking={handleOpenBookingModal}
            onViewService={(id) => handleNavigate('services', id)}
            onChangeTab={(tab) => handleNavigate(tab)}
          />
        );
      case 'services':
        return (
          <Services
            services={services}
            onOpenBooking={handleOpenBookingModal}
            onViewService={(id) => handleNavigate('services', id)}
          />
        );
      case 'about':
        return <About stylists={stylists} />;
      case 'contact':
        return <Contact onSendMessage={handleSendMessage} />;
      case 'admin':
        return (
          <AdminDashboard
            services={services}
            appointments={appointments}
            stylists={stylists}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            onDeleteAppointment={handleDeleteAppointment}
            onAddService={handleAddService}
            onUpdateService={handleUpdateService}
            onDeleteService={handleDeleteService}
          />
        );
      default:
        return (
          <Home
            featuredServices={services}
            reviews={reviews}
            onOpenBooking={handleOpenBookingModal}
            onViewService={(id) => handleNavigate('services', id)}
            onChangeTab={(tab) => handleNavigate(tab)}
          />
        );
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={(tab) => handleNavigate(tab)}
      onOpenBooking={() => handleOpenBookingModal()}
    >
      {renderView()}

      {/* Scheduler Dialog Overlay */}
      {isBookingOpen && (
        <BookingWizard
          services={services}
          stylists={stylists}
          onClose={() => setIsBookingOpen(false)}
          onBookAppointment={handleBookAppointment}
          initialServiceId={bookingPreselectedId}
        />
      )}
    </Layout>
  );
}

export default App;

