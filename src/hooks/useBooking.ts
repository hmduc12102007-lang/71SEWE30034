import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Service } from '@/lib/index';

interface PetInfo {
  name: string;
  type: string;
  age: string;
}

interface CustomerInfo {
  name: string;
  phone: string;
  email: string;
}

interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  petInfo: PetInfo;
  customerInfo: CustomerInfo;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

interface BookingState {
  bookings: Booking[];
  createBooking: (
    service: Service,
    date: string,
    time: string,
    petInfo: PetInfo,
    customerInfo: CustomerInfo
  ) => void;
  getBookings: () => Booking[];
  cancelBooking: (bookingId: string) => void;
}

export const useBooking = create<BookingState>()(persist(
  (set, get) => ({
    bookings: [] as Booking[],
    
    createBooking: (service, date, time, petInfo, customerInfo) => {
      const newBooking: Booking = {
        id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        serviceId: service.id,
        serviceName: service.title,
        date,
        time,
        petInfo,
        customerInfo,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      
      set((state) => ({
        bookings: [...state.bookings, newBooking],
      }));
    },
    
    getBookings: () => {
      return get().bookings;
    },
    
    cancelBooking: (bookingId) => {
      set((state) => ({
        bookings: state.bookings.map((booking) =>
          booking.id === bookingId
            ? { ...booking, status: 'cancelled' as const }
            : booking
        ),
      }));
    },
  }),
  {
    name: 'pet-care-bookings',
  }
));
