import type { User, Vehicle, Booking, Review } from '../data/mockData';
export type { User, Vehicle, Booking, Review };

const BASE_URL = 'http://127.0.0.1:8000/api/v1';

export const getToken = (): string | null => {
  return localStorage.getItem('rideshare_auth_token');
};

export const setToken = (token: string): void => {
  localStorage.setItem('rideshare_auth_token', token);
};

export const clearToken = (): void => {
  localStorage.removeItem('rideshare_auth_token');
  localStorage.removeItem('rideshare_user_id');
};

// Error Class
export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

// Field Mapper/Adapter: Backend -> Frontend
export const mapUserFromBackend = (u: any): any => {
  if (!u) return null;
  return {
    id: String(u.id),
    name: u.name,
    email: u.email,
    phone: u.phone || '',
    avatar: u.avatar || `https://i.pravatar.cc/150?u=${u.id}`,
    role: u.role || 'user',
    joinedDate: u.created_at ? u.created_at.split('T')[0] : '',
    isActive: u.is_active !== undefined ? Boolean(u.is_active) : true,
  };
};

export const mapVehicleFromBackend = (v: any): any => {
  if (!v) return null;
  
  // Extract images to array of strings
  let imageList: string[] = [];
  if (v.images && Array.isArray(v.images)) {
    imageList = v.images.map((img: any) => img.url);
  } else if (v.primary_image) {
    imageList = [v.primary_image.url];
  }
  
  if (imageList.length === 0) {
    imageList = ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=800&auto=format&fit=crop']; // Fallback
  }

  // Extract features
  const featuresList = Array.isArray(v.features) ? v.features : [];

  return {
    id: String(v.id),
    type: v.type || 'car',
    brand: v.brand || '',
    model: v.model || '',
    year: Number(v.year) || new Date().getFullYear(),
    pricePerDay: Number(v.price_per_day) || 0,
    location: v.location || '',
    images: imageList,
    features: featuresList,
    description: v.description || '',
    ownerId: v.owner ? String(v.owner.id) : String(v.user_id),
    owner: mapUserFromBackend(v.owner),
    rating: v.average_rating !== undefined ? Number(v.average_rating) : 5.0,
    reviewsCount: Number(v.reviews_count) || 0,
    transmission: v.transmission || 'Automatic',
    fuelType: v.fuel_type || 'Gasoline',
    seats: Number(v.seats) || 5,
    status: v.status === 'approved' ? 'active' : v.status === 'pending' ? 'pending' : 'rejected',
    isAvailable: v.is_available !== undefined ? Boolean(v.is_available) : true,
  };
};

export const mapBookingFromBackend = (b: any): any => {
  if (!b) return null;
  return {
    id: String(b.id),
    vehicleId: String(b.vehicle_id),
    renterId: String(b.renter_id),
    ownerId: String(b.owner_id),
    startDate: b.start_date,
    endDate: b.end_date,
    totalPrice: Number(b.total_price),
    status: b.status === 'confirmed' ? 'approved' : b.status,
    hasReview: Boolean(b.has_review),
    vehicle: b.vehicle ? mapVehicleFromBackend(b.vehicle) : null,
    renter: b.renter ? mapUserFromBackend(b.renter) : null,
  };
};

export const mapReviewFromBackend = (r: any): any => {
  if (!r) return null;
  return {
    id: String(r.id),
    vehicleId: String(r.vehicle_id),
    reviewerId: String(r.reviewer_id),
    rating: Number(r.rating),
    comment: r.comment,
    date: r.created_at ? r.created_at.split('T')[0] : '',
    reviewer: r.reviewer ? mapUserFromBackend(r.reviewer) : null,
  };
};

export const mapMessageFromBackend = (m: any): any => {
  if (!m) return null;
  return {
    id: String(m.id),
    senderId: String(m.sender_id),
    receiverId: String(m.receiver_id),
    content: m.content,
    isRead: Boolean(m.is_read),
    timestamp: m.created_at,
  };
};

// Base Request Wrapper
const request = async (path: string, options: RequestInit = {}): Promise<any> => {
  const token = getToken();
  
  const headers: Record<string, string> = {
    'Accept': 'application/json',
    ...((options.headers as Record<string, string>) || {})
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: headers as HeadersInit
  });

  if (response.status === 204) {
    return null;
  }

  let data: any = {};
  try {
    data = await response.json();
  } catch (e) {
    // Fail silently if not json
  }

  if (!response.ok) {
    const message = data.message || response.statusText || 'An error occurred';
    throw new ApiError(message, response.status, data.errors);
  }

  return data;
};

