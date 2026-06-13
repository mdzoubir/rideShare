<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Http\Resources\ReviewResource;
use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function index(Request $request, $vehicleId)
    {
        $reviews = Review::with(['reviewer'])
            ->where('vehicle_id', $vehicleId)
            ->latest()
            ->paginate($request->get('per_page', 15));

        return ReviewResource::collection($reviews)->additional(['success' => true]);
    }
}
