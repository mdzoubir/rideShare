<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Review;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    public function run(): void
    {
        $completedBookings = Booking::where('status', 'completed')->get();

        // Ensure we have some completed bookings, let's force 20 to be completed if they aren't
        $bookingsToReview = Booking::inRandomOrder()->limit(20)->get();
        foreach ($bookingsToReview as $booking) {
            $booking->update(['status' => 'completed']);
            
            Review::factory()->create([
                'booking_id' => $booking->id,
                'reviewer_id' => $booking->renter_id,
                'vehicle_id' => $booking->vehicle_id,
            ]);
        }
    }
}
