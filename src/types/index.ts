export interface Service {
  id: string;
  name: string;
  category: 'Hair' | 'Skin' | 'Nails' | 'Makeup' | 'Spa';
  price: number;
  duration: number; // in minutes
  description: string;
  image: string;
  benefits: string[];
  procedure: string[];
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  specialties: string[];
  rating: number;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  serviceId?: string;
}

export interface Appointment {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  serviceId: string;
  stylistId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  notes?: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}
