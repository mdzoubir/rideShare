<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\Booking\BookingRequest;
use App\Http\Resources\BookingResource;
use App\Models\Booking;
use App\Models\Vehicle;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class UserBookingController extends Controller
{
    public function index(Request $request)
    {
        $bookings = $request->user()->bookingsAsRenter()->with(['vehicle.images', 'owner'])->latest()->get();
        return response()->json([
            'success' => true,
            'data' => BookingResource::collection($bookings)
        ]);
    }

    public function store(BookingRequest $request)
    {
        $vehicle = Vehicle::findOrFail($request->vehicle_id);

        if ($vehicle->user_id === $request->user()->id) {
            throw ValidationException::withMessages(['vehicle_id' => 'You cannot book your own vehicle.']);
        }

        if (! $vehicle->is_available || $vehicle->status !== 'approved') {
            throw ValidationException::withMessages(['vehicle_id' => 'Vehicle is not available for booking.']);
        }

        // Check for conflicts
        $conflict = Booking::where('vehicle_id', $vehicle->id)
            ->whereIn('status', ['confirmed', 'active'])
            ->where(function ($query) use ($request) {
                $query->whereBetween('start_date', [$request->start_date, $request->end_date])
                    ->orWhereBetween('end_date', [$request->start_date, $request->end_date])
                    ->orWhere(function ($query) use ($request) {
                        $query->where('start_date', '<=', $request->start_date)
                              ->where('end_date', '>=', $request->end_date);
                    });
            })->exists();

        if ($conflict) {
            throw ValidationException::withMessages(['dates' => 'Vehicle is already booked for these dates.']);
        }

        $startDate = Carbon::parse($request->start_date);
        $endDate = Carbon::parse($request->end_date);
        $totalDays = $startDate->diffInDays($endDate) + 1;
        $totalPrice = $totalDays * $vehicle->price_per_day;

        $booking = $request->user()->bookingsAsRenter()->create([
            'vehicle_id' => $vehicle->id,
            'owner_id' => $vehicle->user_id,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'total_days' => $totalDays,
            'total_price' => $totalPrice,
            'notes' => $request->notes,
        ]);

        $booking->load(['vehicle.images', 'owner', 'renter']);

        return response()->json([
            'success' => true,
            'message' => 'Booking request sent successfully',
            'data' => new BookingResource($booking)
        ], 201);
    }

    public function show(Booking $booking)
    {
        $this->authorize('view', $booking);

        return response()->json([
            'success' => true,
            'data' => new BookingResource($booking->load(['vehicle.images', 'owner', 'renter']))
        ]);
    }

    public function cancel(Request $request, Booking $booking)
    {
        $this->authorize('cancel', $booking);

        $booking->update([
            'status' => 'cancelled',
            'cancelled_at' => now(),
            'cancellation_reason' => $request->cancellation_reason,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Booking cancelled successfully',
            'data' => new BookingResource($booking)
        ]);
    }
}
