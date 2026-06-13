<?php

namespace Database\Factories;

use App\Models\Booking;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class MessageFactory extends Factory
{
    public function definition(): array
    {
        return [
            'sender_id' => User::factory(),
            'receiver_id' => User::factory(),
            'booking_id' => fake()->optional()->randomElement([Booking::factory()]),
            'body' => fake()->sentence(),
            'is_read' => fake()->boolean(),
        ];
    }
}
