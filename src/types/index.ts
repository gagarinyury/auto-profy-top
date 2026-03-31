export interface CarPricing {
  '1-3': number;
  '4-7': number;
  '8-15'?: number;
  '16-23'?: number;
  '24-30'?: number;
  '1month'?: number;
}

export type CarCategory =
  | 'convertible'
  | 'suv'
  | 'sedan'
  | 'cargoVan'
  | 'passengerVan'
  | 'economy'
  | 'scooter';

export interface Car {
  id: string;
  name: string;
  category: CarCategory;
  images: string[];
  seats: number;
  transmission: 'automatic' | 'manual';
  fuel: 'petrol' | 'diesel' | 'electric';
  year: string;
  color: string;
  pricing: CarPricing;
  deposit?: number;
  mileageLimit?: number;
  description?: string;
  features?: string[];
}

export interface BookingFormData {
  carId: string;
  pickupDate: Date;
  returnDate: Date;
  pickupLocation: 'nice' | 'cannes' | 'monaco' | 'menton';
  name: string;
  email: string;
  phone: string;
  message?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  rating: number;
  quote: string;
  carRented: string;
  date: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export type Language = 'en' | 'fr' | 'ru';

export interface FilterState {
  category: CarCategory | 'all';
  minPrice: number;
  maxPrice: number;
  transmission: 'all' | 'automatic' | 'manual';
  fuel: 'all' | 'petrol' | 'diesel' | 'electric';
}
