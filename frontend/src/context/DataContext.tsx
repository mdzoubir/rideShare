import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, type Vehicle, type Booking, type Review } from '../utils/api';
import { useAuth } from './AuthContext';

interface DataContextType {
  vehicles: Vehicle[];
  bookings: Booking[];
  reviews: Review[];
  addVehicle: (data: any) => Promise<void>;
  updateVehicle: (id: string, data: any) => Promise<void>;
  deleteVehicle: (id: string) => Promise<void>;
  addBooking: (data: any) => Promise<void>;
  updateBooking: (id: string, data: any) => Promise<void>;
  addReview: (data: any) => Promise<void>;
  refreshVehicles: () => Promise<void>;
  refreshBookings: () => Promise<void>;
  isLoading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshReviews = async () => {
    if (!user) return;
    try {
       // Assuming the backend has a way to get user's reviews, or we fetch them as part of bookings
       // Since there is no explicit /user/reviews GET endpoint, we can extract them from bookings if they are eager loaded.
       // However, to keep it simple and assuming the backend doesn't eager load them on /user/bookings yet,
       // we will skip fetching all reviews globally for now, and handle review state by tracking the booking IDs directly in the frontend session.
    } catch (e) {
       console.error('Failed to load reviews:', e);
    }
  };

  const refreshVehicles = async () => {
    try {
      const liveVehicles = await api.vehicles.getAll();
      setVehicles(liveVehicles);
    } catch (e) {
      console.error('Failed to refresh vehicles:', e);
    }
  };

  const refreshBookings = async () => {
    if (!user) return;
    try {
      // Fetch both bookings as renter and rental requests as owner, and merge/set them
      const renterBookings = await api.bookings.getRenterBookings();
      
      let ownerBookings: Booking[] = [];
      try {
        ownerBookings = await api.rentalRequests.getOwnerBookings();
      } catch (e) {
        // Fail silently if not owner or not authorized
      }
      
      // Merge unique bookings
      const mergedMap = new Map<string, Booking>();
      renterBookings.forEach((b: Booking) => mergedMap.set(b.id, b));
      ownerBookings.forEach((b: Booking) => mergedMap.set(b.id, b));
      
      setBookings(Array.from(mergedMap.values()));
    } catch (e) {
      console.error('Failed to refresh bookings:', e);
    }
  };

  // Sync user-specific bookings when login state changes
  useEffect(() => {
    if (user) {
      refreshBookings();
    } else {
      setBookings([]);
    }
  }, [user]);

  // Public data loading removed from mount to improve performance
  useEffect(() => {
    setIsLoading(false);
  }, []);

  const addVehicle = async (data: any) => {
    const newVehicle = await api.vehicles.createListing(data);
    setVehicles(prev => [newVehicle, ...prev]);
  };

  const updateVehicle = async (id: string, data: any) => {
    const updated = await api.vehicles.updateListing(id, data);
    setVehicles(prev => prev.map(v => v.id === id ? updated : v));
  };

  const deleteVehicle = async (id: string) => {
    await api.vehicles.deleteListing(id);
    setVehicles(prev => prev.filter(v => v.id !== id));
  };

  const addBooking = async (data: any) => {
    const newBooking = await api.bookings.createBooking(data);
    setBookings(prev => [newBooking, ...prev]);
  };

  const updateBooking = async (id: string, data: any) => {
    let updatedBooking;
    if (data.status === 'cancelled') {
      updatedBooking = await api.bookings.cancelBooking(id);
    } else if (data.status === 'confirmed' || data.status === 'active') {
      updatedBooking = await api.rentalRequests.confirmBooking(id);
    } else if (data.status === 'rejected') {
      updatedBooking = await api.rentalRequests.rejectBooking(id);
    } else {
      // General fallback if needed
      updatedBooking = await api.bookings.getBookingDetail(id);
    }
    
    setBookings(prev => prev.map(b => b.id === id ? updatedBooking : b));
  };

  const addReview = async (data: any) => {
    const newReview = await api.reviews.createReview(data);
    setReviews(prev => [newReview, ...prev]);
    
    // Also reload the vehicles to update average ratings
    await refreshVehicles();
  };

  return (
    <DataContext.Provider value={{ 
      vehicles, 
      bookings, 
      reviews, 
      addVehicle, 
      updateVehicle, 
      deleteVehicle, 
      addBooking, 
      updateBooking, 
      addReview,
      refreshVehicles,
      refreshBookings,
      isLoading
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
