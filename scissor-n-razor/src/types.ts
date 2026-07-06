export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'beard' | 'grooming' | 'combo';
  price: string;
  duration: string;
  description: string;
  iconName: string; // Used to look up Lucide icons dynamically
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hair' | 'beard' | 'grooming';
  image: string;
}

export interface BookingDetails {
  name: string;
  phone: string;
  serviceId: string;
  date: string;
  time: string;
  barberPreference: string;
  notes?: string;
}
