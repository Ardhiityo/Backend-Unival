<?php

use App\Http\Controllers\Api\AboutController;
use App\Http\Controllers\Api\FacultySectionController;
use App\Http\Controllers\Api\HeroSectionController;
use App\Http\Controllers\Api\NewsSectionController;
use App\Http\Controllers\Api\ServiceSectionControlller;
use App\Http\Controllers\Api\StatisticSectionController;
use App\Http\Controllers\Api\VisionMissionController;
use App\Http\Controllers\Api\ContactSectionController;
use App\Http\Controllers\Api\SocialMediaController;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::get('/vision-missions', [VisionMissionController::class, 'index']);
Route::get('/abouts', [AboutController::class, 'index']);
Route::get('/news', [NewsSectionController::class, 'index']);
Route::get('/news/{slug}', [NewsSectionController::class, 'show']);
Route::get('/faculties', [FacultySectionController::class, 'index']);
Route::get('/services', [ServiceSectionControlller::class, 'index']);
Route::get('/statistics', [StatisticSectionController::class, 'index']);
Route::get('/hero-sections', [HeroSectionController::class, 'index']);
Route::get('/contacts', [ContactSectionController::class, 'index']);
Route::get('/social-media', [SocialMediaController::class, 'index']);
