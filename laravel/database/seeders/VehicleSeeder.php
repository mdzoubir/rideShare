<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Vehicle;
use App\Models\VehicleFeature;
use App\Models\VehicleImage;
use Illuminate\Database\Seeder;

class VehicleSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::where('role', 'user')->get();

        if ($users->isEmpty()) {
            return;
        }

        $cars = [
            [
                'title' => '2023 Toyota Camry SE',
                'brand' => 'Toyota',
                'model' => 'Camry',
                'year' => 2023,
                'description' => 'The 2023 Toyota Camry SE offers a perfect blend of sportiness and comfort. With a 2.5L 4-cylinder engine and sophisticated suspension, it provides a smooth yet engaging drive. Features include Apple CarPlay, Android Auto, and Toyota Safety Sense.',
                'price_per_day' => 65.00,
                'transmission' => 'automatic',
                'fuel_type' => 'petrol',
                'seats' => 5,
                'location' => 'Los Angeles, CA',
                'images' => [
                    'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1623916523635-f48f43088b9c?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Bluetooth', 'Backup Camera', 'Cruise Control', 'Apple CarPlay', 'Lane Departure Warning']
            ],
            [
                'title' => '2022 Honda Civic Sport',
                'brand' => 'Honda',
                'model' => 'Civic',
                'year' => 2022,
                'description' => 'A modern classic, the 2022 Honda Civic Sport features a sleek design and agile handling. The 2.0L engine is efficient and responsive, making it ideal for both city driving and highway cruising.',
                'price_per_day' => 58.00,
                'transmission' => 'automatic',
                'fuel_type' => 'petrol',
                'seats' => 5,
                'location' => 'San Francisco, CA',
                'images' => [
                    'https://images.unsplash.com/photo-1606159068539-43f36b73460b?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1593714604578-d9e41b00c6c6?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1618501170248-9c825501901b?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Smart Entry', 'Sport Pedals', 'Remote Engine Start', 'Android Auto', 'Blind Spot Info']
            ],
            [
                'title' => '2024 Tesla Model 3',
                'brand' => 'Tesla',
                'model' => 'Model 3',
                'year' => 2024,
                'description' => 'Experience the future with the 2024 Tesla Model 3. This all-electric sedan offers unparalleled acceleration, long range, and advanced Autopilot features. The minimalist interior is dominated by a stunning 15-inch touchscreen.',
                'price_per_day' => 120.00,
                'transmission' => 'automatic',
                'fuel_type' => 'electric',
                'seats' => 5,
                'location' => 'Miami, FL',
                'images' => [
                    'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1561580119-6199e1193581?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Autopilot', 'Premium Audio', 'Heated Seats', 'Glass Roof', 'Wireless Charging']
            ],
            [
                'title' => '2021 BMW M3 Competition',
                'brand' => 'BMW',
                'model' => 'M3',
                'year' => 2021,
                'description' => 'The ultimate driving machine. This BMW M3 Competition packs a 503-hp twin-turbo inline-six, delivering blistering performance and razor-sharp handling. Carbon fiber accents and M Sport seats complete the experience.',
                'price_per_day' => 195.00,
                'transmission' => 'automatic',
                'fuel_type' => 'petrol',
                'seats' => 5,
                'location' => 'Chicago, IL',
                'images' => [
                    'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1603553323145-84f936495208?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['M Drive Professional', 'Heads-up Display', 'Harman Kardon Sound', 'Parking Assistant Plus', 'Navigation']
            ],
            [
                'title' => '2023 Ford Mustang GT',
                'brand' => 'Ford',
                'model' => 'Mustang',
                'year' => 2023,
                'description' => 'Unleash the roar of the 5.0L V8 engine in this 2023 Ford Mustang GT. Iconic style meets modern technology in this legendary muscle car. Perfect for coastal drives or open highways.',
                'price_per_day' => 110.00,
                'transmission' => 'automatic',
                'fuel_type' => 'petrol',
                'seats' => 4,
                'location' => 'Austin, TX',
                'images' => [
                    'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1547744152-14d985cb937f?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1612544448775-bfe6326feb35?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['V8 Engine', 'Leather Seats', 'Brembo Brakes', 'Active Valve Exhaust', 'Sync 3']
            ],
            [
                'title' => '2022 Mercedes-Benz C300',
                'brand' => 'Mercedes-Benz',
                'model' => 'C-Class',
                'year' => 2022,
                'description' => 'Luxury and innovation define the 2022 C-Class. A refined 2.0L turbocharged engine with mild-hybrid technology provides effortless power, while the interior offers S-Class levels of sophistication.',
                'price_per_day' => 135.00,
                'transmission' => 'automatic',
                'fuel_type' => 'hybrid',
                'seats' => 5,
                'location' => 'New York, NY',
                'images' => [
                    'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1617469767053-d3b508a0d182?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1616680214084-22670de1bc82?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Ambient Lighting', 'MBUX Infotainment', 'Fingerprint Scanner', 'Heated Steering Wheel', 'Burmester Sound']
            ],
            [
                'title' => '2023 Audi A4 S-Line',
                'brand' => 'Audi',
                'model' => 'A4',
                'year' => 2023,
                'description' => 'The Audi A4 S-Line combines understated elegance with Quattro all-wheel drive performance. A tech-forward cabin featuring the Virtual Cockpit ensures a connected and premium journey.',
                'price_per_day' => 95.00,
                'transmission' => 'automatic',
                'fuel_type' => 'petrol',
                'seats' => 5,
                'location' => 'Seattle, WA',
                'images' => [
                    'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1541348263662-e0c86430ec07?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Quattro AWD', 'Virtual Cockpit', 'Sunroof', 'Matrix LED Headlights', 'Leather Interior']
            ],
            [
                'title' => '2020 Jeep Wrangler Unlimited',
                'brand' => 'Jeep',
                'model' => 'Wrangler',
                'year' => 2020,
                'description' => 'Go anywhere with the legendary Jeep Wrangler. This Unlimited model features four doors and a removable hardtop, perfect for outdoor adventures and weekend getaways.',
                'price_per_day' => 85.00,
                'transmission' => 'manual',
                'fuel_type' => 'petrol',
                'seats' => 5,
                'location' => 'Denver, CO',
                'images' => [
                    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1539149182168-34f5eaa5550d?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1566473065146-d21880a9dd71?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['4WD', 'Removable Roof', 'All-Terrain Tires', 'Tow Package', 'Alpine Audio']
            ],
            [
                'title' => '2024 Volkswagen Golf GTI',
                'brand' => 'Volkswagen',
                'model' => 'Golf GTI',
                'year' => 2024,
                'description' => 'The original hot hatch. The 2024 Golf GTI offers a perfect mix of practicality and performance. Its 2.0L turbocharged engine and precision handling make every drive exciting.',
                'price_per_day' => 75.00,
                'transmission' => 'automatic',
                'fuel_type' => 'petrol',
                'seats' => 5,
                'location' => 'Portland, OR',
                'images' => [
                    'https://images.unsplash.com/photo-1602166549142-96055b61e2e6?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1621932953986-15fcfec9462d?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Plaid Seats', 'Turbocharged Engine', 'Drive Mode Select', 'Wireless App-Connect', 'Adaptive Cruise']
            ],
            [
                'title' => '2022 Hyundai Ioniq 5',
                'brand' => 'Hyundai',
                'model' => 'Ioniq 5',
                'year' => 2022,
                'description' => 'A breakthrough in EV design, the Ioniq 5 features retro-futuristic styling and ultra-fast charging capabilities. Its spacious, lounge-like interior provides ultimate comfort for all passengers.',
                'price_per_day' => 110.00,
                'transmission' => 'automatic',
                'fuel_type' => 'electric',
                'seats' => 5,
                'location' => 'Phoenix, AZ',
                'images' => [
                    'https://images.unsplash.com/photo-1662512111162-43187c9f691b?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1664366629921-2f7a07096c42?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1647443187653-5d7f1d441113?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Ultra-fast Charging', 'V2L Support', 'Sliding Center Console', 'Panoramic Roof', 'Smart Park']
            ],
        ];

        $motorcycles = [
            [
                'title' => '2023 Honda CB500F',
                'brand' => 'Honda',
                'model' => 'CB500F',
                'year' => 2023,
                'description' => 'The Honda CB500F is the perfect entry-level naked bike. Agile, reliable, and powered by a smooth parallel-twin engine, it\'s great for city commuting and weekend canyon carving.',
                'price_per_day' => 45.00,
                'transmission' => 'manual',
                'fuel_type' => 'petrol',
                'seats' => 2,
                'location' => 'San Diego, CA',
                'images' => [
                    'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1485901881755-d1633503154e?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['ABS', 'LED Lighting', 'Assist/Slipper Clutch', 'LCD Instrument Panel']
            ],
            [
                'title' => '2022 Yamaha MT-07',
                'brand' => 'Yamaha',
                'model' => 'MT-07',
                'year' => 2022,
                'description' => 'Known for its "Master of Torque" engine, the MT-07 provides an exhilarating ride with plenty of character. Its lightweight chassis and upright position make it a favorite for many riders.',
                'price_per_day' => 50.00,
                'transmission' => 'manual',
                'fuel_type' => 'petrol',
                'seats' => 2,
                'location' => 'Las Vegas, NV',
                'images' => [
                    'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1615172286313-1a0529944605?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1615172282298-6f6007ec141c?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Crossplane Engine', 'LED Headlight', 'Compact Chassis', 'Digital Display']
            ],
            [
                'title' => '2024 Kawasaki Ninja 400',
                'brand' => 'Kawasaki',
                'model' => 'Ninja 400',
                'year' => 2024,
                'description' => 'The Ninja 400 offers approachable power and sharp styling. Whether you\'re a beginner or an experienced rider looking for a nimble sportbike, the Ninja 400 delivers.',
                'price_per_day' => 48.00,
                'transmission' => 'manual',
                'fuel_type' => 'petrol',
                'seats' => 2,
                'location' => 'Atlanta, GA',
                'images' => [
                    'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1522063007474-d86fa9349471?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Slip-and-Assist Clutch', 'Uni-Trak Rear Suspension', 'Lightweight Trellis Frame']
            ],
            [
                'title' => '2021 Harley-Davidson Iron 883',
                'brand' => 'Harley-Davidson',
                'model' => 'Iron 883',
                'year' => 2021,
                'description' => 'The Iron 883 is the quintessential modern-day cruiser. Blacked-out finishes, a tucked-and-rolled seat, and that signature Harley-Davidson V-twin sound make it an icon of the road.',
                'price_per_day' => 85.00,
                'transmission' => 'manual',
                'fuel_type' => 'petrol',
                'seats' => 1,
                'location' => 'Nashville, TN',
                'images' => [
                    'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1558980394-0a06c4631733?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Evolution Engine', 'Blacked-out Look', 'Low Seat Height', 'Drag-style Bars']
            ],
            [
                'title' => '2023 Ducati Monster Plus',
                'brand' => 'Ducati',
                'model' => 'Monster',
                'year' => 2023,
                'description' => 'Pure Italian style and performance. The Ducati Monster Plus is compact, light, and packed with technology. Its Testastretta 11° engine provides thrilling power across the rev range.',
                'price_per_day' => 125.00,
                'transmission' => 'manual',
                'fuel_type' => 'petrol',
                'seats' => 2,
                'location' => 'Miami, FL',
                'images' => [
                    'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1591637333110-7217036c1e21?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1591637333010-863df7054f46?auto=format&fit=crop&w=800&q=80'
                ],
                'features' => ['Ducati Quick Shift', 'TFT Display', 'Riding Modes', 'Power Launch', 'Cornering ABS']
            ],
        ];

        $allVehicles = array_merge(
            array_map(fn($v) => array_merge($v, ['type' => 'car']), $cars),
            array_map(fn($v) => array_merge($v, ['type' => 'motorcycle']), $motorcycles)
        );

        foreach ($allVehicles as $v) {
            $images = $v['images'];
            $features = $v['features'];
            unset($v['images'], $v['features']);

            $vehicle = Vehicle::create(array_merge($v, [
                'user_id' => $users->random()->id,
                'status' => 'approved',
                'is_available' => true,
                'latitude' => rand(-90000000, 90000000) / 1000000,
                'longitude' => rand(-180000000, 180000000) / 1000000,
            ]));

            foreach ($images as $index => $path) {
                VehicleImage::create([
                    'vehicle_id' => $vehicle->id,
                    'path' => $path,
                    'is_primary' => $index === 0,
                ]);
            }

            foreach ($features as $feature) {
                VehicleFeature::create([
                    'vehicle_id' => $vehicle->id,
                    'feature' => $feature,
                ]);
            }
        }
    }
}
