export type Role = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  joinedDate: string;
  phone?: string;
}

export interface Vehicle {
  id: string;
  type: 'car' | 'motorcycle';
  brand: string;
  model: string;
  year: number;
  pricePerDay: number;
  location: string;
  images: string[];
  features: string[];
  description: string;
  ownerId: string;
  rating: number;
  transmission?: 'Manual' | 'Automatic';
  fuelType?: 'Gasoline' | 'Electric' | 'Hybrid' | 'Diesel';
  seats?: number;
  status: 'active' | 'pending' | 'rejected';
}

export interface Booking {
  id: string;
  vehicleId: string;
  renterId: string;
  ownerId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'upcoming' | 'active' | 'completed' | 'cancelled';
  vehicle?: Vehicle;
  renter?: User;
}

export interface Review {
  id: string;
  vehicleId: string;
  reviewerId: string;
  rating: number;
  comment: string;
  date: string;
}

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@rideshare.com',
    avatar: 'https://i.pravatar.cc/150?u=admin',
    role: 'admin',
    joinedDate: '2023-01-15'
  },
  {
    id: 'u2',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://i.pravatar.cc/150?u=john',
    role: 'user',
    joinedDate: '2023-05-20'
  },
  {
    id: 'u3',
    name: 'Jane Smith',
    email: 'jane@example.com',
    avatar: 'https://i.pravatar.cc/150?u=jane',
    role: 'user',
    joinedDate: '2023-08-10'
  }
];

export const mockVehicles: Vehicle[] = [
  {
    id: 'v1',
    type: 'car',
    brand: 'Tesla',
    model: 'Model 3',
    year: 2022,
    pricePerDay: 85,
    location: 'San Francisco, CA',
    images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=800&auto=format&fit=crop'],
    features: ['Autopilot', 'Bluetooth', 'Heated Seats', 'Backup Camera'],
    description: 'Experience the future of driving with this sleek Tesla Model 3. Perfect for city cruising or weekend getaways.',
    ownerId: 'u2',
    rating: 4.8,
    transmission: 'Automatic',
    fuelType: 'Electric',
    seats: 5,
    status: 'active'
  },
  {
    id: 'v2',
    type: 'motorcycle',
    brand: 'Ducati',
    model: 'Panigale V4',
    year: 2021,
    pricePerDay: 120,
    location: 'Los Angeles, CA',
    images: ['https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop'],
    features: ['ABS', 'Traction Control', 'Quick Shifter'],
    description: 'A pure adrenaline rush. The Panigale V4 is a track-ready monster that is also street legal.',
    ownerId: 'u3',
    rating: 4.9,
    transmission: 'Manual',
    fuelType: 'Gasoline',
    seats: 2,
    status: 'active'
  },
  {
    id: 'v3',
    type: 'car',
    brand: 'Toyota',
    model: 'Camry',
    year: 2020,
    pricePerDay: 45,
    location: 'San Diego, CA',
    images: ['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?q=80&w=800&auto=format&fit=crop'],
    features: ['Bluetooth', 'Cruise Control', 'Apple CarPlay'],
    description: 'Reliable, comfortable, and fuel-efficient. Great for everyday errands or long road trips.',
    ownerId: 'u2',
    rating: 4.5,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    seats: 5,
    status: 'active'
  },
  {
    id: 'v4',
    type: 'car',
    brand: 'Ford',
    model: 'Mustang',
    year: 2019,
    pricePerDay: 95,
    location: 'Las Vegas, NV',
    images: ['https://images.unsplash.com/photo-1584345611127-8fb37cb1410b?q=80&w=800&auto=format&fit=crop'],
    features: ['Bluetooth', 'Leather Seats', 'Convertible'],
    description: 'Cruise the strip in style with this classic American muscle car.',
    ownerId: 'u3',
    rating: 4.7,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    seats: 4,
    status: 'active'
  },
  {
    id: 'v5',
    type: 'motorcycle',
    brand: 'Harley-Davidson',
    model: 'Iron 883',
    year: 2018,
    pricePerDay: 75,
    location: 'Austin, TX',
    images: ['https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop'],
    features: ['Saddlebags', 'Custom Exhaust'],
    description: 'A classic cruiser with a raw, stripped-down look and aggressive riding position.',
    ownerId: 'u2',
    rating: 4.6,
    transmission: 'Manual',
    fuelType: 'Gasoline',
    seats: 2,
    status: 'pending'
  }
];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    vehicleId: 'v1',
    renterId: 'u3',
    ownerId: 'u2',
    startDate: '2024-06-20',
    endDate: '2024-06-22',
    totalPrice: 170,
    status: 'upcoming'
  },
  {
    id: 'b2',
    vehicleId: 'v3',
    renterId: 'u2',
    ownerId: 'u3',
    startDate: '2024-05-10',
    endDate: '2024-05-15',
    totalPrice: 225,
    status: 'completed'
  }
];

export const mockReviews: Review[] = [
  {
    id: 'r1',
    vehicleId: 'v1',
    reviewerId: 'u3',
    rating: 5,
    comment: 'Amazing car, so clean and John was a great host!',
    date: '2024-05-01'
  },
  {
    id: 'r2',
    vehicleId: 'v3',
    reviewerId: 'u2',
    rating: 4,
    comment: 'Solid car, exactly what I needed.',
    date: '2024-05-16'
  }
];
