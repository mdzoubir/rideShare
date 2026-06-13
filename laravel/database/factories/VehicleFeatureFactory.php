<?php

namespace Database\Factories;

use App\Models\Vehicle;
use Illuminate\Database\Eloquent\Factories\Factory;

class VehicleFeatureFactory extends Factory
{
    public function definition(): array
    {
        return [
            'vehicle_id' => Vehicle::factory(),
            'feature' => fake()->randomElement(['Bluetooth', 'GPS', 'Child Seat', 'Sunroof', 'Backup Camera']),
        ];
    }
}
