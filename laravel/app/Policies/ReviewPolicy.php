<?php

namespace App\Policies;

use App\Models\Booking;
use App\Models\Review;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class ReviewPolicy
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

    public function view(User $user, Review $review): bool
    {
        return true;
    }

    public function create(User $user, Booking $booking): bool
    {
        if ($user->id !== $booking->renter_id) {
            return false;
        }

        if ($booking->status !== 'completed') {
            return false;
        }

        if ($booking->review()->exists()) {
            return false;
        }

        return true;
    }

    public function update(User $user, Review $review): bool
    {
        return $user->id === $review->reviewer_id;
    }

    public function delete(User $user, Review $review): bool
    {
        return $user->id === $review->reviewer_id;
    }
}
