<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class RentalRequestController extends Controller
{
    public function index(Request $request)
    {
        $requests = $request->user()->bookingsAsOwner()->with(['vehicle', 'renter'])->latest()->get();
        return response()->json([
            'success' => true,
            'data' => BookingResource::collection($requests)
        ]);
    }

    public function confirm(Booking $booking)
    {
        $this->authorize('confirmOrReject', $booking);

        if ($booking->status !== 'pending') {
            throw ValidationException::withMessages(['status' => 'Only pending requests can be confirmed.']);
        }

        $booking->update(['status' => 'confirmed']);

        return response()->json([
            'success' => true,
            'message' => 'Booking confirmed successfully',
            'data' => new BookingResource($booking)
        ]);
    }

    public function reject(Booking $booking)
    {
        $this->authorize('confirmOrReject', $booking);

        if ($booking->status !== 'pending') {
            throw ValidationException::withMessages(['status' => 'Only pending requests can be rejected.']);
        }

        $booking->update(['status' => 'rejected']);

        return response()->json([
            'success' => true,
            'message' => 'Booking rejected successfully',
            'data' => new BookingResource($booking)
        ]);
    }
}
