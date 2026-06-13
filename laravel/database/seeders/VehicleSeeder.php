<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Vehicle;
use App\Models\VehicleFeature;
use App\Models\VehicleImage;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class VehicleSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::where('role', 'user')->get();

        if ($users->isEmpty()) {
            return;
        }

        // 20 vehicles
        for ($i = 0; $i < 20; $i++) {
            $vehicle = Vehicle::factory()->create([
                'user_id' => $users->random()->id,
                'status' => 'approved',
            ]);

            // 3-5 images
            $imageCount = rand(3, 5);
            for ($j = 0; $j < $imageCount; $j++) {
                VehicleImage::factory()->create([
                    'vehicle_id' => $vehicle->id,
                    'path' => 'https://picsum.photos/seed/' . $vehicle->id . '_' . $j . '/800/600',
                    'is_primary' => $j === 0,
                ]);
            }

            // 3-6 features
            $featureCount = rand(3, 6);
            $features = collect(['Bluetooth', 'GPS', 'Child Seat', 'Sunroof', 'Backup Camera', 'Heated Seats', 'Apple CarPlay', 'Android Auto'])
                ->random($featureCount);
            
            foreach ($features as $feature) {
                VehicleFeature::factory()->create([
                    'vehicle_id' => $vehicle->id,
                    'feature' => $feature,
                ]);
            }
        }
    }
}
