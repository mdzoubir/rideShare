<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\User;
use App\Models\Vehicle;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookingSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::where('role', 'user')->get();
        $vehicles = Vehicle::all();

        if ($users->isEmpty() || $vehicles->isEmpty()) {
            return;
        }

        // 30 bookings
        for ($i = 0; $i < 30; $i++) {
            $vehicle = $vehicles->random();
            $renter = $users->except([$vehicle->user_id])->random();

            Booking::factory()->create([
                'vehicle_id' => $vehicle->id,
                'owner_id' => $vehicle->user_id,
                'renter_id' => $renter->id,
            ]);
        }
    }
}
