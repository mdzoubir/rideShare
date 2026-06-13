<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\User;
use App\Models\Vehicle;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminStatsController extends Controller
{
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => [
                'total_users' => User::count(),
                'total_vehicles' => Vehicle::count(),
                'pending_listings' => Vehicle::where('status', 'pending')->count(),
                'total_bookings' => Booking::count(),
                'active_bookings' => Booking::where('status', 'active')->count(),
                'total_revenue' => (float) Booking::where('status', 'completed')->sum('total_price'),
            ]
        ]);
    }

    public function bookingsOverTime()
    {
        $data = Booking::select(
            DB::raw('count(id) as count'),
            DB::raw("DATE_FORMAT(created_at, '%Y-%m') as month")
        )
        ->where('created_at', '>=', Carbon::now()->subMonths(12))
        ->groupBy('month')
        ->orderBy('month')
        ->get();

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function revenueOverTime()
    {
        $data = Booking::where('status', 'completed')
            ->select(
                DB::raw('sum(total_price) as revenue'),
                DB::raw("DATE_FORMAT(created_at, '%Y-%m') as month")
            )
            ->where('created_at', '>=', Carbon::now()->subMonths(12))
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function vehiclesByType()
    {
        $data = Vehicle::select('type', DB::raw('count(id) as count'))
            ->groupBy('type')
            ->get();

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function topVehicles()
    {
        $data = Vehicle::withCount('bookings')
            ->orderByDesc('bookings_count')
            ->limit(5)
            ->get();

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function topOwners()
    {
        $data = User::select('users.*', DB::raw('SUM(bookings.total_price) as total_earnings'))
            ->join('bookings', 'users.id', '=', 'bookings.owner_id')
            ->where('bookings.status', 'completed')
            ->groupBy('users.id')
            ->orderByDesc('total_earnings')
            ->limit(5)
            ->get();

        return response()->json(['success' => true, 'data' => $data]);
    }
}
