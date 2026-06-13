<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UserStatsController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $totalListings = $user->vehicles()->count();
        $activeBookings = $user->bookingsAsOwner()->where('status', 'active')->count();
        $completedBookings = $user->bookingsAsOwner()->where('status', 'completed')->count();
        $totalEarnings = $user->bookingsAsOwner()->where('status', 'completed')->sum('total_price');
        $unreadMessages = $user->messagesReceived()->where('is_read', false)->count();

        return response()->json([
            'success' => true,
            'data' => [
                'total_listings' => $totalListings,
                'active_bookings' => $activeBookings,
                'completed_bookings' => $completedBookings,
                'total_earnings' => (float) $totalEarnings,
                'unread_messages' => $unreadMessages,
            ]
        ]);
    }
}
