<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Models\Booking;
use Illuminate\Http\Request;

class AdminBookingController extends Controller
{
    public function index(Request $request)
    {
        $query = Booking::with(['vehicle', 'renter', 'owner']);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('user_id')) {
            $query->where(function ($q) use ($request) {
                $q->where('renter_id', $request->user_id)
                  ->orWhere('owner_id', $request->user_id);
            });
        }

        $bookings = $query->latest()->paginate($request->get('per_page', 15));

        return BookingResource::collection($bookings)->additional(['success' => true]);
    }

    public function show(Booking $booking)
    {
        return response()->json([
            'success' => true,
            'data' => new BookingResource($booking->load(['vehicle', 'renter', 'owner', 'review']))
        ]);
    }
}
