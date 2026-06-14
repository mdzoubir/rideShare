<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Auth\AuthController;
use App\Http\Controllers\Api\Public\VehicleController as PublicVehicleController;
use App\Http\Controllers\Api\Public\ReviewController as PublicReviewController;
use App\Http\Controllers\Api\User\UserVehicleController;
use App\Http\Controllers\Api\User\UserBookingController;
use App\Http\Controllers\Api\User\RentalRequestController;
use App\Http\Controllers\Api\User\UserReviewController;
use App\Http\Controllers\Api\User\WishlistController;
use App\Http\Controllers\Api\User\MessageController;
use App\Http\Controllers\Api\User\UserStatsController;
use App\Http\Controllers\Api\Admin\AdminUserController;
use App\Http\Controllers\Api\Admin\AdminVehicleController;
use App\Http\Controllers\Api\Admin\AdminBookingController;
use App\Http\Controllers\Api\Admin\AdminStatsController;
use App\Http\Middleware\IsAdmin;

Route::prefix('v1')->group(function () {
    // Auth endpoints
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);

    // Public endpoints
    Route::get('/vehicles', [PublicVehicleController::class, 'index']);
    Route::get('/vehicles/search', [PublicVehicleController::class, 'index']); // Same controller method handles search/filters
    Route::get('/vehicles/{id}', [PublicVehicleController::class, 'show']);
    Route::get('/reviews/{vehicleId}', [PublicReviewController::class, 'index']);
    Route::post('/contact', [\App\Http\Controllers\Api\Public\ContactController::class, 'store']);

    // Authenticated routes
    Route::middleware('auth:sanctum')->group(function () {
        // Auth user
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::put('/auth/profile', [AuthController::class, 'profile']);
        Route::put('/auth/password', [AuthController::class, 'password']);

        // User role routes
        Route::prefix('user')->group(function () {
            // Listings
            Route::get('/vehicles', [UserVehicleController::class, 'index']);
            Route::post('/vehicles', [UserVehicleController::class, 'store']);
            Route::put('/vehicles/{vehicle}', [UserVehicleController::class, 'update']);
            Route::delete('/vehicles/{vehicle}', [UserVehicleController::class, 'destroy']);
            Route::patch('/vehicles/{vehicle}/toggle', [UserVehicleController::class, 'toggleAvailability']);
            Route::post('/vehicles/{vehicle}/images', [UserVehicleController::class, 'uploadImages']);
            Route::delete('/vehicles/{vehicle}/images/{imageId}', [UserVehicleController::class, 'deleteImage']);
            Route::patch('/vehicles/{vehicle}/images/{imageId}/primary', [UserVehicleController::class, 'setPrimaryImage']);

            // Bookings (as renter)
            Route::get('/bookings', [UserBookingController::class, 'index']);
            Route::post('/bookings', [UserBookingController::class, 'store']);
            Route::get('/bookings/{booking}', [UserBookingController::class, 'show']);
            Route::patch('/bookings/{booking}/cancel', [UserBookingController::class, 'cancel']);

            // Rental Requests (as owner)
            Route::get('/rental-requests', [RentalRequestController::class, 'index']);
            Route::patch('/rental-requests/{booking}/confirm', [RentalRequestController::class, 'confirm']);
            Route::patch('/rental-requests/{booking}/reject', [RentalRequestController::class, 'reject']);

            // Reviews
            Route::post('/reviews', [UserReviewController::class, 'store']);

            // Wishlist
            Route::get('/wishlist', [WishlistController::class, 'index']);
            Route::post('/wishlist/{vehicleId}', [WishlistController::class, 'store']);
            Route::delete('/wishlist/{vehicleId}', [WishlistController::class, 'destroy']);

            // Messages
            Route::get('/messages', [MessageController::class, 'index']);
            Route::get('/messages/{userId}', [MessageController::class, 'show']);
            Route::post('/messages', [MessageController::class, 'store']);
            Route::patch('/messages/{message}/read', [MessageController::class, 'markAsRead']);

            // Stats
            Route::get('/stats', [UserStatsController::class, 'index']);
        });

        // Admin role routes
        Route::middleware(IsAdmin::class)->prefix('admin')->group(function () {
            // Users
            Route::get('/users', [AdminUserController::class, 'index']);
            Route::get('/users/{user}', [AdminUserController::class, 'show']);
            Route::patch('/users/{user}/toggle', [AdminUserController::class, 'toggle']);
            Route::delete('/users/{user}', [AdminUserController::class, 'destroy']);

            // Vehicles
            Route::get('/vehicles', [AdminVehicleController::class, 'index']);
            Route::patch('/vehicles/{vehicle}/approve', [AdminVehicleController::class, 'approve']);
            Route::patch('/vehicles/{vehicle}/reject', [AdminVehicleController::class, 'reject']);
            Route::delete('/vehicles/{vehicle}', [AdminVehicleController::class, 'destroy']);

            // Bookings
            Route::get('/bookings', [AdminBookingController::class, 'index']);
            Route::get('/bookings/{booking}', [AdminBookingController::class, 'show']);

            // Contacts
            Route::get('/contacts', [\App\Http\Controllers\Api\Admin\AdminContactController::class, 'index']);
            Route::patch('/contacts/{message}/read', [\App\Http\Controllers\Api\Admin\AdminContactController::class, 'markAsRead']);
            Route::delete('/contacts/{message}', [\App\Http\Controllers\Api\Admin\AdminContactController::class, 'destroy']);

            // Stats
            Route::get('/stats', [AdminStatsController::class, 'index']);
            Route::get('/stats/bookings-over-time', [AdminStatsController::class, 'bookingsOverTime']);
            Route::get('/stats/revenue-over-time', [AdminStatsController::class, 'revenueOverTime']);
            Route::get('/stats/vehicles-by-type', [AdminStatsController::class, 'vehiclesByType']);
            Route::get('/stats/top-vehicles', [AdminStatsController::class, 'topVehicles']);
            Route::get('/stats/top-owners', [AdminStatsController::class, 'topOwners']);
        });
    });
});
