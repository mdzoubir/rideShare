<?php

namespace Database\Factories;

use App\Models\Vehicle;
use Illuminate\Database\Eloquent\Factories\Factory;

class VehicleImageFactory extends Factory
{
    public function definition(): array
    {
        return [
            'vehicle_id' => Vehicle::factory(),
            'path' => 'https://picsum.photos/seed/' . fake()->uuid() . '/800/600', // Mock URL
            'is_primary' => false,
        ];
    }
}
