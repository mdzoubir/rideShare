<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Vehicle;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\Factory;

class BookingFactory extends Factory
{
    public function definition(): array
    {
        $start = fake()->dateTimeBetween('-1 month', '+1 month');
        $end = fake()->dateTimeBetween($start, Carbon::parse($start)->addDays(10));
        
        return [
            'vehicle_id' => Vehicle::factory(),
            'renter_id' => User::factory(),
            'owner_id' => User::factory(),
            'start_date' => $start,
            'end_date' => $end,
            'total_days' => Carbon::parse($start)->diffInDays($end) + 1,
            'total_price' => fake()->randomFloat(2, 50, 1000),
            'status' => fake()->randomElement(['pending', 'confirmed', 'active', 'completed', 'cancelled']),
            'notes' => fake()->optional()->sentence(),
        ];
    }
}
