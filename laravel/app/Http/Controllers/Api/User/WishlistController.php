<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Http\Resources\WishlistResource;
use App\Models\Vehicle;
use App\Models\Wishlist;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request)
    {
        $wishlists = $request->user()->wishlists()->with('vehicle.images')->latest()->get();

        return response()->json([
            'success' => true,
            'data' => WishlistResource::collection($wishlists)
        ]);
    }

    public function store(Request $request, $vehicleId)
    {
        $vehicle = Vehicle::findOrFail($vehicleId);

        $wishlist = $request->user()->wishlists()->firstOrCreate([
            'vehicle_id' => $vehicle->id
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Vehicle added to wishlist',
            'data' => new WishlistResource($wishlist->load('vehicle'))
        ], 201);
    }

    public function destroy(Request $request, $vehicleId)
    {
        $request->user()->wishlists()->where('vehicle_id', $vehicleId)->delete();

        return response()->json([
            'success' => true,
            'message' => 'Vehicle removed from wishlist'
        ]);
    }
}
