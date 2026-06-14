<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BookingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'vehicle_id' => $this->vehicle_id,
            'renter_id' => $this->renter_id,
            'owner_id' => $this->owner_id,
            'start_date' => $this->start_date->format('Y-m-d'),
            'end_date' => $this->end_date->format('Y-m-d'),
            'total_days' => $this->total_days,
            'total_price' => (float) $this->total_price,
            'status' => $this->status,
            'notes' => $this->notes,
            'cancelled_at' => $this->cancelled_at,
            'cancellation_reason' => $this->cancellation_reason,
            'created_at' => $this->created_at,
            'has_review' => $this->review()->exists(),
            'vehicle' => new VehicleResource($this->whenLoaded('vehicle')),
            'renter' => new UserResource($this->whenLoaded('renter')),
            'owner' => new UserResource($this->whenLoaded('owner')),
            'review' => new ReviewResource($this->whenLoaded('review')),
        ];
    }
}
