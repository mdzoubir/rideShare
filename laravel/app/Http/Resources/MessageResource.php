<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MessageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'sender_id' => $this->sender_id,
            'receiver_id' => $this->receiver_id,
            'booking_id' => $this->booking_id,
            'body' => $this->body,
            'is_read' => (bool) $this->is_read,
            'created_at' => $this->created_at,
            'sender' => new UserResource($this->whenLoaded('sender')),
            'receiver' => new UserResource($this->whenLoaded('receiver')),
            'booking' => new BookingResource($this->whenLoaded('booking')),
        ];
    }
}
