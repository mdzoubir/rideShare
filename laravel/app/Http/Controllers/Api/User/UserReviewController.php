<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\Review\ReviewRequest;
use App\Http\Resources\ReviewResource;
use App\Models\Booking;
use App\Models\Review;
use Illuminate\Http\Request;

class UserReviewController extends Controller
{
    public function store(ReviewRequest $request)
    {
        $booking = Booking::findOrFail($request->booking_id);

        $this->authorize('create', [Review::class, $booking]);

        $review = $booking->review()->create([
            'reviewer_id' => $request->user()->id,
            'vehicle_id' => $booking->vehicle_id,
            'rating' => $request->rating,
            'comment' => $request->comment,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Review submitted successfully',
            'data' => new ReviewResource($review)
        ], 201);
    }
}
