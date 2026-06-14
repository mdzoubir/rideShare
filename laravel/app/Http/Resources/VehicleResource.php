<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class VehicleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'title' => $this->title,
            'type' => $this->type,
            'brand' => $this->brand,
            'model' => $this->model,
            'year' => $this->year,
            'price_per_day' => (float) $this->price_per_day,
            'location' => $this->location,
            'description' => $this->description,
            'transmission' => $this->transmission,
            'fuel_type' => $this->fuel_type,
            'seats' => $this->seats,
            'status' => $this->status,
            'is_available' => (bool) $this->is_available,
            'images' => VehicleImageResource::collection($this->whenLoaded('images')),
            'primary_image' => new VehicleImageResource($this->images->where('is_primary', true)->first() ?? $this->images->first()),
            'owner' => new UserResource($this->whenLoaded('user')),
        ];
    }
}
