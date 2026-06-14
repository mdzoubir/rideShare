<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReviewResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'vehicle_id' => $this->vehicle_id,
            'reviewer_id' => $this->reviewer_id,
            'booking_id' => $this->booking_id,
            'rating' => $this->rating,
            'comment' => $this->comment,
            'created_at' => $this->created_at,
            'reviewer' => new UserResource($this->whenLoaded('reviewer')),
            'vehicle' => new VehicleResource($this->whenLoaded('vehicle')),
            'booking' => new BookingResource($this->whenLoaded('booking')),
        ];
    }
}
