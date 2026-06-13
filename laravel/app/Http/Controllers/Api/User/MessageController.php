<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\Message\MessageRequest;
use App\Http\Resources\MessageResource;
use App\Models\Message;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $messages = Message::where('sender_id', $userId)
            ->orWhere('receiver_id', $userId)
            ->with(['sender', 'receiver'])
            ->latest()
            ->get()
            ->groupBy(function ($msg) use ($userId) {
                return $msg->sender_id === $userId ? $msg->receiver_id : $msg->sender_id;
            });

        // Map to get the latest message per conversation
        $conversations = $messages->map(function ($conversationMessages) {
            return new MessageResource($conversationMessages->first());
        })->values();

        return response()->json([
            'success' => true,
            'data' => $conversations
        ]);
    }

    public function show(Request $request, $userId)
    {
        $myId = $request->user()->id;

        $messages = Message::where(function ($q) use ($myId, $userId) {
                $q->where('sender_id', $myId)->where('receiver_id', $userId);
            })
            ->orWhere(function ($q) use ($myId, $userId) {
                $q->where('sender_id', $userId)->where('receiver_id', $myId);
            })
            ->with(['sender', 'receiver', 'booking'])
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => MessageResource::collection($messages)
        ]);
    }

    public function store(MessageRequest $request)
    {
        $message = $request->user()->messagesSent()->create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Message sent successfully',
            'data' => new MessageResource($message->load(['sender', 'receiver']))
        ], 201);
    }

    public function markAsRead(Request $request, Message $message)
    {
        if ($message->receiver_id !== $request->user()->id) {
            abort(403);
        }

        $message->update(['is_read' => true]);

        return response()->json([
            'success' => true,
            'message' => 'Message marked as read'
        ]);
    }
}
