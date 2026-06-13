import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockVehicles, mockBookings, mockReviews, type Vehicle, type Booking, type Review } from '../data/mockData';

interface DataContextType {
  vehicles: Vehicle[];
  bookings: Booking[];
  reviews: Review[];
  addVehicle: (vehicle: Vehicle) => void;
  updateVehicle: (id: string, data: Partial<Vehicle>) => void;
  deleteVehicle: (id: string) => void;
  addBooking: (booking: Booking) => void;
  updateBooking: (id: string, data: Partial<Booking>) => void;
  addReview: (review: Review) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  // Initialize data on mount
  useEffect(() => {
    const storedVehicles = localStorage.getItem('rideshare_vehicles');
    if (storedVehicles) {
      setVehicles(JSON.parse(storedVehicles));
    } else {
      setVehicles(mockVehicles);
      localStorage.setItem('rideshare_vehicles', JSON.stringify(mockVehicles));
    }

    const storedBookings = localStorage.getItem('rideshare_bookings');
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    } else {
      setBookings(mockBookings);
      localStorage.setItem('rideshare_bookings', JSON.stringify(mockBookings));
    }

    const storedReviews = localStorage.getItem('rideshare_reviews');
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews));
    } else {
      setReviews(mockReviews);
      localStorage.setItem('rideshare_reviews', JSON.stringify(mockReviews));
    }
  }, []);

  // Sync to local storage when state changes
  useEffect(() => {
    if (vehicles.length > 0) {
      localStorage.setItem('rideshare_vehicles', JSON.stringify(vehicles));
    }
  }, [vehicles]);

  useEffect(() => {
    if (bookings.length > 0) {
      localStorage.setItem('rideshare_bookings', JSON.stringify(bookings));
    }
  }, [bookings]);

  useEffect(() => {
    if (reviews.length > 0) {
      localStorage.setItem('rideshare_reviews', JSON.stringify(reviews));
    }
  }, [reviews]);

  const addVehicle = (vehicle: Vehicle) => {
    setVehicles(prev => [...prev, vehicle]);
  };

  const updateVehicle = (id: string, data: Partial<Vehicle>) => {
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, ...data } : v));
  };

  const deleteVehicle = (id: string) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
  };

  const addBooking = (booking: Booking) => {
    setBookings(prev => [...prev, booking]);
  };

  const updateBooking = (id: string, data: Partial<Booking>) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, ...data } : b));
  };

  const addReview = (review: Review) => {
    setReviews(prev => [...prev, review]);
  };

  return (
    <DataContext.Provider value={{ 
      vehicles, bookings, reviews, 
      addVehicle, updateVehicle, deleteVehicle, 
      addBooking, updateBooking, addReview 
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
