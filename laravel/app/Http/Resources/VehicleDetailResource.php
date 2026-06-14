<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class VehicleDetailResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'title' => $this->title,
            'description' => $this->description,
            'type' => $this->type,
            'brand' => $this->brand,
            'model' => $this->model,
            'year' => $this->year,
            'price_per_day' => (float) $this->price_per_day,
            'location' => $this->location,
            'latitude' => (float) $this->latitude,
            'longitude' => (float) $this->longitude,
            'transmission' => $this->transmission,
            'fuel_type' => $this->fuel_type,
            'seats' => $this->seats,
            'status' => $this->status,
            'is_available' => (bool) $this->is_available,
            'images' => VehicleImageResource::collection($this->whenLoaded('images')),
            'features' => $this->whenLoaded('features', function () {
                return $this->features->pluck('feature');
            }),
            'owner' => new UserResource($this->whenLoaded('user')),
            'reviews' => ReviewResource::collection($this->whenLoaded('reviews')),
            'average_rating' => $this->whenLoaded('reviews', function () {
                return $this->reviews->avg('rating') ?: 0;
            }),
            'reviews_count' => $this->whenLoaded('reviews', function () {
                return $this->reviews->count();
            }),
            'created_at' => $this->created_at,
        ];
    }
}
