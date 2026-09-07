<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\TestimonialController;
use App\Http\Controllers\Api\JournalController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\ConsultationController;

Route::prefix('v1')->name('api.v1.')->group(function () {
    // Services
    Route::get('services', [ServiceController::class, 'index']);
    Route::get('services/featured', [ServiceController::class, 'featured']);
    Route::get('services/{id}', [ServiceController::class, 'show']);

    // Testimonials
    Route::get('testimonials', [TestimonialController::class, 'index']);

    // Journal
    Route::get('journal', [JournalController::class, 'index']);
    Route::get('journal/{id}', [JournalController::class, 'show']);

    // Contact messages
    Route::post('contact', [ContactController::class, 'store']);
    Route::get('contact', [ContactController::class, 'index']);

    // Consultations
    Route::post('consultation', [ConsultationController::class, 'store']);
});
