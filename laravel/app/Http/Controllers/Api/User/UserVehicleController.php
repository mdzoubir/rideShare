<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\Vehicle\VehicleImageRequest;
use App\Http\Requests\Vehicle\VehicleRequest;
use App\Http\Resources\VehicleResource;
use App\Models\Vehicle;
use App\Models\VehicleImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class UserVehicleController extends Controller
{
    public function index(Request $request)
    {
        $vehicles = $request->user()->vehicles()
            ->with(['images' => function($q) {
                $q->where('is_primary', true)->orWhereRaw('id IN (SELECT MIN(id) FROM vehicle_images GROUP BY vehicle_id)');
            }])
            ->latest()
            ->get();
        return response()->json([
            'success' => true,
            'data' => VehicleResource::collection($vehicles)
        ]);
    }

    public function store(VehicleRequest $request)
    {
        $vehicle = $request->user()->vehicles()->create($request->validated());

        if ($request->has('features')) {
            foreach ($request->features as $feature) {
                $vehicle->features()->create(['feature' => $feature]);
            }
        }

        if ($request->has('image_url')) {
            $vehicle->images()->create([
                'path' => $request->image_url,
                'is_primary' => true,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Vehicle listed successfully',
            'data' => new VehicleResource($vehicle->load(['features', 'images']))
        ], 201);
    }

    public function update(VehicleRequest $request, Vehicle $vehicle)
    {
        $this->authorize('update', $vehicle);

        $vehicle->update($request->validated());

        if ($request->has('features')) {
            $vehicle->features()->delete();
            foreach ($request->features as $feature) {
                $vehicle->features()->create(['feature' => $feature]);
            }
        }

        if ($request->has('image_url')) {
            // Update or create primary image
            $vehicle->images()->where('is_primary', true)->delete();
            $vehicle->images()->create([
                'path' => $request->image_url,
                'is_primary' => true,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Vehicle updated successfully',
            'data' => new VehicleResource($vehicle->load(['features', 'images']))
        ]);
    }

    public function destroy(Vehicle $vehicle)
    {
        $this->authorize('delete', $vehicle);
        
        foreach ($vehicle->images as $image) {
            Storage::disk('public')->delete($image->path);
        }

        $vehicle->delete();

        return response()->json([
            'success' => true,
            'message' => 'Vehicle deleted successfully'
        ]);
    }

    public function toggleAvailability(Vehicle $vehicle)
    {
        $this->authorize('update', $vehicle);

        $vehicle->update(['is_available' => !$vehicle->is_available]);

        return response()->json([
            'success' => true,
            'message' => 'Availability toggled successfully',
            'data' => new VehicleResource($vehicle)
        ]);
    }

    public function uploadImages(VehicleImageRequest $request, Vehicle $vehicle)
    {
        $this->authorize('update', $vehicle);

        $images = [];
        foreach ($request->file('images') as $file) {
            $path = $file->store('vehicles/' . $vehicle->id, 'public');
            $images[] = $vehicle->images()->create([
                'path' => $path,
                'is_primary' => $vehicle->images()->count() === 0 ? true : false,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Images uploaded successfully',
            'data' => new VehicleResource($vehicle->load('images'))
        ], 201);
    }

    public function deleteImage(Vehicle $vehicle, $imageId)
    {
        $this->authorize('update', $vehicle);

        $image = $vehicle->images()->findOrFail($imageId);
        Storage::disk('public')->delete($image->path);
        $image->delete();

        return response()->json([
            'success' => true,
            'message' => 'Image deleted successfully'
        ]);
    }

    public function setPrimaryImage(Vehicle $vehicle, $imageId)
    {
        $this->authorize('update', $vehicle);

        $vehicle->images()->update(['is_primary' => false]);
        $vehicle->images()->findOrFail($imageId)->update(['is_primary' => true]);

        return response()->json([
            'success' => true,
            'message' => 'Primary image set successfully'
        ]);
    }
}