// API Services
export const api = {
  // Auth
  auth: {
    login: async (credentials: any) => {
      const res = await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
      });
      if (res.data?.token) {
        setToken(res.data.token);
      }
      return {
        user: mapUserFromBackend(res.data.user),
        token: res.data.token
      };
    },
    register: async (data: any) => {
      const res = await request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data)
      });
      if (res.data?.token) {
        setToken(res.data.token);
      }
      return {
        user: mapUserFromBackend(res.data.user),
        token: res.data.token
      };
    },
    logout: async () => {
      try {
        await request('/auth/logout', { method: 'POST' });
      } finally {
        clearToken();
      }
    },
    me: async () => {
      const res = await request('/auth/me');
      return mapUserFromBackend(res.data);
    },
    updateProfile: async (data: any) => {
      const res = await request('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(data)
      });
      return mapUserFromBackend(res.data);
    },
    changePassword: async (data: any) => {
      return request('/auth/password', {
        method: 'PUT',
        body: JSON.stringify(data)
      });
    }
  },

  // Contact
  contact: {
    submit: async (data: any) => {
      return request('/contact', {
        method: 'POST',
        body: JSON.stringify(data)
      });
    }
  },

  // Public/All Vehicles
  vehicles: {
    getAll: async (filters: Record<string, any> = {}) => {
      const queryParams = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== null && filters[key] !== '') {
          queryParams.append(key, filters[key]);
        }
      });
      const res = await request(`/vehicles?${queryParams.toString()}`);
      // Pagination or list structure
      const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
      return list.map(mapVehicleFromBackend);
    },
    getById: async (id: string) => {
      const res = await request(`/vehicles/${id}`);
      return mapVehicleFromBackend(res.data);
    },
    getReviews: async (vehicleId: string) => {
      const res = await request(`/reviews/${vehicleId}`);
      const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
      return list.map(mapReviewFromBackend);
    },
    
    // User listings management
    userListings: async () => {
      const res = await request('/user/vehicles');
      const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
      return list.map(mapVehicleFromBackend);
    },
    createListing: async (data: any) => {
      // Create listing expect snake_case inputs
      const payload = {
        title: `${data.brand} ${data.model}`,
        description: data.description,
        type: data.type,
        brand: data.brand,
        model: data.model,
        year: Number(data.year),
        price_per_day: Number(data.pricePerDay),
        location: data.location,
        transmission: String(data.transmission).toLowerCase(),
        fuel_type: String(data.fuelType).toLowerCase() === 'gasoline' ? 'petrol' : String(data.fuelType).toLowerCase(),
        seats: Number(data.seats),
        features: data.features,
        image_url: data.image // passing it so backend can potentially handle it
      };
      const res = await request('/user/vehicles', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      return mapVehicleFromBackend(res.data);
    },
    updateListing: async (id: string, data: any) => {
      const payload = {
        title: `${data.brand} ${data.model}`,
        description: data.description,
        type: data.type,
        brand: data.brand,
        model: data.model,
        year: Number(data.year),
        price_per_day: Number(data.pricePerDay),
        location: data.location,
        transmission: String(data.transmission).toLowerCase(),
        fuel_type: String(data.fuelType).toLowerCase() === 'gasoline' ? 'petrol' : String(data.fuelType).toLowerCase(),
        seats: Number(data.seats),
        features: data.features,
        image_url: data.image
      };
      const res = await request(`/user/vehicles/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
      return mapVehicleFromBackend(res.data);
    },
    deleteListing: async (id: string) => {
      return request(`/user/vehicles/${id}`, { method: 'DELETE' });
    },
    toggleListingAvailability: async (id: string) => {
      const res = await request(`/user/vehicles/${id}/toggle`, { method: 'PATCH' });
      return mapVehicleFromBackend(res.data);
    },
    uploadImages: async (vehicleId: string, files: File[]) => {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append('images[]', file);
      });
      const res = await request(`/user/vehicles/${vehicleId}/images`, {
        method: 'POST',
        body: formData
      });
      return mapVehicleFromBackend(res.data);
    },
    deleteImage: async (vehicleId: string, imageId: string) => {
      return request(`/user/vehicles/${vehicleId}/images/${imageId}`, { method: 'DELETE' });
    },
    setPrimaryImage: async (vehicleId: string, imageId: string) => {
      const res = await request(`/user/vehicles/${vehicleId}/images/${imageId}/primary`, { method: 'PATCH' });
      return mapVehicleFromBackend(res.data);
    }
  },

  // Bookings
  bookings: {
    getRenterBookings: async () => {
      const res = await request('/user/bookings');
      const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
      return list.map(mapBookingFromBackend);
    },
    createBooking: async (data: any) => {
      const payload = {
        vehicle_id: data.vehicleId,
        start_date: data.startDate,
        end_date: data.endDate,
        total_price: data.totalPrice
      };
      const res = await request('/user/bookings', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      return mapBookingFromBackend(res.data);
    },
    getBookingDetail: async (id: string) => {
      const res = await request(`/user/bookings/${id}`);
      return mapBookingFromBackend(res.data);
    },
    cancelBooking: async (id: string) => {
      const res = await request(`/user/bookings/${id}/cancel`, { method: 'PATCH' });
      return mapBookingFromBackend(res.data);
    }
  },

  // Rental requests (bookings as Owner)
  rentalRequests: {
    getOwnerBookings: async () => {
      const res = await request('/user/rental-requests');
      const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
      return list.map(mapBookingFromBackend);
    },
    confirmBooking: async (id: string) => {
      const res = await request(`/user/rental-requests/${id}/confirm`, { method: 'PATCH' });
      return mapBookingFromBackend(res.data);
    },
    rejectBooking: async (id: string) => {
      const res = await request(`/user/rental-requests/${id}/reject`, { method: 'PATCH' });
      return mapBookingFromBackend(res.data);
    }
  },

  // Reviews
  reviews: {
    createReview: async (data: any) => {
      const payload = {
        booking_id: data.bookingId,
        rating: Number(data.rating),
        comment: data.comment
      };
      const res = await request('/user/reviews', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      return mapReviewFromBackend(res.data);
    }
  },

  // Wishlist
  wishlist: {
    get: async () => {
      const res = await request('/user/wishlist');
      const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
      return list.map((item: any) => mapVehicleFromBackend(item.vehicle));
    },
    add: async (vehicleId: string) => {
      return request(`/user/wishlist/${vehicleId}`, { method: 'POST' });
    },
    remove: async (vehicleId: string) => {
      return request(`/user/wishlist/${vehicleId}`, { method: 'DELETE' });
    }
  },

  // Messages
  messages: {
    getChats: async () => {
      const res = await request('/user/messages');
      const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
      // Group/list of conversations
      return list; // standard structures
    },
    getChatHistory: async (otherUserId: string) => {
      const res = await request(`/user/messages/${otherUserId}`);
      const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
      return list.map(mapMessageFromBackend);
    },
    send: async (data: any) => {
      const payload = {
        receiver_id: data.receiverId,
        content: data.content
      };
      const res = await request('/user/messages', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      return mapMessageFromBackend(res.data);
    },
    markRead: async (messageId: string) => {
      return request(`/user/messages/${messageId}/read`, { method: 'PATCH' });
    }
  },

  // Stats
  stats: {
    getUserStats: async () => {
      const res = await request('/user/stats');
      return res.data; // stats dashboard metrics
    },
    getAdminStats: async () => {
      const res = await request('/admin/stats');
      return res.data;
    },
    getAdminBookingsOverTime: async () => {
      const res = await request('/admin/stats/bookings-over-time');
      return res.data;
    },
    getAdminRevenueOverTime: async () => {
      const res = await request('/admin/stats/revenue-over-time');
      return res.data;
    },
    getAdminVehiclesByType: async () => {
      const res = await request('/admin/stats/vehicles-by-type');
      return res.data;
    },
    getAdminTopVehicles: async () => {
      const res = await request('/admin/stats/top-vehicles');
      return res.data;
    },
    getAdminTopOwners: async () => {
      const res = await request('/admin/stats/top-owners');
      return res.data;
    }
  },

  // Admin users & listings management
  admin: {
    users: {
      getAll: async () => {
        const res = await request('/admin/users');
        const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
        return list.map(mapUserFromBackend);
      },
      getById: async (id: string) => {
        const res = await request(`/admin/users/${id}`);
        return mapUserFromBackend(res.data);
      },
      toggleStatus: async (id: string) => {
        const res = await request(`/admin/users/${id}/toggle`, { method: 'PATCH' });
        return mapUserFromBackend(res.data);
      },
      delete: async (id: string) => {
        return request(`/admin/users/${id}`, { method: 'DELETE' });
      }
    },
    vehicles: {
      getAll: async () => {
        const res = await request('/admin/vehicles');
        const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
        return list.map(mapVehicleFromBackend);
      },
      approve: async (id: string) => {
        const res = await request(`/admin/vehicles/${id}/approve`, { method: 'PATCH' });
        return mapVehicleFromBackend(res.data);
      },
      reject: async (id: string) => {
        const res = await request(`/admin/vehicles/${id}/reject`, { method: 'PATCH' });
        return mapVehicleFromBackend(res.data);
      },
      delete: async (id: string) => {
        return request(`/admin/vehicles/${id}`, { method: 'DELETE' });
      }
    },
    bookings: {
      getAll: async () => {
        const res = await request('/admin/bookings');
        const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
        return list.map(mapBookingFromBackend);
      },
      getById: async (id: string) => {
        const res = await request(`/admin/bookings/${id}`);
        return mapBookingFromBackend(res.data);
      }
    },
    contacts: {
      getAll: async () => {
        const res = await request('/admin/contacts');
        return Array.isArray(res.data) ? res.data : [];
      },
      markRead: async (id: string) => {
        const res = await request(`/admin/contacts/${id}/read`, { method: 'PATCH' });
        return res.data;
      },
      delete: async (id: string) => {
        return request(`/admin/contacts/${id}`, { method: 'DELETE' });
      }
    }
  }
};
