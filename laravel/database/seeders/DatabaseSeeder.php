<?php

namespace Database\Seeders;

use App\Models\Message;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            VehicleSeeder::class,
            BookingSeeder::class,
            ReviewSeeder::class,
        ]);

        // Create some messages between random users
        $users = User::all();
        if ($users->count() >= 2) {
            for ($i = 0; $i < 20; $i++) {
                $sender = $users->random();
                $receiver = $users->except([$sender->id])->random();
                
                Message::factory()->create([
                    'sender_id' => $sender->id,
                    'receiver_id' => $receiver->id,
                ]);
            }
        }
    }
}
