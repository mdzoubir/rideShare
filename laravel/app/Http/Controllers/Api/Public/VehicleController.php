<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Http\Resources\VehicleDetailResource;
use App\Http\Resources\VehicleResource;
use App\Models\Vehicle;
use Illuminate\Http\Request;

class VehicleController extends Controller
{
    public function index(Request $request)
    {
        $query = Vehicle::where('status', 'approved')
            ->where('is_available', true)
            ->with(['images' => function($q) {
                $q->where('is_primary', true)->orWhereRaw('id IN (SELECT MIN(id) FROM vehicle_images GROUP BY vehicle_id)');
            }, 'user']);

        // Filters
        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }
        if ($request->filled('brand')) {
            $query->where('brand', 'like', '%' . $request->brand . '%');
        }
        if ($request->filled('min_price')) {
            $query->where('price_per_day', '>=', $request->min_price);
        }
        if ($request->filled('max_price')) {
            $query->where('price_per_day', '<=', $request->max_price);
        }
        if ($request->filled('location')) {
            $query->where('location', 'like', '%' . $request->location . '%');
        }
        if ($request->filled('transmission')) {
            $query->where('transmission', $request->transmission);
        }
        if ($request->filled('fuel_type')) {
            $query->where('fuel_type', $request->fuel_type);
        }
        if ($request->filled('seats')) {
            $query->where('seats', '>=', $request->seats);
        }

        if ($request->filled('start_date') && $request->filled('end_date')) {
            $query->whereDoesntHave('bookings', function ($q) use ($request) {
                $q->whereIn('status', ['confirmed', 'active'])
                  ->where(function ($query) use ($request) {
                      $query->whereBetween('start_date', [$request->start_date, $request->end_date])
                            ->orWhereBetween('end_date', [$request->start_date, $request->end_date])
                            ->orWhere(function ($query) use ($request) {
                                $query->where('start_date', '<=', $request->start_date)
                                      ->where('end_date', '>=', $request->end_date);
                            });
                  });
            });
        }

        // Sorting
        $sortBy = $request->get('sort_by', 'newest');
        switch ($sortBy) {
            case 'price_asc':
                $query->orderBy('price_per_day', 'asc');
                break;
            case 'price_desc':
                $query->orderBy('price_per_day', 'desc');
                break;
            case 'rating':
                $query->withAvg('reviews', 'rating')->orderByDesc('reviews_avg_rating');
                break;
            case 'newest':
            default:
                $query->orderBy('created_at', 'desc');
                break;
        }

        $perPage = $request->get('per_page', 12);
        $vehicles = $query->paginate($perPage);

        return VehicleResource::collection($vehicles)->additional(['success' => true]);
    }

    public function show($id)
    {
        $vehicle = Vehicle::with(['images', 'features', 'reviews.reviewer', 'user'])
            ->where('status', 'approved')
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => new VehicleDetailResource($vehicle)
        ]);
    }
}
