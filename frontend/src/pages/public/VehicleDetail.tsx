import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../utils/api';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import toast from 'react-hot-toast';
import { 
  Star, MapPin, Users, Fuel, Gauge, Calendar as CalendarIcon,
  Shield, Check, ArrowLeft, Heart
} from 'lucide-react';
import { differenceInDays, parseISO, isValid } from 'date-fns';

const VehicleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { reviews, addBooking } = useData();
  const { user } = useAuth();
  
  const [vehicle, setVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await api.vehicles.getById(id);
        setVehicle(data);
      } catch (e) {
        console.error('Failed to fetch vehicle:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);

  const vehicleReviews = useMemo(() => reviews.filter(r => r.vehicleId === id), [reviews, id]);

  const days = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = parseISO(startDate);
    const end = parseISO(endDate);
    if (!isValid(start) || !isValid(end)) return 0;
    const diff = differenceInDays(end, start);
    return diff > 0 ? diff : 0;
  }, [startDate, endDate]);

  useEffect(() => {
    const checkWishlist = async () => {
      if (!user) return;
      try {
        const wishlist = await api.wishlist.get();
        const found = wishlist.some((v: any) => v.id === id);
        setIsWishlisted(found);
      } catch (e) {
        console.error('Failed to check wishlist status:', e);
      }
    };
    checkWishlist();
  }, [id, user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand"></div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Vehicle not found</h2>
        <Button onClick={() => navigate('/browse')}>Back to Browse</Button>
      </div>
    );
  }

  const totalPrice = days * vehicle.pricePerDay;

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (days <= 0) return;
 
    setIsSubmitting(true);
    try {
      await addBooking({
        vehicleId: vehicle.id,
        startDate,
        endDate,
        totalPrice
      });
      toast.success('Booking request sent successfully!');
      navigate('/dashboard/bookings');
    } catch (err: any) {
      console.error('Failed to create booking:', err);
      toast.error(err.message || 'Failed to create booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWishlistToggle = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      if (isWishlisted) {
        await api.wishlist.remove(vehicle.id);
        setIsWishlisted(false);
      } else {
        await api.wishlist.add(vehicle.id);
        setIsWishlisted(true);
      }
    } catch (e) {
      console.error('Failed to toggle wishlist:', e);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Top Image Banner */}
      <div className="w-full h-[40vh] md:h-[50vh] relative bg-slate-900">
        <img 
          src={vehicle.images[0]} 
          alt={`${vehicle.brand} ${vehicle.model}`} 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        <div className="absolute top-6 left-6 z-10">
          <Button variant="outline" className="bg-white/10 text-white hover:bg-white/20 border-white/20" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Main Content */}
          <div className="flex-1 space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={vehicle.type === 'car' ? 'info' : 'warning'}>
                      {vehicle.type === 'car' ? 'Car' : 'Motorcycle'}
                    </Badge>
                    <div className="flex items-center text-sm font-medium text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">
                      <Star className="h-4 w-4 fill-amber-500 mr-1" />
                      {vehicle.rating} ({vehicleReviews.length} reviews)
                    </div>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
                    {vehicle.brand} {vehicle.model} <span className="text-slate-500 font-medium">{vehicle.year}</span>
                  </h1>
                </div>
                <button 
                  onClick={handleWishlistToggle}
                  className={`p-3 rounded-full transition-colors ${
                    isWishlisted 
                      ? 'bg-red-50 text-red-500 hover:bg-red-100' 
                      : 'bg-slate-100 text-slate-500 hover:text-red-500'
                  }`}
                >
                  <Heart className="h-6 w-6" fill={isWishlisted ? '#ef4444' : 'none'} />
                </button>
              </div>

              <div className="flex items-center text-slate-600 mb-8">
                <MapPin className="h-5 w-5 mr-2" />
                {vehicle.location}
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-slate-100 mb-8">
                <div className="flex flex-col items-center p-4 bg-slate-50 rounded-xl">
                  <Users className="h-6 w-6 text-brand mb-2" />
                  <span className="text-sm text-slate-500 mb-1">Seats</span>
                  <span className="font-semibold text-slate-900">{vehicle.seats || 2}</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-slate-50 rounded-xl">
                  <Gauge className="h-6 w-6 text-brand mb-2" />
                  <span className="text-sm text-slate-500 mb-1">Transmission</span>
                  <span className="font-semibold text-slate-900">{vehicle.transmission || 'Auto'}</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-slate-50 rounded-xl">
                  <Fuel className="h-6 w-6 text-brand mb-2" />
                  <span className="text-sm text-slate-500 mb-1">Fuel</span>
                  <span className="font-semibold text-slate-900">{vehicle.fuelType || 'Gasoline'}</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-slate-50 rounded-xl">
                  <Shield className="h-6 w-6 text-brand mb-2" />
                  <span className="text-sm text-slate-500 mb-1">Insurance</span>
                  <span className="font-semibold text-slate-900">Included</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Description</h2>
                <p className="text-slate-600 leading-relaxed">
                  {vehicle.description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {vehicle.features.map((feature: string, idx: number) => (
                    <div key={idx} className="flex items-center text-slate-700">
                      <Check className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Reviews</h2>
              {vehicleReviews.length > 0 ? (
                <div className="space-y-6">
                  {vehicleReviews.map(review => (
                    <div key={review.id} className="border-b border-slate-100 last:border-0 pb-6 last:pb-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 bg-brand-100 rounded-full flex items-center justify-center text-brand font-bold">
                            {review.reviewerId.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900">User {review.reviewerId}</div>
                            <div className="text-xs text-slate-500">{review.date}</div>
                          </div>
                        </div>
                        <div className="flex items-center bg-slate-50 px-2 py-1 rounded">
                          <Star className="h-4 w-4 text-amber-500 fill-amber-500 mr-1" />
                          <span className="font-medium text-sm">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-slate-600 mt-3">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 text-center py-8">No reviews yet for this vehicle.</p>
              )}
            </div>
          </div>

          {/* Booking Widget Sidebar */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sticky top-24">
              <div className="flex items-end mb-6">
                <span className="text-3xl font-bold text-slate-900">${vehicle.pricePerDay}</span>
                <span className="text-slate-500 mb-1 ml-1">/ day</span>
              </div>

              <form onSubmit={handleBooking} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Pick-up Date</label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input 
                        type="date" 
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={startDate}
                        onChange={e => setStartDate(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md focus:ring-brand focus:border-brand"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Return Date</label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input 
                        type="date" 
                        required
                        min={startDate || new Date().toISOString().split('T')[0]}
                        value={endDate}
                        onChange={e => setEndDate(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md focus:ring-brand focus:border-brand"
                      />
                    </div>
                  </div>
                </div>

                {days > 0 && (
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <h3 className="font-medium text-slate-900 mb-3">Price Summary</h3>
                    <div className="flex justify-between text-slate-600 mb-2 text-sm">
                      <span>${vehicle.pricePerDay} x {days} days</span>
                      <span>${totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-slate-600 mb-4 text-sm">
                      <span>Service Fee</span>
                      <span>$0</span>
                    </div>
                    <div className="flex justify-between font-bold text-slate-900 border-t border-slate-200 pt-3">
                      <span>Total</span>
                      <span>${totalPrice}</span>
                    </div>
                  </div>
                )}

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full" 
                  disabled={days <= 0 || isSubmitting}
                  isLoading={isSubmitting}
                >
                  {user ? 'Request to Book' : 'Log in to Book'}
                </Button>
                
                <p className="text-center text-xs text-slate-500 mt-4">
                  You won't be charged yet
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;
