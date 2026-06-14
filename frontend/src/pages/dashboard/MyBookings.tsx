import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { Calendar, MapPin, CheckCircle, XCircle, Star, X } from 'lucide-react';
import toast from 'react-hot-toast';

const ReviewModal = ({ isOpen, onClose, onSubmit, isSubmitting }: any) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900">Leave a Review</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none"
                >
                  <Star className={`h-8 w-8 ${star <= rating ? 'fill-amber-500 text-amber-500' : 'text-slate-300'}`} />
                </button>
              ))}
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">Comment</label>
            <textarea
              className="w-full border border-slate-300 rounded-md p-3 focus:ring-brand focus:border-brand"
              rows={4}
              placeholder="How was your trip?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            ></textarea>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onClose} disabled={isSubmitting}>Cancel</Button>
            <Button onClick={() => onSubmit({ rating, comment })} isLoading={isSubmitting}>Submit Review</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const MyBookings: React.FC = () => {
  const { user } = useAuth();
  const { bookings, vehicles, updateBooking, refreshBookings, addReview, reviews } = useData();
  const [activeTab, setActiveTab] = useState<'trips' | 'requests'>('trips');
  
  // Review Modal State
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedBookingForReview, setSelectedBookingForReview] = useState<any>(null);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    if (user) {
      refreshBookings();
    }
  }, [user]);

  if (!user) return null;

  const myTrips = bookings
    .filter(b => b.renterId === user.id)
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

  const rentalRequests = bookings
    .filter(b => b.ownerId === user.id)
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

  const handleCancel = async (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      try {
        await updateBooking(bookingId, { status: 'cancelled' });
        toast.success('Booking cancelled successfully');
      } catch (e) {
        console.error('Failed to cancel booking:', e);
        toast.error('Failed to cancel booking');
      }
    }
  };

  const handleConfirm = async (bookingId: string) => {
    try {
      await updateBooking(bookingId, { status: 'confirmed' });
      toast.success('Booking confirmed successfully');
    } catch (e) {
      console.error('Failed to confirm booking:', e);
      toast.error('Failed to confirm booking');
    }
  };

  const handleReject = async (bookingId: string) => {
    if (confirm('Are you sure you want to reject this request?')) {
      try {
        await updateBooking(bookingId, { status: 'rejected' });
        toast.success('Booking rejected');
      } catch (e) {
        console.error('Failed to reject booking:', e);
        toast.error('Failed to reject booking');
      }
    }
  };

  const openReviewModal = (booking: any) => {
    setSelectedBookingForReview(booking);
    setIsReviewModalOpen(true);
  };

  const handleSubmitReview = async (reviewData: { rating: number, comment: string }) => {
    if (!selectedBookingForReview) return;
    
    setIsSubmittingReview(true);
    try {
      await addReview({
        vehicleId: selectedBookingForReview.vehicleId,
        bookingId: selectedBookingForReview.id,
        rating: reviewData.rating,
        comment: reviewData.comment
      });
      toast.success('Review submitted successfully!');
      setIsReviewModalOpen(false);
      setSelectedBookingForReview(null);
      refreshBookings(); // refresh to get the updated hasReview flag
    } catch (e: any) {
      console.error('Failed to submit review:', e);
      toast.error(e.message || 'Failed to submit review');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const currentBookings = activeTab === 'trips' ? myTrips : rentalRequests;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Bookings Management</h1>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('trips')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'trips' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            My Trips
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'requests' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Rental Requests
          </button>
        </div>
      </div>

      {currentBookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-2">
            {activeTab === 'trips' ? 'No bookings yet' : 'No requests yet'}
          </h3>
          <p className="text-slate-500 mb-6">
            {activeTab === 'trips' 
              ? "You haven't booked any vehicles yet. Start exploring!" 
              : "You haven't received any rental requests for your vehicles yet."}
          </p>
          {activeTab === 'trips' && (
            <Link to="/browse">
              <Button>Find a ride</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
          <ul className="divide-y divide-slate-200">
            {currentBookings.map(booking => {
              const vehicle = booking.vehicle || vehicles.find(v => v.id === booking.vehicleId);
              if (!vehicle) return null;
              
              const hasReviewed = booking.hasReview;

              return (
                <li key={booking.id} className="p-6 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex flex-col sm:flex-row gap-6 flex-1">
                      <div className="h-24 w-32 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                        <img src={vehicle.images[0]} alt={vehicle.brand} className="h-full w-full object-cover" />
                      </div>
                      
                      <div className="flex flex-col justify-center flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-lg font-bold text-slate-900">
                            <Link to={`/vehicle/${vehicle.id}`} className="hover:text-brand">
                              {vehicle.brand} {vehicle.model}
                            </Link>
                          </h3>
                          <Badge variant={
                            booking.status === 'pending' ? 'info' : 
                            booking.status === 'approved' || booking.status === 'active' ? 'success' :
                            booking.status === 'cancelled' || booking.status === 'rejected' ? 'danger' : 'default'
                          } className="capitalize">
                            {booking.status}
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-slate-500 flex items-center mb-1">
                          <Calendar className="h-4 w-4 mr-1" />
                          {booking.startDate} to {booking.endDate}
                        </div>
                        {activeTab === 'trips' ? (
                          <div className="text-sm text-slate-500 flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {vehicle.location}
                          </div>
                        ) : (
                          <div className="text-sm text-slate-500 flex items-center">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Renter: {booking.renter?.name || `User #${booking.renterId}`}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6 sm:w-48">
                      <div className="text-lg font-bold text-slate-900 sm:mb-2">
                        ${booking.totalPrice}
                      </div>
                      
                      {activeTab === 'trips' ? (
                        <>
                          {(booking.status === 'pending' || booking.status === 'approved') && (
                            <Button variant="outline" size="sm" onClick={() => handleCancel(booking.id)} className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
                              Cancel
                            </Button>
                          )}
                          {booking.status === 'completed' && !hasReviewed && (
                            <Button variant="outline" size="sm" onClick={() => openReviewModal(booking)}>
                              Leave Review
                            </Button>
                          )}
                          {hasReviewed && (
                             <span className="text-sm text-emerald-600 flex items-center">
                               <CheckCircle className="h-4 w-4 mr-1" /> Reviewed
                             </span>
                          )}
                        </>
                      ) : (
                        <div className="flex gap-2">
                          {booking.status === 'pending' && (
                            <>
                              <button 
                                onClick={() => handleConfirm(booking.id)}
                                className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors"
                                title="Confirm Request"
                              >
                                <CheckCircle className="h-6 w-6" />
                              </button>
                              <button 
                                onClick={() => handleReject(booking.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                                title="Reject Request"
                              >
                                <XCircle className="h-6 w-6" />
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      
      <ReviewModal 
        isOpen={isReviewModalOpen} 
        onClose={() => setIsReviewModalOpen(false)} 
        onSubmit={handleSubmitReview}
        isSubmitting={isSubmittingReview}
      />
    </div>
  );
};

export default MyBookings;
