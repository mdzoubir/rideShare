<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\VehicleResource;
use App\Models\Vehicle;
use Illuminate\Http\Request;

class AdminVehicleController extends Controller
{
    public function index(Request $request)
    {
        $query = Vehicle::with(['user', 'images' => function($q) {
            $q->where('is_primary', true)->orWhereRaw('id IN (SELECT MIN(id) FROM vehicle_images GROUP BY vehicle_id)');
        }]);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $vehicles = $query->latest()->paginate($request->get('per_page', 15));

        return VehicleResource::collection($vehicles)->additional(['success' => true]);
    }

    public function approve(Vehicle $vehicle)
    {
        $vehicle->update(['status' => 'approved']);

        return response()->json([
            'success' => true,
            'message' => 'Vehicle approved successfully',
            'data' => new VehicleResource($vehicle)
        ]);
    }

    public function reject(Request $request, Vehicle $vehicle)
    {
        $vehicle->update(['status' => 'rejected']);

        return response()->json([
            'success' => true,
            'message' => 'Vehicle rejected successfully',
            'data' => new VehicleResource($vehicle)
        ]);
    }

    public function destroy(Vehicle $vehicle)
    {
        $vehicle->delete();

        return response()->json([
            'success' => true,
            'message' => 'Vehicle deleted successfully'
        ]);
    }
}
