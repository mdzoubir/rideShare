<?php

namespace App\Policies;

use App\Models\Booking;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class BookingPolicy
{
    public function before(User $user, string $ability): bool|null
    {
        if ($user->role === 'admin') {
            return true;
        }

        return null;
    }

    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Booking $booking): bool
    {
        return $user->id === $booking->renter_id || $user->id === $booking->owner_id;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function cancel(User $user, Booking $booking): bool
    {
        return $user->id === $booking->renter_id && in_array($booking->status, ['pending', 'confirmed']);
    }

    public function confirmOrReject(User $user, Booking $booking): bool
    {
        return $user->id === $booking->owner_id;
    }
}
