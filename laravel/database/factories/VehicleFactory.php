<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class VehicleFactory extends Factory
{
    public function definition(): array
    {
        $type = fake()->randomElement(['car', 'motorcycle']);
        return [
            'user_id' => User::factory(),
            'title' => fake()->words(3, true),
            'description' => fake()->paragraph(),
            'type' => $type,
            'brand' => fake()->randomElement(['Toyota', 'Honda', 'BMW', 'Mercedes', 'Audi']),
            'model' => fake()->word(),
            'year' => fake()->numberBetween(2010, 2024),
            'price_per_day' => fake()->randomFloat(2, 20, 200),
            'location' => fake()->city(),
            'latitude' => fake()->latitude(),
            'longitude' => fake()->longitude(),
            'transmission' => fake()->randomElement(['manual', 'automatic']),
            'fuel_type' => fake()->randomElement(['petrol', 'diesel', 'electric', 'hybrid']),
            'seats' => $type === 'car' ? fake()->numberBetween(2, 7) : null,
            'status' => 'approved',
            'is_available' => fake()->boolean(80),
        ];
    }
}
